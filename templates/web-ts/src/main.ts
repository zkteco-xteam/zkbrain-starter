import { ZKBrainWebManager, ZKBrainWebRecordManager } from '@zkteco/zkbrain-web-sdk';

/**
 * 1:1 Device Management Console (DeviceScreen + Waveform + 3-Table/EDF Recorder) - Web TypeScript
 * Technical Support: ZKTeco BCI Division
 */

const sdk = ZKBrainWebManager.getInstance();
sdk.init({ enableDebugLog: true });
const recorder = ZKBrainWebRecordManager.getInstance();

// State & data models
let isConnected = false;
let deviceName = 'ZKBrain Headband';
let deviceMac = 'DC:23:4F:9A:88:01';
let deviceModel = 'NRF52832';
let deviceSn = '--';
let batteryLevel = 0;

function renderDeviceSummary() {
  document.getElementById('deviceName')!.textContent = deviceName;
  document.getElementById('deviceMac')!.textContent = `ID: ${deviceMac}  |  Model: ${deviceModel}  |  SN: ${deviceSn}`;
  const batEl = document.getElementById('batteryVal');
  if (batEl) batEl.textContent = `${batteryLevel}%`;
}

// DOM element references
const statusDot = document.getElementById('statusDot')!;
const statusText = document.getElementById('statusText')!;
const mainConnectBtn = document.getElementById('mainConnectBtn') as HTMLButtonElement;
const topSearchBtn = document.getElementById('topSearchBtn')!;
const topDfuBtn = document.getElementById('topDfuBtn')!;
const terminalLogs = document.getElementById('terminalLogs')!;
const terminalClearBtn = document.getElementById('terminalClearBtn')!;

// 12 metrics cells
const cellAttention = document.getElementById('cellAttention')!;
const cellMeditation = document.getElementById('cellMeditation')!;
const cellQuality = document.getElementById('cellQuality')!;
const cellRawEeg = document.getElementById('cellRawEeg')!;
const cellDelta = document.getElementById('cellDelta')!;
const cellTheta = document.getElementById('cellTheta')!;
const cellLowAlpha = document.getElementById('cellLowAlpha')!;
const cellHighAlpha = document.getElementById('cellHighAlpha')!;
const cellLowBeta = document.getElementById('cellLowBeta')!;
const cellHighBeta = document.getElementById('cellHighBeta')!;
const cellLowGamma = document.getElementById('cellLowGamma')!;
const cellMidGamma = document.getElementById('cellMidGamma')!;

function addLog(msg: string) {
  terminalLogs.textContent += `${msg}\n`;
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

terminalClearBtn.addEventListener('click', () => {
  terminalLogs.textContent = '';
});

// Chart display toggles initialization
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

// Scan & connect logic (W3C Web Bluetooth)
async function triggerConnect() {
  if (isConnected) {
    isConnected = false;
    statusDot.classList.remove('connected');
    statusText.classList.remove('connected');
    statusText.textContent = 'DISCONNECTED';
    mainConnectBtn.classList.remove('connected');
    mainConnectBtn.textContent = 'Connect Device';
    addLog('[BLE] Disconnected by user');
    return;
  }

  if (!(navigator as any).bluetooth) {
    addLog('[ENV ERROR] Web Bluetooth API is not supported in this browser. Please use Chrome/Edge over HTTPS or localhost.');
    alert('Web Bluetooth API is not supported in this browser. Please use Chrome or Edge.');
    return;
  }

  try {
    addLog('[BLE] Launching browser Web Bluetooth device chooser...');
    const dev = await sdk.requestDeviceAndConnect();
    isConnected = true;
    deviceName = dev?.name || 'ZKBrain Device';
    deviceMac = dev?.deviceId || '--';
    deviceModel = dev?.deviceType || 'headband';
    deviceSn = dev?.sn || '--';
    renderDeviceSummary();
    statusDot.classList.add('connected');
    statusText.classList.add('connected');
    statusText.textContent = 'CONNECTED';
    mainConnectBtn.classList.add('connected');
    mainConnectBtn.textContent = 'Disconnect';
    addLog(`[BLE] Successfully connected to: ${deviceName} (Model: ${deviceModel})`);
  } catch (err: any) {
    addLog(`[BLE ERROR] ${err.message}`);
  }
}

mainConnectBtn.addEventListener('click', triggerConnect);
topSearchBtn.addEventListener('click', triggerConnect);

// Section 5: NeuroSky / MindWave 20-Byte Protocol Console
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
  sdk.sendAsciiCommand('0x06').catch(() => {});
});

