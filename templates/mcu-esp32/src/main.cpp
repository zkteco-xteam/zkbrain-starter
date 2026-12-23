/**
 * ============================================================================
 * ZKBrain Embedded BCI Firmware for ESP32 / ESP32-S3 / ESP32-C3
 * Maintainer: ZKTeco Brain-Computer Interface Division
 * Description: Production-grade firmware powered by official ZKBrain Embedded SDK.
 *   - 100% black-box SDK abstraction (Zero protocol or ignition byte exposure)
 *   - Dual-mode support (Wireless BLE Central vs TGAM Hardware UART)
 *   - 0.96" I2C SSD1306 OLED cognitive dashboard
 *   - Physical actuators (PWM LED, Distraction Buzzer, Mind-Triggered Relay)
 *   - Runtime bilingual serial telemetry (ZH / EN via "lang zh" / "lang en")
 * ============================================================================
 */

#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#include "Config.h"
#if !MODE_UART_DIRECT
#include <BLEDevice.h>
#endif
#include <ZKBrain.h>

// ----------------------------------------------------------------------------
// Runtime Bilingual Localization (0=中文, 1=English)
// ----------------------------------------------------------------------------
static bool g_lang_en = (ZKBRAIN_LANG_EN != 0);

static inline const char* ZK_T(const char* zh, const char* en) {
    return g_lang_en ? en : zh;
}

static String g_serialCmdBuf;

// ----------------------------------------------------------------------------
// Global Instances & State
// ----------------------------------------------------------------------------
static ZKBrain bci;
static Adafruit_SSD1306 display(OLED_SCREEN_WIDTH, OLED_SCREEN_HEIGHT, &Wire, -1);
static bool hasOled = false;

// Cached BCI Telemetry Data
static ZKBrainData g_eeg;
static volatile int16_t g_lastRaw = 0;
static volatile uint32_t g_rawCount = 0;
static unsigned long lastTelemetryTime = 0;
static unsigned long lastDisplayTime = 0;

// ----------------------------------------------------------------------------
// Serial Console Command Handler (Supports: "lang en" / "lang zh")
// ----------------------------------------------------------------------------
void handleSerialCommands() {
    while (Serial.available() > 0) {
        char c = static_cast<char>(Serial.read());
        if (c == '\r' || c == '\n') {
            g_serialCmdBuf.trim();
            if (g_serialCmdBuf.length() > 0) {
                String cmd = g_serialCmdBuf;
                cmd.toLowerCase();
                if (cmd == "lang en" || cmd == "en") {
                    g_lang_en = true;
                    Serial.println("[ESP32] [LANG] Serial output language switched to: English (EN)");
                } else if (cmd == "lang zh" || cmd == "zh") {
                    g_lang_en = false;
                    Serial.println("[ESP32] [语言] 串口输出语言已切换为：简体中文 (ZH)");
                } else if (cmd == "lang") {
                    Serial.printf("%s\n", ZK_T(
                        "[ESP32] [语言] 当前语言：简体中文。输入 'lang en' 切换英文，'lang zh' 切换中文。",
                        "[ESP32] [LANG] Current language: English. Send 'lang zh' for Chinese, 'lang en' for English."
                    ));
                } else {
                    Serial.printf(
                        ZK_T("[ESP32] [提示] 未知指令 '%s'。支持指令：lang zh / lang en\n",
                             "[ESP32] [HINT] Unknown command '%s'. Supported: lang zh / lang en\n"),
                        g_serialCmdBuf.c_str()
                    );
                }
            }
            g_serialCmdBuf = "";
        } else if (g_serialCmdBuf.length() < 64) {
            g_serialCmdBuf += c;
        }
    }
}

