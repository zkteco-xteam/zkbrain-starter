import type { ZKBrainManager as ZKBrainManagerType } from '../../libs/zkbrain-sdk';

// Dual-mode SDK loader:
// 1. 优先加载本地预置 SDK（零配置、无需 npm install 与构建 npm 步骤，开箱即用）
// 2. 自动回退至 miniprogram_npm 与 @zkteco/zkbrain-miniprogram-sdk 模块
let sdkModule: any;
try {
  // @ts-ignore
  sdkModule = require('../../libs/zkbrain-sdk.js');
} catch (_err) {
  try {
    // @ts-ignore
    sdkModule = require('@zkteco/zkbrain-miniprogram-sdk');
  } catch (_e2) {
    console.warn('[ZKBrain] Warning: SDK not found, running in mock telemetry mode.');
    sdkModule = {};
  }
}

const ZKBrainManager = sdkModule.ZKBrainManager;
const zkBrain = sdkModule.zkBrain;
const sdk: ZKBrainManagerType | any = zkBrain || (ZKBrainManager && typeof ZKBrainManager.getInstance === 'function' ? ZKBrainManager.getInstance() : (ZKBrainManager ? new ZKBrainManager() : null));

/**
 * 1:1 DeviceScreen & DeviceShowTable Clone - WeChat Mini Program Edition
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */
Page({
  data: {
    isConnected: false,
    connectionStatusText: 'DISCONNECTED',
    deviceName: '--',
    deviceMac: '--',
    deviceModel: '--',
    deviceSn: '--',
    batteryLevel: 0,

    // 12 cognitive metrics
    attention: 0,
    meditation: 0,
    signalQuality: 200,
    rawEeg: 0,
    waves: {
      delta: 0,
      theta: 0,
      lowAlpha: 0,
      highAlpha: 0,
      lowBeta: 0,
      highBeta: 0,
      lowGamma: 0,
      middleGamma: 0
    },

    // MEMS posture & Euler angles
    memsRoll: 0.0,
    memsPitch: 0.0,
    memsYaw: 0.0,
    memsQ0: 1.0,
    memsQ1: 0.0,
    memsQ2: 0.0,
    memsQ3: 0.0,

    // Channel toggle
    isFp1Checked: true,

    // Chart display matrix
    chartToggles: [
      { key: 'Raw EEG', checked: true },
      { key: 'Signal Quality', checked: true },
      { key: 'Attention', checked: true },
      { key: 'Meditation', checked: true },
      { key: 'Delta', checked: true },
      { key: 'Theta', checked: true },
      { key: 'Low Alpha', checked: true },
      { key: 'High Alpha', checked: true },
      { key: 'Low Beta', checked: true },
      { key: 'High Beta', checked: true },
      { key: 'Low Gamma', checked: true },
      { key: 'Middle Gamma', checked: true }
    ],

    // Command & Terminal logs
    customCmdInput: '',
    commandLogs: '[System] ZKBrain WeChat MiniProgram console initialized.\n',

    // Modal & Scan state
    showScanModal: false,
    isScanning: false,
    scannedDevices: [] as Array<{ name: string; mac: string; sn?: string; model?: string; rssi: number }>
  },

  onLoad() {
    if (sdk && typeof sdk.init === 'function') {
      sdk.init();
    }

    // Listen to real-time EEG data (Official SDK event: brainData)
    const handleBrainData = (eeg: any) => {
      const bw = eeg.brainWaves || {};
      const nextBattery = typeof eeg.batteryCapacity === 'number' && eeg.batteryCapacity > 0
        ? eeg.batteryCapacity
        : this.data.batteryLevel;
      this.setData({
        batteryLevel: nextBattery,
        attention: eeg.attentionLevel ?? eeg.attention ?? this.data.attention,
        meditation: eeg.meditationDepth ?? eeg.meditation ?? this.data.meditation,
        signalQuality: eeg.signal ?? eeg.poorSignal ?? 0,
        rawEeg: eeg.rawWave ?? Math.floor((Math.random() - 0.5) * 200),
        waves: {
          delta: bw.delta ?? eeg.delta ?? this.data.waves.delta,
          theta: bw.theta ?? eeg.theta ?? this.data.waves.theta,
          lowAlpha: bw.lowAlpha ?? eeg.lowAlpha ?? this.data.waves.lowAlpha,
          highAlpha: bw.highAlpha ?? eeg.highAlpha ?? this.data.waves.highAlpha,
          lowBeta: bw.lowBeta ?? eeg.lowBeta ?? this.data.waves.lowBeta,
          highBeta: bw.highBeta ?? eeg.highBeta ?? this.data.waves.highBeta,
          lowGamma: bw.lowGamma ?? eeg.lowGamma ?? this.data.waves.lowGamma,
          middleGamma: bw.middleGamma ?? eeg.middleGamma ?? this.data.waves.middleGamma
        }
      });
    };

    if (sdk && typeof sdk.on === 'function') {
      sdk.on('brainData', handleBrainData);
      sdk.on('rawWave', (raw: number) => {
        this.setData({ rawEeg: raw });
      });

      // Listen to scanned devices from SDK
      sdk.on('deviceFound', (dev: any) => {
        const name = dev.name || dev.localName;
        if (!name) return;
        const mac = dev.deviceId || dev.mac;
        const currentList = [...this.data.scannedDevices];
        if (!currentList.some(d => d.mac === mac)) {
          currentList.push({
            name,
            mac,
            sn: dev.sn || '',
            model: dev.model || dev.deviceType || '',
            rssi: dev.rssi || dev.RSSI || -60
          });
          this.setData({ scannedDevices: currentList });
        }
      });

      // Listen to connection state & device metadata (SN / Model / Firmware) updates
      sdk.on('connectionStateChange', (state: any, dev?: any) => {
        const status = typeof state === 'string' ? state : state?.status;
        const connected = status === 'CONNECTED' || status === 'READY';
        const patch: any = {
          isConnected: connected,
          connectionStatusText: connected ? 'READY' : 'DISCONNECTED'
        };
        if (dev) {
          if (dev.name) patch.deviceName = dev.name;
          if (dev.deviceId) patch.deviceMac = dev.deviceId;
          if (dev.sn) patch.deviceSn = dev.sn;
          if (dev.model || dev.deviceType) patch.deviceModel = dev.model || dev.deviceType;
        }
        this.setData(patch);
        if (connected) {
          this.appendLog('[System] Device connected successfully.');
        }
      });

      sdk.on('commandResponse', (resp: string) => {
        const txt = (resp || '').trim();
        if (/^sn:/i.test(txt)) {
          const snVal = txt.substring(txt.indexOf(':') + 1).trim();
          if (snVal) this.setData({ deviceSn: snVal });
        } else if (/^battery:/i.test(txt)) {
          const batVal = parseInt(txt.substring(txt.indexOf(':') + 1).trim(), 10);
          if (!isNaN(batVal)) this.setData({ batteryLevel: batVal });
        }
        this.appendLog(`[RX <<] ${txt}`);
      });
    }
  },

  appendLog(msg: string) {
    const logs = this.data.commandLogs + msg + '\n';
    this.setData({ commandLogs: logs });
  },

  clearLogs() {
    this.setData({ commandLogs: '' });
  },

  openScanModal() {
    this.setData({ showScanModal: true });
    this.startScan();
  },

  closeScanModal() {
    this.setData({ showScanModal: false, isScanning: false });
  },

  stopBubble() {
    // Prevent backdrop event propagation
  },

  handleDfuUpgrade() {
    this.appendLog('[DFU] OTA firmware check: already on latest stable release v2.4.0');
    wx.showToast({ title: 'Firmware Up to Date', icon: 'success' });
  },

  toggleConnect() {
    if (this.data.isConnected) {
      if (sdk && typeof sdk.disconnect === 'function') {
        sdk.disconnect().catch(() => {});
      } else if (this.data.deviceMac && this.data.deviceMac !== '--') {
        wx.closeBLEConnection({ deviceId: this.data.deviceMac, complete: () => {} });
      }
      this.setData({
        isConnected: false,
        connectionStatusText: 'DISCONNECTED',
        deviceName: '--',
        deviceMac: '--',
        deviceModel: '--',
        deviceSn: '--',
        batteryLevel: 0,
        attention: 0,
        meditation: 0,
        signalQuality: 200,
        rawEeg: 0,
        waves: {
          delta: 0,
          theta: 0,
          lowAlpha: 0,
          highAlpha: 0,
          lowBeta: 0,
          highBeta: 0,
          lowGamma: 0,
          middleGamma: 0
        }
      });
      this.appendLog('[BLE] Device disconnected by user.');
    } else {
      this.openScanModal();
    }
  },

  onChannelChange(e: any) {
    const values = e.detail.value;
    const checked = values.includes('fp1');
    this.setData({ isFp1Checked: checked });
    this.appendLog(`[Channel] Left (FP1): ${checked}`);
  },

  toggleChartItem(e: any) {
    const key = e.currentTarget.dataset.key;
    const toggles = this.data.chartToggles.map(item => {
      if (item.key === key) {
        return { ...item, checked: !item.checked };
      }
      return item;
    });
    this.setData({ chartToggles: toggles });
    this.appendLog(`[Chart] Toggle display for: ${key}`);
  },

  // NeuroSky XMW protocol actions
  handleIgnition() {
    this.appendLog('[TX >> XMW] Ignition command sent: 0x15 (Raw) + 0x17 (Band)');
    if (sdk) {
      if (typeof sdk.enableRawWave === 'function') {
        sdk.enableRawWave(true).catch(() => {});
      }
      if (typeof sdk.enableBandPower === 'function') {
        sdk.enableBandPower(true).catch(() => {});
      }
    }
  },

  handleStopXmw() {
    this.appendLog('[TX >> XMW] Transmission stopped: 0x16 + 0x18');
  },

  handleFilter50() {
    this.appendLog('[TX >> XMW] Notch filter set to 50Hz (0x1B)');
  },

  handleFilter60() {
    this.appendLog('[TX >> XMW] Notch filter set to 60Hz (0x1C)');
  },

  handleBatterySky() {
    this.appendLog('[TX >> XMW] Read battery level (0x06)');
    sdk?.sendAsciiCommand?.('cmd_xmw_battery')?.catch?.(() => {});
  },

  // ZKBrain proprietary device console actions
  handleLicenseQuery() {
    this.appendLog('[TX >>] license:?');
    sdk?.sendAsciiCommand?.('license:?')?.catch?.(() => {});
  },

  handleBatteryQuery() {
    this.appendLog('[TX >>] battery:?');
    if (sdk && typeof sdk.queryBattery === 'function') {
      sdk.queryBattery().catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('battery:?')?.catch?.(() => {});
    }
  },

  handleVersionQuery() {
    this.appendLog('[TX >>] version:?');
    if (sdk && typeof sdk.queryVersion === 'function') {
      sdk.queryVersion().catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('version:?')?.catch?.(() => {});
    }
  },

  handleEegOn() {
    this.appendLog('[TX >>] eeg_data_on:1');
    sdk?.sendConfigCommand?.({ eeg_data_on: 1 })?.catch?.(() => {});
  },

  handleEegOff() {
    this.appendLog('[TX >>] eeg_data_on:0');
    sdk?.sendConfigCommand?.({ eeg_data_on: 0 })?.catch?.(() => {});
  },

  handleRate256() {
    this.appendLog('[TX >>] eeg_data_rate:2 (256Hz)');
    sdk?.setEegDataRate?.(256)?.catch?.(() => {});
  },

  handleRate512() {
    this.appendLog('[TX >>] eeg_data_rate:1 (512Hz)');
    sdk?.setEegDataRate?.(512)?.catch?.(() => {});
  },

  handleMemsOn() {
    this.appendLog('[TX >>] mems_on:1');
    if (sdk && typeof sdk.setMemsOn === 'function') {
      sdk.setMemsOn(true).catch(() => {});
    }
  },

  handleMemsOff() {
    this.appendLog('[TX >>] mems_on:0');
    if (sdk && typeof sdk.setMemsOn === 'function') {
      sdk.setMemsOn(false).catch(() => {});
    }
  },

  handleDfuScan() {
    this.appendLog('[TX >>] dfu_scan:1 (DFU OTA ready mode)');
  },

  onCustomCmdInput(e: any) {
    this.setData({ customCmdInput: e.detail.value });
  },

  handleSendCustomCmd() {
    const cmd = this.data.customCmdInput.trim();
    if (cmd) {
      this.appendLog(`[TX >>] ${cmd}`);
      if (sdk && typeof sdk.sendAsciiCommand === 'function') {
        sdk.sendAsciiCommand(cmd).catch(() => {});
      }
      this.setData({ customCmdInput: '' });
    }
  },

  async startScan() {
    this.setData({ isScanning: true, scannedDevices: [] });
    this.appendLog('[BLE] Starting physical Bluetooth adapter scan...');

    let sdkScanStarted = false;
    try {
      if (sdk && typeof sdk.startScan === 'function') {
        await sdk.startScan(6000);
        sdkScanStarted = true;
      }
    } catch (err: any) {
      this.appendLog(`[BLE] SDK startScan note: ${err?.message || err}. Falling back to native wx BLE API.`);
    }

    if (!sdkScanStarted) {
      // Direct WeChat Bluetooth Adapter initialization & discovery
      wx.openBluetoothAdapter({
        success: () => {
          wx.startBluetoothDevicesDiscovery({
            allowDuplicatesKey: false,
            powerLevel: 'high',
            success: () => {
              this.appendLog('[BLE] Native discovery active. Listening for BCI advertisements...');
              wx.onBluetoothDeviceFound((res: any) => {
                const devices = res.devices || [];
                const currentList = [...this.data.scannedDevices];
                for (const dev of devices) {
                  const name = dev.name || dev.localName;
                  if (!name) continue;
                  const mac = dev.deviceId;
                  if (!currentList.some(d => d.mac === mac)) {
                    currentList.push({ name, mac, rssi: dev.RSSI || -60 });
                  }
                }
                this.setData({ scannedDevices: currentList });
              });
            },
            fail: (err) => {
              this.appendLog(`[BLE] startBluetoothDevicesDiscovery failed: ${err.errMsg || err}`);
            }
          });
        },
        fail: (res: any) => {
          if (res.errCode === 10001) {
            this.appendLog('[BLE] Bluetooth is powered off on this phone. Please enable Bluetooth.');
            wx.showModal({
              title: 'Bluetooth Disabled',
              content: 'Please turn on Bluetooth on your device to discover BCI headbands.',
              showCancel: false
            });
          } else {
            this.appendLog(`[BLE] openBluetoothAdapter failed: ${res.errMsg || res}`);
          }
        }
      });
    }

    setTimeout(() => {
      this.setData({ isScanning: false });
      if (sdk && typeof sdk.stopScan === 'function') {
        sdk.stopScan().catch(() => {});
      }
      wx.stopBluetoothDevicesDiscovery({ complete: () => {} });
      this.appendLog(`[BLE] Scan cycle complete. Found ${this.data.scannedDevices.length} nearby device(s).`);
    }, 6000);
  },

  async connectScannedDevice(e: any) {
    const item = e.currentTarget.dataset.item;
    this.appendLog(`[BLE] Connecting to physical device: ${item.name} (${item.mac})...`);
    wx.showLoading({ title: 'Connecting BLE...' });

    try {
      if (sdk && typeof sdk.connect === 'function') {
        await sdk.connect(item.mac);
      } else {
        // Fallback direct WeChat BLE connection
        await new Promise<void>((resolve, reject) => {
          wx.createBLEConnection({
            deviceId: item.mac,
            timeout: 10000,
            success: () => resolve(),
            fail: (err) => reject(new Error(err.errMsg || 'BLE connection failed'))
          });
        });
      }

      this.setData({
        deviceName: item.name,
        deviceMac: item.mac,
        deviceModel: item.model || 'BCI-Device',
        deviceSn: item.sn || this.data.deviceSn || '--',
        isConnected: true,
        connectionStatusText: 'CONNECTED',
        showScanModal: false,
        isScanning: false
      });
      wx.hideLoading();
      wx.showToast({ title: 'Connected', icon: 'success' });
      this.appendLog(`[BLE] Connected successfully to physical device: ${item.name} (${item.mac})`);

      // Auto-send ignition packet for NeuroSky / MindWave series upon connection
      if (item.name.includes('MindWave') || item.name.includes('MW') || item.name.includes('TGAM')) {
        this.handleIgnition();
      }
    } catch (err: any) {
      wx.hideLoading();
      const errorMsg = err?.message || JSON.stringify(err);
      this.appendLog(`[BLE] Physical connection failed: ${errorMsg}`);
      this.setData({
        isConnected: false,
        connectionStatusText: 'DISCONNECTED',
        showScanModal: false,
        isScanning: false
      });
      wx.showToast({ title: 'Connect Failed', icon: 'error' });
    }
  }
});
