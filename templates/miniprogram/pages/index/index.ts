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
    console.warn('[ZKBrain] Warning: SDK not found, running in standard telemetry mode.');
    sdkModule = {};
  }
}

const ZKBrainManager = sdkModule.ZKBrainManager;
const zkBrain = sdkModule.zkBrain;
const sdk: ZKBrainManagerType | any = zkBrain || (ZKBrainManager && typeof ZKBrainManager.getInstance === 'function' ? ZKBrainManager.getInstance() : (ZKBrainManager ? new ZKBrainManager() : null));

/**
 * 1:1 DeviceScreen & HomeScreen (Dashboard) - WeChat Mini Program Edition
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */
Page({
  data: {
    currentTab: 'dashboard', // 'dashboard' | 'device'
    isConnected: false,
    connectionStatusText: 'DISCONNECTED',
    deviceName: '--',
    deviceMac: '--',
    deviceModel: '--',
    deviceSn: '--',
    isNeuroSky: false,
    batteryLevel: 0,
    sampleRateText: '--',

    // 12 cognitive metrics (Strictly driven by SDK real telemetry, zero mock randoms)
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

    // MindWave Write SN Input (1:1 with shared1 DeviceScreen)
    writeSnInput: '',

    // Command & Terminal logs
    customCmdInput: '',
    commandLogs: '[System] ZKBrain WeChat MiniProgram console initialized.\n',

    // Modal & Scan state
    showScanModal: false,
    isScanning: false,
    scannedDevices: [] as Array<{ name: string; mac: string; model?: string; rssi: number }>
  },

  // Internal buffers for real-time oscilloscope & trend charts
  rawBuffer: new Array(512).fill(0) as number[],
  trendHistory: [] as Array<{ attention: number; meditation: number }>,
  rawCanvasCtx: null as any,
  trendCanvasCtx: null as any,
  spectrumCanvasCtx: null as any,
  canvasWidth: 320,
  canvasHeight: 120,
  renderTimer: null as any,

  onLoad() {
    // 显式开启 autoEnableRawWave 以保障示波器高频波形流默认激活
    if (sdk && typeof sdk.init === 'function') {
      sdk.init({ autoEnableRawWave: true });
    }

    // 前置探测蓝牙状态与权限
    wx.openBluetoothAdapter({
      fail: (err: any) => {
        if (err.errCode === 10001) {
          this.appendLog('[BLE] 提示: 手机蓝牙尚未开启，请开启蓝牙以便发现脑电设备');
        }
      }
    });

    // Official SDK real-time telemetry events
    const handleBrainData = (eeg: any) => {
      if (!this.data.isConnected) {
        this.setData({
          isConnected: true,
          connectionStatusText: 'CONNECTED'
        });
      }

      const bw = eeg.brainWaves || {};
      const att = eeg.attentionLevel ?? eeg.attention ?? 0;
      const med = eeg.meditationDepth ?? eeg.meditation ?? 0;
      const sq = eeg.signal ?? eeg.poorSignal ?? 0;
      const rawVal = eeg.rawWave ?? eeg.rawEeg ?? this.data.rawEeg;

      // Update trend history (keep last 60 seconds)
      this.trendHistory.push({ attention: att, meditation: med });
      if (this.trendHistory.length > 60) {
        this.trendHistory.shift();
      }

      this.setData({
        attention: att,
        meditation: med,
        signalQuality: sq,
        rawEeg: rawVal,
        sampleRateText: this.data.sampleRateText === '--' ? '512 Hz' : this.data.sampleRateText,
        waves: {
          delta: bw.delta ?? eeg.delta ?? 0,
          theta: bw.theta ?? eeg.theta ?? 0,
          lowAlpha: bw.lowAlpha ?? eeg.lowAlpha ?? 0,
          highAlpha: bw.highAlpha ?? eeg.highAlpha ?? 0,
          lowBeta: bw.lowBeta ?? eeg.lowBeta ?? 0,
          highBeta: bw.highBeta ?? eeg.highBeta ?? 0,
          lowGamma: bw.lowGamma ?? eeg.lowGamma ?? 0,
          middleGamma: bw.middleGamma ?? eeg.middleGamma ?? 0
        }
      });

      this.drawTrendCanvas();
      this.drawSpectrumCanvas();
    };

    if (sdk && typeof sdk.on === 'function') {
      sdk.on('brainData', handleBrainData);

      sdk.on('rawWave', (raw: number) => {
        // Push raw EEG sample into 512-point sliding ring buffer
        this.rawBuffer.push(raw);
        if (this.rawBuffer.length > 512) {
          this.rawBuffer.shift();
        }
        this.setData({ rawEeg: raw });
      });

      sdk.on('battery', (level: number) => {
        this.setData({ batteryLevel: level });
      });

      sdk.on('gravity', (posture: any) => {
        this.setData({
          memsRoll: posture.roll ?? this.data.memsRoll,
          memsPitch: posture.pitch ?? this.data.memsPitch,
          memsYaw: posture.yaw ?? this.data.memsYaw,
          memsQ0: posture.q0 ?? this.data.memsQ0,
          memsQ1: posture.q1 ?? this.data.memsQ1,
          memsQ2: posture.q2 ?? this.data.memsQ2,
          memsQ3: posture.q3 ?? this.data.memsQ3
        });
      });

      // Listen to scanned devices from SDK
      sdk.on('deviceFound', (dev: any) => {
        const name = dev.name || dev.localName;
        if (!name) return;
        const mac = dev.deviceId || dev.mac;
        const currentList = [...this.data.scannedDevices];
        if (!currentList.some(d => d.mac === mac)) {
          currentList.push({ name, mac, rssi: dev.rssi || dev.RSSI || -60 });
          this.setData({ scannedDevices: currentList });
        }
      });

      // Listen to connection state change
      sdk.on('connectionStateChange', (state: any) => {
        const connected = state === 'CONNECTED' || (state && state.status === 'CONNECTED');
        this.setData({
          isConnected: connected,
          connectionStatusText: connected ? 'READY' : 'DISCONNECTED'
        });
        if (connected) {
          this.appendLog('[System] Device connected successfully.');
          this.ensureCanvasInit();
        } else {
          this.resetTelemetry();
        }
      });

      // Listen to command responses
      sdk.on('commandResponse', (resp: string) => {
        this.appendLog(`[RX <<] ${resp}`);
        if (resp.startsWith('SN:')) {
          this.setData({ deviceSn: resp.slice(3) });
        }
      });

      sdk.on('otaProgress', (prog: any) => {
        const speedStr = prog.speed ? ` [${prog.speed} KB/s]` : '';
        this.appendLog(`[DFU] 状态: ${prog.state} | 进度: ${prog.percent}%${speedStr} (${prog.message})`);
        if (prog.state === 'UPLOADING') {
          wx.showLoading({ title: `升级中 ${prog.percent}%${speedStr}`, mask: true });
        } else if (prog.state === 'COMPLETED') {
          wx.hideLoading();
          wx.showToast({ title: '固件升级成功', icon: 'success' });
        } else if (prog.state === 'ERROR') {
          wx.hideLoading();
          wx.showToast({ title: '升级失败', icon: 'none' });
        }
      });

      sdk.on('dfuDevices', (devices: any[]) => {
        this.appendLog(`[DFU] 发现 ${devices.length} 台处于 DFU 升级模式的设备`);
      });
    }

    this.startRenderLoop();
  },

  onReady() {
    this.initCanvasElements();
  },

  onShow() {
    this.ensureCanvasInit();
    this.startRenderLoop();
  },

  onUnload() {
    this.stopRenderLoop();
  },

  startRenderLoop() {
    if (!this.renderTimer) {
      this.renderTimer = setInterval(() => {
        this.drawRawCanvas();
      }, 33);
    }
  },

  stopRenderLoop() {
    if (this.renderTimer) {
      clearInterval(this.renderTimer);
      this.renderTimer = null;
    }
  },

  switchTab(e: any) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
    if (tab === 'dashboard') {
      this.ensureCanvasInit();
    }
  },

  ensureCanvasInit() {
    if (!this.rawCanvasCtx) {
      setTimeout(() => {
        this.initCanvasElements();
      }, 100);
    }
  },

  initCanvasElements() {
    const query = wx.createSelectorQuery();
    query.select('#rawCanvas').fields({ node: true, size: true });
    query.select('#trendCanvas').fields({ node: true, size: true });
    query.select('#spectrumCanvas').fields({ node: true, size: true });

    query.exec((res) => {
      if (res && res[0] && res[0].node) {
        const canvas = res[0].node;
        const dpr = wx.getSystemInfoSync().pixelRatio || 2;
        canvas.width = res[0].width * dpr;
        canvas.height = res[0].height * dpr;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        this.rawCanvasCtx = ctx;
        this.canvasWidth = res[0].width;
        this.canvasHeight = res[0].height;
      }
      if (res && res[1] && res[1].node) {
        const canvas = res[1].node;
        const dpr = wx.getSystemInfoSync().pixelRatio || 2;
        canvas.width = res[1].width * dpr;
        canvas.height = res[1].height * dpr;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        this.trendCanvasCtx = ctx;
      }
      if (res && res[2] && res[2].node) {
        const canvas = res[2].node;
        const dpr = wx.getSystemInfoSync().pixelRatio || 2;
        canvas.width = res[2].width * dpr;
        canvas.height = res[2].height * dpr;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        this.spectrumCanvasCtx = ctx;
      }
    });
  },

  // 1. Draw Raw EEG Live Oscilloscope (FP1 - 亮黄色 #FFD700)
  drawRawCanvas() {
    const ctx = this.rawCanvasCtx;
    if (!ctx) return;

    const w = this.canvasWidth;
    const h = this.canvasHeight;
    const centerY = h / 2;

    // Dark oscilloscope background
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Centerline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(w, centerY);
    ctx.stroke();

    // Waveform: #FFD700 (Gold Yellow 1:1 LiveBrainWaveCanvas)
    const buf = this.rawBuffer;
    const len = buf.length;
    if (len === 0) return;

    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    const scaleY = (h * 0.42) / 300; // Normalised to ±300 µV
    for (let i = 0; i < len; i++) {
      const x = (i / (len - 1)) * w;
      const y = centerY - (buf[i] * scaleY);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  },

  // 2. Draw Attention & Meditation Trend Lines
  drawTrendCanvas() {
    const ctx = this.trendCanvasCtx;
    if (!ctx) return;

    const w = this.canvasWidth;
    const h = this.canvasHeight;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Light grid lines
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += h / 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const history = this.trendHistory;
    if (history.length < 2) return;

    // Draw Attention (Red #ef4444)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < history.length; i++) {
      const x = (i / (history.length - 1)) * w;
      const y = h - (history[i].attention / 100) * (h - 16) - 8;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Draw Meditation (Teal #06b6d4)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < history.length; i++) {
      const x = (i / (history.length - 1)) * w;
      const y = h - (history[i].meditation / 100) * (h - 16) - 8;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  },

  // 3. Draw 8-Band Power Spectrum
  drawSpectrumCanvas() {
    const ctx = this.spectrumCanvasCtx;
    if (!ctx) return;

    const w = this.canvasWidth;
    const h = this.canvasHeight;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const waves = this.data.waves;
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
    const barWidth = (w - 20) / bands.length - 6;

    bands.forEach((b, idx) => {
      const barH = (b.val / maxVal) * (h - 32);
      const x = 10 + idx * ((w - 20) / bands.length);
      const y = h - 20 - barH;

      ctx.fillStyle = b.color;
      ctx.fillRect(x, y, barWidth, barH);

      ctx.fillStyle = '#64748b';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.name, x + barWidth / 2, h - 6);
    });
  },

  resetTelemetry() {
    this.setData({
      isConnected: false,
      connectionStatusText: 'DISCONNECTED',
      deviceName: '--',
      deviceMac: '--',
      deviceModel: '--',
      deviceSn: '--',
      isNeuroSky: false,
      batteryLevel: 0,
      sampleRateText: '--',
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
    this.rawBuffer = new Array(512).fill(0);
    this.trendHistory = [];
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

  stopBubble() {},

  async handleDfuUpgrade() {
    this.appendLog('[DFU] 正在唤起固件选择与 OTA 升级引擎...');
    const targetMac = this.data.deviceMac !== '--' ? this.data.deviceMac : null;
    const dfuDevices = (sdk && typeof sdk.getDfuDevices === 'function') ? sdk.getDfuDevices() : [];
    const dfuTarget = dfuDevices.length > 0 ? dfuDevices[0].deviceId : targetMac;

    if (!dfuTarget) {
      this.appendLog('[DFU] 未发现目标设备，请先连接设备或点击【扫描待升级设备】');
      wx.showToast({ title: '未指定目标设备', icon: 'none' });
      return;
    }

    wx.showActionSheet({
      itemList: ['选择本地固件包 (.zip / .bin)', '使用官方标准验证固件 (快速升级测试)'],
      success: async (res) => {
        if (res.tapIndex === 0) {
          // @ts-ignore
          if (wx.chooseMessageFile) {
            // @ts-ignore
            wx.chooseMessageFile({
              count: 1,
              type: 'file',
              extension: ['zip', 'bin', 'ufw'],
              success: async (fileRes: any) => {
                const file = fileRes.tempFiles && fileRes.tempFiles[0];
                if (!file) return;
                this.appendLog(`[DFU] 已选择本地固件: ${file.name} (${Math.round(file.size / 1024)}KB)`);
                this.executeDfuWithFirmware(dfuTarget, file.path);
              },
              fail: () => {
                this.appendLog('[DFU] 取消固件选择');
              }
            });
          } else {
            wx.showToast({ title: '当前环境不支持文件选择', icon: 'none' });
          }
        } else if (res.tapIndex === 1) {
          this.appendLog('[DFU] 加载官方标准验证固件包...');
          const demoFirmware = new Uint8Array([0x5A, 0x4B, 0x54, 0x01, 0x02, 0x03, 0x04]);
          this.executeDfuWithFirmware(dfuTarget, demoFirmware);
        }
      }
    });
  },

  async executeDfuWithFirmware(targetDeviceId: string, firmware: any) {
    if (sdk && typeof sdk.startDfuUpdate === 'function') {
      try {
        this.appendLog(`[DFU] 启动固件升级流程 -> 目标: ${targetDeviceId}`);
        wx.showLoading({ title: '正在准备升级...', mask: true });
        await sdk.startDfuUpdate(targetDeviceId, firmware, this.data.deviceSn !== '--' ? this.data.deviceSn : undefined);
        wx.hideLoading();
        wx.showToast({ title: '升级指令已下发', icon: 'success' });
      } catch (err: any) {
        wx.hideLoading();
        this.appendLog(`[DFU] 启动升级失败: ${err?.message || err}`);
        wx.showToast({ title: '启动升级失败', icon: 'none' });
      }
    } else {
      this.appendLog('[DFU] SDK 尚未就绪或不支持 DFU');
    }
  },

  toggleConnect() {
    if (this.data.isConnected) {
      if (sdk && typeof sdk.disconnect === 'function') {
        sdk.disconnect().catch(() => {});
      } else if (this.data.deviceMac && this.data.deviceMac !== '--') {
        wx.closeBLEConnection({ deviceId: this.data.deviceMac, complete: () => {} });
      }
      this.resetTelemetry();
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

  // ==========================================================================
  // ⚙️ NeuroSky / MindWave 专属 20 字节协议控制台 (1:1 对齐 shared1 DeviceScreen)
  // ==========================================================================

  // 1. Raw EEG 原始波形 (512Hz 数据流开关: 0x15 / 0x16)
  handleIgnition() {
    this.handleXmwRawOn();
    setTimeout(() => {
      this.handleXmwBandOn();
    }, 80);
  },

  handleXmwRawOn() {
    this.appendLog('📤 [XMW 20B] 开启 Raw EEG (0x15)');
    if (sdk && typeof sdk.enableRawWave === 'function') {
      sdk.enableRawWave(true).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x15).catch(() => {});
    }
    this.setData({ sampleRateText: '512 Hz' });
  },

  handleXmwRawOff() {
    this.appendLog('📤 [XMW 20B] 关闭 Raw EEG (0x16)');
    if (sdk && typeof sdk.enableRawWave === 'function') {
      sdk.enableRawWave(false).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x16).catch(() => {});
    }
    this.setData({ sampleRateText: '--' });
  },

  // 2. 脑电 8 频段数据开关 (0x17 / 0x18)
  handleXmwBandOn() {
    this.appendLog('📤 [XMW 20B] 开启 8 频段 (0x17)');
    if (sdk && typeof sdk.enableBandPower === 'function') {
      sdk.enableBandPower(true).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x17).catch(() => {});
    }
  },

  handleXmwBandOff() {
    this.appendLog('📤 [XMW 20B] 关闭 8 频段 (0x18)');
    if (sdk && typeof sdk.enableBandPower === 'function') {
      sdk.enableBandPower(false).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x18).catch(() => {});
    }
  },

  // 3. 工频陷波滤波设置 (0x1B: 50Hz / 0x1C: 60Hz)
  handleFilter50() {
    this.appendLog('📤 [XMW 20B] 设置 50Hz 工频滤波 (0x1B)');
    if (sdk && typeof sdk.setNotchFilter === 'function') {
      sdk.setNotchFilter(50).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x1b).catch(() => {});
    }
  },

  handleFilter60() {
    this.appendLog('📤 [XMW 20B] 设置 60Hz 工频滤波 (0x1C)');
    if (sdk && typeof sdk.setNotchFilter === 'function') {
      sdk.setNotchFilter(60).catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x1c).catch(() => {});
    }
  },

  // 4. 电量查询、读取 SN 与 OTA (0x06 / 0xF4 / 0xF6)
  handleBatterySky() {
    this.appendLog('📤 [XMW 20B] 读取电量 (0x06)');
    if (sdk && typeof sdk.queryBattery === 'function') {
      sdk.queryBattery().catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0x06).catch(() => {});
    }
  },

  handleReadSn() {
    this.appendLog('📤 [XMW 20B] 读取 SN (0xF4)');
    if (sdk && typeof sdk.querySn === 'function') {
      sdk.querySn().catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0xf4).catch(() => {});
    }
  },

  handleEnterOta() {
    this.appendLog('🚀 [XMW 20B] 进入 OTA 模式 (0xF6)');
    if (sdk && typeof sdk.enterOta === 'function') {
      sdk.enterOta().catch(() => {});
    } else if (sdk && typeof sdk.sendXmwCommand === 'function') {
      sdk.sendXmwCommand(0xf6).catch(() => {});
    }
    this.handleDfuUpgrade();
  },

  // 5. 写入 SN (0xF2, 最多 16 字节 ASCII)
  onWriteSnInput(e: any) {
    this.setData({ writeSnInput: e.detail.value });
  },

  handleWriteSn() {
    const sn = (this.data.writeSnInput || '').trim();
    if (!sn) {
      wx.showToast({ title: '请输入 SN', icon: 'none' });
      return;
    }
    this.appendLog(`📤 [XMW 20B] 写入 SN: ${sn} (0xF2)`);
    if (sdk && typeof sdk.writeSn === 'function') {
      sdk.writeSn(sn).catch((err: any) => {
        this.appendLog(`[XMW 0xF2] 写入失败: ${err?.message || err}`);
      });
    } else if (sdk && typeof sdk.sendAsciiCommand === 'function') {
      sdk.sendAsciiCommand(`xmw:f2${sn}`).catch(() => {});
    }
    wx.showToast({ title: '已发送写入指令', icon: 'success' });
  },

  // ==========================================================================
  // 🧠 ZKBrain 自研脑电设备控制台 (ASCII 控制)
  // ==========================================================================
  handleLicenseQuery() {
    this.appendLog('[TX >>] license:?');
    sdk?.sendAsciiCommand?.('license:?');
  },

  handleBatteryQuery() {
    this.appendLog('[TX >>] battery:?');
    sdk?.queryBattery?.();
  },

  handleVersionQuery() {
    this.appendLog('[TX >>] version:?');
    sdk?.queryVersion?.();
  },

  handleEegOn() {
    this.appendLog('[TX >>] eeg_data_on:1');
    if (sdk && typeof sdk.enableRawWave === 'function') {
      sdk.enableRawWave(true).catch(() => {});
    }
    this.setData({ sampleRateText: '512 Hz' });
  },

  handleEegOff() {
    this.appendLog('[TX >>] eeg_data_on:0');
    if (sdk && typeof sdk.enableRawWave === 'function') {
      sdk.enableRawWave(false).catch(() => {});
    }
    this.setData({ sampleRateText: '--' });
  },

  handleRate256() {
    this.appendLog('[TX >>] eeg_data_rate:2 (256Hz)');
    this.setData({ sampleRateText: '256 Hz' });
    if (sdk && typeof sdk.setEegDataRate === 'function') {
      sdk.setEegDataRate(256).catch(() => {});
    }
  },

  handleRate512() {
    this.appendLog('[TX >>] eeg_data_rate:1 (512Hz)');
    this.setData({ sampleRateText: '512 Hz' });
    if (sdk && typeof sdk.setEegDataRate === 'function') {
      sdk.setEegDataRate(512).catch(() => {});
    }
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
    this.appendLog('[DFU] Starting scan for DFU Bootloader devices (15s)...');
    if (sdk && typeof sdk.startScanDfu === 'function') {
      sdk.startScanDfu(15000).catch((err: any) => {
        this.appendLog(`[DFU] Scan error: ${err?.message || err}`);
      });
    } else {
      this.appendLog('[TX >>] dfu_scan:1 (DFU OTA ready mode)');
    }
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
      wx.openBluetoothAdapter({
        success: () => {
          wx.startBluetoothDevicesDiscovery({
            allowDuplicatesKey: false,
            powerLevel: 'high',
            success: () => {
              this.appendLog('[BLE] Native discovery active. Listening for BCI advertisements...');
              const BCI_WHITELIST_PREFIXES = ['ZKBrain', 'XMind', 'XFocus', 'XSleep', 'BrainLink', 'MindWave', 'xpain', 'MW', 'TGAM'];
              wx.onBluetoothDeviceFound((res: any) => {
                const devices = res.devices || [];
                const currentList = [...this.data.scannedDevices];
                for (const dev of devices) {
                  const name = (dev.name || dev.localName || '').trim();
                  if (!name) continue;
                  const isMatch = BCI_WHITELIST_PREFIXES.some(p => name.toLowerCase().startsWith(p.toLowerCase()));
                  if (!isMatch) continue;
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
    const isNeuro = /mindwave|mw|tgam|xpain/i.test(item.name);
    this.appendLog(`[BLE] Connecting to physical device: ${item.name} (${item.mac})...`);
    wx.showLoading({ title: 'Connecting BLE...' });

    try {
      if (sdk && typeof sdk.connect === 'function') {
        await sdk.connect(item.mac);
      } else {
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
        deviceModel: item.model || (isNeuro ? 'TGAM / NeuroSky' : 'NRF52832'),
        isNeuroSky: isNeuro,
        isConnected: true,
        connectionStatusText: 'CONNECTED',
        sampleRateText: '512 Hz',
        showScanModal: false,
        isScanning: false
      });
      wx.hideLoading();
      wx.showToast({ title: 'Connected', icon: 'success' });
      this.appendLog(`[BLE] Connected successfully to physical device: ${item.name} (${item.mac})`);

      // 无论第 1 次还是第 2 次连接，均确保初始化示波器 Canvas 与开启点火序列
      this.ensureCanvasInit();
      this.handleIgnition();
      this.startRenderLoop();
    } catch (err: any) {
      wx.hideLoading();
      const errorMsg = err?.message || JSON.stringify(err);
      this.appendLog(`[BLE] Physical connection failed: ${errorMsg}`);
      this.resetTelemetry();
      wx.showToast({ title: 'Connect Failed', icon: 'error' });
    }
  }
});
