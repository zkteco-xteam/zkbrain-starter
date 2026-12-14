import type { ZKBrainManager as ZKBrainManagerType } from '../../libs/zkbrain-sdk';
import { AppLang, getChartLabel, getDict, getLang, t, toggleLang } from '../../utils/i18n';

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

const initialLang: AppLang = getLang();
const initialDict = getDict(initialLang);

/**
 * 1:1 DeviceScreen & DeviceShowTable Clone - WeChat Mini Program Edition
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */
Page({
  data: {
    lang: initialLang as AppLang,
    i18n: initialDict,
    isConnected: false,
    connectionStatusText: initialDict.statusDisconnected,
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
      { key: 'Raw EEG', label: getChartLabel(initialLang, 'Raw EEG'), checked: true },
      { key: 'Signal Quality', label: getChartLabel(initialLang, 'Signal Quality'), checked: true },
      { key: 'Attention', label: getChartLabel(initialLang, 'Attention'), checked: true },
      { key: 'Meditation', label: getChartLabel(initialLang, 'Meditation'), checked: true },
      { key: 'Delta', label: getChartLabel(initialLang, 'Delta'), checked: true },
      { key: 'Theta', label: getChartLabel(initialLang, 'Theta'), checked: true },
      { key: 'Low Alpha', label: getChartLabel(initialLang, 'Low Alpha'), checked: true },
      { key: 'High Alpha', label: getChartLabel(initialLang, 'High Alpha'), checked: true },
      { key: 'Low Beta', label: getChartLabel(initialLang, 'Low Beta'), checked: true },
      { key: 'High Beta', label: getChartLabel(initialLang, 'High Beta'), checked: true },
      { key: 'Low Gamma', label: getChartLabel(initialLang, 'Low Gamma'), checked: true },
      { key: 'Middle Gamma', label: getChartLabel(initialLang, 'Middle Gamma'), checked: true }
    ],

    // Command & Terminal logs
    customCmdInput: '',
    commandLogs: '[System] ZKBrain WeChat MiniProgram console initialized.\n',

    // Modal & Scan state
    showScanModal: false,
    isScanning: false,
    scannedDevices: [] as Array<{ name: string; mac: string; sn?: string; model?: string; rssi: number }>,

    // DFU OTA state
    showDfuModal: false,
    dfuDevices: [] as Array<{ name: string; deviceId: string; sn?: string; otaSn?: string; rssi: number }>,
    selectedDfuMac: '',
    selectedDfuName: '',
    selectedDfuSn: '',
    selectedFirmwarePath: '',
    selectedFirmwareName: initialDict.dfuNoFirmware,
    otaStateName: 'IDLE',
    otaPercent: 0,
    otaSpeed: 0,
    otaMessage: initialDict.dfuReadyMsg,
    isOtaBusy: false
  },

  applyLang(lang: AppLang) {
    const dict = getDict(lang);
    const updatedToggles = this.data.chartToggles.map(item => ({
      ...item,
      label: getChartLabel(lang, item.key)
    }));
    const patch: any = {
      lang,
      i18n: dict,
      chartToggles: updatedToggles,
      connectionStatusText: this.data.isConnected ? dict.statusConnected : dict.statusDisconnected
    };
    if (!this.data.selectedFirmwarePath) {
      patch.selectedFirmwareName = dict.dfuNoFirmware;
    }
    if (this.data.otaStateName === 'IDLE') {
      patch.otaMessage = dict.dfuReadyMsg;
    }
    this.setData(patch);
    wx.setNavigationBarTitle({ title: dict.navIndexTitle });
    const app = getApp<{ globalData: { lang?: AppLang } }>();
    if (app && app.globalData) {
      app.globalData.lang = lang;
    }
  },

  toggleLanguage() {
    const next = toggleLang(this.data.lang);
    this.applyLang(next);
  },

  onShow() {
    const latestLang = getLang();
    this.applyLang(latestLang);
    const app = getApp<{ globalData: { chartDisplaySettings?: Record<string, boolean> } }>();
    const settings = app?.globalData?.chartDisplaySettings;
    if (settings) {
      const synced = this.data.chartToggles.map(item => ({
        ...item,
        checked: settings[item.key] !== false
      }));
      this.setData({ chartToggles: synced });
    }
  },

  pushHistorySample(key: string, val: number, maxLen: number) {
    const app = getApp<{ globalData: { chartHistory?: Record<string, number[]> } }>();
    const history = app?.globalData?.chartHistory;
    if (!history) return;
    if (!history[key]) history[key] = [];
    history[key].push(Number(val) || 0);
    if (history[key].length > maxLen) {
      history[key].shift();
    }
  },

  onLoad() {
    this.applyLang(getLang());

    if (sdk && typeof sdk.init === 'function') {
      sdk.init({ autoEnableRawWave: true });
    }

    // Listen to real-time EEG data (Official SDK event: brainData)
    const handleBrainData = (eeg: any) => {
      const bw = eeg.brainWaves || {};
      const nextBattery = typeof eeg.batteryCapacity === 'number' && eeg.batteryCapacity > 0
        ? eeg.batteryCapacity
        : this.data.batteryLevel;
      const attn = eeg.attentionLevel ?? eeg.attention ?? this.data.attention;
      const medi = eeg.meditationDepth ?? eeg.meditation ?? this.data.meditation;
      const sig = eeg.signal ?? eeg.poorSignal ?? 0;
      const raw = eeg.rawWave ?? this.data.rawEeg;
      const waves = {
        delta: bw.delta ?? eeg.delta ?? this.data.waves.delta,
        theta: bw.theta ?? eeg.theta ?? this.data.waves.theta,
        lowAlpha: bw.lowAlpha ?? eeg.lowAlpha ?? this.data.waves.lowAlpha,
        highAlpha: bw.highAlpha ?? eeg.highAlpha ?? this.data.waves.highAlpha,
        lowBeta: bw.lowBeta ?? eeg.lowBeta ?? this.data.waves.lowBeta,
        highBeta: bw.highBeta ?? eeg.highBeta ?? this.data.waves.highBeta,
        lowGamma: bw.lowGamma ?? eeg.lowGamma ?? this.data.waves.lowGamma,
        middleGamma: bw.middleGamma ?? eeg.middleGamma ?? this.data.waves.middleGamma
      };
      this.pushHistorySample('Signal Quality', sig, 60);
      this.pushHistorySample('Attention', attn, 60);
      this.pushHistorySample('Meditation', medi, 60);
      this.pushHistorySample('Delta', waves.delta, 60);
      this.pushHistorySample('Theta', waves.theta, 60);
      this.pushHistorySample('Low Alpha', waves.lowAlpha, 60);
      this.pushHistorySample('High Alpha', waves.highAlpha, 60);
      this.pushHistorySample('Low Beta', waves.lowBeta, 60);
      this.pushHistorySample('High Beta', waves.highBeta, 60);
      this.pushHistorySample('Low Gamma', waves.lowGamma, 60);
      this.pushHistorySample('Middle Gamma', waves.middleGamma, 60);
      this.setData({
        batteryLevel: nextBattery,
        attention: attn,
        meditation: medi,
        signalQuality: sig,
        rawEeg: raw,
        waves
      });
    };

    if (sdk && typeof sdk.on === 'function') {
      sdk.on('brainData', handleBrainData);
      sdk.on('rawWave', (raw: number) => {
        this.pushHistorySample('Raw EEG', raw, 256);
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
          connectionStatusText: connected ? t(this.data.lang, 'statusReady') : t(this.data.lang, 'statusDisconnected')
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

      sdk.on('dfuDevices', (devices: any[]) => {
        this.setData({ dfuDevices: devices || [] });
      });

      sdk.on('otaProgress', (progress: any) => {
        const stateName = progress?.state || 'IDLE';
        const busy = ['PREPARING', 'CONNECTING', 'STARTING', 'UPLOADING'].includes(stateName);
        this.setData({
          otaStateName: stateName,
          otaPercent: progress?.percent || 0,
          otaSpeed: progress?.speed || 0,
          otaMessage: progress?.error ? `Error: ${progress.error}` : (progress?.message || stateName),
          isOtaBusy: busy
        });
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

  openCloudPage() {
    wx.navigateTo({ url: '/pages/cloud/index' });
  },

  openChartsPage() {
    wx.navigateTo({ url: '/pages/charts/index' });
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
    this.setData({ showDfuModal: true });
  },

  closeDfuModal() {
    if (this.data.isOtaBusy) return;
    sdk?.stopScanDfu?.().catch(() => {});
    this.setData({ showDfuModal: false });
  },

  chooseDfuFirmware() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['zip', 'bin'],
      success: (res: any) => {
        const file = res?.tempFiles?.[0];
        if (!file?.path) return;
        const sizeKB = Math.round((file.size || 0) / 1024);
        this.setData({
          selectedFirmwarePath: file.path,
          selectedFirmwareName: `${file.name || 'firmware.zip'} (${sizeKB} KB)`
        });
        this.appendLog(`[DFU] Firmware ready: ${file.name || file.path}`);
      },
      fail: () => {
        wx.showToast({ title: t(this.data.lang, 'toastFileCancelled'), icon: 'none' });
      }
    });
  },

  selectConnectedForDfu() {
    if (this.data.isOtaBusy || !this.data.isConnected) return;
    this.setData({
      selectedDfuMac: this.data.deviceMac,
      selectedDfuName: this.data.deviceName,
      selectedDfuSn: this.data.deviceSn !== '--' ? this.data.deviceSn : ''
    });
  },

  selectDfuDevice(e: any) {
    if (this.data.isOtaBusy) return;
    const item = e.currentTarget.dataset.item;
    if (!item) return;
    this.setData({
      selectedDfuMac: item.deviceId,
      selectedDfuName: item.name || 'DfuTarg',
      selectedDfuSn: item.otaSn || item.sn || ''
    });
  },

  startDfuScan() {
    this.setData({ showDfuModal: true, otaMessage: t(this.data.lang, 'dfuScanningMsg') });
    const targetSn = this.data.deviceSn && this.data.deviceSn !== '--' ? this.data.deviceSn : undefined;
    this.appendLog(`[DFU] Scanning DFU devices (targetSn=${targetSn || 'ANY'})`);
    sdk?.startScanDfu?.(15000, targetSn)?.catch?.((err: any) => {
      this.appendLog(`[DFU] Scan error: ${err?.message || err}`);
    });
  },

  startOtaUpgrade() {
    const mac = this.data.selectedDfuMac || (this.data.isConnected ? this.data.deviceMac : '');
    const fwPath = this.data.selectedFirmwarePath;
    if (!mac || mac === '--') {
      wx.showToast({ title: t(this.data.lang, 'toastSelectDevice'), icon: 'none' });
      return;
    }
    if (!fwPath) {
      wx.showToast({ title: t(this.data.lang, 'toastSelectFirmware'), icon: 'none' });
      return;
    }
    const targetSn = this.data.selectedDfuSn || (this.data.deviceSn !== '--' ? this.data.deviceSn : undefined);
    this.appendLog(`[DFU] Starting OTA -> ${mac}, file=${this.data.selectedFirmwareName}`);
    sdk?.startOtaUpgrade?.(mac, fwPath, targetSn)?.catch?.((err: any) => {
      this.appendLog(`[DFU] OTA error: ${err?.message || err}`);
    });
  },

  abortOta() {
    sdk?.abortOta?.();
    this.appendLog('[DFU] OTA aborted by user.');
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
        connectionStatusText: t(this.data.lang, 'statusDisconnected'),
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
    const settings: Record<string, boolean> = {};
    const toggles = this.data.chartToggles.map(item => {
      const checked = item.key === key ? !item.checked : item.checked;
      settings[item.key] = checked;
      return { ...item, checked };
    });
    const app = getApp<{ globalData: { chartDisplaySettings?: Record<string, boolean> } }>();
    if (app?.globalData) {
      app.globalData.chartDisplaySettings = settings;
    }
    try {
      wx.setStorageSync('zk_chart_settings', settings);
    } catch (_e) {
      // ignore storage write error
    }
    this.setData({ chartToggles: toggles });
    this.appendLog(`[Chart] Toggle display for: ${key}`);
  },

  // NeuroSky XMW protocol actions
  handleRawOn() {
    this.appendLog('[TX >> XMW] Raw ON (0x15)');
    if (typeof sdk?.enableRawWave === 'function') {
      sdk.enableRawWave(true).catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('0x15')?.catch?.(() => {});
    }
  },

  handleRawOff() {
    this.appendLog('[TX >> XMW] Raw OFF (0x16)');
    if (typeof sdk?.enableRawWave === 'function') {
      sdk.enableRawWave(false).catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('0x16')?.catch?.(() => {});
    }
  },

  handleBandXmwOn() {
    this.appendLog('[TX >> XMW] Band ON (0x17)');
    if (typeof sdk?.enableBandPower === 'function') {
      sdk.enableBandPower(true).catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('0x17')?.catch?.(() => {});
    }
  },

  handleBandXmwOff() {
    this.appendLog('[TX >> XMW] Band OFF (0x18)');
    if (typeof sdk?.enableBandPower === 'function') {
      sdk.enableBandPower(false).catch(() => {});
    } else {
      sdk?.sendAsciiCommand?.('0x18')?.catch?.(() => {});
    }
  },

  handleFilter50() {
    this.appendLog('[TX >> XMW] Notch filter set to 50Hz (0x1B)');
    sdk?.sendAsciiCommand?.('0x1B')?.catch?.(() => {});
  },

  handleFilter60() {
    this.appendLog('[TX >> XMW] Notch filter set to 60Hz (0x1C)');
    sdk?.sendAsciiCommand?.('0x1C')?.catch?.(() => {});
  },

  // ZKBrain proprietary device console actions
  handleEegOn() {
    this.appendLog('[TX >>] eeg_data_on:1');
    sdk?.sendConfigCommand?.({ eeg_data_on: 1 })?.catch?.(() => {});
  },

  handleEegOff() {
    this.appendLog('[TX >>] eeg_data_on:0');
    sdk?.sendConfigCommand?.({ eeg_data_on: 0 })?.catch?.(() => {});
  },

  handleBandOn() {
    this.appendLog('[TX >>] eeg_band_on:1');
    sdk?.sendConfigCommand?.({ eeg_band_on: 1 })?.catch?.(() => {});
  },

  handleBandOff() {
    this.appendLog('[TX >>] eeg_band_on:0');
    sdk?.sendConfigCommand?.({ eeg_band_on: 0 })?.catch?.(() => {});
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
    this.startDfuScan();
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
              title: t(this.data.lang, 'modalBleDisabledTitle'),
              content: t(this.data.lang, 'modalBleDisabledContent'),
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
    wx.showLoading({ title: t(this.data.lang, 'loadingConnecting') });

    try {
      if (sdk && typeof sdk.connect === 'function') {
        await sdk.connect({
          name: item.name,
          deviceId: item.mac,
          rssi: item.rssi ?? -60,
          advertisServiceUUIDs: [],
          isValid: true,
          deviceType: 'headband',
          sn: item.sn || undefined,
          model: item.model || undefined,
        });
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
        connectionStatusText: t(this.data.lang, 'statusConnected'),
        showScanModal: false,
        isScanning: false
      });
      wx.hideLoading();
      wx.showToast({ title: t(this.data.lang, 'toastConnected'), icon: 'success' });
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
        connectionStatusText: t(this.data.lang, 'statusDisconnected'),
        showScanModal: false,
        isScanning: false
      });
      wx.showToast({ title: t(this.data.lang, 'toastConnectFailed'), icon: 'error' });
    }
  }
});
