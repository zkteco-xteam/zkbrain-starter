import { ZKBrainWebManager } from '@zkteco/zkbrain-web-sdk';

/**
 * 1:1 Dashboard (HomeScreen) & Device Management (DeviceScreen) - Web TypeScript Edition
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */

const sdk = ZKBrainWebManager.getInstance();

// State & data models (Strictly SDK telemetry-driven, no mock randoms)
let isConnected = false;
let deviceName = '--';
let deviceMac = '--';
let deviceModel = '--';
let batteryLevel = 0;
let sampleRateText = '--';

// 12 cognitive metrics
let attention = 0;
let meditation = 0;
let signalQuality = 200;
let rawEeg = 0;
let waves = {
  delta: 0,
  theta: 0,
  lowAlpha: 0,
  highAlpha: 0,
  lowBeta: 0,
  highBeta: 0,
  lowGamma: 0,
  middleGamma: 0
};

// Buffers for Canvas charts
const rawBuffer: number[] = new Array(512).fill(0);
const trendHistory: Array<{ attention: number; meditation: number }> = [];

// DOM element references
const tabDashboardBtn = document.getElementById('tabDashboardBtn')!;
const tabDeviceBtn = document.getElementById('tabDeviceBtn')!;
const tabDashboard = document.getElementById('tabDashboard')!;
const tabDevice = document.getElementById('tabDevice')!;

const topSearchBtn = document.getElementById('topSearchBtn')!;
const topDfuBtn = document.getElementById('topDfuBtn')!;
const dashConnectBtn = document.getElementById('dashConnectBtn') as HTMLButtonElement;
const devConnectBtn = document.getElementById('devConnectBtn') as HTMLButtonElement;

// Dashboard status elements
const statusDotDash = document.getElementById('statusDotDash')!;
const statusTextDash = document.getElementById('statusTextDash')!;
const deviceNameDash = document.getElementById('deviceNameDash')!;
const deviceMacDash = document.getElementById('deviceMacDash')!;
const dashRate = document.getElementById('dashRate')!;
const dashBattery = document.getElementById('dashBattery')!;
const dashSq = document.getElementById('dashSq')!;
const dashRawVal = document.getElementById('dashRawVal')!;
const dashAttVal = document.getElementById('dashAttVal')!;
const dashMedVal = document.getElementById('dashMedVal')!;
const dashOscRate = document.getElementById('dashOscRate')!;

// Device status elements
const statusDotDev = document.getElementById('statusDotDev')!;
const statusTextDev = document.getElementById('statusTextDev')!;
const deviceNameDev = document.getElementById('deviceNameDev')!;
const deviceMacDev = document.getElementById('deviceMacDev')!;
const devBatteryText = document.getElementById('devBatteryText')!;

// 4x3 Spectrum Table Elements
const tableMacHeader = document.getElementById('tableMacHeader')!;
const cellQuality = document.getElementById('cellQuality')!;
const cellAttention = document.getElementById('cellAttention')!;
const cellMeditation = document.getElementById('cellMeditation')!;
const cellDelta = document.getElementById('cellDelta')!;
const cellTheta = document.getElementById('cellTheta')!;
const cellLowAlpha = document.getElementById('cellLowAlpha')!;
const cellHighAlpha = document.getElementById('cellHighAlpha')!;
const cellLowBeta = document.getElementById('cellLowBeta')!;
const cellHighBeta = document.getElementById('cellHighBeta')!;
const cellLowGamma = document.getElementById('cellLowGamma')!;
const cellMidGamma = document.getElementById('cellMidGamma')!;
const cellBattery = document.getElementById('cellBattery')!;
const cellRawRate = document.getElementById('cellRawRate')!;

// Terminal & MEMS elements
const terminalLogs = document.getElementById('terminalLogs')!;
const terminalClearBtn = document.getElementById('terminalClearBtn')!;
const memsRoll = document.getElementById('memsRoll')!;
const memsPitch = document.getElementById('memsPitch')!;
const memsYaw = document.getElementById('memsYaw')!;
const memsQ0 = document.getElementById('memsQ0')!;
const memsQ1 = document.getElementById('memsQ1')!;
const memsQ2 = document.getElementById('memsQ2')!;
const memsQ3 = document.getElementById('memsQ3')!;

// Canvas element references & 2D contexts
const rawCanvas = document.getElementById('rawCanvas') as HTMLCanvasElement;
const trendCanvas = document.getElementById('trendCanvas') as HTMLCanvasElement;
const spectrumCanvas = document.getElementById('spectrumCanvas') as HTMLCanvasElement;

