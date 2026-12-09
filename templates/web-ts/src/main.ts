import { ZKBrainWebManager, ZKBrainWebRecordManager } from '@zkteco/zkbrain-web-sdk';
import { applyI18nToDom, onLangChange, t, toggleLang } from './i18n';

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

// DOM element references
const statusDot = document.getElementById('statusDot')!;
const statusText = document.getElementById('statusText')!;
const mainConnectBtn = document.getElementById('mainConnectBtn') as HTMLButtonElement;
const topSearchBtn = document.getElementById('topSearchBtn')!;
const topDfuBtn = document.getElementById('topDfuBtn')!;
const langToggleBtn = document.getElementById('btn-lang-toggle')!;
const terminalLogs = document.getElementById('terminalLogs')!;
const terminalClearBtn = document.getElementById('terminalClearBtn')!;
const btnRecToggle = document.getElementById('btnWebRecordToggle')!;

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

function renderDeviceSummary() {
  document.getElementById('deviceName')!.textContent = deviceName;
  document.getElementById('deviceMac')!.textContent = t('deviceSummary', {
    mac: deviceMac,
    model: deviceModel,
    sn: deviceSn
  });
  const modelChip = document.getElementById('deviceModelChip');
  if (modelChip) modelChip.textContent = t('chipModel', { model: deviceModel });
  const tableMacHeader = document.getElementById('tableMacHeader');
  if (tableMacHeader) tableMacHeader.textContent = t('tableMacHeader', { mac: deviceMac });
  const batEl = document.getElementById('batteryVal');
  if (batEl) batEl.textContent = `${batteryLevel}%`;
}

function addLog(msg: string) {
  terminalLogs.textContent += `${msg}\n`;
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

terminalClearBtn.addEventListener('click', () => {
  terminalLogs.textContent = '';
});

// Chart display toggles initialization
const chartItemKeys = [
  'chartRawEeg', 'chartSignalQuality', 'chartAttention', 'chartMeditation',
  'chartDelta', 'chartTheta', 'chartLowAlpha', 'chartHighAlpha',
  'chartLowBeta', 'chartHighBeta', 'chartLowGamma', 'chartMidGamma'
];
const chartChipsContainer = document.getElementById('chartChipsContainer')!;
const chartChipButtons: Array<{ btn: HTMLButtonElement; key: string }> = [];

chartItemKeys.forEach((key) => {
  const btn = document.createElement('button');
  btn.className = 'chart-chip-btn active';
  btn.textContent = t(key);
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    const stateText = btn.classList.contains('active') ? t('stateOn') : t('stateOff');
    addLog(t('logChartToggle', { name: t(key), state: stateText }));
  });
  chartChipsContainer.appendChild(btn);
  chartChipButtons.push({ btn, key });
});

let isWebRecording = false;

function refreshDynamicUi() {
  renderDeviceSummary();
  statusText.textContent = isConnected ? t('statusConnected') : t('statusDisconnected');
  mainConnectBtn.textContent = isConnected ? t('btnDisconnect') : t('btnConnectDevice');
  btnRecToggle.textContent = isWebRecording ? t('btnFinishDownload') : t('btnStartRecord');
  chartChipButtons.forEach(({ btn, key }) => {
    btn.textContent = t(key);
  });
}

langToggleBtn.addEventListener('click', () => {
  toggleLang();
  addLog(t('logLangSwitched'));
});

onLangChange(() => {
  refreshDynamicUi();
});

// Initialize i18n on startup
applyI18nToDom();
refreshDynamicUi();
addLog(t('terminalReady'));

// Channel settings
const chkFp1 = document.getElementById('chkFp1') as HTMLInputElement;
chkFp1.addEventListener('change', () => {
  addLog(t('logChannelFp1', { state: chkFp1.checked ? t('stateOn') : t('stateOff') }));
});

// Top bar actions
topDfuBtn.addEventListener('click', () => {
  addLog(t('logDfuCheck'));
  alert(t('alertDfuCheck'));
});

