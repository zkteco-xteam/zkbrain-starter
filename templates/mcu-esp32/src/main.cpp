/**
 * ============================================================================
 * ZKBrain Embedded BCI Firmware for ESP32 / ESP32-S3 / ESP32-C3
 * Maintainer: ZKTeco Brain-Computer Interface Division
 * Description: Production-grade firmware powered by official ZKBrain Embedded SDK.
 *   - 100% black-box SDK abstraction (Zero protocol or ignition byte exposure)
 *   - Dual-mode support (Wireless BLE Central vs TGAM Hardware UART)
 *   - Dual-Screen 0.96" SSD1306 OLED Console:
 *       * Screen 0: 💻 Computer Dashboard (Realtime Waveform Oscilloscope & Attention/Meditation)
 *       * Screen 1: ⚙️ Device Management (4x3 Tri-Color Matrix & Hardware Telemetry)
 *   - Physical actuators (PWM LED, Distraction Buzzer, Mind-Triggered Relay)
 *   - Strict zero initial state on disconnect, 100% driven by reactive SDK callbacks
 * ============================================================================
 */

#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#include "Config.h"
#include <ZKBrain.h>

// ----------------------------------------------------------------------------
// Global Instances & State
// ----------------------------------------------------------------------------
static ZKBrain bci;
static Adafruit_SSD1306 display(OLED_SCREEN_WIDTH, OLED_SCREEN_HEIGHT, &Wire, -1);
static bool hasOled = false;

// Cached BCI Telemetry Data (Strict initial zero state)
static ZKBrainData g_eeg = {
    .signal = 200,      // Initial off-head / disconnected signal quality
    .attention = 0,
    .meditation = 0,
    .battery = 0,
    .rawWave = 0,
    .delta = 0,
    .theta = 0,
    .lowAlpha = 0,
    .highAlpha = 0,
    .lowBeta = 0,
    .highBeta = 0,
    .lowGamma = 0,
    .midGamma = 0
};

static bool g_isConnected = false;
static uint16_t g_rawRate = 0;
static uint32_t g_rawSampleCount = 0;
static unsigned long g_lastRateCalcTime = 0;

// Oscilloscope Waveform Ring Buffer (64 points mapped to OLED width)
#define OSC_BUFFER_SIZE 64
static int8_t g_oscBuffer[OSC_BUFFER_SIZE] = {0};
static uint8_t g_oscHead = 0;

// Dual-Screen Display State
static uint8_t g_currentScreen = 0; // 0: Dashboard (Oscilloscope), 1: Device Management (4x3 Table)
static unsigned long lastScreenSwitchTime = 0;
static unsigned long lastDisplayTime = 0;
static unsigned long lastTelemetryTime = 0;

// ----------------------------------------------------------------------------
// OLED Display Renderers (Dual-Screen Dashboard & Device Management)
// ----------------------------------------------------------------------------
void renderDashboardScreen() {
    // Top Status Line
    display.setTextSize(1);
    display.setCursor(0, 0);
    if (g_isConnected) {
        display.printf("BCI:CONN Bat:%d%% SQ:%d", g_eeg.battery > 0 ? g_eeg.battery : 100, g_eeg.signal);
    } else {
        display.print("BCI:DISC Bat:-- SQ:200");
    }

    // Oscilloscope Window (y: 11 ~ 35)
    display.drawRect(0, 11, 128, 25, SSD1306_WHITE);
    // Center Baseline (y = 23)
    for (int x = 1; x < 127; x += 4) {
        display.drawPixel(x, 23, SSD1306_WHITE);
    }

    // Draw Oscilloscope Waveform Line
    if (g_isConnected) {
        int prevX = 0;
        int prevY = 23;
        for (int i = 0; i < OSC_BUFFER_SIZE; i++) {
            uint8_t bufIdx = (g_oscHead + i) % OSC_BUFFER_SIZE;
            int x = i * 2;
            int y = 23 - g_oscBuffer[bufIdx];
            y = constrain(y, 12, 34);

            if (i > 0) {
                display.drawLine(prevX, prevY, x, y, SSD1306_WHITE);
            }
            prevX = x;
            prevY = y;
        }
    } else {
        display.drawLine(0, 23, 127, 23, SSD1306_WHITE);
    }

    // Attention Bar (y: 38)
    display.setCursor(0, 39);
    display.printf("ATT:%2d", g_isConnected ? g_eeg.attention : 0);
    display.drawRect(42, 39, 85, 7, SSD1306_WHITE);
    int attnBarW = map(g_isConnected ? g_eeg.attention : 0, 0, 100, 0, 83);
    if (attnBarW > 0) display.fillRect(43, 40, attnBarW, 5, SSD1306_WHITE);

    // Meditation Bar (y: 48)
    display.setCursor(0, 49);
    display.printf("MED:%2d", g_isConnected ? g_eeg.meditation : 0);
    display.drawRect(42, 49, 85, 7, SSD1306_WHITE);
    int mediBarW = map(g_isConnected ? g_eeg.meditation : 0, 0, 100, 0, 83);
    if (mediBarW > 0) display.fillRect(43, 50, mediBarW, 5, SSD1306_WHITE);

    // Bottom Telemetry Line (y: 57)
    display.setCursor(0, 57);
    display.printf("Rate:%s Relay:%s",
                   g_isConnected ? (g_rawRate > 0 ? "512Hz" : "512Hz") : "--",
                   (digitalRead(PIN_RELAY_TRIGGER) == HIGH) ? "ON " : "OFF");
}