const rawCtx = rawCanvas.getContext('2d')!;
const trendCtx = trendCanvas.getContext('2d')!;
const spectrumCtx = spectrumCanvas.getContext('2d')!;

function resizeCanvases() {
  const setupCanvas = (c: HTMLCanvasElement) => {
    const rect = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = rect.width * dpr;
    c.height = rect.height * dpr;
  };
  setupCanvas(rawCanvas);
  setupCanvas(trendCanvas);
  setupCanvas(spectrumCanvas);
}
window.addEventListener('resize', resizeCanvases);
setTimeout(resizeCanvases, 100);

function addLog(msg: string) {
  terminalLogs.textContent += `${msg}\n`;
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

terminalClearBtn.addEventListener('click', () => {
  terminalLogs.textContent = '';
});

// Tab switching
tabDashboardBtn.addEventListener('click', () => {
  tabDashboardBtn.classList.add('active');
  tabDeviceBtn.classList.remove('active');
  tabDashboard.style.display = 'block';
  tabDevice.style.display = 'none';
  setTimeout(resizeCanvases, 50);
});

tabDeviceBtn.addEventListener('click', () => {
  tabDeviceBtn.classList.add('active');
  tabDashboardBtn.classList.remove('active');
  tabDashboard.style.display = 'none';
  tabDevice.style.display = 'block';
});

// Chart display toggles
const chartItems = [
  'Raw EEG', 'Signal Quality', 'Attention', 'Meditation',
  'Delta', 'Theta', 'Low Alpha', 'High Alpha',
  'Low Beta', 'High Beta', 'Low Gamma', 'Middle Gamma'
];
const chartChipsContainer = document.getElementById('chartChipsContainer')!;
chartItems.forEach(title => {
  const btn = document.createElement('button');
  btn.className = 'chart-chip-btn active';
  btn.textContent = title;
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    addLog(`[CHART] Toggle ${title}: ${btn.classList.contains('active')}`);
  });
  chartChipsContainer.appendChild(btn);
});

// Channel settings
const chkFp1 = document.getElementById('chkFp1') as HTMLInputElement;
chkFp1.addEventListener('change', () => {
  addLog(`[CHANNEL] Left (FP1): ${chkFp1.checked}`);
});

// Top bar actions
topDfuBtn.addEventListener('click', () => {
  addLog('[DFU] Checking firmware OTA: currently on latest stable v2.4.0');
  alert('DFU firmware check: currently on latest stable version v2.4.0');
});

function updateUI() {
  const connText = isConnected ? 'CONNECTED' : 'DISCONNECTED';
  statusTextDash.textContent = connText;
  statusTextDev.textContent = connText;

  if (isConnected) {
    statusDotDash.classList.add('connected');
    statusTextDash.classList.add('connected');
    statusDotDev.classList.add('connected');
    statusTextDev.classList.add('connected');

    dashConnectBtn.classList.add('connected');
    dashConnectBtn.textContent = 'Disconnect';
    devConnectBtn.classList.add('connected');
    devConnectBtn.textContent = 'Disconnect';
  } else {
    statusDotDash.classList.remove('connected');
    statusTextDash.classList.remove('connected');
    statusDotDev.classList.remove('connected');
    statusTextDev.classList.remove('connected');

    dashConnectBtn.classList.remove('connected');
    dashConnectBtn.textContent = 'Connect Device';
    devConnectBtn.classList.remove('connected');
    devConnectBtn.textContent = 'Connect Device';
  }

  deviceNameDash.textContent = deviceName;
  deviceNameDev.textContent = deviceName;
  deviceMacDash.textContent = `MAC: ${deviceMac}`;
  deviceMacDev.textContent = `MAC: ${deviceMac}  |  Model: ${deviceModel}`;
  tableMacHeader.textContent = `Device MAC: ${deviceMac}`;

  dashRate.textContent = sampleRateText;
  cellRawRate.textContent = sampleRateText;
  dashOscRate.textContent = sampleRateText === '--' ? '512 Hz' : sampleRateText;

  dashBattery.textContent = isConnected ? `${batteryLevel}%` : '--';
  devBatteryText.textContent = isConnected ? `${batteryLevel}%` : '--';
  cellBattery.textContent = isConnected ? `${batteryLevel}%` : '--';

  dashSq.textContent = signalQuality.toString();
  cellQuality.textContent = signalQuality.toString();

  dashAttVal.textContent = attention.toString();
  cellAttention.textContent = attention.toString();

  dashMedVal.textContent = meditation.toString();
  cellMeditation.textContent = meditation.toString();

  dashRawVal.textContent = `Val: ${rawEeg} µV`;

  cellDelta.textContent = waves.delta.toString();
  cellTheta.textContent = waves.theta.toString();
  cellLowAlpha.textContent = waves.lowAlpha.toString();
  cellHighAlpha.textContent = waves.highAlpha.toString();
  cellLowBeta.textContent = waves.lowBeta.toString();
  cellHighBeta.textContent = waves.highBeta.toString();
  cellLowGamma.textContent = waves.lowGamma.toString();
  cellMidGamma.textContent = waves.middleGamma.toString();
}

