// i18n helper (loaded via i18n.js -> window.ZKBrainI18n)
const i18n = window.ZKBrainI18n;
function t(key, params) {
  return i18n ? i18n.t(key, params) : key;
}

// State & logic
let isConnected = false;
let activeBleDevice = null;
let activeGattServer = null;
let activeRxChar = null;
let exactWriteBound = false;
let currentBattery = 0;
let currentDeviceName = 'ZKBrain Headband PRO';
let currentDeviceMac = 'DC:23:4F:9A:88:01';
let currentDeviceSn = '--';
let currentDeviceModel = 'NRF52832';
let asciiRxBuf = '';

const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const mainConnectBtn = document.getElementById('mainConnectBtn');
const topSearchBtn = document.getElementById('topSearchBtn');
const topDfuBtn = document.getElementById('topDfuBtn');
const langToggleBtn = document.getElementById('btn-lang-toggle');
const scanModal = document.getElementById('scanModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const terminalLogs = document.getElementById('terminalLogs');
const terminalClearBtn = document.getElementById('terminalClearBtn');
const btnRescan = document.getElementById('btnRescan');

// 12 metrics DOM elements
const cellAttention = document.getElementById('cellAttention');
const cellMeditation = document.getElementById('cellMeditation');
const cellQuality = document.getElementById('cellQuality');
const cellRawEeg = document.getElementById('cellRawEeg');
const cellDelta = document.getElementById('cellDelta');
const cellTheta = document.getElementById('cellTheta');
const cellLowAlpha = document.getElementById('cellLowAlpha');
const cellHighAlpha = document.getElementById('cellHighAlpha');
const cellLowBeta = document.getElementById('cellLowBeta');
const cellHighBeta = document.getElementById('cellHighBeta');
const cellLowGamma = document.getElementById('cellLowGamma');
const cellMidGamma = document.getElementById('cellMidGamma');

function addLog(msg) {
  terminalLogs.textContent += `${msg}\n`;
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

terminalClearBtn.addEventListener('click', () => {
  terminalLogs.textContent = '';
});

/**
 * Constructs standard 20-byte NeuroSky XMW command packet
 */
function makeXmwPacket(opCode) {
  const pkt = new Uint8Array(20);
  pkt[0] = 0x77;
  pkt[1] = 0x01;
  pkt[2] = opCode;
  let sum = 0;
  for (let i = 1; i < 19; i++) {
    sum += pkt[i];
  }
  pkt[19] = (sum ^ 0xff) & 0xff;
  return pkt;
}

/**
 * TGAM / ThinkGear binary streaming parser state machine
 */
class TgamStreamParser {
  constructor() {
    this.buffer = [];
  }

  pushBytes(uint8Array) {
    for (let i = 0; i < uint8Array.length; i++) {
      this.buffer.push(uint8Array[i]);
    }
    this.processBuffer();
  }

  processBuffer() {
    while (this.buffer.length >= 4) {
      // Look for sync bytes 0xAA, 0xAA
      if (this.buffer[0] !== 0xaa || this.buffer[1] !== 0xaa) {
        this.buffer.shift();
        continue;
      }

      const pLength = this.buffer[2];
      if (pLength === 0xaa) {
        // Sync byte repeated
        this.buffer.shift();
        continue;
      }

      if (pLength > 169) {
        // Invalid payload length according to TGAM spec
        this.buffer.shift();
        continue;
      }

      const totalPacketLen = 3 + pLength + 1; // 2 sync + 1 len + payload + 1 checksum
      if (this.buffer.length < totalPacketLen) {
        // Incomplete packet, wait for more bytes
        break;
      }

      // Verify checksum
      let sum = 0;
      for (let i = 0; i < pLength; i++) {
        sum += this.buffer[3 + i];
      }
      const expectedChecksum = (~sum) & 0xff;
      const actualChecksum = this.buffer[3 + pLength];

      if (expectedChecksum === actualChecksum) {
        const payload = this.buffer.slice(3, 3 + pLength);
        this.parsePayload(payload);
        this.buffer.splice(0, totalPacketLen);
      } else {
        // Checksum failed, advance by one
        this.buffer.shift();
      }
    }
  }

  parsePayload(payload) {
    let idx = 0;
    while (idx < payload.length) {
      const code = payload[idx++];
      if (code === 0x02) {
        // Poor Signal (Quality)
        const quality = payload[idx++];
        if (cellQuality) cellQuality.textContent = quality.toString();
        if (typeof pushChartSample === 'function') pushChartSample('chartSignalQuality', quality);
      } else if (code === 0x04) {
        // Attention (0-100)
        const att = payload[idx++];
        if (cellAttention) cellAttention.textContent = att.toString();
        if (typeof pushChartSample === 'function') pushChartSample('chartAttention', att);
      } else if (code === 0x05) {
        // Meditation (0-100)
        const med = payload[idx++];
        if (cellMeditation) cellMeditation.textContent = med.toString();
        if (typeof pushChartSample === 'function') pushChartSample('chartMeditation', med);
      } else if (code === 0x80) {
        // Raw wave (int16 big-endian, length 2)
        const vLen = payload[idx++];
        if (vLen === 2 && idx + 1 < payload.length) {
          const raw = (payload[idx] << 8) | payload[idx + 1];
          const signedRaw = raw >= 0x8000 ? raw - 0x10000 : raw;
          idx += 2;
          if (cellRawEeg) cellRawEeg.textContent = signedRaw.toString();
          if (typeof elecRawBuf !== 'undefined') {
            elecRawBuf.push(signedRaw);
            if (elecRawBuf.length > 256) elecRawBuf.shift();
            if (typeof drawElecWave === 'function') drawElecWave();
            if (typeof drawChartByKey === 'function') drawChartByKey('chartRawEeg');
          }
        }
      } else if (code === 0x83) {
        // ASIC 8-Band EEG Power (length 24, 8 x 3-byte unsigned big-endian)
        const vLen = payload[idx++];
        if (vLen === 24 && idx + 23 < payload.length) {
          const read3Bytes = (offset) => {
            return (payload[offset] << 16) | (payload[offset + 1] << 8) | payload[offset + 2];
          };
          const delta = read3Bytes(idx);
          const theta = read3Bytes(idx + 3);
          const lowAlpha = read3Bytes(idx + 6);
          const highAlpha = read3Bytes(idx + 9);
          const lowBeta = read3Bytes(idx + 12);
          const highBeta = read3Bytes(idx + 15);
          const lowGamma = read3Bytes(idx + 18);
          const midGamma = read3Bytes(idx + 21);
          idx += 24;

          if (cellDelta) cellDelta.textContent = delta.toString();
          if (cellTheta) cellTheta.textContent = theta.toString();
          if (cellLowAlpha) cellLowAlpha.textContent = lowAlpha.toString();
          if (cellHighAlpha) cellHighAlpha.textContent = highAlpha.toString();
          if (cellLowBeta) cellLowBeta.textContent = lowBeta.toString();
          if (cellHighBeta) cellHighBeta.textContent = highBeta.toString();
          if (cellLowGamma) cellLowGamma.textContent = lowGamma.toString();
          if (cellMidGamma) cellMidGamma.textContent = midGamma.toString();
          if (typeof pushChartSample === 'function') {
            pushChartSample('chartDelta', delta);
            pushChartSample('chartTheta', theta);
            pushChartSample('chartLowAlpha', lowAlpha);
            pushChartSample('chartHighAlpha', highAlpha);
            pushChartSample('chartLowBeta', lowBeta);
            pushChartSample('chartHighBeta', highBeta);
            pushChartSample('chartLowGamma', lowGamma);
            pushChartSample('chartMidGamma', midGamma);
          }
        }
      } else {
        // Multi-byte or unknown extended code
        if (code >= 0x80) {
          const vLen = payload[idx++];
          idx += vLen;
        }
      }
    }
  }
}

const tgamParser = new TgamStreamParser();

// Trigger scan or connect
async function triggerBleConnect() {
  if (navigator.bluetooth) {
    try {
      addLog(t('logBleRequest'));
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: [
          'generic_access',
          'battery_service',
          'device_information',
          0xffe0,
          0xfff0,
          '039afff0-2c94-11e3-9e06-0002a5d5c51b', // NeuroSky MindWave primary service
          '6e400001-b5a3-f393-e0a9-e50e24dcca9e'  // Nordic UART Service
        ]
      });

      if (!device) {
        scanModal.classList.add('open');
        return;
      }

      activeBleDevice = device;
      addLog(t('logBleSelected', { name: device.name || 'Unnamed BCI Device', id: device.id }));
      addLog(t('logBleConnectingGatt'));

      // Handle unexpected hardware disconnection
      device.addEventListener('gattserverdisconnected', () => {
        addLog(t('logBleLinkLost'));
        setDisconnectedUI();
      });

      const server = await device.gatt.connect();
      activeGattServer = server;
      exactWriteBound = false;

      const NEUROSKY_WRITE_UUID = '039affa0-2c94-11e3-9e06-0002a5d5c51b';
      const NEUROSKY_NOTIFY_UUID = '039afff4-2c94-11e3-9e06-0002a5d5c51b';

      currentBattery = 0;
      currentDeviceSn = '--';
      currentDeviceModel = 'NRF52832';
      asciiRxBuf = '';
      updateBatteryUI(0);

      // Discover UART, BAS, and DIS services
      try {
        const services = await server.getPrimaryServices();
        for (const service of services) {
          const chars = await service.getCharacteristics();
          for (const char of chars) {
            const uuidLower = char.uuid.toLowerCase();

            // Standard BAS Battery Level (0x2A19) read + notify
            if (uuidLower.includes('2a19')) {
              try {
                if (char.properties.read) {
                  const batVal = await char.readValue();
                  if (batVal.byteLength > 0) updateBatteryUI(batVal.getUint8(0));
                }
                if (char.properties.notify) {
                  await char.startNotifications();
                  char.addEventListener('characteristicvaluechanged', (e) => {
                    const v = e.target.value;
                    if (v && v.byteLength > 0) updateBatteryUI(v.getUint8(0));
                  });
                }
              } catch (_) {}
              continue;
            }

            // Standard DIS Model Number (0x2A24) & Serial Number (0x2A25)
            if (uuidLower.includes('2a24') && char.properties.read) {
              try {
                const v = await char.readValue();
                const mdl = new TextDecoder().decode(v.buffer, { stream: false }).replace(/\0/g, '').trim();
                if (mdl) {
                  currentDeviceModel = mdl;
                  refreshDeviceInfoBanner(device.name || 'MindWave Mobile', device.id);
                }
              } catch (_) {}
              continue;
            }
            if (uuidLower.includes('2a25') && char.properties.read) {
              try {
                const v = await char.readValue();
                const snVal = new TextDecoder().decode(v.buffer, { stream: false }).replace(/\0/g, '').trim();
                if (snVal) {
                  currentDeviceSn = snVal;
                  refreshDeviceInfoBanner(device.name || 'MindWave Mobile', device.id);
                  addLog(t('logDisSn', { sn: snVal }));
                }
              } catch (_) {}
              continue;
            }

            // Notify binding
            if (char.properties.notify || char.properties.indicate) {
              if (uuidLower === NEUROSKY_NOTIFY_UUID || uuidLower.includes('fff4') || uuidLower.includes('6e400003') || !uuidLower.includes('2a19')) {
                await char.startNotifications();
                char.addEventListener('characteristicvaluechanged', (e) => {
                  const val = e.target.value;
                  const bytes = new Uint8Array(val.buffer, val.byteOffset, val.byteLength);
                  tgamParser.pushBytes(bytes);
                  handleAsciiTelemetry(bytes);
                });
                addLog(t('logBleSubscribed', { uuid: char.uuid }));
              }
            }

            // Write binding
            if (uuidLower === NEUROSKY_WRITE_UUID) {
              activeRxChar = char;
              exactWriteBound = true;
              addLog(t('logBleBoundExact', { uuid: char.uuid }));
            } else if (!exactWriteBound && (char.properties.write || char.properties.writeWithoutResponse)) {
              if (!activeRxChar) {
                activeRxChar = char;
                addLog(t('logBleBoundFallback', { uuid: char.uuid }));
              }
            }
          }
        }
      } catch (svcErr) {
        addLog(t('logBleSvcEnum', { msg: svcErr.message }));
      }

      setConnectedUI(device.name || 'MindWave Mobile', device.id);
      scanModal.classList.remove('open');

      // Dispatch 20-byte standard XMW auto-ignition frames for NeuroSky MindWave hardware
      setTimeout(async () => {
        try {
          if (activeRxChar) {
            // Raw 512Hz ignition: 77 01 15 00...e9
            await activeRxChar.writeValue(makeXmwPacket(0x15));
            addLog(t('logXmwAutoRaw'));
            await new Promise((resolve) => setTimeout(resolve, 150));
            // Band power ignition: 77 01 17 00...e7
            await activeRxChar.writeValue(makeXmwPacket(0x17));
            addLog(t('logXmwAutoBand'));
          }
        } catch (igniteErr) {
          addLog(t('logAutoIgniteWarn', { msg: igniteErr.message }));
        }
      }, 300);

    } catch (err) {
      addLog(t('logBleCancelled', { msg: err.message }));
      scanModal.classList.add('open');
    }
  } else {
    addLog(t('logBleFallback'));
    scanModal.classList.add('open');
  }
}

