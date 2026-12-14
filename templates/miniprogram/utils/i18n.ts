export type AppLang = 'zh' | 'en';

export interface I18nDict {
  langSwitchBtn: string;
  navIndexTitle: string;
  navCloudTitle: string;
  navChartsTitle: string;
  // Index Header
  pageTitle: string;
  btnSearch: string;
  btnDfuUpgrade: string;
  btnCloud: string;
  btnCharts: string;
  badgeAuthorized: string;
  // Device Status Card
  statusConnected: string;
  statusReady: string;
  statusDisconnected: string;
  labelModel: string;
  badgeCore: string;
  badgeSingleCh: string;
  btnDisconnect: string;
  btnScanConnect: string;
  // Channel Settings
  channelSettings: string;
  channelLeftFp1: string;
  channelRightFp2: string;
  // Chart Display Settings
  chartSettings: string;
  // NeuroSky Console
  neuroSkyTitle: string;
  neuroSkySubtitle: string;
  btnRawOn: string;
  btnRawOff: string;
  btnBandXmwOn: string;
  btnBandXmwOff: string;
  btnNotch50: string;
  btnNotch60: string;
  btnBatterySky: string;
  // ZKBrain Proprietary Console
  zkConsoleTitle: string;
  zkConsoleSubtitle: string;
  btnLicense: string;
  btnBattery: string;
  btnVersion: string;
  btnStartEeg: string;
  btnStopEeg: string;
  btnStartBand: string;
  btnStopBand: string;
  btnRate256: string;
  btnRate512: string;
  btnStartMems: string;
  btnStopMems: string;
  btnDfuScan: string;
  memsHeader: string;
  memsEuler: string;
  memsQuat: string;
  customCmdPlaceholder: string;
  btnSend: string;
  terminalMonitor: string;
  btnClear: string;
  // Spectrum Table
  deviceMacPrefix: string;
  metricAttention: string;
  metricMeditation: string;
  metricQuality: string;
  metricRawEeg: string;
  metricDelta: string;
  metricTheta: string;
  metricLowAlpha: string;
  metricHighAlpha: string;
  metricLowBeta: string;
  metricHighBeta: string;
  metricLowGamma: string;
  metricMidGamma: string;
  // Scan Modal
  scanModalTitle: string;
  scanStatusScanning: string;
  scanStatusDone: string;
  btnConnect: string;
  scanEmptyTip: string;
  btnScanning: string;
  btnRescan: string;
  // DFU Modal
  dfuModalTitle: string;
  dfuNoFirmware: string;
  dfuSelectFile: string;
  dfuTarget: string;
  dfuNone: string;
  dfuConnectedTag: string;
  dfuSelected: string;
  dfuUse: string;
  dfuSelect: string;
  dfuEmptyTip: string;
  dfuReadyMsg: string;
  dfuScanningMsg: string;
  btnAbortOta: string;
  btnScanDfu: string;
  btnStartOta: string;
  // Toasts & Modals
  toastFileCancelled: string;
  toastSelectDevice: string;
  toastSelectFirmware: string;
  modalBleDisabledTitle: string;
  modalBleDisabledContent: string;
  loadingConnecting: string;
  toastConnected: string;
  toastConnectFailed: string;
  // Cloud Page
  cloudPageTitle: string;
  cloudWizardTitle: string;
  cloudDeviceConnectedPrefix: string;
  cloudDeviceDisconnected: string;
  cloudPillStep1: string;
  cloudPillStep2: string;
  cloudPillStep3: string;
  cloudPillStep4: string;
  cloudStatusDone: string;
  cloudStatusPending: string;
  cloudStep1Title: string;
  cloudBaseUrlPlaceholder: string;
  cloudUserIdPlaceholder: string;
  cloudBtnLogin: string;
  cloudStep2Title: string;
  cloudBtnStartBaseline: string;
  cloudBtnStopUploadBaseline: string;
  cloudBtnStopUpload: string;
  cloudBtnForceStop: string;
  cloudBtnQueryBaselines: string;
  cloudStep3Title: string;
  cloudBaselineReadyTip: string;
  cloudBaselineMissingTip: string;
  cloudBtnStartCapture: string;
  cloudBtnSyncPending: string;
  cloudUploadProgressLabel: string;
  cloudBtnCopySig: string;
  cloudStep4Title: string;
  cloudSessionIdPlaceholder: string;
  cloudBtnRunAnalysis: string;
  cloudBtnFetchDetail: string;
  cloudBtnReportPresign: string;
  cloudBtnCopyMetrics: string;
  cloudBtnCopyPdf: string;
  cloudHistorySectionTitle: string;
  cloudHistoryKeywordPlaceholder: string;
  cloudBtnUserHistory: string;
  cloudBtnPagedHistory: string;
  cloudBtnFillStep4: string;
  cloudBtnViewPdf: string;
  cloudLogTitle: string;
  cloudLogWaiting: string;
  cloudStatusActive: string;
  cloudStatusDisabled: string;
  cloudStatusUnbound: string;
  cloudSessionDone: string;
  cloudSessionRunning: string;
  cloudSessionFailed: string;
  cloudSessionPending: string;
  cloudBtnHistory: string;
  // Charts Page
  chartsPageTitle: string;
  chartsPageSubtitle: string;
  chartsEmptyHint: string;
  chartsSamplesLabel: string;
  chartsLatestLabel: string;
}