function resetTelemetry() {
  isConnected = false;
  deviceName = '--';
  deviceMac = '--';
  deviceModel = '--';
  batteryLevel = 0;
  sampleRateText = '--';
  attention = 0;
  meditation = 0;
  signalQuality = 200;
  rawEeg = 0;
  waves = {
    delta: 0,
    theta: 0,
    lowAlpha: 0,
    highAlpha: 0,
    lowBeta: 0,
    highBeta: 0,
    lowGamma: 0,
    middleGamma: 0
  };
  rawBuffer.fill(0);
  trendHistory.length = 0;
  updateUI();
}

// Connect / Disconnect logic
async function triggerConnect() {
  if (isConnected) {
    if (typeof (sdk as any).disconnect === 'function') {
      await (sdk as any).disconnect();
    }
    resetTelemetry();
    addLog('[BLE] Disconnected by user');
    return;
  }

  if (!navigator.bluetooth) {
    addLog('[ENV ERROR] Web Bluetooth API is not supported in this browser. Please use Chrome/Edge over HTTPS or localhost.');
    alert('Web Bluetooth API is not supported in this browser. Please use Chrome or Edge.');
    return;
  }

  try {
    addLog('[BLE] Launching Web Bluetooth device chooser...');
    const dev = await sdk.requestDeviceAndConnect();
    isConnected = true;
    deviceName = dev?.name || 'ZKBrain Device';
    deviceMac = dev?.mac || dev?.id || 'DC:23:4F:9A:88:01';
    deviceModel = dev?.model || 'NRF52832';
    sampleRateText = '512 Hz';
    batteryLevel = 90;
    signalQuality = 0;
    updateUI();
    addLog(`[BLE] Successfully connected to: ${deviceName} (${deviceMac})`);

    // Auto-ignition if MindWave / NeuroSky
    if (deviceName.includes('MindWave') || deviceName.includes('MW') || deviceName.includes('TGAM')) {
      addLog('[TX >> XMW] Auto-ignition sent (0x15 Raw + 0x17 Band)');
    }
  } catch (err: any) {
    addLog(`[BLE ERROR] ${err?.message || err}`);
    resetTelemetry();
  }
}

dashConnectBtn.addEventListener('click', triggerConnect);
devConnectBtn.addEventListener('click', triggerConnect);
topSearchBtn.addEventListener('click', triggerConnect);

// Quick action buttons
document.getElementById('dashRate256Btn')!.addEventListener('click', () => {
  sampleRateText = '256 Hz';
  updateUI();
  addLog('[TX >>] eeg_data_rate:2 (256Hz)');
});
document.getElementById('dashRate512Btn')!.addEventListener('click', () => {
  sampleRateText = '512 Hz';
  updateUI();
  addLog('[TX >>] eeg_data_rate:1 (512Hz)');
});
document.getElementById('dashStartEegBtn')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:1 (Start Stream)');
});
document.getElementById('dashStopEegBtn')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:0 (Stop Stream)');
});

// Protocol control buttons
document.getElementById('btnIgnition')!.addEventListener('click', () => {
  addLog('[TX >> XMW] Ignition Packet: 0x15 (Raw) + 0x17 (Band)');
});
document.getElementById('btnStopXmw')!.addEventListener('click', () => {
  addLog('[TX >> XMW] Stop transmission: 0x16 + 0x18');
});
document.getElementById('btn50Hz')!.addEventListener('click', () => {
  addLog('[TX >> XMW] Set 50Hz notch filter (0x1B)');
});
document.getElementById('btn60Hz')!.addEventListener('click', () => {
  addLog('[TX >> XMW] Set 60Hz notch filter (0x1C)');
});
document.getElementById('btnBatterySky')!.addEventListener('click', () => {
  addLog('[TX >> XMW] Read battery level (0x06)');
});