topSearchBtn.addEventListener('click', () => {
  triggerBleConnect();
});

if (btnRescan) {
  btnRescan.addEventListener('click', () => {
    triggerBleConnect();
  });
}

modalCloseBtn.addEventListener('click', () => {
  scanModal.classList.remove('open');
});

topDfuBtn.addEventListener('click', () => {
  addLog(t('logDfuCheck'));
  alert(t('alertDfuCheck'));
});

function updateBatteryUI(level) {
  currentBattery = Math.max(0, Math.min(100, Number(level) || 0));
  const capEl = document.getElementById('batteryCapsule') || document.querySelector('.battery-capsule');
  if (capEl) capEl.textContent = `${currentBattery}%`;
}

function refreshDeviceInfoBanner(name, mac) {
  currentDeviceName = name || currentDeviceName;
  currentDeviceMac = mac || currentDeviceMac;
  const macEl = document.getElementById('deviceMac');
  const chipEl = document.getElementById('deviceModelChip');
  const tableMacEl = document.getElementById('tableMacHeader');
  if (macEl) {
    macEl.textContent = t('deviceBanner', {
      mac: currentDeviceMac,
      model: currentDeviceModel,
      sn: currentDeviceSn
    });
  }
  if (chipEl) chipEl.textContent = t('chipModel', { model: currentDeviceModel });
  if (tableMacEl) tableMacEl.textContent = t('tableMacHeader', { mac: currentDeviceMac });
}