const STORAGE_KEY = 'zk_lang';

const ZH_DICT: I18nDict = {
  langSwitchBtn: 'EN',
  navIndexTitle: 'ZKBrain 脑机控制台',
  navCloudTitle: '云端采集与分析',
  navChartsTitle: '实时脑电图表',
  pageTitle: '设备管理',
  btnSearch: '🔍 搜索',
  btnDfuUpgrade: '🚀 DFU 升级',
  btnCloud: '☁️ 云录制',
  btnCharts: '📈 图表',
  badgeAuthorized: '已授权',
  statusConnected: '已连接',
  statusReady: '已就绪',
  statusDisconnected: '未连接',
  labelModel: '型号',
  badgeCore: 'ZKBrain 核心',
  badgeSingleCh: '单通道 (FP1)',
  btnDisconnect: '断开连接',
  btnScanConnect: '扫描并连接',
  channelSettings: '通道设置',
  channelLeftFp1: '左前额 (FP1)',
  channelRightFp2: '右前额 (FP2) [不支持]',
  chartSettings: '图表显示设置',
  neuroSkyTitle: 'NeuroSky / MindWave 协议控制台',
  neuroSkySubtitle: '支持 20 字节二进制点火帧、陷波滤波与电量遥测',
  btnRawOn: '开启 Raw (0x15)',
  btnRawOff: '关闭 Raw (0x16)',
  btnBandXmwOn: '开启 Band (0x17)',
  btnBandXmwOff: '关闭 Band (0x18)',
  btnNotch50: '50Hz 陷波 (0x1B)',
  btnNotch60: '60Hz 陷波 (0x1C)',
  btnBatterySky: '电量查询 (0x06)',
  zkConsoleTitle: 'ZKBrain 自研设备控制台',
  zkConsoleSubtitle: '支持 ASCII 指令控制、MEMS 姿态感知、采样率切换与终端监视',
  btnLicense: '授权查询',
  btnBattery: '电量',
  btnVersion: '版本',
  btnStartEeg: '开启 EEG',
  btnStopEeg: '停止 EEG',
  btnStartBand: '开启频段',
  btnStopBand: '停止频段',
  btnRate256: '256Hz 采样',
  btnRate512: '512Hz 采样',
  btnStartMems: '开启 MEMS',
  btnStopMems: '停止 MEMS',
  btnDfuScan: 'DFU 扫描',
  memsHeader: '📐 实时 MEMS 姿态（欧拉角与四元数）',
  memsEuler: '欧拉角',
  memsQuat: '四元数',
  customCmdPlaceholder: '自定义指令（如 mems_on:1）',
  btnSend: '发送',
  terminalMonitor: '终端监视器：',
  btnClear: '清空',
  deviceMacPrefix: '设备 MAC',
  metricAttention: '专注度',
  metricMeditation: '放松度',
  metricQuality: '信号质量',
  metricRawEeg: '原始脑电',
  metricDelta: 'Delta 波',
  metricTheta: 'Theta 波',
  metricLowAlpha: '低 Alpha',
  metricHighAlpha: '高 Alpha',
  metricLowBeta: '低 Beta',
  metricHighBeta: '高 Beta',
  metricLowGamma: '低 Gamma',
  metricMidGamma: '中 Gamma',
  scanModalTitle: '🔍 搜索附近脑电设备',
  scanStatusScanning: '正在扫描附近的 BLE 脑电设备...',
  scanStatusDone: '扫描完成',
  btnConnect: '连接',
  scanEmptyTip: '未发现脑电设备，请确认设备已开机。',
  btnScanning: '扫描中...',
  btnRescan: '重新扫描',
  dfuModalTitle: '🚀 DFU 固件升级',
  dfuNoFirmware: '未选择固件 (.zip / .bin)',
  dfuSelectFile: '选择固件',
  dfuTarget: '目标设备',
  dfuNone: '无',
  dfuConnectedTag: '已连接',
  dfuSelected: '已选',
  dfuUse: '使用',
  dfuSelect: '选择',
  dfuEmptyTip: '未发现 DFU 设备，请点击“扫描 DFU”搜索。',
  dfuReadyMsg: '已就绪，可开始 DFU 固件升级',
  dfuScanningMsg: '正在扫描 DFU 设备...',
  btnAbortOta: '中止 OTA',
  btnScanDfu: '扫描 DFU',
  btnStartOta: '开始 OTA',
  toastFileCancelled: '已取消选择文件',
  toastSelectDevice: '请先选择目标设备',
  toastSelectFirmware: '请先选择 .zip/.bin 固件',
  modalBleDisabledTitle: '蓝牙未开启',
  modalBleDisabledContent: '请开启手机蓝牙以搜索脑电头环设备。',
  loadingConnecting: '正在连接蓝牙...',
  toastConnected: '连接成功',
  toastConnectFailed: '连接失败',
  cloudPageTitle: '云端采集与分析',
  cloudWizardTitle: 'Brainscape 标准接入向导',
  cloudDeviceConnectedPrefix: '脑环已连: ',
  cloudDeviceDisconnected: '未连脑环',
  cloudPillStep1: '1. 登录鉴权',
  cloudPillStep2: '2. 用户基线',
  cloudPillStep3: '3. 采集上传',
  cloudPillStep4: '4. 分析报告',
  cloudStatusDone: '已完成',
  cloudStatusPending: '待执行',
  cloudStep1Title: '开发者登录与签名凭证',
  cloudBaseUrlPlaceholder: '服务地址 (Base URL)',
  cloudUserIdPlaceholder: '用户 ID (User ID)',
  cloudBtnLogin: '🔑 登录并获取 API Token',
  cloudStep2Title: '采集与上传用户基线',
  cloudBtnStartBaseline: '🔴 开始基线采集',
  cloudBtnStopUploadBaseline: '⏹️ 停止并上传基线',
  cloudBtnStopUpload: '⏹️ 停止并上传',
  cloudBtnForceStop: '🛑 强制终止',
  cloudBtnQueryBaselines: '🔄 查询用户基线',
  cloudStep3Title: '采集任务与云端上传',
  cloudBaselineReadyTip: '✅ 云端已有用户基线，本次任务有效时长 ≥60s 即可（自动复用基线）',
  cloudBaselineMissingTip: 'ℹ️ 尚未检测到云端基线，建议完成 Step 2 或采集总时长 ≥90s',
  cloudBtnStartCapture: '🔴 开始采集',
  cloudBtnSyncPending: '🔄 同步离线待传队列',
  cloudUploadProgressLabel: '上传进度',
  cloudBtnCopySig: '复制签名',
  cloudStep4Title: '算法分析与历史列表',
  cloudSessionIdPlaceholder: '目标 Session ID',
  cloudBtnRunAnalysis: '🚀 开始分析并轮询报告',
  cloudBtnFetchDetail: '🔎 查详情',
  cloudBtnReportPresign: '🔗 获取报告链接',
  cloudBtnCopyMetrics: '📊 复制 Metrics 链接',
  cloudBtnCopyPdf: '📄 复制 PDF 链接',
  cloudHistorySectionTitle: '会话历史列表',
  cloudHistoryKeywordPlaceholder: '关键词 / SN 筛选',
  cloudBtnUserHistory: '👤 用户历史列表',
  cloudBtnPagedHistory: '📜 分页列表',
  cloudBtnFillStep4: '填入 Step 4',
  cloudBtnViewPdf: '📄 查看 PDF',
  cloudLogTitle: 'API 联调日志',
  cloudLogWaiting: '等待操作...',
  cloudStatusActive: '启用 (2)',
  cloudStatusDisabled: '禁用 (1)',
  cloudStatusUnbound: '未绑定',
  cloudSessionDone: '已完成',
  cloudSessionRunning: '分析中',
  cloudSessionFailed: '失败',
  cloudSessionPending: '未开始',
  cloudBtnHistory: '历史记录',
  chartsPageTitle: '实时脑电指标图表',
  chartsPageSubtitle: '根据“图表显示设置”勾选的 12 项指标实时绘制折线图',
  chartsEmptyHint: '未勾选任何图表指标，请返回控制台开启“图表显示设置”。',
  chartsSamplesLabel: '样本',
  chartsLatestLabel: '当前',
};