// Scan & connect logic (W3C Web Bluetooth)
async function triggerConnect() {
  if (isConnected) {
    isConnected = false;
    statusDot.classList.remove('connected');
    statusText.classList.remove('connected');
    mainConnectBtn.classList.remove('connected');
    refreshDynamicUi();
    addLog(t('logDisconnectedUser'));
    return;
  }

  if (!(navigator as any).bluetooth) {
    addLog(t('logEnvNoBle'));
    alert(t('alertEnvNoBle'));
    return;
  }

  try {
    addLog(t('logBleChoosing'));
    const dev = await sdk.requestDeviceAndConnect();
    isConnected = true;
    deviceName = dev?.name || 'ZKBrain Device';
    deviceMac = dev?.deviceId || '--';
    deviceModel = dev?.deviceType || 'headband';
    deviceSn = dev?.sn || '--';
    statusDot.classList.add('connected');
    statusText.classList.add('connected');
    mainConnectBtn.classList.add('connected');
    refreshDynamicUi();
    addLog(t('logBleConnected', { name: deviceName, model: deviceModel }));
  } catch (err: any) {
    addLog(t('logBleError', { msg: err.message }));
  }
}

mainConnectBtn.addEventListener('click', triggerConnect);
topSearchBtn.addEventListener('click', triggerConnect);

// Section 5: NeuroSky / MindWave 20-Byte Protocol Console
document.getElementById('btnIgnition')!.addEventListener('click', () => {
  addLog(t('logXmwIgnition'));
});
document.getElementById('btnStopXmw')!.addEventListener('click', () => {
  addLog(t('logXmwStop'));
});
document.getElementById('btn50Hz')!.addEventListener('click', () => {
  addLog(t('logXmw50Hz'));
});
document.getElementById('btn60Hz')!.addEventListener('click', () => {
  addLog(t('logXmw60Hz'));
});
document.getElementById('btnBatterySky')!.addEventListener('click', () => {
  addLog(t('logXmwBattery'));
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
document.getElementById('btnBandOn')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_band_on:1');
  sdk.sendConfigCommand({ eeg_band_on: 1 }).catch(() => {});
});
document.getElementById('btnBandOff')!.addEventListener('click', () => {
  addLog('[TX >>] eeg_band_on:0');
  sdk.sendConfigCommand({ eeg_band_on: 0 }).catch(() => {});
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
  addLog(t('logMemsOn'));
  sdk.setMemsOn(true).catch(() => {});
});
document.getElementById('btnMemsOff')!.addEventListener('click', () => {
  addLog(t('logMemsOff'));
  sdk.setMemsOn(false).catch(() => {});
});
document.getElementById('btnDfuScan')!.addEventListener('click', () => {
  addLog(t('logDfuScan'));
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

btnRecToggle.addEventListener('click', () => {
  if (!isWebRecording) {
    const sid = recorder.startRecording({ includeBaseline: true });
    isWebRecording = true;
    refreshDynamicUi();
    addLog(t('logRecordStart', { sid }));
  } else {
    recorder.stopBaseline();
    const pkg = recorder.finishRecording();
    isWebRecording = false;
    refreshDynamicUi();
    triggerDownload(`${pkg.sessionId}_events.csv`, pkg.eventsCsv, 'text/csv');
    triggerDownload(`${pkg.sessionId}_meta.json`, pkg.metaJson, 'application/json');
    addLog(t('logRecordFinish', { sec: pkg.durationSeconds }));
  }
});

document.getElementById('btnWebExportEdf')!.addEventListener('click', () => {
  const edf = ZKBrainWebRecordManager.buildMinimalEdfBytes(rawRing.length ? rawRing : [0], 'ZKBrainWeb', 256);
  triggerDownload(`zkbrain_web_${Date.now()}.edf`, new Uint8Array(edf).buffer, 'application/octet-stream');
  addLog(t('logExportEdf', { bytes: edf.length }));
});

document.getElementById('btnWebSelfCheck')!.addEventListener('click', () => {
  const report = sdk.runSelfCheck();
  addLog(t('logSelfCheck', { passed: String(report.allPassed), count: report.checks.length }));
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