function handleAsciiTelemetry(bytes) {
  const chunk = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  asciiRxBuf += chunk.replace(/[^\x20-\x7e\r\n]/g, '');
  if (asciiRxBuf.length > 512) asciiRxBuf = asciiRxBuf.slice(-256);
  const lines = asciiRxBuf.split(/[\r\n;]+/);
  asciiRxBuf = lines.pop() || '';
  for (const line of lines) {
    const clean = line.trim();
    const batMatch = clean.match(/battery\s*[:=]\s*(\d+)/i);
    if (batMatch) updateBatteryUI(parseInt(batMatch[1], 10));
    const snMatch = clean.match(/^(?:sn|serial)\s*[:=]\s*([A-Za-z0-9_-]{4,})$/i);
    if (snMatch && activeBleDevice) {
      currentDeviceSn = snMatch[1];
      refreshDeviceInfoBanner(activeBleDevice.name || 'ZKBrain Device', activeBleDevice.id);
    }
  }
}

function setConnectedUI(name, mac, model = currentDeviceModel, sn = currentDeviceSn) {
  isConnected = true;
  currentDeviceModel = model || 'NRF52832';
  currentDeviceSn = sn || '--';
  statusDot.classList.add('connected');
  statusText.classList.add('connected');
  statusText.textContent = t('statusConnected');
  mainConnectBtn.classList.add('connected');
  mainConnectBtn.textContent = t('btnDisconnect');
  const nameEl = document.getElementById('deviceName');
  if (nameEl) nameEl.textContent = name;
  refreshDeviceInfoBanner(name, mac);
  addLog(t('logConnected', { name, mac, model: currentDeviceModel, sn: currentDeviceSn }));
}