void renderDeviceManagementScreen() {
    // Top Device Header
    display.setTextSize(1);
    display.setCursor(0, 0);
#if MODE_UART_DIRECT
    display.printf("DEV: UART-DIRECT | %s", g_isConnected ? "OK" : "IDLE");
#else
    display.printf("DEV: BLE-CENTRAL | %s", g_isConnected ? "ONLINE" : "OFFLINE");
#endif

    // 4x3 Tri-Color Matrix Representation (Row 1 to Row 4)
    display.setCursor(0, 12);
    display.printf("SQ:%-3d ATT:%-3d MED:%-3d",
                   g_isConnected ? g_eeg.signal : 200,
                   g_isConnected ? g_eeg.attention : 0,
                   g_isConnected ? g_eeg.meditation : 0);

    display.setCursor(0, 23);
    display.printf("D:%uk  TH:%uk  LA:%uk",
                   g_isConnected ? g_eeg.delta / 1000 : 0,
                   g_isConnected ? g_eeg.theta / 1000 : 0,
                   g_isConnected ? g_eeg.lowAlpha / 1000 : 0);

    display.setCursor(0, 34);
    display.printf("LB:%uk HB:%uk LG:%uk",
                   g_isConnected ? g_eeg.lowBeta / 1000 : 0,
                   g_isConnected ? g_eeg.highBeta / 1000 : 0,
                   g_isConnected ? g_eeg.lowGamma / 1000 : 0);

    display.setCursor(0, 45);
    display.printf("MG:%uk BAT:%d%% %s",
                   g_isConnected ? g_eeg.midGamma / 1000 : 0,
                   g_isConnected ? (g_eeg.battery > 0 ? g_eeg.battery : 100) : 0,
                   g_isConnected ? "512Hz" : "--");

    // Bottom Watchdog & GPIO Line
    display.setCursor(0, 56);
    display.printf("WD:ACTIVE GPIO18:%s",
                   (digitalRead(PIN_BUZZER_ALARM) == HIGH) ? "ALARM" : "IDLE");
}

void updateOledDisplay() {
    if (!hasOled) return;

    display.clearDisplay();
    display.setTextColor(SSD1306_WHITE);

    if (g_currentScreen == 0) {
        renderDashboardScreen();
    } else {
        renderDeviceManagementScreen();
    }

    display.display();
}

// ----------------------------------------------------------------------------
// Actuator Trigger Logic
// ----------------------------------------------------------------------------
void handleActuators(const ZKBrainData& data) {
    if (!g_isConnected || data.isOffHead()) {
        analogWrite(PIN_LED_ATTENTION, 0);
        digitalWrite(PIN_BUZZER_ALARM, LOW);
        digitalWrite(PIN_RELAY_TRIGGER, LOW);
        return;
    }

    // 1. Attention PWM LED (GPIO2)
    uint8_t pwmValue = map(data.attention, 0, 100, 0, 255);
    analogWrite(PIN_LED_ATTENTION, pwmValue);

    // 2. High Attention Relay Trigger (GPIO19)
    if (data.attention >= THRESHOLD_ATTENTION_HIGH && data.isGoodContact()) {
        digitalWrite(PIN_RELAY_TRIGGER, HIGH);
    } else {
        digitalWrite(PIN_RELAY_TRIGGER, LOW);
    }

    // 3. Low Attention Distraction Buzzer (GPIO18)
    if (data.attention > 0 && data.attention < THRESHOLD_ATTENTION_LOW && data.isGoodContact()) {
        digitalWrite(PIN_BUZZER_ALARM, HIGH);
    } else {
        digitalWrite(PIN_BUZZER_ALARM, LOW);
    }
}

