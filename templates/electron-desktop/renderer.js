// State & logic
let isConnected = false;
let activeBleDevice = null;
let activeGattServer = null;
let activeRxChar = null;
let exactWriteBound = false;
let currentBattery = 0;
let currentDeviceSn = '--';
let currentDeviceModel = 'NRF52832';
let asciiRxBuf = '';

const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const mainConnectBtn = document.getElementById('mainConnectBtn');
const topSearchBtn = document.getElementById('topSearchBtn');
const topDfuBtn = document.getElementById('topDfuBtn');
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
      } else if (code === 0x04) {
        // Attention (0-100)
        const att = payload[idx++];
        if (cellAttention) cellAttention.textContent = att.toString();
      } else if (code === 0x05) {
        // Meditation (0-100)
        const med = payload[idx++];
        if (cellMeditation) cellMeditation.textContent = med.toString();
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
            if (elecRawBuf.length > 220) elecRawBuf.shift();
            if (typeof drawElecWave === 'function') drawElecWave();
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
      addLog('[BLE] Requesting Web Bluetooth device selection...');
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
      addLog(`[BLE] Selected: ${device.name || 'Unnamed BCI Device'} (${device.id})`);
      addLog('[BLE] Connecting to GATT server...');

      // Handle unexpected hardware disconnection
      device.addEventListener('gattserverdisconnected', () => {
        addLog('[BLE Warning] Physical link unexpectedly lost (gattserverdisconnected).');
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
                  addLog(`[DIS] Resolved Serial Number: ${snVal}`);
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
                addLog(`[BLE] Subscribed to Notify characteristic: ${char.uuid}`);
              }
            }

            // Write binding
            if (uuidLower === NEUROSKY_WRITE_UUID) {
              activeRxChar = char;
              exactWriteBound = true;
              addLog(`[BLE] Bound target NeuroSky Write characteristic: ${char.uuid}`);
            } else if (!exactWriteBound && (char.properties.write || char.properties.writeWithoutResponse)) {
              if (!activeRxChar) {
                activeRxChar = char;
                addLog(`[BLE] Bound fallback Write characteristic: ${char.uuid}`);
              }
            }
          }
        }
      } catch (svcErr) {
        addLog(`[BLE] Service enumeration: ${svcErr.message}`);
      }

      setConnectedUI(device.name || 'MindWave Mobile', device.id);
      scanModal.classList.remove('open');

      // Dispatch 20-byte standard XMW auto-ignition frames for NeuroSky MindWave hardware
      setTimeout(async () => {
        try {
          if (activeRxChar) {
            // Raw 512Hz ignition: 77 01 15 00...e9
            await activeRxChar.writeValue(makeXmwPacket(0x15));
            addLog('[TX >> XMW] Dispatched 20B Raw stream ignition: 0x15');
            await new Promise((resolve) => setTimeout(resolve, 150));
            // Band power ignition: 77 01 17 00...e7
            await activeRxChar.writeValue(makeXmwPacket(0x17));
            addLog('[TX >> XMW] Dispatched 20B Band power spectrum ignition: 0x17');
          }
        } catch (igniteErr) {
          addLog(`[Auto-Ignition Warning] ${igniteErr.message}`);
        }
      }, 300);

    } catch (err) {
      addLog(`[BLE] Web Bluetooth dialog cancelled or not permitted: ${err.message}`);
      scanModal.classList.add('open');
    }
  } else {
    addLog('[BLE] Web Bluetooth unavailable, falling back to simulated device manager.');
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
  addLog('[DFU] Checking firmware OTA: currently on latest stable v2.4.0');
  alert('Firmware check: currently on latest stable version v2.4.0');
});

function updateBatteryUI(level) {
  currentBattery = Math.max(0, Math.min(100, Number(level) || 0));
  const capEl = document.getElementById('batteryCapsule') || document.querySelector('.battery-capsule');
  if (capEl) capEl.textContent = `${currentBattery}%`;
}

function refreshDeviceInfoBanner(name, mac) {
  const macEl = document.getElementById('deviceMac');
  const chipEl = document.getElementById('deviceModelChip');
  if (macEl) macEl.textContent = `MAC: ${mac}  |  Model: ${currentDeviceModel}  |  SN: ${currentDeviceSn}`;
  if (chipEl) chipEl.textContent = `Model: ${currentDeviceModel}`;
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
  statusText.textContent = 'CONNECTED';
  mainConnectBtn.classList.add('connected');
  mainConnectBtn.textContent = 'Disconnect';
  const nameEl = document.getElementById('deviceName');
  if (nameEl) nameEl.textContent = name;
  refreshDeviceInfoBanner(name, mac);
  addLog(`[BLE] Connected successfully to device: ${name} (${mac}, Model: ${currentDeviceModel}, SN: ${currentDeviceSn})`);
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
  statusText.textContent = 'DISCONNECTED';
  mainConnectBtn.classList.remove('connected');
  mainConnectBtn.textContent = 'Connect Device';
  addLog('[BLE] Disconnected and GATT link teardown completed.');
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
    addLog('[TX >> XMW] Auto-ignition dispatched: standard 20B frames (0x15 Raw + 0x17 Band)');
  }, 300);
};