function setDisconnectedUI() {
  isConnected = false;
  if (activeGattServer && activeGattServer.connected) {
    try {
      activeGattServer.disconnect();
    } catch (_) {}
  }
  activeBleDevice = null;
  activeGattServer = null;
  activeRxChar = null;
  exactWriteBound = false;
  currentBattery = 0;
  currentDeviceSn = '--';
  updateBatteryUI(0);
  refreshDeviceInfoBanner('ZKBrain Headband PRO', '--');

  statusDot.classList.remove('connected');
  statusText.classList.remove('connected');
  statusText.textContent = t('statusDisconnected');
  mainConnectBtn.classList.remove('connected');
  mainConnectBtn.textContent = t('btnConnectDevice');
  addLog(t('logDisconnected'));
}

mainConnectBtn.addEventListener('click', () => {
  if (isConnected) {
    setDisconnectedUI();
  } else {
    triggerBleConnect();
  }
});

window.connectMock = function(name, mac, model = 'NRF52832') {
  setConnectedUI(name, mac, model);
  scanModal.classList.remove('open');
  // Auto ignition log
  setTimeout(() => {
    addLog(t('logMockAutoIgnite'));
  }, 300);
};

// 12-metric chart filters & synchronized Charts Page
const CHART_METRICS = [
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
const chartEnabled = {};
const metricBuffers = {};
CHART_METRICS.forEach((m) => {
  chartEnabled[m.key] = true;
  metricBuffers[m.key] = [];
});

const tabConsoleBtn = document.getElementById('tabConsoleBtn');
const tabChartsBtn = document.getElementById('tabChartsBtn');
const consoleView = document.getElementById('consoleView');
const chartsView = document.getElementById('chartsView');
const chartsGrid = document.getElementById('chartsGrid');
const chartsEmpty = document.getElementById('chartsEmpty');
let activeTab = 'console';
const chartCanvases = {};

function pushChartSample(key, val) {
  const buf = metricBuffers[key];
  if (!buf) return;
  buf.push(Number(val) || 0);
  if (buf.length > 60) buf.shift();
  drawChartByKey(key);
}

function drawSingleChart(meta) {
  const entry = chartCanvases[meta.key];
  if (!entry) return;
  const { canvas, metaEl } = entry;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const data = meta.key === 'chartRawEeg' ? elecRawBuf : (metricBuffers[meta.key] || []);
  const latest = data.length > 0 ? data[data.length - 1] : 0;
  metaEl.textContent = `${t('chartsLatestLabel')}: ${latest} | ${data.length} ${t('chartsSamplesLabel')}`;

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#090f1d';
  ctx.fillRect(0, 0, w, h);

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

function drawChartByKey(key) {
  if (activeTab !== 'charts' || !chartEnabled[key]) return;
  const meta = CHART_METRICS.find((m) => m.key === key);
  if (meta) drawSingleChart(meta);
}

function rebuildChartsGrid() {
  if (!chartsGrid || !chartsEmpty) return;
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

function switchTab(tab) {
  activeTab = tab;
  if (tabConsoleBtn) tabConsoleBtn.classList.toggle('active', tab === 'console');
  if (tabChartsBtn) tabChartsBtn.classList.toggle('active', tab === 'charts');
  if (consoleView) consoleView.style.display = tab === 'console' ? 'block' : 'none';
  if (chartsView) chartsView.style.display = tab === 'charts' ? 'block' : 'none';
  if (tab === 'charts') rebuildChartsGrid();
}

if (tabConsoleBtn) tabConsoleBtn.addEventListener('click', () => switchTab('console'));
if (tabChartsBtn) tabChartsBtn.addEventListener('click', () => switchTab('charts'));

const chartContainer = document.getElementById('chartChipsContainer');
const chartChipRefs = [];
CHART_METRICS.forEach(({ key }) => {
  const btn = document.createElement('div');
  btn.className = 'chart-chip-btn active';
  btn.textContent = `✓ ${t(key)}`;
  btn.onclick = () => {
    btn.classList.toggle('active');
    const on = btn.classList.contains('active');
    chartEnabled[key] = on;
    btn.textContent = `${on ? '✓ ' : ''}${t(key)}`;
    addLog(t('logChartToggle', { name: t(key), state: on ? t('stateOn') : t('stateOff') }));
    if (activeTab === 'charts') rebuildChartsGrid();
  };
  chartContainer.appendChild(btn);
  chartChipRefs.push({ btn, key });
});

// Helper for sending byte commands to physical hardware
async function sendHardwareBytes(bytes, desc) {
  if (activeRxChar) {
    try {
      await activeRxChar.writeValue(bytes);
      addLog(t('logTxSuccess', { desc }));
    } catch (e) {
      addLog(t('logTxError', { desc, msg: e.message }));
    }
  } else {
    addLog(t('logTxWarning', { desc }));
  }
}

// Hardware command bindings: NeuroSky XMW 20-byte commands
const bindXmwCmd = (id, opCode, descKey) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', async () => {
      const desc = t(descKey);
      addLog(`[TX >> XMW] ${desc} (0x${opCode.toString(16).toUpperCase()})`);
      await sendHardwareBytes(makeXmwPacket(opCode), desc);
    });
  }
};

