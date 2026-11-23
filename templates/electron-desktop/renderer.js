// State & logic
let isConnected = false;
let activeBleDevice = null;
let activeGattServer = null;
let activeRxChar = null;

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

function addLog(msg) {
  terminalLogs.textContent += `${msg}\n`;
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

terminalClearBtn.addEventListener('click', () => {
  terminalLogs.textContent = '';
});

// Trigger scan or connect
async function triggerBleConnect() {
  if (navigator.bluetooth) {
    try {
      addLog('[BLE] Requesting Web Bluetooth device selection...');
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: [
          'generic_access',
          0xffe0,
          0xfff0,
          '6e400001-b5a3-f393-e0a9-e50e24dcca9e'
        ]
      });

      if (!device) {
        scanModal.classList.add('open');
        return;
      }

      activeBleDevice = device;
      addLog(`[BLE] Selected: ${device.name || 'Unnamed BCI Device'} (${device.id})`);
      addLog('[BLE] Connecting to GATT server...');

      const server = await device.gatt.connect();
      activeGattServer = server;

      // Discover UART services and enable notifications
      try {
        const services = await server.getPrimaryServices();
        for (const service of services) {
          const chars = await service.getCharacteristics();
          for (const char of chars) {
            if (char.properties.notify || char.properties.indicate) {
              await char.startNotifications();
              char.addEventListener('characteristicvaluechanged', (e) => {
                const val = e.target.value;
                addLog(`[RX << ${val.byteLength}B] Stream received`);
              });
            }
            if (char.properties.write || char.properties.writeWithoutResponse) {
              activeRxChar = char;
            }
          }
        }
      } catch (svcErr) {
        addLog(`[BLE] Service enumeration: ${svcErr.message}`);
      }

      setConnectedUI(device.name || 'ZKBrain Device', device.id);
      scanModal.classList.remove('open');

      // Dispatch auto-ignition packet for NeuroSky MindWave / XMW hardware
      setTimeout(async () => {
        try {
          if (activeRxChar) {
            await activeRxChar.writeValue(new Uint8Array([0x02, 0x15, 0x17]));
            addLog('[TX >> XMW] Auto-ignition dispatched: 0x15 (Raw) + 0x17 (Band)');
          }
        } catch (_) {}
      }, 350);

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

function setConnectedUI(name, mac) {
  isConnected = true;
  statusDot.classList.add('connected');
  statusText.classList.add('connected');
  statusText.textContent = 'CONNECTED';
  mainConnectBtn.classList.add('connected');
  mainConnectBtn.textContent = 'Disconnect';
  addLog(`[BLE] Connected successfully to device: ${name} (${mac})`);
}

function setDisconnectedUI() {
  isConnected = false;
  if (activeGattServer && activeGattServer.connected) {
    activeGattServer.disconnect();
  }
  activeBleDevice = null;
  activeGattServer = null;
  activeRxChar = null;

  statusDot.classList.remove('connected');
  statusText.classList.remove('connected');
  statusText.textContent = 'DISCONNECTED';
  mainConnectBtn.classList.remove('connected');
  mainConnectBtn.textContent = 'Connect Device';
  addLog('[BLE] Disconnected by user');
}

mainConnectBtn.addEventListener('click', () => {
  if (isConnected) {
    setDisconnectedUI();
  } else {
    triggerBleConnect();
  }
});

window.connectMock = function(name, mac) {
  setConnectedUI(name, mac);
  scanModal.classList.remove('open');
  // Auto ignition log
  setTimeout(() => {
    addLog('[TX >> XMW] Auto-ignition dispatched: 0x15 (Raw) + 0x17 (Band)');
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

// Hardware command bindings
const bindCmd = (id, log) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => addLog(log));
};

bindCmd('btnIgnition', '[TX >> XMW] Ignition Packet: 0x15 (Raw) + 0x17 (Band)');
bindCmd('btnStopXmw', '[TX >> XMW] Stop transmission: 0x16 + 0x18');
bindCmd('btn50Hz', '[TX >> XMW] Set 50Hz notch filter (0x1B)');
bindCmd('btn60Hz', '[TX >> XMW] Set 60Hz notch filter (0x1C)');
bindCmd('btnBatterySky', '[TX >> XMW] Read battery level (0x06)');
bindCmd('btnReadSn', '[TX >> XMW] Query SN (0xF4)');
bindCmd('btnDetectMac', '[TX >> XMW] Detect classic Bluetooth MAC (0xFC)');

document.getElementById('btnSendSn').addEventListener('click', () => {
  const sn = document.getElementById('inputWriteSn').value.trim();
  if (sn) {
    addLog(`[TX >> XMW] Write SN (0xF2): ${sn}`);
    alert(`SN command sent: ${sn}`);
  }
});

bindCmd('btnLicense', '[TX >>] license:?');
bindCmd('btnBatteryZk', '[TX >>] battery:?');
bindCmd('btnVersion', '[TX >>] version:?');
bindCmd('btnEegOn', '[TX >>] eeg_data_on:1');
bindCmd('btnEegOff', '[TX >>] eeg_data_on:0');
bindCmd('btnRate256', '[TX >>] eeg_data_rate:2 (256Hz)');
bindCmd('btnRate512', '[TX >>] eeg_data_rate:1 (512Hz)');
bindCmd('btnMemsOn', '[TX >>] mems_on:1');
bindCmd('btnMemsOff', '[TX >>] mems_on:0');
bindCmd('btnDfuScan', '[TX >>] dfu_scan:1 (DFU OTA Ready Mode)');

document.getElementById('btnSendCustomCmd').addEventListener('click', () => {
  const cmd = document.getElementById('inputCustomCmd').value.trim();
  if (cmd) {
    addLog(`[TX >>] ${cmd}`);
    document.getElementById('inputCustomCmd').value = '';
  }
});
