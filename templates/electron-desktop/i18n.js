(function (global) {
  'use strict';

  const STORAGE_KEY = 'zkbrain_lang';

  const DICT = {
    zh: {
      pageTitle: '设备管理 (DeviceScreen) - ZKBrain Electron 工作站',
      headerTitle: '设备管理 (DeviceScreen)',
      langToggle: 'EN',
      btnSearchBle: '搜索 BLE',
      btnDfuOta: 'DFU 升级',
      badgeAuth: '已授权',
      statusDisconnected: '未连接',
      statusConnected: '已连接',
      chipModel: '型号: {model}',
      deviceBanner: 'MAC: {mac}  |  型号: {model}  |  SN: {sn}',
      tableMacHeader: 'MAC: {mac}',
      btnConnectDevice: '连接设备',
      btnDisconnect: '断开连接',
      cardChannelTitle: '脑电采集通道设置',
      cardChannelSub: '单通道前额贴合固定于左前额 (FP1)',
      chLeftFp1: '左额 (FP1) [已启用]',
      chRightFp2: '右额 (FP2) [不支持]',
      cardChartTitle: '12 项生理指标过滤矩阵',
      cardChartSub: '实时控制 4x3 频谱数据矩阵显示',
      cardNeuroskyTitle: 'Standard XMW 二进制硬件控制台',
      cardNeuroskySub: '直接控制标准 20B 二进制脑电设备寄存器与数据流开关',
      btnIgnition: '点火启动 (0x15+0x17)',
      btnStopXmw: '停止数据流 (0x16+0x18)',
      btn50Hz: '50Hz 陷波 (0x1B)',
      btn60Hz: '60Hz 陷波 (0x1C)',
      btnBatterySky: '查询电量 (0x06)',
      cardNativeTitle: 'ZKBrain 自研设备官方控制台',
      cardNativeSub: '支持 ASCII 控制指令与 MEMS 六轴姿态流',
      memsHeader: 'MEMS 六轴空间姿态（欧拉角与四元数）：',
      btnRate256: '256Hz (rate:2)',
      btnRate512: '512Hz (rate:1)',
      btnMemsOn: '开启 MEMS (mems_on:1)',
      btnMemsOff: '关闭 MEMS (mems_on:0)',
      btnDfuScan: 'DFU 扫描 (dfu_scan:1)',
      customCmdPlaceholder: '输入自定义指令（如 mems_on:1）',
      btnSendCmd: '发送指令',
      terminalTitle: '指令收发与回显终端：',
      terminalClear: '清空',
      terminalReady: '[系统] ZKBrain Electron 桌面工作站已就绪',
      cardWaveTitle: '实时脑电波形与桌面会话导出',
      btnStartRecord: '开始三表录制',
      btnFinishExport: '结束并导出 CSV',
      btnExportEdf: '导出 EDF+',
      btnSelfCheck: '环境自检',
      cardTableTitle: '4x3 全频段频谱指标 (DeviceShowTable)',
      cardTableSub: '1:1 复刻 shared1 控制台；粉色：认知与质量，青色：慢波与 Alpha，黄色：高频段',
      metricAttention: '专注度',
      metricMeditation: '放松度',
      metricQuality: '信号质量',
      metricRawEeg: '原始脑电',
      metricDelta: 'Delta (δ)',
      metricTheta: 'Theta (θ)',
      metricLowAlpha: 'Low Alpha',
      metricHighAlpha: 'High Alpha',
      metricLowBeta: 'Low Beta',
      metricHighBeta: 'High Beta',
      metricLowGamma: 'Low Gamma',
      metricMidGamma: 'Mid Gamma',
      chartRawEeg: '原始脑电',
      chartSignalQuality: '信号质量',
      chartAttention: '专注度',
      chartMeditation: '放松度',
      chartDelta: 'Delta',
      chartTheta: 'Theta',
      chartLowAlpha: 'Low Alpha',
      chartHighAlpha: 'High Alpha',
      chartLowBeta: 'Low Beta',
      chartHighBeta: 'High Beta',
      chartLowGamma: 'Low Gamma',
      chartMidGamma: 'Middle Gamma',
      modalTitle: '搜索附近 BLE 脑电设备',
      modalHint: '扫描完成，请选择要连接的设备：',
      modalBtnConnect: '连接',
      modalBtnRescan: '重新扫描附近设备',
      logBleRequest: '[BLE] 正在请求 Web Bluetooth 设备选择...',
      logBleSelected: '[BLE] 已选择设备：{name} ({id})',
      logBleConnectingGatt: '[BLE] 正在连接 GATT 服务...',
      logBleLinkLost: '[BLE 警告] 物理蓝牙链路意外断开 (gattserverdisconnected)。',
      logDisSn: '[DIS] 解析到设备序列号：{sn}',
      logBleSubscribed: '[BLE] 已订阅 Notify 特征值：{uuid}',
      logBleBoundExact: '[BLE] 已绑定标准 20B 协议目标 Write 特征值：{uuid}',
      logBleBoundFallback: '[BLE] 已绑定备用 Write 特征值：{uuid}',
      logBleSvcEnum: '[BLE] 服务枚举信息：{msg}',
      logXmwAutoRaw: '[TX >> XMW] 已下发 20B 原始波点火包：0x15',
      logXmwAutoBand: '[TX >> XMW] 已下发 20B 频段功率点火包：0x17',
      logAutoIgniteWarn: '[自动点火警告] {msg}',
      logBleCancelled: '[BLE] Web Bluetooth 选择已取消或未授权：{msg}',
      logBleFallback: '[BLE] 当前环境不支持 Web Bluetooth，已切换至模拟设备管理器。',
      logDfuCheck: '[DFU] Web Bluetooth 暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端。',
      alertDfuCheck: 'Web Bluetooth 暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端进行固件升级。',
      logConnected: '[BLE] 已成功连接设备：{name} ({mac}, 型号: {model}, SN: {sn})',
      logDisconnected: '[BLE] 已断开连接并完成 GATT 链路释放。',
      logMockAutoIgnite: '[TX >> XMW] 已自动下发标准 20B 点火帧 (0x15 Raw + 0x17 Band)',
      logChartToggle: '[图表] 切换 {name}: {state}',
      logTxSuccess: '[发送成功] {desc}',
      logTxError: '[发送失败] {desc}: {msg}',
      logTxWarning: '[发送警告] 设备未连接或写入特征值不可用：{desc}',
      logXmwDispatchIgnite: '[TX >> XMW] 正在下发 20 字节标准点火帧：0x15 (Raw) + 0x17 (Band)',
      logXmwDispatchStop: '[TX >> XMW] 正在下发停止数据流指令：0x16 + 0x18',
      descIgniteRaw: '点火 0x15 (Raw)',
      descIgniteBand: '点火 0x17 (Band)',
      descStopRaw: '停止原始波 0x16',
      descStopBand: '停止频段 0x18',
      desc50Hz: '设置 50Hz 陷波滤波',
      desc60Hz: '设置 60Hz 陷波滤波',
      descBattery: '读取设备电量',
      descLicense: '查询授权',
      descVersion: '查询固件版本',
      descEegOn: '开启脑电数据流',
      descEegOff: '关闭脑电数据流',
      descBandOn: '开启频段数据流',
      descBandOff: '关闭频段数据流',
      descRate256: '设置 256Hz 采样率',
      descRate512: '设置 512Hz 采样率',
      descMemsOn: '开启 MEMS 姿态流',
      descMemsOff: '关闭 MEMS 姿态流',
      descDfuScan: '进入 DFU OTA 就绪模式',
      logRecordStart: '[录制] Electron 三表会话录制已启动',
      logRecordExport: '[录制] 已导出 events.csv（共 {rows} 行）',
      logSelfCheck: '[自检] WebBluetooth={ble}, 已连接={connected}, 平台=Electron',
      logExportEdf: '[导出] 已导出 EDF+ 二进制文件（{bytes} 字节，{samples} 采样点）',
      logLangSwitched: '[系统] 界面语言已切换为：简体中文',
      stateOn: '开启',
      stateOff: '关闭',
      tabConsole: '控制台',
      tabCharts: '图表',
      chartsPageTitle: '实时脑电指标图表',
      chartsPageSubtitle: '根据 12 项生理指标过滤矩阵实时渲染折线图',
      chartsEmptyHint: '未勾选任何图表指标，请在控制台开启生理指标过滤矩阵。',
      chartsSamplesLabel: '样本',
      chartsLatestLabel: '当前'
    },
    en: {
      pageTitle: 'Device Management (DeviceScreen) - ZKBrain Electron Workstation',
      headerTitle: 'Device Management (DeviceScreen)',
      langToggle: '中文',
      btnSearchBle: 'Search BLE',
      btnDfuOta: 'DFU OTA',
      badgeAuth: 'Authorized',
      statusDisconnected: 'DISCONNECTED',
      statusConnected: 'CONNECTED',
      chipModel: 'Model: {model}',
      deviceBanner: 'MAC: {mac}  |  Model: {model}  |  SN: {sn}',
      tableMacHeader: 'MAC: {mac}',
      btnConnectDevice: 'Connect Device',
      btnDisconnect: 'Disconnect',
      cardChannelTitle: 'EEG Measurement Channels',
      cardChannelSub: 'Single-channel forehead placement fixed at front-left (FP1)',
      chLeftFp1: 'Left (FP1) [Active]',
      chRightFp2: 'Right (FP2) [Unsupported]',
      cardChartTitle: '12 Physiological Metrics Filter Matrix',
      cardChartSub: 'Controls the 4x3 spectrum matrix visibility in real time',
      cardNeuroskyTitle: 'Standard XMW Binary Hardware Console',
      cardNeuroskySub: 'Directly control Standard 20B binary EEG registers and streaming switches',
      btnIgnition: 'Ignition (0x15+0x17)',
      btnStopXmw: 'Stop (0x16+0x18)',
      btn50Hz: '50Hz Notch (0x1B)',
      btn60Hz: '60Hz Notch (0x1C)',
      btnBatterySky: 'Battery (0x06)',
      cardNativeTitle: 'ZKBrain Native Device Official Console',
      cardNativeSub: 'Supports ASCII control commands and MEMS 6-axis motion stream',
      memsHeader: 'MEMS 6-Axis Spatial Attitude (Euler Angles & Quaternions):',
      btnRate256: '256Hz (rate:2)',
      btnRate512: '512Hz (rate:1)',
      btnMemsOn: 'MEMS ON (mems_on:1)',
      btnMemsOff: 'MEMS OFF (mems_on:0)',
      btnDfuScan: 'DFU Scan (dfu_scan:1)',
      customCmdPlaceholder: 'Custom command (e.g. mems_on:1)',
      btnSendCmd: 'Send Command',
      terminalTitle: 'Command Transmission & Feedback Terminal:',
      terminalClear: 'Clear',
      terminalReady: '[System] ZKBrain Electron Desktop Workstation ready',
      cardWaveTitle: 'Live EEG Waveform & Desktop Session Export',
      btnStartRecord: 'Start 3-Table Record',
      btnFinishExport: 'Finish & Export CSV',
      btnExportEdf: 'Export EDF+',
      btnSelfCheck: 'Self-Check',
      cardTableTitle: '4x3 Full-Band Spectrum Metrics (DeviceShowTable)',
      cardTableSub: '1:1 realization of shared1 console; Pink: Cognitive & Quality, Cyan: Slow & Alpha, Yellow: High Frequency',
      metricAttention: 'Attention',
      metricMeditation: 'Meditation',
      metricQuality: 'Quality',
      metricRawEeg: 'Raw EEG',
      metricDelta: 'Delta',
      metricTheta: 'Theta',
      metricLowAlpha: 'Low Alpha',
      metricHighAlpha: 'High Alpha',
      metricLowBeta: 'Low Beta',
      metricHighBeta: 'High Beta',
      metricLowGamma: 'Low Gamma',
      metricMidGamma: 'Mid Gamma',
      chartRawEeg: 'Raw EEG',
      chartSignalQuality: 'Signal Quality',
      chartAttention: 'Attention',
      chartMeditation: 'Meditation',
      chartDelta: 'Delta',
      chartTheta: 'Theta',
      chartLowAlpha: 'Low Alpha',
      chartHighAlpha: 'High Alpha',
      chartLowBeta: 'Low Beta',
      chartHighBeta: 'High Beta',
      chartLowGamma: 'Low Gamma',
      chartMidGamma: 'Middle Gamma',
      modalTitle: 'Search Nearby BLE BCI Devices',
      modalHint: 'Scan complete. Choose a device to connect:',
      modalBtnConnect: 'Connect',
      modalBtnRescan: 'Rescan Nearby Devices',
      logBleRequest: '[BLE] Requesting Web Bluetooth device selection...',
      logBleSelected: '[BLE] Selected: {name} ({id})',
      logBleConnectingGatt: '[BLE] Connecting to GATT server...',
      logBleLinkLost: '[BLE Warning] Physical link unexpectedly lost (gattserverdisconnected).',
      logDisSn: '[DIS] Resolved Serial Number: {sn}',
      logBleSubscribed: '[BLE] Subscribed to Notify characteristic: {uuid}',
      logBleBoundExact: '[BLE] Bound target Standard 20B Write characteristic: {uuid}',
      logBleBoundFallback: '[BLE] Bound fallback Write characteristic: {uuid}',
      logBleSvcEnum: '[BLE] Service enumeration: {msg}',
      logXmwAutoRaw: '[TX >> XMW] Dispatched 20B Raw stream ignition: 0x15',
      logXmwAutoBand: '[TX >> XMW] Dispatched 20B Band power spectrum ignition: 0x17',
      logAutoIgniteWarn: '[Auto-Ignition Warning] {msg}',
      logBleCancelled: '[BLE] Web Bluetooth dialog cancelled or not permitted: {msg}',
      logBleFallback: '[BLE] Web Bluetooth unavailable, falling back to simulated device manager.',
      logDfuCheck: '[DFU] DFU OTA is not supported over Web Bluetooth. Please use Android / iOS / HarmonyOS native templates.',
      alertDfuCheck: 'Web Bluetooth does not support wireless DFU firmware upgrades. Please use the Android / iOS / HarmonyOS native template.',
      logConnected: '[BLE] Connected successfully to device: {name} ({mac}, Model: {model}, SN: {sn})',
      logDisconnected: '[BLE] Disconnected and GATT link teardown completed.',
      logMockAutoIgnite: '[TX >> XMW] Auto-ignition dispatched: standard 20B frames (0x15 Raw + 0x17 Band)',
      logChartToggle: '[CHART] Toggle {name}: {state}',
      logTxSuccess: '[TX Success] {desc}',
      logTxError: '[TX Error] {desc}: {msg}',
      logTxWarning: '[TX Warning] Device not connected or write characteristic unavailable for: {desc}',
      logXmwDispatchIgnite: '[TX >> XMW] Dispatching 20-byte ignition frames: 0x15 (Raw) + 0x17 (Band)',
      logXmwDispatchStop: '[TX >> XMW] Dispatching stop streaming commands: 0x16 + 0x18',
      descIgniteRaw: 'Ignition 0x15 (Raw)',
      descIgniteBand: 'Ignition 0x17 (Band)',
      descStopRaw: 'Stop Raw 0x16',
      descStopBand: 'Stop Band 0x18',
      desc50Hz: 'Set 50Hz notch filter',
      desc60Hz: 'Set 60Hz notch filter',
      descBattery: 'Read battery level',
      descLicense: 'Check license',
      descVersion: 'Read version',
      descEegOn: 'Enable EEG stream',
      descEegOff: 'Disable EEG stream',
      descBandOn: 'Enable EEG band stream',
      descBandOff: 'Disable EEG band stream',
      descRate256: 'Set 256Hz rate',
      descRate512: 'Set 512Hz rate',
      descMemsOn: 'Enable MEMS motion stream',
      descMemsOff: 'Disable MEMS motion stream',
      descDfuScan: 'DFU OTA Ready Mode',
      logRecordStart: '[Record] Electron 3-table session started',
      logRecordExport: '[Record] Exported events.csv ({rows} rows)',
      logSelfCheck: '[SelfCheck] WebBluetooth={ble}, Connected={connected}, Platform=Electron',
      logExportEdf: '[Export] Exported EDF+ binary ({bytes} bytes, {samples} samples)',
      logLangSwitched: '[System] Language switched to: English',
      stateOn: 'ON',
      stateOff: 'OFF',
      tabConsole: 'Console',
      tabCharts: 'Charts',
      chartsPageTitle: 'Live EEG Metric Charts',
      chartsPageSubtitle: 'Real-time line charts synchronized with the 12 Physiological Metrics Filter Matrix',
      chartsEmptyHint: 'No metrics enabled. Enable metrics in Console -> 12 Physiological Metrics Filter Matrix.',
      chartsSamplesLabel: 'pts',
      chartsLatestLabel: 'Latest'
    }
  };

  function loadInitialLang() {
    try {
      const saved = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'en';
  }

  let currentLang = loadInitialLang();
  const listeners = [];

  function t(key, params) {
    const table = DICT[currentLang] || DICT.zh;
    let text = table[key] !== undefined ? table[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
    if (params) {
      Object.keys(params).forEach(function (k) {
        text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
      });
    }
    return text;
  }

  function applyI18nToDom() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.placeholder = t(key);
    });
  }

  function setLang(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    currentLang = lang;
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    applyI18nToDom();
    listeners.forEach(function (fn) {
      try { fn(lang); } catch (_) {}
    });
  }

  function toggleLang() {
    const next = currentLang === 'zh' ? 'en' : 'zh';
    setLang(next);
    return next;
  }

  function getLang() {
    return currentLang;
  }

  function onLangChange(fn) {
    listeners.push(fn);
    return function () {
      const idx = listeners.indexOf(fn);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  global.ZKBrainI18n = {
    getLang: getLang,
    setLang: setLang,
    toggleLang: toggleLang,
    t: t,
    applyI18nToDom: applyI18nToDom,
    onLangChange: onLangChange
  };
})(typeof window !== 'undefined' ? window : globalThis);