const elIgnition = document.getElementById('btnIgnition');
if (elIgnition) {
  elIgnition.addEventListener('click', async () => {
    addLog(t('logXmwDispatchIgnite'));
    await sendHardwareBytes(makeXmwPacket(0x15), t('descIgniteRaw'));
    await new Promise((r) => setTimeout(r, 150));
    await sendHardwareBytes(makeXmwPacket(0x17), t('descIgniteBand'));
  });
}

const elStop = document.getElementById('btnStopXmw');
if (elStop) {
  elStop.addEventListener('click', async () => {
    addLog(t('logXmwDispatchStop'));
    await sendHardwareBytes(makeXmwPacket(0x16), t('descStopRaw'));
    await new Promise((r) => setTimeout(r, 150));
    await sendHardwareBytes(makeXmwPacket(0x18), t('descStopBand'));
  });
}

bindXmwCmd('btn50Hz', 0x1b, 'desc50Hz');
bindXmwCmd('btn60Hz', 0x1c, 'desc60Hz');

// Hardware command bindings: ZKTeco ASCII commands
const bindAsciiCmd = (id, cmdStr, descKey) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', async () => {
      addLog(`[TX >> ASCII] ${cmdStr}`);
      const encoder = new TextEncoder();
      await sendHardwareBytes(encoder.encode(`${cmdStr}\n`), descKey ? t(descKey) : cmdStr);
    });
  }
};