const EN_DICT: I18nDict = {
  langSwitchBtn: '中文',
  navIndexTitle: 'ZKBrain BCI Console',
  navCloudTitle: 'Cloud Capture & Analysis',
  navChartsTitle: 'Live EEG Charts',
  pageTitle: 'Device Management',
  btnSearch: '🔍 Search',
  btnDfuUpgrade: '🚀 DFU Upgrade',
  btnCloud: '☁️ Cloud',
  btnCharts: '📈 Charts',
  badgeAuthorized: 'Authorized',
  statusConnected: 'CONNECTED',
  statusReady: 'READY',
  statusDisconnected: 'DISCONNECTED',
  labelModel: 'Model',
  badgeCore: 'ZKBrain Core',
  badgeSingleCh: 'Single-Ch (FP1)',
  btnDisconnect: 'Disconnect',
  btnScanConnect: 'Scan & Connect',
  channelSettings: 'Channel Settings',
  channelLeftFp1: 'Left (FP1)',
  channelRightFp2: 'Right (FP2) [Unsupported]',
  chartSettings: 'Chart Display Settings',
  neuroSkyTitle: 'NeuroSky / MindWave Protocol Console',
  neuroSkySubtitle: 'Supports 20-byte binary ignition frame, notch filter, and battery telemetry',
  btnRawOn: 'Raw ON (0x15)',
  btnRawOff: 'Raw OFF (0x16)',
  btnBandXmwOn: 'Band ON (0x17)',
  btnBandXmwOff: 'Band OFF (0x18)',
  btnNotch50: '50Hz Notch (0x1B)',
  btnNotch60: '60Hz Notch (0x1C)',
  btnBatterySky: 'Battery (0x06)',
  zkConsoleTitle: 'ZKBrain Proprietary Device Console',
  zkConsoleSubtitle: 'Supports ASCII control, MEMS posture sensing, sample rate switching and terminal monitor',
  btnLicense: 'License',
  btnBattery: 'Battery',
  btnVersion: 'Version',
  btnStartEeg: 'Start EEG',
  btnStopEeg: 'Stop EEG',
  btnStartBand: 'Start Band',
  btnStopBand: 'Stop Band',
  btnRate256: '256Hz Rate',
  btnRate512: '512Hz Rate',
  btnStartMems: 'Start MEMS',
  btnStopMems: 'Stop MEMS',
  btnDfuScan: 'DFU Scan',
  memsHeader: '📐 Realtime MEMS Posture (Euler & Quaternion)',
  memsEuler: 'Euler',
  memsQuat: 'Quat',
  customCmdPlaceholder: 'Custom command (e.g. mems_on:1)',
  btnSend: 'Send',
  terminalMonitor: 'Terminal Monitor:',
  btnClear: 'Clear',
  deviceMacPrefix: 'Device MAC',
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
  scanModalTitle: '🔍 Search Nearby BCI Devices',
  scanStatusScanning: 'Scanning for nearby BLE BCI devices...',
  scanStatusDone: 'Scan completed',
  btnConnect: 'Connect',
  scanEmptyTip: 'No BCI devices found. Please ensure device is powered on.',
  btnScanning: 'Scanning...',
  btnRescan: 'Rescan',
  dfuModalTitle: '🚀 DFU Firmware Upgrade',
  dfuNoFirmware: 'No firmware selected (.zip / .bin)',
  dfuSelectFile: 'Select .zip/.bin',
  dfuTarget: 'Target',
  dfuNone: 'None',
  dfuConnectedTag: 'Connected',
  dfuSelected: 'Selected',
  dfuUse: 'Use',
  dfuSelect: 'Select',
  dfuEmptyTip: "No DFU devices found. Tap 'Scan DFU' to search.",
  dfuReadyMsg: 'Ready for DFU firmware upgrade',
  dfuScanningMsg: 'Scanning for DFU devices...',
  btnAbortOta: 'Abort OTA',
  btnScanDfu: 'Scan DFU',
  btnStartOta: 'Start OTA',
  toastFileCancelled: 'Cancelled file selection',
  toastSelectDevice: 'Please select a target device',
  toastSelectFirmware: 'Please select .zip/.bin firmware',
  modalBleDisabledTitle: 'Bluetooth Disabled',
  modalBleDisabledContent: 'Please turn on Bluetooth on your device to discover BCI headbands.',
  loadingConnecting: 'Connecting BLE...',
  toastConnected: 'Connected',
  toastConnectFailed: 'Connect Failed',
  cloudPageTitle: 'Cloud Capture & Analysis',
  cloudWizardTitle: 'Brainscape Cloud Wizard',
  cloudDeviceConnectedPrefix: 'Connected: ',
  cloudDeviceDisconnected: 'No Device',
  cloudPillStep1: '1. Auth',
  cloudPillStep2: '2. Baseline',
  cloudPillStep3: '3. Upload',
  cloudPillStep4: '4. Report',
  cloudStatusDone: 'Done',
  cloudStatusPending: 'Pending',
  cloudStep1Title: 'Developer Auth & Token',
  cloudBaseUrlPlaceholder: 'Base URL',
  cloudUserIdPlaceholder: 'User ID',
  cloudBtnLogin: '🔑 Login & Get API Token',
  cloudStep2Title: 'User Resting Baseline',
  cloudBtnStartBaseline: '🔴 Start Baseline',
  cloudBtnStopUploadBaseline: '⏹️ Stop & Upload Baseline',
  cloudBtnStopUpload: '⏹️ Stop & Upload',
  cloudBtnForceStop: '🛑 Force Stop',
  cloudBtnQueryBaselines: '🔄 Query User Baselines',
  cloudStep3Title: 'EEG Capture & Upload',
  cloudBaselineReadyTip: '✅ Cloud baseline active — ≥60s task capture required',
  cloudBaselineMissingTip: 'ℹ️ No cloud baseline detected — ≥90s capture recommended',
  cloudBtnStartCapture: '🔴 Start Capture',
  cloudBtnSyncPending: '🔄 Sync Pending Queue',
  cloudUploadProgressLabel: 'Upload Progress',
  cloudBtnCopySig: 'Copy Sig',
  cloudStep4Title: 'Analysis & Session History',
  cloudSessionIdPlaceholder: 'Target Session ID',
  cloudBtnRunAnalysis: '🚀 Start Analysis & Poll',
  cloudBtnFetchDetail: '🔎 Fetch Detail',
  cloudBtnReportPresign: '🔗 Report Presign',
  cloudBtnCopyMetrics: '📊 Copy Metrics URL',
  cloudBtnCopyPdf: '📄 Copy PDF URL',
  cloudHistorySectionTitle: 'Session History',
  cloudHistoryKeywordPlaceholder: 'Keyword / SN filter',
  cloudBtnUserHistory: '👤 User History',
  cloudBtnPagedHistory: '📜 Paged List',
  cloudBtnFillStep4: 'Fill Step 4',
  cloudBtnViewPdf: '📄 View PDF',
  cloudLogTitle: 'API Terminal Log',
  cloudLogWaiting: 'Waiting for actions...',
  cloudStatusActive: 'Active (2)',
  cloudStatusDisabled: 'Disabled (1)',
  cloudStatusUnbound: 'Unbound',
  cloudSessionDone: 'Completed',
  cloudSessionRunning: 'Processing',
  cloudSessionFailed: 'Failed',
  cloudSessionPending: 'Pending',
  cloudBtnHistory: 'History',
  chartsPageTitle: 'Live EEG Metric Charts',
  chartsPageSubtitle: 'Real-time line charts synchronized with Chart Display Settings',
  chartsEmptyHint: 'No metrics enabled. Enable metrics in Console -> Chart Display Settings.',
  chartsSamplesLabel: 'pts',
  chartsLatestLabel: 'Latest',
};

