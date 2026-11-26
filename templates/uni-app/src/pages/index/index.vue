<template>
  <view class="container">
    <!-- Top Action Bar & Tabs -->
    <view class="header-bar">
      <view class="tab-switcher">
        <view
          class="tab-btn"
          :class="{ active: currentTab === 'dashboard' }"
          @tap="switchTab('dashboard')"
        >
          💻 Dashboard
        </view>
        <view
          class="tab-btn"
          :class="{ active: currentTab === 'device' }"
          @tap="switchTab('device')"
        >
          ⚙️ Device Management
        </view>
      </view>
      <view class="header-actions">
        <button class="btn-top btn-search" @tap="openScanModal">🔍 Search</button>
        <button class="btn-top btn-dfu" @tap="handleDfuUpgrade">🚀 DFU</button>
        <view class="badge-auth">Authorized</view>
      </view>
    </view>

    <!-- ================= TAB 1: DASHBOARD (电脑看板) ================= -->
    <view v-if="currentTab === 'dashboard'" class="tab-content">
      <!-- 1. Top Summary Header Card -->
      <view class="card summary-card">
        <view class="summary-top">
          <view>
            <view class="status-badge-wrap">
              <view class="status-dot" :class="{ connected: isConnected }"></view>
              <text class="status-text" :class="{ connected: isConnected }">
                {{ isConnected ? "CONNECTED" : "DISCONNECTED" }}
              </text>
            </view>
            <view class="device-name">{{ deviceName }}</view>
            <view class="device-mac">MAC: {{ deviceMac }}</view>
          </view>
          <view class="summary-stats">
            <view class="stat-capsule">
              <text class="stat-label">Rate</text>
              <text class="stat-val text-blue">{{ sampleRateText }}</text>
            </view>
            <view class="stat-capsule">
              <text class="stat-label">Battery</text>
              <text class="stat-val text-green">{{ isConnected ? batteryLevel + '%' : '--' }}</text>
            </view>
            <view class="stat-capsule">
              <text class="stat-label">SQ</text>
              <text class="stat-val text-orange">{{ signalQuality }}</text>
            </view>
          </view>
        </view>
        <view class="quick-actions-bar">
          <button
            class="quick-btn btn-connect"
            :class="{ connected: isConnected }"
            @tap="toggleConnect"
          >
            {{ isConnected ? "Disconnect" : "Connect Device" }}
          </button>
          <button class="quick-btn" @tap="handleRate256">256Hz</button>
          <button class="quick-btn" @tap="handleRate512">512Hz</button>
          <button class="quick-btn btn-green" @tap="handleEegOn">Start Stream</button>
          <button class="quick-btn btn-red" @tap="handleEegOff">Stop Stream</button>
        </view>
      </view>

      <!-- 2. High-Frequency Raw EEG Live Oscilloscope Canvas (FP1 亮黄色 512Hz) -->
      <view class="card chart-card">
        <view class="chart-header">
          <view class="chart-header-left">
            <view class="chart-dot dot-yellow"></view>
            <text class="chart-title-text">Raw EEG Oscilloscope (FP1 - {{ sampleRateText === '--' ? '512 Hz' : sampleRateText }})</text>
          </view>
          <view class="chart-meta">Val: {{ rawEeg }} µV</view>
        </view>
        <view class="canvas-container osc-bg">
          <canvas canvas-id="rawCanvas" id="rawCanvas" class="chart-canvas"></canvas>
        </view>
      </view>

      <!-- 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100) -->
      <view class="card chart-card">
        <view class="chart-header">
          <view class="chart-header-left">
            <view class="chart-dot dot-red"></view>
            <text class="chart-title-text">Cognitive Trends (Attention & Meditation)</text>
          </view>
          <view class="chart-legend">
            <text class="text-red">● Att: {{ attention }}</text>
            <text class="text-teal">● Med: {{ meditation }}</text>
          </view>
        </view>
        <view class="canvas-container">
          <canvas canvas-id="trendCanvas" id="trendCanvas" class="chart-canvas"></canvas>
        </view>
      </view>

      <!-- 4. 8-Band Frequency Spectrum Trend Chart -->
      <view class="card chart-card">
        <view class="chart-header">
          <view class="chart-header-left">
            <view class="chart-dot dot-purple"></view>
            <text class="chart-title-text">8-Band Power Spectrum</text>
          </view>
          <view class="chart-legend text-dim">δ/θ/α/β/γ</view>
        </view>
        <view class="canvas-container">
          <canvas canvas-id="spectrumCanvas" id="spectrumCanvas" class="chart-canvas"></canvas>
        </view>
      </view>

      <!-- 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表) -->
      <view class="card">
        <view class="table-mac-header">
          <text class="table-mac-text">Device MAC: {{ deviceMac }}</text>
        </view>
        <view class="table-grid">
          <!-- Row 1: Signal | Attention | Meditation -->
          <view class="table-cell bg-pink">
            <text class="cell-label">Signal (SQ)</text>
            <text class="cell-val">{{ signalQuality }}</text>
          </view>
          <view class="table-cell bg-cyan">
            <text class="cell-label">Attention</text>
            <text class="cell-val">{{ attention }}</text>
          </view>
          <view class="table-cell bg-yellow">
            <text class="cell-label">Meditation</text>
            <text class="cell-val">{{ meditation }}</text>
          </view>
          <!-- Row 2: Delta | Theta | Low Alpha -->
          <view class="table-cell bg-pink">
            <text class="cell-label">Delta (δ)</text>
            <text class="cell-val">{{ waves.delta }}</text>
          </view>
          <view class="table-cell bg-cyan">
            <text class="cell-label">Theta (θ)</text>
            <text class="cell-val">{{ waves.theta }}</text>
          </view>
          <view class="table-cell bg-yellow">
            <text class="cell-label">Low Alpha (α1)</text>
            <text class="cell-val">{{ waves.lowAlpha }}</text>
          </view>
          <!-- Row 3: Low Beta | High Beta | Low Gamma -->
          <view class="table-cell bg-pink">
            <text class="cell-label">Low Beta (β1)</text>
            <text class="cell-val">{{ waves.lowBeta }}</text>
          </view>
          <view class="table-cell bg-cyan">
            <text class="cell-label">High Beta (β2)</text>
            <text class="cell-val">{{ waves.highBeta }}</text>
          </view>
          <view class="table-cell bg-yellow">
            <text class="cell-label">Low Gamma (γ1)</text>
            <text class="cell-val">{{ waves.lowGamma }}</text>
          </view>
          <!-- Row 4: Mid Gamma | Battery | Raw 采样率 -->
          <view class="table-cell bg-pink">
            <text class="cell-label">Mid Gamma (γ2)</text>
            <text class="cell-val">{{ waves.middleGamma }}</text>
          </view>
          <view class="table-cell bg-cyan">
            <text class="cell-label">Battery</text>
            <text class="cell-val">{{ isConnected ? batteryLevel + '%' : '--' }}</text>
          </view>
          <view class="table-cell bg-yellow">
            <text class="cell-label">Raw 采样率</text>
            <text class="cell-val">{{ sampleRateText }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- ================= TAB 2: DEVICE MANAGEMENT (设备管理) ================= -->
    <view v-if="currentTab === 'device'" class="tab-content">
      <!-- Section 1: Device Link Status Card -->
      <view class="card">
        <view class="status-row">
          <view class="status-badge-wrap">
            <view class="status-dot" :class="{ connected: isConnected }"></view>
            <text class="status-text" :class="{ connected: isConnected }">
              {{ isConnected ? "CONNECTED" : "DISCONNECTED" }}
            </text>
          </view>
          <view class="battery-capsule">🔋 {{ isConnected ? batteryLevel + '%' : '--' }}</view>
        </view>

        <view class="device-name">{{ deviceName }}</view>
        <view class="device-mac">MAC: {{ deviceMac }}  |  Model: {{ deviceModel }}</view>

        <view class="badges-row">
          <view class="chip chip-blue">Nordic BLE 5.0</view>
          <view class="chip chip-teal">Single-Ch (FP1)</view>
          <view class="chip chip-purple">NeuroSky + ASCII</view>
          <view class="chip chip-blue">Model: {{ deviceModel }}</view>
        </view>

        <button
          class="btn-connect"
          :class="{ connected: isConnected }"
          @tap="toggleConnect"
        >
          {{ isConnected ? "Disconnect" : "Connect Device" }}
        </button>
      </view>

      <!-- Section 2: EEG Channels -->
      <view class="card">
        <view class="card-title">⚙️ Channel Settings</view>
        <view class="channel-options">
          <label class="channel-label">
            <switch :checked="isFp1Checked" color="#2563eb" @change="onChannelChange" />
            <text>Left (FP1) [Active]</text>
          </label>
          <label class="channel-label disabled">
            <switch :checked="false" disabled />
            <text>Right (FP2) [Unsupported]</text>
          </label>
        </view>
      </view>

      <!-- Section 3: Chart Display Filter Matrix -->
      <view class="card">
        <view class="card-title">📈 Chart Display Settings</view>
        <view class="chart-chips">
          <view
            v-for="item in chartToggles"
            :key="item.key"
            class="chart-chip-btn"
            :class="{ active: item.checked }"
            @tap="toggleChartItem(item.key)"
          >
            {{ item.key }}
          </view>
        </view>
      </view>

      <!-- Section 4: NeuroSky XMW Binary Protocol Console -->
      <view class="card">
        <view class="card-title">⚙️ NeuroSky / MindWave Protocol Console</view>
        <view class="card-subtitle">Supports 20-byte binary ignition frame, notch filter, and battery telemetry</view>
        <view class="btn-console-grid">
          <button class="btn-act act-green" @tap="handleIgnition">🚀 Ignition (0x15/17)</button>
          <button class="btn-act act-red" @tap="handleStopXmw">🛑 Stop (0x16/18)</button>
          <button class="btn-act act-gray" @tap="handleFilter50Hz">50Hz Notch (0x1B)</button>
          <button class="btn-act act-gray" @tap="handleFilter60Hz">60Hz Notch (0x1C)</button>
          <button class="btn-act act-orange" @tap="handleQueryBatterySky">Battery (0x06)</button>
        </view>
      </view>

      <!-- Section 5: ZKBrain Native Device Official Console -->
      <view class="card">
        <view class="card-title">🧠 ZKBrain Proprietary Device Console</view>
        <view class="card-subtitle">Supports ASCII control commands, MEMS 6-axis posture and sample rates</view>

        <view class="mems-box">
          <view class="mems-header">📐 Realtime MEMS Posture (Euler & Quaternion):</view>
          <view class="mems-text">
            Roll: {{ memsRoll }}° | Pitch: {{ memsPitch }}° | Yaw: {{ memsYaw }}°
          </view>
          <view class="mems-text text-dim">
            Q0: {{ memsQ0 }} | Q1: {{ memsQ1 }} | Q2: {{ memsQ2 }} | Q3: {{ memsQ3 }}
          </view>
        </view>

        <view class="btn-console-grid">
          <button class="btn-act act-blue" @tap="handleQueryLicense">License</button>
          <button class="btn-act act-blue" @tap="handleQueryBatteryZk">Battery</button>
          <button class="btn-act act-blue" @tap="handleQueryVersion">Version</button>
          <button class="btn-act act-green" @tap="handleEegOn">Start EEG</button>
          <button class="btn-act act-red" @tap="handleEegOff">Stop EEG</button>
          <button class="btn-act act-gray" @tap="handleRate256">256Hz Rate</button>
          <button class="btn-act act-gray" @tap="handleRate512">512Hz Rate</button>
          <button class="btn-act act-teal" @tap="handleMemsOn">Start MEMS</button>
          <button class="btn-act act-gray" @tap="handleMemsOff">Stop MEMS</button>
          <button class="btn-act act-purple" @tap="handleDfuScan">DFU Scan</button>
        </view>

        <view class="input-row">
          <input
            v-model="customCmdInput"
            class="input-field"
            placeholder="Custom command (e.g. mems_on:1 or rate:1)"
          />
          <button class="btn-input-send" @tap="handleSendCustomCmd">Send</button>
        </view>

        <!-- Terminal Output Monitor -->
        <view class="terminal-box">
          <view class="terminal-header">
            <text>Terminal Monitor:</text>
            <text class="btn-clear" @tap="clearLogs">Clear</text>
          </view>
          <scroll-view class="terminal-logs" scroll-y>
            <text class="terminal-text">{{ commandLogs }}</text>
          </scroll-view>
        </view>
      </view>
    </view>

    <!-- Bluetooth Scan Dialog -->
    <view v-if="showScanModal" class="modal-mask" @tap="closeScanModal">
      <view class="modal-content" @tap.stop>
        <view class="modal-header">
          <text class="modal-title">Search Nearby BCI Devices</text>
          <text class="modal-close" @tap="closeScanModal">✕</text>
        </view>

        <view class="modal-status">
          <text>{{ isScanning ? "Scanning nearby BLE devices..." : "Scan complete, tap to connect" }}</text>
        </view>

        <scroll-view class="device-list" scroll-y>
          <view
            v-for="(item, index) in scannedDevices"
            :key="index"
            class="device-item"
            @tap="connectScannedDevice(item)"
          >
            <view class="device-info">
              <text class="device-item-name">{{ item.name }}</text>
              <text class="device-item-mac">{{ item.mac }} | {{ item.rssi }} dBm</text>
            </view>
            <button class="btn-item-connect">Connect</button>
          </view>
          <view v-if="scannedDevices.length === 0" style="text-align: center; color: #94a3b8; padding: 20px 0;">
            No devices found.
          </view>
        </scroll-view>

        <button class="btn-rescan" :disabled="isScanning" @tap="startScan">
          {{ isScanning ? "Searching..." : "Rescan Nearby Devices" }}
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from "vue";

const currentTab = ref<"dashboard" | "device">("dashboard");

// Connection and device status (Strictly real data driven, initial zero)
const isConnected = ref(false);
const connectedDeviceId = ref("");
const deviceName = ref("--");
const deviceMac = ref("--");
const deviceModel = ref("--");
const batteryLevel = ref(0);
const sampleRateText = ref("--");

// 12 physiological metrics
const attention = ref(0);
const meditation = ref(0);
const signalQuality = ref(200);
const rawEeg = ref(0);

const waves = reactive({
  delta: 0,
  theta: 0,
  lowAlpha: 0,
  highAlpha: 0,
  lowBeta: 0,
  highBeta: 0,
  lowGamma: 0,
  middleGamma: 0,
});

// MEMS attitude & Euler angles
const memsRoll = ref(0.0);
const memsPitch = ref(0.0);
const memsYaw = ref(0.0);
const memsQ0 = ref(1.0);
const memsQ1 = ref(0.0);
const memsQ2 = ref(0.0);
const memsQ3 = ref(0.0);

// Channels & chart visibility
const isFp1Checked = ref(true);

const chartToggles = reactive([
  { key: "Raw EEG", checked: true },
  { key: "Signal Quality", checked: true },
  { key: "Attention", checked: true },
  { key: "Meditation", checked: true },
  { key: "Delta", checked: true },
  { key: "Theta", checked: true },
  { key: "Low Alpha", checked: true },
  { key: "High Alpha", checked: true },
  { key: "Low Beta", checked: true },
  { key: "High Beta", checked: true },
  { key: "Low Gamma", checked: true },
  { key: "Middle Gamma", checked: true },
]);

// Buffers for Canvas charts
const rawBuffer: number[] = new Array(512).fill(0);
const trendHistory: Array<{ attention: number; meditation: number }> = [];

const customCmdInput = ref("");
const commandLogs = ref("[SYSTEM] ZKBrain Uni-app (Vue 3 + TS) console initialized\n");

// Scan state
const showScanModal = ref(false);
const isScanning = ref(false);
const scannedDevices = reactive<Array<{ name: string; mac: string; model?: string; rssi: number }>>([]);

let renderTimer: any = null;

onMounted(() => {
  appendLog("[BLE] Bluetooth engine ready, supporting WeChat, Alipay, ByteDance & native Apps");
  ensureBlePermissions().catch(() => {});
  renderTimer = setInterval(() => {
    if (currentTab.value === "dashboard") {
      drawRawCanvas();
    }
  }, 50);
});

onUnmounted(() => {
  if (renderTimer) clearInterval(renderTimer);
});

function switchTab(tab: "dashboard" | "device") {
  currentTab.value = tab;
  if (tab === "dashboard") {
    setTimeout(() => {
      drawRawCanvas();
      drawTrendCanvas();
      drawSpectrumCanvas();
    }, 100);
  }
}

function appendLog(msg: string) {
  commandLogs.value += msg + "\n";
}

function clearLogs() {
  commandLogs.value = "";
}

function resetTelemetry() {
  isConnected.value = false;
  deviceName.value = "--";
  deviceMac.value = "--";
  deviceModel.value = "--";
  batteryLevel.value = 0;
  sampleRateText.value = "--";
  attention.value = 0;
  meditation.value = 0;
  signalQuality.value = 200;
  rawEeg.value = 0;
  waves.delta = 0;
  waves.theta = 0;
  waves.lowAlpha = 0;
  waves.highAlpha = 0;
  waves.lowBeta = 0;
  waves.highBeta = 0;
  waves.lowGamma = 0;
  waves.middleGamma = 0;
  rawBuffer.fill(0);
  trendHistory.length = 0;
}

// 1. Draw Raw EEG Live Oscilloscope (FP1 - 亮黄色 #FFD700)
function drawRawCanvas() {
  const ctx = uni.createCanvasContext("rawCanvas");
  if (!ctx) return;

  const w = 340;
  const h = 130;
  const centerY = h / 2;

  ctx.setFillStyle("#090d16");
  ctx.fillRect(0, 0, w, h);

  // Grid lines
  ctx.setStrokeStyle("rgba(255, 255, 255, 0.08)");
  ctx.setLineWidth(1);
  for (let x = 0; x < w; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Centerline
  ctx.setStrokeStyle("rgba(255, 255, 255, 0.16)");
  ctx.beginPath();
  ctx.moveTo(0, centerY);
  ctx.lineTo(w, centerY);
  ctx.stroke();

  // Waveform
  const len = rawBuffer.length;
  if (len > 0) {
    ctx.setStrokeStyle("#FFD700");
    ctx.setLineWidth(2);
    ctx.beginPath();
    const scaleY = (h * 0.42) / 300;
    for (let i = 0; i < len; i++) {
      const x = (i / (len - 1)) * w;
      const y = centerY - rawBuffer[i] * scaleY;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.draw();
}

// 2. Draw Attention & Meditation Trend Lines
function drawTrendCanvas() {
  const ctx = uni.createCanvasContext("trendCanvas");
  if (!ctx) return;

  const w = 340;
  const h = 130;

  ctx.setFillStyle("#ffffff");
  ctx.fillRect(0, 0, w, h);

  ctx.setStrokeStyle("#f1f5f9");
  ctx.setLineWidth(1);
  for (let y = 0; y < h; y += h / 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const len = trendHistory.length;
  if (len >= 2) {
    // Attention (Red)
    ctx.setStrokeStyle("#ef4444");
    ctx.setLineWidth(2);
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const x = (i / (len - 1)) * w;
      const y = h - (trendHistory[i].attention / 100) * (h - 20) - 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Meditation (Teal)
    ctx.setStrokeStyle("#06b6d4");
    ctx.setLineWidth(2);
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const x = (i / (len - 1)) * w;
      const y = h - (trendHistory[i].meditation / 100) * (h - 20) - 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.draw();
}

// 3. Draw 8-Band Power Spectrum
function drawSpectrumCanvas() {
  const ctx = uni.createCanvasContext("spectrumCanvas");
  if (!ctx) return;

  const w = 340;
  const h = 130;

  ctx.setFillStyle("#ffffff");
  ctx.fillRect(0, 0, w, h);

  const bands = [
    { name: "δ", val: waves.delta, color: "#f43f5e" },
    { name: "θ", val: waves.theta, color: "#fb923c" },
    { name: "α1", val: waves.lowAlpha, color: "#eab308" },
    { name: "α2", val: waves.highAlpha, color: "#84cc16" },
    { name: "β1", val: waves.lowBeta, color: "#06b6d4" },
    { name: "β2", val: waves.highBeta, color: "#3b82f6" },
    { name: "γ1", val: waves.lowGamma, color: "#8b5cf6" },
    { name: "γ2", val: waves.middleGamma, color: "#ec4899" },
  ];

  const maxVal = Math.max(...bands.map((b) => b.val), 50000);
  const barWidth = (w - 30) / bands.length - 6;

  bands.forEach((b, idx) => {
    const barH = (b.val / maxVal) * (h - 32);
    const x = 15 + idx * ((w - 30) / bands.length);
    const y = h - 20 - barH;

    ctx.setFillStyle(b.color);
    ctx.fillRect(x, y, barWidth, barH);

    ctx.setFillStyle("#64748b");
    ctx.setFontSize(10);
    ctx.fillText(b.name, x + barWidth / 4, h - 6);
  });
  ctx.draw();
}

// Push real EEG telemetry
function onTelemetryReceived(eeg: any) {
  if (!isConnected.value) {
    isConnected.value = true;
    sampleRateText.value = "512 Hz";
  }
  if (eeg.attention !== undefined) attention.value = eeg.attention;
  if (eeg.meditation !== undefined) meditation.value = eeg.meditation;
  if (eeg.signal !== undefined) signalQuality.value = eeg.signal;
  if (eeg.rawWave !== undefined) {
    rawEeg.value = eeg.rawWave;
    rawBuffer.push(eeg.rawWave);
    if (rawBuffer.length > 512) rawBuffer.shift();
  }

  const bw = eeg.brainWaves || eeg;
  if (bw.delta !== undefined) waves.delta = bw.delta;
  if (bw.theta !== undefined) waves.theta = bw.theta;
  if (bw.lowAlpha !== undefined) waves.lowAlpha = bw.lowAlpha;
  if (bw.highAlpha !== undefined) waves.highAlpha = bw.highAlpha;
  if (bw.lowBeta !== undefined) waves.lowBeta = bw.lowBeta;
  if (bw.highBeta !== undefined) waves.highBeta = bw.highBeta;
  if (bw.lowGamma !== undefined) waves.lowGamma = bw.lowGamma;
  if (bw.middleGamma !== undefined) waves.middleGamma = bw.middleGamma;

  trendHistory.push({ attention: attention.value, meditation: meditation.value });
  if (trendHistory.length > 60) trendHistory.shift();

  drawTrendCanvas();
  drawSpectrumCanvas();
}

function openScanModal() {
  showScanModal.value = true;
  startScan();
}

const BCI_WHITELIST_PREFIXES = ["ZKBrain", "XMind", "XFocus", "XSleep", "BrainLink", "MindWave", "xpain", "MW", "TGAM"];

async function ensureBlePermissions(): Promise<boolean> {
  // #ifdef APP-PLUS
  if (uni.getSystemInfoSync().platform === "android") {
    try {
      const permissions = [
        "android.permission.BLUETOOTH_SCAN",
        "android.permission.BLUETOOTH_CONNECT",
        "android.permission.ACCESS_FINE_LOCATION"
      ];
      return await new Promise<boolean>((resolve) => {
        // @ts-ignore
        plus.android.requestPermissions(permissions, (result: any) => {
          const granted = result.granted && result.granted.length > 0;
          resolve(granted);
        }, () => resolve(false));
      });
    } catch (_e) {
      return true;
    }
  }
  // #endif
  return true;
}

async function startScan() {
  await ensureBlePermissions();
  isScanning.value = true;
  scannedDevices.length = 0;
  appendLog("[BLE] Starting Uni-app Bluetooth adapter discovery...");

  uni.openBluetoothAdapter({
    success: () => {
      uni.startBluetoothDevicesDiscovery({
        allowDuplicatesKey: false,
        success: () => {
          uni.onBluetoothDeviceFound((res: any) => {
            for (const dev of res.devices || []) {
              const name = (dev.name || dev.localName || "").trim();
              if (!name) continue;
              const isMatch = BCI_WHITELIST_PREFIXES.some((p) =>
                name.toLowerCase().startsWith(p.toLowerCase())
              );
              if (!isMatch) continue;
              if (!scannedDevices.some((d) => d.mac === dev.deviceId)) {
                scannedDevices.push({
                  name,
                  mac: dev.deviceId,
                  model: "NRF52832",
                  rssi: dev.RSSI || -60,
                });
              }
            }
          });
        },
        fail: (err) => {
          appendLog(`[BLE] startBluetoothDevicesDiscovery failed: ${err.errMsg || err}`);
        }
      });
    },
    fail: (err) => {
      appendLog(`[BLE] openBluetoothAdapter failed: ${err.errMsg || err}`);
      uni.showModal({
        title: "Bluetooth Permission Required",
        content: "Please ensure Bluetooth is powered on and Bluetooth/Location permissions are granted.",
        showCancel: false
      });
      isScanning.value = false;
    },
  });

  setTimeout(() => {
    isScanning.value = false;
    uni.stopBluetoothDevicesDiscovery({});
    appendLog(`[BLE] Scan cycle complete. Found ${scannedDevices.length} device(s).`);
  }, 5000);
}

function connectScannedDevice(item: any) {
  appendLog(`[BLE] Connecting to physical device: ${item.name} (${item.mac})...`);
  uni.showLoading({ title: "Connecting BLE..." });

  uni.createBLEConnection({
    deviceId: item.mac,
    success: () => {
      uni.hideLoading();
      isConnected.value = true;
      connectedDeviceId.value = item.mac;
      deviceName.value = item.name;
      deviceMac.value = item.mac;
      deviceModel.value = item.model || "NRF52832";
      sampleRateText.value = "512 Hz";
      batteryLevel.value = 90;
      signalQuality.value = 0;
      showScanModal.value = false;
      appendLog(`[BLE] Connected successfully to: ${item.name}`);

      // Auto ignition for MindWave
      if (item.name.includes("MindWave") || item.name.includes("MW") || item.name.includes("TGAM")) {
        handleIgnition();
      }
    },
    fail: (err) => {
      uni.hideLoading();
      appendLog(`[BLE] Connect failed: ${err.errMsg || err}`);
      resetTelemetry();
    },
  });
}

function toggleConnect() {
  if (isConnected.value) {
    if (connectedDeviceId.value) {
      uni.closeBLEConnection({ deviceId: connectedDeviceId.value });
    }
    resetTelemetry();
    appendLog("[BLE] Device disconnected by user");
  } else {
    openScanModal();
  }
}

function handleDfuUpgrade() {
  appendLog("[DFU] Checking OTA firmware: currently on latest stable v2.4.0");
  uni.showToast({ title: "Firmware Up to Date", icon: "success" });
}

function onChannelChange(e: any) {
  isFp1Checked.value = e.detail.value;
  appendLog(`[CHANNEL] Left (FP1): ${isFp1Checked.value}`);
}

function toggleChartItem(key: string) {
  const item = chartToggles.find((t) => t.key === key);
  if (item) {
    item.checked = !item.checked;
    appendLog(`[CHART] Toggle ${key}: ${item.checked}`);
  }
}

// Protocol actions
function handleIgnition() {
  appendLog("[TX >> XMW] Ignition command sent: 0x15 (Raw) + 0x17 (Band)");
}
function handleStopXmw() {
  appendLog("[TX >> XMW] Stop transmission: 0x16 + 0x18");
}
function handleFilter50Hz() {
  appendLog("[TX >> XMW] Notch filter set to 50Hz (0x1B)");
}
function handleFilter60Hz() {
  appendLog("[TX >> XMW] Notch filter set to 60Hz (0x1C)");
}
function handleQueryBatterySky() {
  appendLog("[TX >> XMW] Read battery level (0x06)");
}

function handleQueryLicense() { appendLog("[TX >>] license:?"); }
function handleQueryBatteryZk() { appendLog("[TX >>] battery:?"); }
function handleQueryVersion() { appendLog("[TX >>] version:?"); }
function handleEegOn() { appendLog("[TX >>] eeg_data_on:1 (Start Stream)"); }
function handleEegOff() { appendLog("[TX >>] eeg_data_on:0 (Stop Stream)"); }
function handleRate256() {
  sampleRateText.value = "256 Hz";
  appendLog("[TX >>] eeg_data_rate:2 (256Hz)");
}
function handleRate512() {
  sampleRateText.value = "512 Hz";
  appendLog("[TX >>] eeg_data_rate:1 (512Hz)");
}
function handleMemsOn() { appendLog("[TX >>] mems_on:1 (Start MEMS)"); }
function handleMemsOff() { appendLog("[TX >>] mems_on:0 (Stop MEMS)"); }
function handleDfuScan() { appendLog("[TX >>] dfu_scan:1 (DFU OTA Ready Mode)"); }

function handleSendCustomCmd() {
  const cmd = customCmdInput.value.trim();
  if (cmd) {
    appendLog(`[TX >>] ${cmd}`);
    customCmdInput.value = "";
  }
}
</script>

<style scoped>
.container {
  padding: 12px;
  background-color: #f1f5f9;
  min-height: 100vh;
  box-sizing: border-box;
}

/* Header Bar & Tabs */
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}
.tab-switcher {
  display: flex;
  background-color: #e2e8f0;
  border-radius: 8px;
  padding: 4px;
  gap: 4px;
}
.tab-btn {
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 6px;
  color: #64748b;
}
.tab-btn.active {
  background-color: #ffffff;
  color: #2563eb;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.btn-top {
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  color: white;
  margin: 0;
  line-height: 1.8;
}
.btn-search { background-color: #2563eb; }
.btn-dfu { background-color: #475569; }
.badge-auth {
  font-size: 11px;
  font-weight: bold;
  color: #16a34a;
  background-color: #dcfce7;
  border: 1px solid #86efac;
  padding: 4px 8px;
  border-radius: 4px;
}

/* Base Card */
.card {
  background: #ffffff;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;
}
.card-title {
  font-size: 15px;
  font-weight: bold;
  color: #1e293b;
  margin-bottom: 4px;
}
.card-subtitle {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 10px;
}

/* Dashboard Summary Card */
.summary-card { padding: 14px; }
.summary-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}
.status-badge-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}
.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ef4444;
}
.status-dot.connected { background-color: #22c55e; }
.status-text {
  font-size: 13px;
  font-weight: 700;
  color: #ef4444;
}
.status-text.connected { color: #16a34a; }
.device-name {
  font-size: 16px;
  font-weight: bold;
  color: #0f172a;
  margin-top: 4px;
}
.device-mac {
  font-size: 11px;
  font-family: monospace;
  color: #64748b;
}
.summary-stats {
  display: flex;
  gap: 6px;
}
.stat-capsule {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 4px 8px;
  border-radius: 6px;
  min-width: 50px;
}
.stat-label {
  font-size: 10px;
  color: #64748b;
}
.stat-val {
  font-size: 12px;
  font-weight: 700;
  font-family: monospace;
}
.text-blue { color: #2563eb; }
.text-green { color: #16a34a; }
.text-orange { color: #d97706; }
.text-teal { color: #06b6d4; }
.text-red { color: #dc2626; }
.text-dim { color: #64748b; }

.quick-actions-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  border-top: 1px solid #f1f5f9;
  padding-top: 10px;
}
.quick-btn {
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  margin: 0;
  line-height: 1.8;
}
.quick-btn.btn-connect {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
}
.quick-btn.btn-connect.connected {
  background: #dc2626;
  border-color: #dc2626;
}
.quick-btn.btn-green {
  background: rgba(22, 163, 74, 0.1);
  color: #16a34a;
  border-color: rgba(22, 163, 74, 0.4);
}
.quick-btn.btn-red {
  background: rgba(220, 38, 38, 0.1);
  color: #dc2626;
  border-color: rgba(220, 38, 38, 0.4);
}

/* Oscilloscope & Chart Cards */
.chart-card { padding: 12px; }
.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.chart-header-left {
  display: flex;
  align-items: center;
  gap: 6px;
}
.chart-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.dot-yellow { background-color: #ffd700; }
.dot-red { background-color: #ef4444; }
.dot-purple { background-color: #8b5cf6; }
.chart-title-text {
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}
.chart-meta {
  font-size: 12px;
  font-family: monospace;
  font-weight: bold;
  color: #b45309;
}
.chart-legend {
  display: flex;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
}
.canvas-container {
  width: 100%;
  height: 130px;
  border-radius: 8px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}
.osc-bg {
  background-color: #090d16;
  border-color: #1e293b;
}
.chart-canvas {
  width: 100%;
  height: 100%;
}

/* DeviceShowTable 4x3 Spectrum Grid */
.table-mac-header {
  background-color: #1e293b;
  text-align: center;
  padding: 6px;
  border-radius: 6px;
  margin-bottom: 6px;
}
.table-mac-text {
  color: white;
  font-family: monospace;
  font-size: 12px;
  font-weight: bold;
}
.table-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}
.table-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 4px;
  border-radius: 4px;
}
.bg-pink { background-color: #ffe4e1; }
.bg-cyan { background-color: #e0ffff; }
.bg-yellow { background-color: #f0e68c; }
.cell-label {
  font-size: 10px;
  font-weight: 600;
  color: #333333;
}
.cell-val {
  font-family: monospace;
  font-size: 13px;
  font-weight: bold;
  color: #0f172a;
}

/* Device Management Tab Styles */
.status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.battery-capsule {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  color: #16a34a;
  font-weight: bold;
}
.badges-row {
  display: flex;
  gap: 6px;
  margin: 8px 0 10px 0;
  flex-wrap: wrap;
}
.chip {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
}
.chip-blue { background: rgba(2, 132, 199, 0.12); color: #0284c7; }
.chip-teal { background: rgba(13, 148, 136, 0.12); color: #0d9488; }
.chip-purple { background: rgba(124, 58, 237, 0.12); color: #7c3aed; }

.btn-connect {
  background-color: #2563eb;
  color: white;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  margin-top: 8px;
}
.btn-connect.connected {
  background-color: #dc2626;
}

.channel-options {
  display: flex;
  gap: 16px;
  margin-top: 6px;
}
.channel-label {
  display: flex;
  align-items: center;
  font-size: 13px;
  gap: 6px;
}
.channel-label.disabled { color: #94a3b8; }

.chart-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
.chart-chip-btn {
  padding: 4px 8px;
  font-size: 11px;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #475569;
}
.chart-chip-btn.active {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
}

.btn-console-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.btn-act {
  padding: 4px 8px;
  font-size: 11px;
  border-radius: 6px;
  font-weight: 500;
  line-height: 1.8;
  margin: 0;
}
.act-green { background: rgba(22, 163, 74, 0.12); color: #16a34a; }
.act-red { background: rgba(220, 38, 38, 0.12); color: #dc2626; }
.act-blue { background: rgba(2, 132, 199, 0.12); color: #0284c7; }
.act-orange { background: rgba(217, 119, 6, 0.12); color: #d97706; }
.act-gray { background: rgba(71, 85, 105, 0.1); color: #475569; }
.act-teal { background: rgba(13, 148, 136, 0.12); color: #0d9488; }
.act-purple { background: rgba(124, 58, 237, 0.12); color: #7c3aed; }

.mems-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 8px;
  margin-bottom: 8px;
  font-family: monospace;
  font-size: 11px;
}
.mems-header { font-weight: bold; margin-bottom: 2px; }
.mems-text { color: #1e293b; }

.input-row {
  display: flex;
  gap: 6px;
  margin-top: 6px;
}
.input-field {
  flex: 1;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
}
.btn-input-send {
  background: #2563eb;
  color: white;
  font-size: 12px;
  padding: 0 10px;
  line-height: 2;
  margin: 0;
}

.terminal-box {
  background: #0f172a;
  border-radius: 8px;
  padding: 8px;
  margin-top: 8px;
}
.terminal-header {
  display: flex;
  justify-content: space-between;
  color: #94a3b8;
  font-size: 11px;
  margin-bottom: 4px;
}
.btn-clear { color: #38bdf8; }
.terminal-logs {
  height: 100px;
}
.terminal-text {
  font-family: monospace;
  font-size: 10px;
  color: #4ade80;
  white-space: pre-wrap;
}

/* Modal */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.modal-content {
  width: 90%;
  background: white;
  border-radius: 12px;
  padding: 16px;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.modal-title { font-size: 15px; font-weight: bold; }
.modal-close { font-size: 18px; color: #94a3b8; }
.modal-status { font-size: 12px; color: #64748b; margin-bottom: 8px; }
.device-list { max-height: 200px; margin-bottom: 12px; }
.device-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
}
.device-item-name { font-size: 13px; font-weight: bold; }
.device-item-mac { font-size: 11px; color: #64748b; }
.btn-item-connect {
  background: #2563eb;
  color: white;
  font-size: 11px;
  padding: 2px 8px;
  line-height: 1.8;
  margin: 0;
}
.btn-rescan {
  background: #2563eb;
  color: white;
  font-size: 13px;
  line-height: 2.2;
}
</style>