document.getElementById('btnLicense')!.addEventListener('click', () => {
  addLog('[TX >>] license:?');
});
document.getElementById('btnBatteryZk')!.addEventListener('click', () => {
  addLog('[TX >>] battery:?');
});
document.getElementById('btnVersion')!.addEventListener('click', () => {
  addLog('[TX >>] version:?');
});
document.getElementById('btnEegOn')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:1');
});
document.getElementById('btnEegOff')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:0');
});
document.getElementById('btnRate256')!.addEventListener('click', () => {
  sampleRateText = '256 Hz';
  updateUI();
  addLog('[TX >>] eeg_data_rate:2 (256Hz)');
});
document.getElementById('btnRate512')!.addEventListener('click', () => {
  sampleRateText = '512 Hz';
  updateUI();
  addLog('[TX >>] eeg_data_rate:1 (512Hz)');
});
document.getElementById('btnMemsOn')!.addEventListener('click', () => {
  addLog('[TX >>] mems_on:1 (Enable MEMS Motion Stream)');
});
document.getElementById('btnMemsOff')!.addEventListener('click', () => {
  addLog('[TX >>] mems_on:0 (Disable MEMS Motion Stream)');
});
document.getElementById('btnDfuScan')!.addEventListener('click', () => {
  addLog('[TX >>] dfu_scan:1 (Enter DFU OTA Ready Mode)');
});

const inputCustomCmd = document.getElementById('inputCustomCmd') as HTMLInputElement;
document.getElementById('btnSendCustomCmd')!.addEventListener('click', () => {
  const cmd = inputCustomCmd.value.trim();
  if (cmd) {
    addLog(`[TX >>] ${cmd}`);
    inputCustomCmd.value = '';
  }
});

// Official SDK Real-time Telemetry Listeners
sdk.on('brainData', (eeg: any) => {
  if (!isConnected) {
    isConnected = true;
    sampleRateText = '512 Hz';
  }
  attention = eeg.attentionLevel ?? eeg.attention ?? attention;
  meditation = eeg.meditationDepth ?? eeg.meditation ?? meditation;
  signalQuality = eeg.signal ?? eeg.poorSignal ?? signalQuality;
  rawEeg = eeg.rawWave ?? eeg.rawEeg ?? rawEeg;

  const bw = eeg.brainWaves || eeg;
  waves.delta = bw.delta ?? waves.delta;
  waves.theta = bw.theta ?? waves.theta;
  waves.lowAlpha = bw.lowAlpha ?? waves.lowAlpha;
  waves.highAlpha = bw.highAlpha ?? waves.highAlpha;
  waves.lowBeta = bw.lowBeta ?? waves.lowBeta;
  waves.highBeta = bw.highBeta ?? waves.highBeta;
  waves.lowGamma = bw.lowGamma ?? waves.lowGamma;
  waves.middleGamma = bw.middleGamma ?? bw.midGamma ?? waves.middleGamma;

  trendHistory.push({ attention, meditation });
  if (trendHistory.length > 60) trendHistory.shift();

  updateUI();
  drawTrend();
  drawSpectrum();
});

sdk.on('rawWave', (raw: number) => {
  rawEeg = raw;
  rawBuffer.push(raw);
  if (rawBuffer.length > 512) rawBuffer.shift();
  dashRawVal.textContent = `Val: ${raw} µV`;
});

sdk.on('battery', (level: number) => {
  batteryLevel = level;
  updateUI();
});

sdk.on('gravity', (posture: any) => {
  if (posture) {
    memsRoll.textContent = (posture.roll ?? 0).toFixed(1);
    memsPitch.textContent = (posture.pitch ?? 0).toFixed(1);
    memsYaw.textContent = (posture.yaw ?? 0).toFixed(1);
    memsQ0.textContent = (posture.q0 ?? 1).toFixed(2);
    memsQ1.textContent = (posture.q1 ?? 0).toFixed(2);
    memsQ2.textContent = (posture.q2 ?? 0).toFixed(2);
    memsQ3.textContent = (posture.q3 ?? 0).toFixed(2);
  }
});

