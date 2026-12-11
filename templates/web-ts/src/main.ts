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
const memsEulerEl = document.getElementById('memsEuler')!;
const memsQuatEl = document.getElementById('memsQuat')!;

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
interface ChartMetricMeta {
  key: string;
  color: string;
  maxPoints: number;
  fixedMin?: number;
  fixedMax?: number;
}

const CHART_METRICS: ChartMetricMeta[] = [
  { key: 'chartRawEeg', color: '#22d3ee', maxPoints: 256, fixedMin: -2048, fixedMax: 2048 },
  { key: 'chartSignalQuality', color: '#f97316', maxPoints: 60, fixedMin: 0, fixedMax: 200 },
  { key: 'chartAttention', color: '#ef4444', maxPoints: 60, fixedMin: 0, fixedMax: 100 },
  { key: 'chartMeditation', color: '#22c55e', maxPoints: 60, fixedMin: 0, fixedMax: 100 },
  { key: 'chartDelta', color: '#3b82f6', maxPoints: 60 },
  { key: 'chartTheta', color: '#8b5cf6', maxPoints: 60 },
  { key: 'chartLowAlpha', color: '#14b8a6', maxPoints: 60 },
  { key: 'chartHighAlpha', color: '#06b6d4', maxPoints: 60 },
  { key: 'chartLowBeta', color: '#eab308', maxPoints: 60 },
  { key: 'chartHighBeta', color: '#f59e0b', maxPoints: 60 },
  { key: 'chartLowGamma', color: '#ec4899', maxPoints: 60 },
  { key: 'chartMidGamma', color: '#a855f7', maxPoints: 60 }
];

const chartEnabled: Record<string, boolean> = {};
const metricBuffers: Record<string, number[]> = {};
CHART_METRICS.forEach((m) => {
  chartEnabled[m.key] = true;
  metricBuffers[m.key] = [];
});

const chartChipsContainer = document.getElementById('chartChipsContainer')!;
const chartChipButtons: Array<{ btn: HTMLButtonElement; key: string }> = [];

const tabConsoleBtn = document.getElementById('tabConsoleBtn') as HTMLButtonElement;
const tabChartsBtn = document.getElementById('tabChartsBtn') as HTMLButtonElement;
const consoleView = document.getElementById('consoleView')!;
const chartsView = document.getElementById('chartsView')!;
const chartsGrid = document.getElementById('chartsGrid')!;
const chartsEmpty = document.getElementById('chartsEmpty')!;
let activeTab: 'console' | 'charts' = 'console';
const chartCanvases: Record<string, { canvas: HTMLCanvasElement; metaEl: HTMLElement; titleEl: HTMLElement }> = {};

function pushMetricSample(key: string, val: number, maxPoints = 60) {
  const buf = metricBuffers[key];
  if (!buf) return;
  buf.push(val);
  if (buf.length > maxPoints) buf.shift();
}