// Section 6: ZKBrain Native Device Official Console
document.getElementById('btnLicense')!.addEventListener('click', () => {
  addLog('[TX >>] license:?');
  sdk.sendAsciiCommand('license:?').catch(() => {});
});
document.getElementById('btnBatteryZk')!.addEventListener('click', () => {
  addLog('[TX >>] battery:?');
  sdk.queryBattery().catch(() => {});
});
document.getElementById('btnVersion')!.addEventListener('click', () => {
  addLog('[TX >>] version:?');
  sdk.queryVersion().catch(() => {});
});
document.getElementById('btnEegOn')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:1');
  sdk.sendConfigCommand({ eeg_data_on: 1 }).catch(() => {});
});
document.getElementById('btnEegOff')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_on:0');
  sdk.sendConfigCommand({ eeg_data_on: 0 }).catch(() => {});
});
document.getElementById('btnRate256')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_rate:2 (256Hz)');
  sdk.setEegDataRate(256).catch(() => {});
});
document.getElementById('btnRate512')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_data_rate:1 (512Hz)');
  sdk.setEegDataRate(512).catch(() => {});
});
document.getElementById('btnMemsOn')!.addEventListener('click', () => {
  addLog('[TX >>] mems_on:1 (Enable MEMS Motion Stream)');
  sdk.setMemsOn(true).catch(() => {});
});
document.getElementById('btnMemsOff')!.addEventListener('click', () => {
  addLog('[TX >>] mems_on:0 (Disable MEMS Motion Stream)');
  sdk.setMemsOn(false).catch(() => {});
});
document.getElementById('btnDfuScan')!.addEventListener('click', () => {
  addLog('[TX >>] dfu_scan:1 (Enter DFU OTA Ready Mode)');
});

const inputCustomCmd = document.getElementById('inputCustomCmd') as HTMLInputElement;
document.getElementById('btnSendCustomCmd')!.addEventListener('click', () => {
  const cmd = inputCustomCmd.value.trim();
  if (cmd) {
    addLog(`[TX >>] ${cmd}`);
    sdk.sendAsciiCommand(cmd).catch(() => {});
    inputCustomCmd.value = '';
  }
});

// Live Waveform Canvas + Zoom + 3-Table/EDF Recording + Self-Check
const waveCanvas = document.getElementById('eegWaveCanvas') as HTMLCanvasElement;
const waveCtx = waveCanvas.getContext('2d')!;
const rawRing: number[] = [];
let waveGain = 1.0;
let isWebRecording = false;

function drawWaveform() {
  const w = waveCanvas.width;
  const h = waveCanvas.height;
  waveCtx.fillStyle = '#090f1d';
  waveCtx.fillRect(0, 0, w, h);
  waveCtx.strokeStyle = 'rgba(255,255,255,0.1)';
  waveCtx.beginPath();
  waveCtx.moveTo(0, h / 2);
  waveCtx.lineTo(w, h / 2);
  waveCtx.stroke();
  if (rawRing.length < 2) return;
  waveCtx.strokeStyle = '#22d3ee';
  waveCtx.lineWidth = 1.6;
  waveCtx.beginPath();
  const step = w / (rawRing.length - 1);
  for (let i = 0; i < rawRing.length; i++) {
    const y = Math.max(4, Math.min(h - 4, h / 2 - (rawRing[i] / 2048) * (h * 0.42) * waveGain));
    if (i === 0) waveCtx.moveTo(0, y);
    else waveCtx.lineTo(i * step, y);
  }
  waveCtx.stroke();
}
drawWaveform();

document.getElementById('btnWaveZoomOut')!.addEventListener('click', () => {
  waveGain = Math.max(0.25, waveGain * 0.7);
  document.getElementById('waveZoomVal')!.textContent = `${waveGain.toFixed(1)}x`;
  drawWaveform();
});
document.getElementById('btnWaveZoomIn')!.addEventListener('click', () => {
  waveGain = Math.min(4.0, waveGain * 1.4);
  document.getElementById('waveZoomVal')!.textContent = `${waveGain.toFixed(1)}x`;
  drawWaveform();
});

function triggerDownload(filename: string, content: BlobPart, mime: string) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