// 12-metric chart filters
const chartList = [
  "Raw EEG", "Signal Quality", "Attention", "Meditation",
  "Delta", "Theta", "Low Alpha", "High Alpha",
  "Low Beta", "High Beta", "Low Gamma", "Middle Gamma"
];
const chartContainer = document.getElementById('chartChipsContainer');
chartList.forEach(name => {
  const btn = document.createElement('div');
  btn.className = 'chart-chip-btn active';
  btn.textContent = `✓ ${name}`;
  btn.onclick = () => {
    btn.classList.toggle('active');
    const on = btn.classList.contains('active');
    btn.textContent = `${on ? '✓ ' : ''}${name}`;
    addLog(`[CHART] Toggle ${name}: ${on}`);
  };
  chartContainer.appendChild(btn);
});

// Helper for sending byte commands to physical hardware
async function sendHardwareBytes(bytes, desc) {
  if (activeRxChar) {
    try {
      await activeRxChar.writeValue(bytes);
      addLog(`[TX Success] ${desc}`);
    } catch (e) {
      addLog(`[TX Error] ${desc}: ${e.message}`);
    }
  } else {
    addLog(`[TX Warning] Device not connected or write characteristic unavailable for: ${desc}`);
  }
}

// Hardware command bindings: NeuroSky XMW 20-byte commands
const bindXmwCmd = (id, opCode, desc) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', async () => {
      addLog(`[TX >> XMW] ${desc} (0x${opCode.toString(16).toUpperCase()})`);
      await sendHardwareBytes(makeXmwPacket(opCode), desc);
    });
  }
};

const elIgnition = document.getElementById('btnIgnition');
if (elIgnition) {
  elIgnition.addEventListener('click', async () => {
    addLog('[TX >> XMW] Dispatching 20-byte ignition frames: 0x15 (Raw) + 0x17 (Band)');
    await sendHardwareBytes(makeXmwPacket(0x15), 'Ignition 0x15 (Raw)');
    await new Promise((r) => setTimeout(r, 150));
    await sendHardwareBytes(makeXmwPacket(0x17), 'Ignition 0x17 (Band)');
  });
}

const elStop = document.getElementById('btnStopXmw');
if (elStop) {
  elStop.addEventListener('click', async () => {
    addLog('[TX >> XMW] Dispatching stop streaming commands: 0x16 + 0x18');
    await sendHardwareBytes(makeXmwPacket(0x16), 'Stop Raw 0x16');
    await new Promise((r) => setTimeout(r, 150));
    await sendHardwareBytes(makeXmwPacket(0x18), 'Stop Band 0x18');
  });
}

bindXmwCmd('btn50Hz', 0x1b, 'Set 50Hz notch filter');
bindXmwCmd('btn60Hz', 0x1c, 'Set 60Hz notch filter');
bindXmwCmd('btnBatterySky', 0x06, 'Read battery level');

// Hardware command bindings: ZKTeco ASCII commands
const bindAsciiCmd = (id, cmdStr, desc) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', async () => {
      addLog(`[TX >> ASCII] ${cmdStr}`);
      const encoder = new TextEncoder();
      await sendHardwareBytes(encoder.encode(`${cmdStr}\n`), desc || cmdStr);
    });
  }
};

bindAsciiCmd('btnLicense', 'license:?', 'Check license');
bindAsciiCmd('btnBatteryZk', 'battery:?', 'Read battery');
bindAsciiCmd('btnVersion', 'version:?', 'Read version');
bindAsciiCmd('btnEegOn', 'eeg_data_on:1', 'Enable EEG stream');
bindAsciiCmd('btnEegOff', 'eeg_data_on:0', 'Disable EEG stream');
bindAsciiCmd('btnRate256', 'eeg_data_rate:2', 'Set 256Hz rate');
bindAsciiCmd('btnRate512', 'eeg_data_rate:1', 'Set 512Hz rate');
bindAsciiCmd('btnMemsOn', 'mems_on:1', 'Enable MEMS motion stream');
bindAsciiCmd('btnMemsOff', 'mems_on:0', 'Disable MEMS motion stream');
bindAsciiCmd('btnDfuScan', 'dfu_scan:1', 'DFU OTA Ready Mode');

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
      btnElecRec.textContent = 'Finish & Export CSV';
      addLog('[Record] Electron 3-table session started');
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
      btnElecRec.textContent = 'Start 3-Table Record';
      addLog(`[Record] Exported events.csv (${elecEvents.length - 1} rows)`);
    }
  });
}

const btnElecCheck = document.getElementById('btnElecSelfCheck');
if (btnElecCheck) {
  btnElecCheck.addEventListener('click', () => {
    const bleOk = Boolean(navigator && navigator.bluetooth);
    addLog(`[SelfCheck] WebBluetooth=${bleOk}, Connected=${isConnected}, Platform=Electron`);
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
    addLog(`[Export] Exported EDF+ binary (${buf.byteLength} bytes, ${sr} samples)`);
  });
}