bindAsciiCmd('btnVersion', 'version:?', 'descVersion');
bindAsciiCmd('btnEegOn', 'eeg_data_on:1', 'descEegOn');
bindAsciiCmd('btnEegOff', 'eeg_data_on:0', 'descEegOff');
bindAsciiCmd('btnBandOn', 'eeg_band_on:1', 'descBandOn');
bindAsciiCmd('btnBandOff', 'eeg_band_on:0', 'descBandOff');
bindAsciiCmd('btnRate256', 'eeg_data_rate:2', 'descRate256');
bindAsciiCmd('btnRate512', 'eeg_data_rate:1', 'descRate512');
bindAsciiCmd('btnMemsOn', 'mems_on:1', 'descMemsOn');
bindAsciiCmd('btnMemsOff', 'mems_on:0', 'descMemsOff');
bindAsciiCmd('btnDfuScan', 'dfu_scan:1', 'descDfuScan');

const btnSendCustom = document.getElementById('btnSendCustomCmd');
if (btnSendCustom) {
  btnSendCustom.addEventListener('click', async () => {
    const input = document.getElementById('inputCustomCmd');
    const cmd = input ? input.value.trim() : '';
    if (cmd) {
      addLog(`[TX >>] ${cmd}`);
      const encoder = new TextEncoder();
      await sendHardwareBytes(encoder.encode(`${cmd}\n`), cmd);
      if (input) input.value = '';
    }
  });
}

// Desktop Waveform Canvas + 3-Table Session Recorder + Self-Check
const elecCanvas = document.getElementById('eegWaveCanvas');
const elecRawBuf = [];
let elecRecActive = false;
let elecRecStart = 0;
let elecEvents = [];

function drawElecWave() {
  if (!elecCanvas || !elecCanvas.getContext) return;
  const ctx = elecCanvas.getContext('2d');
  const w = elecCanvas.width;
  const h = elecCanvas.height;
  ctx.fillStyle = '#090f1d';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 1.5;
  if (elecRawBuf.length < 2) return;
  ctx.beginPath();
  const step = w / (elecRawBuf.length - 1);
  for (let i = 0; i < elecRawBuf.length; i++) {
    const y = Math.max(4, Math.min(h - 4, h / 2 - (elecRawBuf[i] / 2048) * (h * 0.42)));
    if (i === 0) ctx.moveTo(0, y);
    else ctx.lineTo(i * step, y);
  }
  ctx.stroke();
}
drawElecWave();