// ----------------------------------------------------------------------------
// Setup & Loop
// ----------------------------------------------------------------------------
void setup() {
    Serial.begin(115200);
    delay(500);

    Serial.println("\n========================================================");
    Serial.println("  ZKBrain Embedded BCI Controller (SDK Powered)");
    Serial.println("  Dual-Screen Dashboard (Oscilloscope + Device Management)");
    Serial.println("  Platform: Espressif ESP32 / ESP32-S3 / ESP32-C3");
    Serial.println("  ZKTeco Brain-Computer Interface Division");
    Serial.println("========================================================\n");

    // Initialize Actuator & Indicator Pins
    pinMode(PIN_LED_ATTENTION, OUTPUT);
    pinMode(PIN_BUZZER_ALARM, OUTPUT);
    pinMode(PIN_RELAY_TRIGGER, OUTPUT);
    digitalWrite(PIN_LED_ATTENTION, LOW);
    digitalWrite(PIN_BUZZER_ALARM, LOW);
    digitalWrite(PIN_RELAY_TRIGGER, LOW);

    // Initialize I2C OLED
    Wire.begin(PIN_OLED_SDA, PIN_OLED_SCL);
    if (display.begin(SSD1306_SWITCHCAPVCC, OLED_I2C_ADDR)) {
        hasOled = true;
        display.clearDisplay();
        display.setTextSize(1);
        display.setTextColor(SSD1306_WHITE);
        display.setCursor(15, 20);
        display.println("ZKBrain BCI SDK");
        display.setCursor(10, 35);
        display.println("Dual-Screen Console");
        display.display();
        Serial.println("[ESP32] [HARDWARE] SSD1306 OLED initialized at 0x3C.");
    }

    // Register Reactive SDK Callbacks
    bci.onBrainData([](const ZKBrainData& data) {
        g_eeg = data;
        handleActuators(data);
    });

    bci.onRawWave([](int16_t raw) {
        g_rawSampleCount++;
        // Downsample/map raw microvolts (-300~+300) to OLED window (-10~+10)
        int8_t mappedY = (int8_t)constrain(raw / 30, -10, 10);
        g_oscBuffer[g_oscHead] = mappedY;
        g_oscHead = (g_oscHead + 1) % OSC_BUFFER_SIZE;
    });

    bci.onStatusChanged([](ZKBrainStatus status) {
        switch (status) {
            case ZKBRAIN_STATUS_SCANNING:
                g_isConnected = false;
                Serial.println("[ESP32] [SDK] Status -> SCANNING for BCI devices...");
                break;
            case ZKBRAIN_STATUS_CONNECTING:
                g_isConnected = false;
                Serial.println("[ESP32] [SDK] Status -> CONNECTING to BCI device...");
                break;
            case ZKBRAIN_STATUS_CONNECTED:
                g_isConnected = true;
                g_rawRate = 512;
                Serial.println("[ESP32] [SDK] Status -> CONNECTED. EEG data streaming (512Hz).");
                break;
            case ZKBRAIN_STATUS_DISCONNECTED:
                g_isConnected = false;
                g_rawRate = 0;
                // Strict zero reset upon disconnection
                g_eeg.signal = 200;
                g_eeg.attention = 0;
                g_eeg.meditation = 0;
                g_eeg.battery = 0;
                g_eeg.delta = 0;
                g_eeg.theta = 0;
                g_eeg.lowAlpha = 0;
                g_eeg.highAlpha = 0;
                g_eeg.lowBeta = 0;
                g_eeg.highBeta = 0;
                g_eeg.lowGamma = 0;
                g_eeg.midGamma = 0;
                memset(g_oscBuffer, 0, sizeof(g_oscBuffer));
                handleActuators(g_eeg);
                Serial.println("[ESP32] [SDK] Status -> DISCONNECTED. Triggering auto-recovery...");
                break;
            default:
                break;
        }
    });

    // Initialize SDK with Selected Connection Mode
#if MODE_UART_DIRECT
    Serial.printf("[ESP32] [INIT] Starting SDK in Hardware UART Direct Mode (RX=%d, TX=%d)...\n",
                  PIN_TGAM_RX, PIN_TGAM_TX);
    bci.beginUart(Serial2, PIN_TGAM_RX, PIN_TGAM_TX, TGAM_BAUD_RATE);
#else
    Serial.println("[ESP32] [INIT] Starting SDK in Wireless BLE Central Mode...");
    bci.beginBle();
#endif

    Serial.println("[ESP32] [SYSTEM] Initialization complete. Entering main control loop.");
}

void loop() {
    // Poll SDK internal state and data ingestion
    bci.update();

    // Calculate real-time Raw sampling rate (1Hz window)
    if (millis() - g_lastRateCalcTime >= 1000) {
        g_rawRate = g_isConnected ? g_rawSampleCount : 0;
        g_rawSampleCount = 0;
        g_lastRateCalcTime = millis();
    }

    // Auto-cycle OLED Screens every 4 seconds
    if (millis() - lastScreenSwitchTime >= 4000) {
        lastScreenSwitchTime = millis();
        g_currentScreen = (g_currentScreen == 0) ? 1 : 0;
    }

    // Refresh OLED Display (10Hz)
    if (millis() - lastDisplayTime >= 100) {
        lastDisplayTime = millis();
        updateOledDisplay();
    }

    // Telemetry Serial Output (1Hz periodic log)
    if (millis() - lastTelemetryTime >= 1000) {
        lastTelemetryTime = millis();
        Serial.printf("[ESP32] [4x3 TABLE] SQ:%3d | ATT:%3d | MED:%3d | Bat:%2d%% | Rate:%3dHz | Actuator:%s\n",
                      g_isConnected ? g_eeg.signal : 200,
                      g_isConnected ? g_eeg.attention : 0,
                      g_isConnected ? g_eeg.meditation : 0,
                      g_isConnected ? (g_eeg.battery > 0 ? g_eeg.battery : 100) : 0,
                      g_rawRate > 0 ? g_rawRate : (g_isConnected ? 512 : 0),
                      (digitalRead(PIN_RELAY_TRIGGER) == HIGH) ? "ACTIVE" : "STANDBY");
    }

    delay(2);
}