function drawSingleChart(meta: ChartMetricMeta) {
  const entry = chartCanvases[meta.key];
  if (!entry) return;
  const { canvas, metaEl } = entry;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const data = meta.key === 'chartRawEeg' ? rawRing : (metricBuffers[meta.key] || []);
  const latest = data.length > 0 ? data[data.length - 1] : 0;
  metaEl.textContent = `${t('chartsLatestLabel')}: ${latest} | ${data.length} ${t('chartsSamplesLabel')}`;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#090f1d';
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal grid lines
  ctx.strokeStyle = 'rgba(148,163,184,0.16)';
  ctx.lineWidth = 1;
  for (let g = 1; g <= 3; g++) {
    const gy = (h / 4) * g;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  if (data.length < 2) return;

  let minV = meta.fixedMin;
  let maxV = meta.fixedMax;
  if (minV === undefined || maxV === undefined) {
    minV = 0;
    maxV = Math.max(10, ...data);
  }
  const span = Math.max(1, maxV - minV);

  ctx.strokeStyle = meta.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const step = w / Math.max(1, data.length - 1);
  for (let i = 0; i < data.length; i++) {
    const norm = (data[i] - minV) / span;
    const y = Math.max(6, Math.min(h - 6, h - 6 - norm * (h - 12)));
    if (i === 0) ctx.moveTo(0, y);
    else ctx.lineTo(i * step, y);
  }
  ctx.stroke();
}

function rebuildChartsGrid() {
  chartsGrid.innerHTML = '';
  Object.keys(chartCanvases).forEach((k) => delete chartCanvases[k]);

  const enabledMetrics = CHART_METRICS.filter((m) => chartEnabled[m.key]);
  if (enabledMetrics.length === 0) {
    chartsEmpty.style.display = 'block';
    return;
  }
  chartsEmpty.style.display = 'none';

  enabledMetrics.forEach((meta) => {
    const card = document.createElement('div');
    card.className = 'chart-card';

    const head = document.createElement('div');
    head.className = 'chart-card-head';

    const titleEl = document.createElement('div');
    titleEl.className = 'chart-card-title';
    const dot = document.createElement('span');
    dot.className = 'chart-color-dot';
    dot.style.backgroundColor = meta.color;
    const labelSpan = document.createElement('span');
    labelSpan.textContent = t(meta.key);
    titleEl.appendChild(dot);
    titleEl.appendChild(labelSpan);

    const metaEl = document.createElement('div');
    metaEl.className = 'chart-card-meta';

    head.appendChild(titleEl);
    head.appendChild(metaEl);

    const canvas = document.createElement('canvas');
    canvas.className = 'chart-card-canvas';
    canvas.width = 400;
    canvas.height = 130;

    card.appendChild(head);
    card.appendChild(canvas);
    chartsGrid.appendChild(card);

    chartCanvases[meta.key] = { canvas, metaEl, titleEl: labelSpan };
    drawSingleChart(meta);
  });
}

function redrawAllCharts() {
  if (activeTab !== 'charts') return;
  CHART_METRICS.forEach((m) => {
    if (chartEnabled[m.key]) drawSingleChart(m);
  });
}

function switchTab(tab: 'console' | 'charts') {
  activeTab = tab;
  tabConsoleBtn.classList.toggle('active', tab === 'console');
  tabChartsBtn.classList.toggle('active', tab === 'charts');
  consoleView.style.display = tab === 'console' ? 'block' : 'none';
  chartsView.style.display = tab === 'charts' ? 'block' : 'none';
  if (tab === 'charts') {
    rebuildChartsGrid();
  }
}

tabConsoleBtn.addEventListener('click', () => switchTab('console'));
tabChartsBtn.addEventListener('click', () => switchTab('charts'));

CHART_METRICS.forEach(({ key }) => {
  const btn = document.createElement('button');
  btn.className = 'chart-chip-btn active';
  btn.textContent = t(key);
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    const isOn = btn.classList.contains('active');
    chartEnabled[key] = isOn;
    const stateText = isOn ? t('stateOn') : t('stateOff');
    addLog(t('logChartToggle', { name: t(key), state: stateText }));
    if (activeTab === 'charts') {
      rebuildChartsGrid();
    }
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
  CHART_METRICS.forEach((m) => {
    const entry = chartCanvases[m.key];
    if (entry) {
      entry.titleEl.textContent = t(m.key);
      drawSingleChart(m);
    }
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
    try {
      await sdk.disconnect();
    } catch {
      // ignore disconnect errors
    }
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
  sdk.enableRawWave(true).catch(() => {});
  setTimeout(() => { sdk.enableBandPower(true).catch(() => {}); }, 120);
});
document.getElementById('btnStopXmw')!.addEventListener('click', () => {
  addLog(t('logXmwStop'));
  sdk.enableRawWave(false).catch(() => {});
  setTimeout(() => { sdk.enableBandPower(false).catch(() => {}); }, 120);
});
document.getElementById('btn50Hz')!.addEventListener('click', () => {
  addLog(t('logXmw50Hz'));
  sdk.setNotchFilter(50).catch(() => {});
});
document.getElementById('btn60Hz')!.addEventListener('click', () => {
  addLog(t('logXmw60Hz'));
  sdk.setNotchFilter(60).catch(() => {});
});
// Section 6: ZKBrain Native Device Official Console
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
sdk.on('connectionStateChange', (state: string) => {
  if (state === 'DISCONNECTED' && isConnected) {
    isConnected = false;
    statusDot.classList.remove('connected');
    statusText.classList.remove('connected');
    mainConnectBtn.classList.remove('connected');
    refreshDynamicUi();
  }
});

sdk.on('brainData', (eeg: any) => {
  recorder.pushBrainData(eeg);
  if (typeof eeg.batteryCapacity === 'number' && eeg.batteryCapacity > 0) {
    batteryLevel = eeg.batteryCapacity;
    renderDeviceSummary();
  }
  const attn = eeg.attentionLevel ?? eeg.attention;
  const medi = eeg.meditationDepth ?? eeg.meditation;
  const sig = eeg.signal ?? eeg.poorSignal;
  if (attn !== undefined) {
    cellAttention.textContent = attn.toString();
    pushMetricSample('chartAttention', Number(attn) || 0);
  }
  if (medi !== undefined) {
    cellMeditation.textContent = medi.toString();
    pushMetricSample('chartMeditation', Number(medi) || 0);
  }
  if (sig !== undefined) {
    cellQuality.textContent = sig.toString();
    pushMetricSample('chartSignalQuality', Number(sig) || 0);
  }
  const bw = eeg.brainWaves || eeg;
  if (bw.delta !== undefined) {
    cellDelta.textContent = bw.delta.toString();
    pushMetricSample('chartDelta', Number(bw.delta) || 0);
  }
  if (bw.theta !== undefined) {
    cellTheta.textContent = bw.theta.toString();
    pushMetricSample('chartTheta', Number(bw.theta) || 0);
  }
  if (bw.lowAlpha !== undefined) {
    cellLowAlpha.textContent = bw.lowAlpha.toString();
    pushMetricSample('chartLowAlpha', Number(bw.lowAlpha) || 0);
  }
  if (bw.highAlpha !== undefined) {
    cellHighAlpha.textContent = bw.highAlpha.toString();
    pushMetricSample('chartHighAlpha', Number(bw.highAlpha) || 0);
  }
  if (bw.lowBeta !== undefined) {
    cellLowBeta.textContent = bw.lowBeta.toString();
    pushMetricSample('chartLowBeta', Number(bw.lowBeta) || 0);
  }
  if (bw.highBeta !== undefined) {
    cellHighBeta.textContent = bw.highBeta.toString();
    pushMetricSample('chartHighBeta', Number(bw.highBeta) || 0);
  }
  if (bw.lowGamma !== undefined) {
    cellLowGamma.textContent = bw.lowGamma.toString();
    pushMetricSample('chartLowGamma', Number(bw.lowGamma) || 0);
  }
  if (bw.middleGamma !== undefined || bw.midGamma !== undefined) {
    const mg = bw.middleGamma ?? bw.midGamma;
    cellMidGamma.textContent = mg.toString();
    pushMetricSample('chartMidGamma', Number(mg) || 0);
  }
  redrawAllCharts();
});

sdk.on('rawWave', (raw: number) => {
  cellRawEeg.textContent = raw.toString();
  rawRing.push(raw);
  if (rawRing.length > 256) rawRing.shift();
  recorder.pushRawSample(raw);
  drawWaveform();
  if (activeTab === 'charts' && chartEnabled['chartRawEeg']) {
    drawSingleChart(CHART_METRICS[0]);
  }
});

sdk.on('gravity', (g: { x: number; y: number; z: number }) => {
  memsEulerEl.textContent = `Euler:  Roll: ${g.y.toFixed(1)}°   Pitch: ${g.x.toFixed(1)}°   Yaw: ${g.z.toFixed(1)}°`;
});

sdk.on('quaternion', (q: { q0: number; q1: number; q2: number; q3: number }) => {
  memsQuatEl.textContent = `Quat:   Q0: ${q.q0.toFixed(3)}  Q1: ${q.q1.toFixed(3)}  Q2: ${q.q2.toFixed(3)}  Q3: ${q.q3.toFixed(3)}`;
});