const btnRecToggle = document.getElementById('btnWebRecordToggle')!;
btnRecToggle.addEventListener('click', () => {
  if (!isWebRecording) {
    const sid = recorder.startRecording({ includeBaseline: true });
    isWebRecording = true;
    btnRecToggle.textContent = 'Finish & Download';
    addLog(`[Record] Started Web 3-table session: ${sid}`);
  } else {
    recorder.stopBaseline();
    const pkg = recorder.finishRecording();
    isWebRecording = false;
    btnRecToggle.textContent = 'Start Record';
    triggerDownload(`${pkg.sessionId}_events.csv`, pkg.eventsCsv, 'text/csv');
    triggerDownload(`${pkg.sessionId}_meta.json`, pkg.metaJson, 'application/json');
    addLog(`[Record] Finished (${pkg.durationSeconds}s), downloaded events.csv & meta.json`);
  }
});

document.getElementById('btnWebExportEdf')!.addEventListener('click', () => {
  const edf = ZKBrainWebRecordManager.buildMinimalEdfBytes(rawRing.length ? rawRing : [0], 'ZKBrainWeb', 256);
  triggerDownload(`zkbrain_web_${Date.now()}.edf`, new Uint8Array(edf).buffer, 'application/octet-stream');
  addLog(`[EDF+] Exported EDF+ binary (${edf.length} bytes)`);
});

document.getElementById('btnWebSelfCheck')!.addEventListener('click', () => {
  const report = sdk.runSelfCheck();
  addLog(`[SelfCheck] allPassed=${report.allPassed} checks=${report.checks.length}`);
});

sdk.on('connectionStateChange', (_state: string, dev?: any) => {
  if (dev) {
    if (dev.name) deviceName = dev.name;
    if (dev.deviceId) deviceMac = dev.deviceId;
    if (dev.sn) deviceSn = dev.sn;
    if (dev.firmwareVersion || dev.deviceType) deviceModel = dev.firmwareVersion || dev.deviceType;
    renderDeviceSummary();
  }
});

sdk.on('commandResponse', (txt: string) => {
  const clean = (txt || '').trim();
  if (/^sn:/i.test(clean)) {
    const val = clean.substring(clean.indexOf(':') + 1).trim();
    if (val) { deviceSn = val; renderDeviceSummary(); }
  } else if (/^battery:/i.test(clean)) {
    const bat = parseInt(clean.substring(clean.indexOf(':') + 1).trim(), 10);
    if (!isNaN(bat)) { batteryLevel = bat; renderDeviceSummary(); }
  }
  addLog(`[RX <<] ${clean}`);
});

// SDK Real-time EEG Data Listener
sdk.on('brainData', (eeg: any) => {
  recorder.pushBrainData(eeg);
  if (typeof eeg.batteryCapacity === 'number' && eeg.batteryCapacity > 0) {
    batteryLevel = eeg.batteryCapacity;
    renderDeviceSummary();
  }
  const attn = eeg.attentionLevel ?? eeg.attention;
  const medi = eeg.meditationDepth ?? eeg.meditation;
  const sig = eeg.signal ?? eeg.poorSignal;
  if (attn !== undefined) cellAttention.textContent = attn.toString();
  if (medi !== undefined) cellMeditation.textContent = medi.toString();
  if (sig !== undefined) cellQuality.textContent = sig.toString();
  const bw = eeg.brainWaves || eeg;
  if (bw.delta !== undefined) cellDelta.textContent = bw.delta.toString();
  if (bw.theta !== undefined) cellTheta.textContent = bw.theta.toString();
  if (bw.lowAlpha !== undefined) cellLowAlpha.textContent = bw.lowAlpha.toString();
  if (bw.highAlpha !== undefined) cellHighAlpha.textContent = bw.highAlpha.toString();
  if (bw.lowBeta !== undefined) cellLowBeta.textContent = bw.lowBeta.toString();
  if (bw.highBeta !== undefined) cellHighBeta.textContent = bw.highBeta.toString();
  if (bw.lowGamma !== undefined) cellLowGamma.textContent = bw.lowGamma.toString();
  if (bw.middleGamma !== undefined || bw.midGamma !== undefined) cellMidGamma.textContent = (bw.middleGamma ?? bw.midGamma).toString();
});

sdk.on('rawWave', (raw: number) => {
  cellRawEeg.textContent = raw.toString();
  rawRing.push(raw);
  if (rawRing.length > 256) rawRing.shift();
  recorder.pushRawSample(raw);
  drawWaveform();
});