const btnElecRec = document.getElementById('btnElecRecordToggle');
if (btnElecRec) {
  btnElecRec.addEventListener('click', () => {
    if (!elecRecActive) {
      elecRecActive = true;
      elecRecStart = Date.now();
      elecEvents = ['timestamp_ms,event_type,event_name,event_code,extra', '0,lifecycle,recording_start,1,{}', '0,baseline,resting_start,51,{}'];
      btnElecRec.textContent = t('btnFinishExport');
      addLog(t('logRecordStart'));
    } else {
      elecRecActive = false;
      const durMs = Math.max(1000, Date.now() - elecRecStart);
      elecEvents.push(`30000,baseline,resting_end,52,{}`);
      elecEvents.push(`${durMs},lifecycle,recording_end,9,{}`);
      const blob = new Blob([elecEvents.join('\n') + '\n'], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `electron_events_${Date.now()}.csv`;
      a.click();
      btnElecRec.textContent = t('btnStartRecord');
      addLog(t('logRecordExport', { rows: elecEvents.length - 1 }));
    }
  });
}

const btnElecCheck = document.getElementById('btnElecSelfCheck');
if (btnElecCheck) {
  btnElecCheck.addEventListener('click', () => {
    const bleOk = Boolean(navigator && navigator.bluetooth);
    addLog(t('logSelfCheck', { ble: String(bleOk), connected: String(isConnected) }));
  });
}

const btnElecExportEdf = document.getElementById('btnElecExportEdf');
if (btnElecExportEdf) {
  btnElecExportEdf.addEventListener('click', () => {
    const samples = elecRawBuf.length > 0 ? elecRawBuf : [0];
    const sr = Math.max(1, Math.min(256, samples.length));
    const pad = (s, n) => String(s).slice(0, n).padEnd(n, ' ');
    const hdr =
      pad('0', 8) + pad('ZKBrainElectron', 80) + pad('Startdate', 80) +
      pad('01.01.26', 8) + pad('00.00.00', 8) + pad('512', 8) + pad('', 44) +
      pad('1', 8) + pad('1', 8) + pad('1', 4) +
      pad('EEG Fp1', 16) + pad('Electrode', 80) + pad('uV', 8) +
      pad('-2048', 8) + pad('2047', 8) + pad('-2048', 8) + pad('2047', 8) +
      pad('HP:0.5Hz LP:45Hz', 80) + pad(String(sr), 8) + pad('', 32);
    const buf = new Uint8Array(hdr.length + sr * 2);
    for (let i = 0; i < hdr.length; i++) buf[i] = hdr.charCodeAt(i) & 0x7f;
    const view = new DataView(buf.buffer, hdr.length);
    for (let i = 0; i < sr; i++) {
      const v = Math.max(-2048, Math.min(2047, Math.round(samples[i % samples.length] || 0)));
      view.setInt16(i * 2, v, true);
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([buf], { type: 'application/octet-stream' }));
    a.download = `electron_eeg_${Date.now()}.edf`;
    a.click();
    addLog(t('logExportEdf', { bytes: buf.byteLength, samples: sr }));
  });
}

function refreshDynamicUi() {
  statusText.textContent = isConnected ? t('statusConnected') : t('statusDisconnected');
  mainConnectBtn.textContent = isConnected ? t('btnDisconnect') : t('btnConnectDevice');
  if (btnElecRec) {
    btnElecRec.textContent = elecRecActive ? t('btnFinishExport') : t('btnStartRecord');
  }
  refreshDeviceInfoBanner(currentDeviceName, currentDeviceMac);
  chartChipRefs.forEach(({ btn, key }) => {
    const on = btn.classList.contains('active');
    btn.textContent = `${on ? '✓ ' : ''}${t(key)}`;
  });
  CHART_METRICS.forEach((m) => {
    const entry = chartCanvases[m.key];
    if (entry) {
      entry.titleEl.textContent = t(m.key);
      drawSingleChart(m);
    }
  });
}

if (langToggleBtn && i18n) {
  langToggleBtn.addEventListener('click', () => {
    i18n.toggleLang();
    addLog(t('logLangSwitched'));
  });
  i18n.onLangChange(() => {
    refreshDynamicUi();
  });
}

if (i18n) {
  i18n.applyI18nToDom();
}
refreshDynamicUi();
addLog(t('terminalReady'));