// ----------------------------------------------------------------------------
// OLED Display Renderer
// ----------------------------------------------------------------------------
void updateOledDisplay() {
    if (!hasOled) return;

    display.clearDisplay();
    display.setTextColor(SSD1306_WHITE);

    // Header: Mode & Status
    display.setTextSize(1);
    display.setCursor(0, 0);
#if MODE_UART_DIRECT
    display.print("ZKBrain SDK [UART]");
#else
    display.print("ZKBrain SDK [BLE]");
#endif

    display.setCursor(0, 10);
    if (g_eeg.isGoodContact()) {
        display.print("Signal: GOOD [0]");
    } else if (g_eeg.isOffHead()) {
        display.print("Signal: OFF-HEAD");
    } else {
        display.printf("Signal: NOISY [%d]", g_eeg.signal);
    }

    // Attention Bar
    display.setCursor(0, 22);
    display.printf("ATTN: %3d ", g_eeg.attention);
    display.drawRect(55, 22, 70, 7, SSD1306_WHITE);
    int attnBarW = map(g_eeg.attention, 0, 100, 0, 68);
    display.fillRect(56, 23, attnBarW, 5, SSD1306_WHITE);

    // Meditation Bar
    display.setCursor(0, 32);
    display.printf("MEDI: %3d ", g_eeg.meditation);
    display.drawRect(55, 32, 70, 7, SSD1306_WHITE);
    int mediBarW = map(g_eeg.meditation, 0, 100, 0, 68);
    display.fillRect(56, 33, mediBarW, 5, SSD1306_WHITE);

    // Dominant Rhythm & Flow State
    display.setCursor(0, 44);
    if (g_eeg.highAlpha > g_eeg.lowBeta && g_eeg.highAlpha > g_eeg.theta) {
        display.print("State: FLOW (Alpha)");
    } else if (g_eeg.highBeta > g_eeg.lowBeta) {
        display.print("State: ACTIVE FOCUS");
    } else if (g_eeg.theta > g_eeg.lowAlpha) {
        display.print("State: DROWSY (Theta)");
    } else {
        display.print("State: BALANCED");
    }

    // Bottom telemetry line: Relay & Battery
    display.setCursor(0, 54);
    display.printf("Relay:%s  Bat:%d%%",
                   (digitalRead(PIN_RELAY_TRIGGER) == HIGH) ? "ON " : "OFF",
                   g_eeg.battery > 0 ? g_eeg.battery : 100);

    display.display();
}