const CHART_LABELS: Record<string, { zh: string; en: string }> = {
  'Raw EEG': { zh: '原始脑电', en: 'Raw EEG' },
  'Signal Quality': { zh: '信号质量', en: 'Signal Quality' },
  'Attention': { zh: '专注度', en: 'Attention' },
  'Meditation': { zh: '放松度', en: 'Meditation' },
  'Delta': { zh: 'Delta 波', en: 'Delta' },
  'Theta': { zh: 'Theta 波', en: 'Theta' },
  'Low Alpha': { zh: '低 Alpha', en: 'Low Alpha' },
  'High Alpha': { zh: '高 Alpha', en: 'High Alpha' },
  'Low Beta': { zh: '低 Beta', en: 'Low Beta' },
  'High Beta': { zh: '高 Beta', en: 'High Beta' },
  'Low Gamma': { zh: '低 Gamma', en: 'Low Gamma' },
  'Middle Gamma': { zh: '中 Gamma', en: 'Middle Gamma' },
};

export function getLang(): AppLang {
  try {
    const saved = wx.getStorageSync(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') {
      return saved;
    }
  } catch (_e) {
    // ignore storage read error
  }
  return 'en';
}

export function setLang(lang: AppLang): void {
  try {
    wx.setStorageSync(STORAGE_KEY, lang);
  } catch (_e) {
    // ignore storage write error
  }
}

export function toggleLang(current: AppLang): AppLang {
  const next: AppLang = current === 'zh' ? 'en' : 'zh';
  setLang(next);
  return next;
}

export function getDict(lang: AppLang): I18nDict {
  return lang === 'en' ? EN_DICT : ZH_DICT;
}

export function t(lang: AppLang, key: keyof I18nDict): string {
  return getDict(lang)[key];
}

export function getChartLabel(lang: AppLang, key: string): string {
  const item = CHART_LABELS[key];
  if (!item) return key;
  return lang === 'en' ? item.en : item.zh;
}