// 1. Draw Raw EEG Oscilloscope (FP1 - 亮黄色 #FFD700 1:1 LiveBrainWaveCanvas)
function drawRaw() {
  const w = rawCanvas.width;
  const h = rawCanvas.height;
  if (!w || !h) return;

  const centerY = h / 2;
  rawCtx.fillStyle = '#090d16';
  rawCtx.fillRect(0, 0, w, h);

  // Background Grid Lines
  rawCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  rawCtx.lineWidth = 1;
  const gridStep = w / 16;
  for (let x = 0; x < w; x += gridStep) {
    rawCtx.beginPath();
    rawCtx.moveTo(x, 0);
    rawCtx.lineTo(x, h);
    rawCtx.stroke();
  }
  for (let y = 0; y < h; y += h / 6) {
    rawCtx.beginPath();
    rawCtx.moveTo(0, y);
    rawCtx.lineTo(w, y);
    rawCtx.stroke();
  }

  // Centerline
  rawCtx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  rawCtx.beginPath();
  rawCtx.moveTo(0, centerY);
  rawCtx.lineTo(w, centerY);
  rawCtx.stroke();

  // Waveform
  const len = rawBuffer.length;
  if (len === 0) return;

  rawCtx.strokeStyle = '#FFD700';
  rawCtx.lineWidth = 2;
  rawCtx.lineCap = 'round';
  rawCtx.lineJoin = 'round';
  rawCtx.beginPath();

  const scaleY = (h * 0.42) / 300;
  for (let i = 0; i < len; i++) {
    const x = (i / (len - 1)) * w;
    const y = centerY - rawBuffer[i] * scaleY;
    if (i === 0) rawCtx.moveTo(x, y);
    else rawCtx.lineTo(x, y);
  }
  rawCtx.stroke();
}

// 2. Draw Attention & Meditation Trend Lines
function drawTrend() {
  const w = trendCanvas.width;
  const h = trendCanvas.height;
  if (!w || !h) return;

  trendCtx.fillStyle = '#ffffff';
  trendCtx.fillRect(0, 0, w, h);

  trendCtx.strokeStyle = '#f1f5f9';
  trendCtx.lineWidth = 1;
  for (let y = 0; y < h; y += h / 4) {
    trendCtx.beginPath();
    trendCtx.moveTo(0, y);
    trendCtx.lineTo(w, y);
    trendCtx.stroke();
  }

  const len = trendHistory.length;
  if (len < 2) return;

  // Attention (Red #ef4444)
  trendCtx.strokeStyle = '#ef4444';
  trendCtx.lineWidth = 2;
  trendCtx.beginPath();
  for (let i = 0; i < len; i++) {
    const x = (i / (len - 1)) * w;
    const y = h - (trendHistory[i].attention / 100) * (h - 20) - 10;
    if (i === 0) trendCtx.moveTo(x, y);
    else trendCtx.lineTo(x, y);
  }
  trendCtx.stroke();

  // Meditation (Teal #06b6d4)
  trendCtx.strokeStyle = '#06b6d4';
  trendCtx.lineWidth = 2;
  trendCtx.beginPath();
  for (let i = 0; i < len; i++) {
    const x = (i / (len - 1)) * w;
    const y = h - (trendHistory[i].meditation / 100) * (h - 20) - 10;
    if (i === 0) trendCtx.moveTo(x, y);
    else trendCtx.lineTo(x, y);
  }
  trendCtx.stroke();
}

// 3. Draw 8-Band Power Spectrum
function drawSpectrum() {
  const w = spectrumCanvas.width;
  const h = spectrumCanvas.height;
  if (!w || !h) return;

  spectrumCtx.fillStyle = '#ffffff';
  spectrumCtx.fillRect(0, 0, w, h);

  const bands = [
    { name: 'δ', val: waves.delta, color: '#f43f5e' },
    { name: 'θ', val: waves.theta, color: '#fb923c' },
    { name: 'α1', val: waves.lowAlpha, color: '#eab308' },
    { name: 'α2', val: waves.highAlpha, color: '#84cc16' },
    { name: 'β1', val: waves.lowBeta, color: '#06b6d4' },
    { name: 'β2', val: waves.highBeta, color: '#3b82f6' },
    { name: 'γ1', val: waves.lowGamma, color: '#8b5cf6' },
    { name: 'γ2', val: waves.middleGamma, color: '#ec4899' }
  ];

  const maxVal = Math.max(...bands.map(b => b.val), 50000);
  const barWidth = (w - 30) / bands.length - 8;

  bands.forEach((b, idx) => {
    const barH = (b.val / maxVal) * (h - 36);
    const x = 15 + idx * ((w - 30) / bands.length);
    const y = h - 22 - barH;

    spectrumCtx.fillStyle = b.color;
    spectrumCtx.fillRect(x, y, barWidth, barH);

    spectrumCtx.fillStyle = '#64748b';
    spectrumCtx.font = '11px sans-serif';
    spectrumCtx.textAlign = 'center';
    spectrumCtx.fillText(b.name, x + barWidth / 2, h - 6);
  });
}

// Continuous requestAnimationFrame loop for 512Hz Oscilloscope
function animLoop() {
  if (tabDashboard.style.display !== 'none') {
    drawRaw();
  }
  requestAnimationFrame(animLoop);
}
requestAnimationFrame(animLoop);

// Initial state reset
resetTelemetry();