// ----------------------------------------------------------------------------
// Actuator Trigger Logic
// ----------------------------------------------------------------------------
void handleActuators(const ZKBrainData& data) {
    if (data.isOffHead()) {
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
    Serial.println(ZK_T(
        "  ZKBrain 嵌入式脑机控制器 (官方 SDK 驱动)",
        "  ZKBrain Embedded BCI Controller (SDK Powered)"
    ));
    Serial.println(ZK_T(
        "  硬件平台：Espressif ESP32 / ESP32-S3 / ESP32-C3",
        "  Platform: Espressif ESP32 / ESP32-S3 / ESP32-C3"
    ));
    Serial.println(ZK_T(
        "  技术支持：中控智慧脑机接口事业部 (串口输入 lang en/zh 切换语言)",
        "  ZKTeco BCI Division (Send 'lang zh' / 'lang en' to switch language)"
    ));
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
        display.println("Initializing link...");
        display.display();
        Serial.println(ZK_T(
            "[ESP32] [硬件] SSD1306 OLED 显示屏已于 0x3C 初始化成功。",
            "[ESP32] [HARDWARE] SSD1306 OLED initialized at 0x3C."
        ));
    }

    // Register Reactive SDK Callbacks
    bci.onBrainData([](const ZKBrainData& data) {
        g_eeg = data;
        handleActuators(data);
    });

    bci.onRawWave([](int16_t raw) {
        g_lastRaw = raw;
        g_rawCount++;
    });

    bci.onStatusChanged([](ZKBrainStatus status) {
        switch (status) {
            case ZKBRAIN_STATUS_SCANNING:
                Serial.println(ZK_T(
                    "[ESP32] [SDK] 状态 -> 正在扫描附近的脑机设备...",
                    "[ESP32] [SDK] Status -> SCANNING for BCI devices..."
                ));
                break;
            case ZKBRAIN_STATUS_CONNECTING:
                Serial.println(ZK_T(
                    "[ESP32] [SDK] 状态 -> 正在连接脑机设备...",
                    "[ESP32] [SDK] Status -> CONNECTING to BCI device..."
                ));
                break;
            case ZKBRAIN_STATUS_CONNECTED:
                Serial.println(ZK_T(
                    "[ESP32] [SDK] 状态 -> 已连接，脑电数据流已开启。",
                    "[ESP32] [SDK] Status -> CONNECTED. EEG data streaming."
                ));
                break;
            case ZKBRAIN_STATUS_DISCONNECTED:
                Serial.println(ZK_T(
                    "[ESP32] [SDK] 状态 -> 连接已断开，正在触发自动重连...",
                    "[ESP32] [SDK] Status -> DISCONNECTED. Triggering auto-recovery..."
                ));
                break;
            default:
                break;
        }
    });

    // Initialize SDK with Selected Connection Mode
#if MODE_UART_DIRECT
    Serial.printf(
        ZK_T("[ESP32] [初始化] 正在以硬件 UART 直连模式启动 SDK (RX=%d, TX=%d)...\n",
             "[ESP32] [INIT] Starting SDK in Hardware UART Direct Mode (RX=%d, TX=%d)...\n"),
        PIN_TGAM_RX, PIN_TGAM_TX
    );
    bci.beginUart(Serial2, PIN_TGAM_RX, PIN_TGAM_TX, TGAM_BAUD_RATE);
#else
    Serial.println(ZK_T(
        "[ESP32] [初始化] 正在以无线 BLE 主机模式启动 SDK...",
        "[ESP32] [INIT] Starting SDK in Wireless BLE Central Mode..."
    ));
    bci.beginBle();
#endif

    Serial.println(ZK_T(
        "[ESP32] [系统] 初始化完成，进入主控循环。",
        "[ESP32] [SYSTEM] Initialization complete. Entering main control loop."
    ));
}

void loop() {
    // Handle runtime serial commands (e.g. "lang en" / "lang zh")
    handleSerialCommands();

    // Poll SDK internal state and data ingestion
    bci.update();

    // Refresh OLED Display (10Hz)
    if (millis() - lastDisplayTime >= 100) {
        lastDisplayTime = millis();
        updateOledDisplay();
    }

    // Telemetry Serial Output (1Hz periodic log)
    if (millis() - lastTelemetryTime >= 1000) {
        lastTelemetryTime = millis();
        const char* contactStr = g_eeg.isGoodContact()
            ? ZK_T("良好", "GOOD")
            : (g_eeg.isOffHead() ? ZK_T("未佩戴", "OFF_HEAD") : ZK_T("干扰", "NOISY"));
        const char* actuatorStr = (digitalRead(PIN_RELAY_TRIGGER) == HIGH)
            ? ZK_T("触发", "ACTIVE")
            : ZK_T("待机", "STANDBY");

        uint32_t rawHz = g_rawCount;
        g_rawCount = 0;
        int16_t rawVal = g_lastRaw;

        Serial.printf(
            ZK_T("[ESP32] [脑电] 信号: %3d (%s) | 专注: %3d | 放松: %3d | Raw: %5d (%luHz) | 电量: %2d%% | 执行器: %s\n",
                 "[ESP32] [BCI] Signal: %3d (%s) | Attn: %3d | Medi: %3d | Raw: %5d (%luHz) | Bat: %2d%% | Actuator: %s\n"),
            g_eeg.signal,
            contactStr,
            g_eeg.attention,
            g_eeg.meditation,
            rawVal,
            static_cast<unsigned long>(rawHz),
            g_eeg.battery > 0 ? g_eeg.battery : 100,
            actuatorStr
        );
    }

    delay(2);
}
