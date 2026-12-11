export type Lang = 'zh' | 'en';

const STORAGE_KEY = 'zkbrain_lang';

const DICT: Record<Lang, Record<string, string>> = {
  zh: {
    pageTitle: '设备管理 (DeviceScreen) - ZKBrain Web',
    headerTitle: '设备管理 (DeviceScreen)',
    langToggle: 'EN',
    btnSearchBle: '搜索 BLE',
    btnDfuOta: 'DFU 升级',
    badgeAuth: '已授权',
    statusDisconnected: '未连接',
    statusConnected: '已连接',
    chipCore: 'ZKBrain 核心',
    chipSingleCh: '单通道 (FP1)',
    chipAsciiMems: 'ASCII + MEMS',
    chipModel: '型号: {model}',
    btnConnectDevice: '连接设备',
    btnDisconnect: '断开连接',
    deviceSummary: 'ID: {mac}  |  型号: {model}  |  SN: {sn}',
    tableMacHeader: '设备 MAC: {mac}',
    cardChannelTitle: '通道设置',
    chLeftFp1: '左额 (FP1)',
    chRightFp2: '右额 (FP2) [不支持]',
    cardChartTitle: '图表显示设置',
    cardNeuroskyTitle: 'NeuroSky / MindWave 协议控制台',
    cardNeuroskySub: '支持 20 字节二进制点火包、陷波滤波与电量查询',
    btnIgnition: '点火启动 (0x15/17)',
    btnStopXmw: '停止数据流 (0x16/18)',
    btn50Hz: '50Hz 滤波 (0x1B)',
    btn60Hz: '60Hz 滤波 (0x1C)',
    btnBatterySky: '查询电量 (0x06)',
    cardNativeTitle: 'ZKBrain 自研设备官方控制台',
    cardNativeSub: '支持 ASCII 控制指令、MEMS 姿态感知、采样率切换与终端回显',
    btnLicense: '查询授权 (license:?)',
    btnBatteryZk: '查询电量 (battery:?)',
    btnVersion: '查询固件 (version:?)',
    btnEegOn: '开启脑电 (eeg_data_on:1)',
    btnEegOff: '关闭脑电 (eeg_data_on:0)',
    btnBandOn: '开启频段 (eeg_band_on:1)',
    btnBandOff: '关闭频段 (eeg_band_on:0)',
    btnRate256: '256Hz 采样率',
    btnRate512: '512Hz 采样率',
    btnMemsOn: '开启 MEMS (mems_on:1)',
    btnMemsOff: '关闭 MEMS (mems_on:0)',
    btnDfuScan: 'DFU 模式',
    memsTitle: '实时 MEMS 空间姿态（欧拉角与四元数）',
    customCmdPlaceholder: '输入自定义指令（如 mems_on:1 或 sample_rate:512）',
    btnSendCmd: '发送指令',
    terminalTitle: '终端监控:',
    terminalClear: '清空',
    terminalReady: '[系统] ZKBrain Web 控制台已就绪',
    cardWaveTitle: '实时脑电波形与三表 / EDF 会话录制',
    btnZoomOut: '缩小 -',
    btnZoomIn: '放大 +',
    btnStartRecord: '开始录制',
    btnFinishDownload: '结束并下载',
    btnExportEdf: '导出 EDF+',
    btnSelfCheck: '环境自检',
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
    logChartToggle: '[图表] 切换 {name}: {state}',
    logChannelFp1: '[通道] 左额 (FP1): {state}',
    logDfuCheck: '[DFU] Web Bluetooth 暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端。',
    alertDfuCheck: 'Web Bluetooth 暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端进行固件升级。',
    logDisconnectedUser: '[BLE] 用户主动断开连接',
    logEnvNoBle: '[环境错误] 当前浏览器不支持 Web Bluetooth API，请使用 Chrome/Edge 并通过 HTTPS 或 localhost 访问。',
    alertEnvNoBle: '当前浏览器不支持 Web Bluetooth API，请使用 Chrome 或 Edge 浏览器。',
    logBleChoosing: '[BLE] 正在唤起浏览器 Web Bluetooth 设备选择器...',
    logBleConnected: '[BLE] 已成功连接设备：{name}（型号：{model}）',
    logBleError: '[BLE 错误] {msg}',
    logXmwIgnition: '[TX >> XMW] 下发点火包：0x15 (Raw) + 0x17 (Band)',
    logXmwStop: '[TX >> XMW] 停止数据流：0x16 + 0x18',
    logXmw50Hz: '[TX >> XMW] 设置 50Hz 陷波滤波 (0x1B)',
    logXmw60Hz: '[TX >> XMW] 设置 60Hz 陷波滤波 (0x1C)',
    logXmwBattery: '[TX >> XMW] 查询设备电量 (0x06)',
    logMemsOn: '[TX >>] mems_on:1（开启 MEMS 姿态数据流）',
    logMemsOff: '[TX >>] mems_on:0（关闭 MEMS 姿态数据流）',
    logDfuScan: '[TX >>] dfu_scan:1（进入 DFU OTA 就绪模式）',
    logRecordStart: '[录制] 已启动 Web 三表录制会话：{sid}',
    logRecordFinish: '[录制] 录制完成（{sec}秒），已下载 events.csv 与 meta.json',
    logExportEdf: '[EDF+] 已导出 EDF+ 二进制文件（{bytes} 字节）',
    logSelfCheck: '[自检] 全部通过={passed}，检查项数={count}',
    logLangSwitched: '[系统] 界面语言已切换为：简体中文',
    stateOn: '开启',
    stateOff: '关闭',
    tabConsole: '控制台',
    tabCharts: '图表',
    chartsPageTitle: '实时脑电指标图表',
    chartsPageSubtitle: '根据“图表显示设置”中勾选的 12 项指标实时渲染折线图',
    chartsEmptyHint: '未勾选任何图表指标，请在控制台“图表显示设置”中开启。',
    chartsSamplesLabel: '样本',
    chartsLatestLabel: '当前'
  },
  en: {
    pageTitle: 'Device Management (DeviceScreen) - ZKBrain Web',
    headerTitle: 'Device Management (DeviceScreen)',
    langToggle: '中文',
    btnSearchBle: 'Search BLE',
    btnDfuOta: 'DFU OTA',
    badgeAuth: 'Authorized',
    statusDisconnected: 'DISCONNECTED',
    statusConnected: 'CONNECTED',
    chipCore: 'ZKBrain Core',
    chipSingleCh: 'Single-Ch (FP1)',
    chipAsciiMems: 'ASCII + MEMS',
    chipModel: 'Model: {model}',
    btnConnectDevice: 'Connect Device',
    btnDisconnect: 'Disconnect',
    deviceSummary: 'ID: {mac}  |  Model: {model}  |  SN: {sn}',
    tableMacHeader: 'Device MAC: {mac}',
    cardChannelTitle: 'Channel Settings',
    chLeftFp1: 'Left (FP1)',
    chRightFp2: 'Right (FP2) [Unsupported]',
    cardChartTitle: 'Chart Display Settings',
    cardNeuroskyTitle: 'NeuroSky / MindWave Protocol Console',
    cardNeuroskySub: 'Supports 20B binary ignition packets, notch filters, and battery query',
    btnIgnition: 'Ignition (0x15/17)',
    btnStopXmw: 'Stop Stream (0x16/18)',
    btn50Hz: '50Hz Filter (0x1B)',
    btn60Hz: '60Hz Filter (0x1C)',
    btnBatterySky: 'Battery (0x06)',
    cardNativeTitle: 'ZKBrain Native Device Official Console',
    cardNativeSub: 'Supports ASCII control, MEMS motion sensing, sample rate switching, and terminal feedback',
    btnLicense: 'Check License (license:?)',
    btnBatteryZk: 'Battery (battery:?)',
    btnVersion: 'Firmware (version:?)',
    btnEegOn: 'EEG ON (eeg_data_on:1)',
    btnEegOff: 'EEG OFF (eeg_data_on:0)',
    btnBandOn: 'Band ON (eeg_band_on:1)',
    btnBandOff: 'Band OFF (eeg_band_on:0)',
    btnRate256: '256Hz Rate',
    btnRate512: '512Hz Rate',
    btnMemsOn: 'MEMS ON (mems_on:1)',
    btnMemsOff: 'MEMS OFF (mems_on:0)',
    btnDfuScan: 'DFU Mode',
    memsTitle: 'Real-time MEMS Space Attitude (Euler & Quaternion)',
    customCmdPlaceholder: 'Custom command (e.g. mems_on:1 or sample_rate:512)',
    btnSendCmd: 'Send Command',
    terminalTitle: 'Terminal Monitor:',
    terminalClear: 'Clear',
    terminalReady: '[System] ZKBrain Web console ready',
    cardWaveTitle: 'Live EEG Waveform & 3-Table / EDF Session Recorder',
    btnZoomOut: 'Zoom -',
    btnZoomIn: 'Zoom +',
    btnStartRecord: 'Start Record',
    btnFinishDownload: 'Finish & Download',
    btnExportEdf: 'Export EDF+',
    btnSelfCheck: 'Self-Check',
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
    logChartToggle: '[CHART] Toggle {name}: {state}',
    logChannelFp1: '[CHANNEL] Left (FP1): {state}',
    logDfuCheck: '[DFU] DFU OTA is not supported over Web Bluetooth. Please use Android / iOS / HarmonyOS native templates.',
    alertDfuCheck: 'Web Bluetooth does not support Nordic DFU firmware upgrades. Please use the Android / iOS / HarmonyOS native template.',
    logDisconnectedUser: '[BLE] Disconnected by user',
    logEnvNoBle: '[ENV ERROR] Web Bluetooth API is not supported in this browser. Please use Chrome/Edge over HTTPS or localhost.',
    alertEnvNoBle: 'Web Bluetooth API is not supported in this browser. Please use Chrome or Edge.',
    logBleChoosing: '[BLE] Launching browser Web Bluetooth device chooser...',
    logBleConnected: '[BLE] Successfully connected to: {name} (Model: {model})',
    logBleError: '[BLE ERROR] {msg}',
    logXmwIgnition: '[TX >> XMW] Ignition Packet: 0x15 (Raw) + 0x17 (Band)',
    logXmwStop: '[TX >> XMW] Stop transmission: 0x16 + 0x18',
    logXmw50Hz: '[TX >> XMW] Set 50Hz notch filter (0x1B)',
    logXmw60Hz: '[TX >> XMW] Set 60Hz notch filter (0x1C)',
    logXmwBattery: '[TX >> XMW] Read battery level (0x06)',
    logMemsOn: '[TX >>] mems_on:1 (Enable MEMS Motion Stream)',
    logMemsOff: '[TX >>] mems_on:0 (Disable MEMS Motion Stream)',
    logDfuScan: '[TX >>] dfu_scan:1 (Enter DFU OTA Ready Mode)',
    logRecordStart: '[Record] Started Web 3-table session: {sid}',
    logRecordFinish: '[Record] Finished ({sec}s), downloaded events.csv & meta.json',
    logExportEdf: '[EDF+] Exported EDF+ binary ({bytes} bytes)',
    logSelfCheck: '[SelfCheck] allPassed={passed} checks={count}',
    logLangSwitched: '[System] Language switched to: English',
    stateOn: 'ON',
    stateOff: 'OFF',
    tabConsole: 'Console',
    tabCharts: 'Charts',
    chartsPageTitle: 'Live EEG Metric Charts',
    chartsPageSubtitle: 'Real-time line charts synchronized with the 12 Chart Display Settings toggles',
    chartsEmptyHint: 'No metrics enabled. Enable metrics in Console -> Chart Display Settings.',
    chartsSamplesLabel: 'pts',
    chartsLatestLabel: 'Latest'
  }
};

function loadInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en';
}

let currentLang: Lang = loadInitialLang();
const listeners: Array<(lang: Lang) => void> = [];

export function getLang(): Lang {
  return currentLang;
}

export function setLang(lang: Lang): void {
  if (lang !== 'zh' && lang !== 'en') return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  applyI18nToDom();
  listeners.forEach((fn) => fn(lang));
}

export function toggleLang(): Lang {
  const next: Lang = currentLang === 'zh' ? 'en' : 'zh';
  setLang(next);
  return next;
}

export function onLangChange(fn: (lang: Lang) => void): () => void {
  listeners.push(fn);
  return () => {
    const idx = listeners.indexOf(fn);
    if (idx >= 0) listeners.splice(idx, 1);
  };
}

export function t(key: string, params?: Record<string, string | number>): string {
  const table = DICT[currentLang] || DICT.zh;
  let text = table[key] ?? DICT.en[key] ?? key;
  if (params) {
    Object.keys(params).forEach((k) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(params[k]));
    });
  }
  return text;
}

export function applyI18nToDom(): void {
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('pageTitle');

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.placeholder = t(key);
    }
  });
}
