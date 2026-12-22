/**
 * 脑电八频段功率谱能量数据 (EEG Power Spectrum)
 */
export interface BrainWaves {
    /** Delta 波 (0.5 - 2.75 Hz) - 深度睡眠/潜意识 */
    delta: number;
    /** Theta 波 (3.5 - 6.75 Hz) - 浅睡/冥想/创造力 */
    theta: number;
    /** Low Alpha 低阿尔法波 (7.5 - 9.25 Hz) - 闭目放松 */
    lowAlpha: number;
    /** High Alpha 高阿尔法波 (10.0 - 11.75 Hz) - 警觉平静 */
    highAlpha: number;
    /** Low Beta 低贝塔波 (13.0 - 16.75 Hz) - 专注思考 */
    lowBeta: number;
    /** High Beta 高贝塔波 (17.5 - 29.75 Hz) - 高度紧张/焦虑 */
    highBeta: number;
    /** Low Gamma 低伽马波 (31.0 - 39.75 Hz) - 高级认知 */
    lowGamma: number;
    /** Middle Gamma 中伽马波 (41.0 - 49.75 Hz) - 信息整合 */
    middleGamma: number;
}
/**
 * 脑机综合多模态生理数据实体
 */
export interface MultiBrainEeg {
    /** 8 频段脑电波能量 */
    brainWaves: BrainWaves;
    /** 信号质量 (0: 信号优良正常佩戴, 1-199: 接触不良, 200: 脱落未佩戴) */
    signal: number;
    /** 专注度 (Attention, 0 - 100) */
    attentionLevel: number;
    /** 放松度 / 冥想深度 (Meditation, 0 - 100) */
    meditationDepth: number;
    /** 设备电池电量百分比 (0 - 100) */
    batteryCapacity: number;
    /** 实时心率 (BPM) */
    heartRateBPM: number;
    /** 额温 / 体温 (°C) */
    temperature: number;
    /** 用户喜好度 / 情绪偏好 (0 - 100) */
    userPreference: number;
    /** 硬件固件版本号 */
    hardwareversion: number;
    /** 咬牙 / 磨牙强度 (0 - 255) */
    grindIntensity: number;
    /** 数据产生时间戳 (ms) */
    timestamp: number;
}
/**
 * 蓝牙设备连接状态
 */
export type ZKBrainConnectionState = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'DISCONNECTING' | 'FAILED';
/**
 * MEMS 空间姿态 / 三轴欧拉角数据实体 (Gravity / Posture)
 */
export interface Gravity {
    /** X 轴欧拉角 Pitch */
    x: number;
    /** Y 轴欧拉角 Roll */
    y: number;
    /** Z 轴欧拉角 Yaw */
    z: number;
}
/**
 * MEMS 3D 空间四元数旋转姿态数据实体 (Quaternion)
 */
export interface Quaternion {
    /** 标量 W (已做 / 10000.0 缩放) */
    q0: number;
    /** 矢量 X (已做 / 10000.0 缩放) */
    q1: number;
    /** 矢量 Y (已做 / 10000.0 缩放) */
    q2: number;
    /** 矢量 Z (已做 / 10000.0 缩放) */
    q3: number;
}
/**
 * 扫描到的脑机设备信息
 */
export interface ZKBrainDevice {
    /** 设备广播名称 */
    name: string;
    /** 设备标识 (微信小程序中的 deviceId) */
    deviceId: string;
    /** 信号强度 RSSI */
    rssi: number;
    /** 广播包含的 Service UUIDs */
    advertisServiceUUIDs: string[];
    /** 原始广播数据 Hex 字符串 */
    advertisDataHex?: string;
    /** 是否通过白名单验证 */
    isValid: boolean;
    /** 设备类型推断 (headband: 头环, watch: 手表, scent: 香氛, other: 其他) */
    deviceType: 'headband' | 'watch' | 'scent' | 'other';
    /** 🔑 连接与业务 SN (自研设备为广播 SN，MindWave 为 0xF5 读取或兜底 SN) */
    sn?: string;
    /** 原始 Hex SN */
    rawSn?: string;
    /** 🚀 OTA 升级专用 SN (MindWave 为 0xF5 读取的 ASCII SN) */
    otaSn?: string;
    /** 固件版本号 (如 "V1.1.4") */
    firmwareVersion?: string;
    /** 硬件型号 (如 DIS 0x2A24: "NRF52832" 或设备型号) */
    model?: string;
    /** 🌟 是否为 NeuroSky (MindWave / TGAM / xpain 等) 协议架构设备 */
    isNeuroSky?: boolean;
}
/**
 * SDK 初始化配置项
 */
export interface ZKBrainConfig {
    /** 商用 License 授权许可密钥 */
    licenseKey?: string;
    /** 允许连接的设备蓝牙名称前缀白名单，默认为 ['ZKBrain', 'XMind', 'XFocus', 'XSleep', 'MindWave', 'xpain', 'MW', 'TGAM'] */
    whiteListPrefixes?: string[];
    /** 目标服务 UUID，默认为 6E400001-B5A3-F393-E0A9-E50E24DCCA9E */
    serviceUuid?: string;
    /** 读/Notify 特征 UUID，默认为 6E400003-B5A3-F393-E0A9-E50E24DCCA9E */
    readUuid?: string;
    /** 写特征 UUID，默认为 6E400002-B5A3-F393-E0A9-E50E24DCCA9E */
    writeUuid?: string;
    /** 默认连接超时时间 (毫秒)，默认 10000 ms */
    connectTimeout?: number;
    /** 是否开启调试日志输出，默认 false */
    enableDebugLog?: boolean;
    /** 是否开启自动重连，默认 false */
    autoReconnect?: boolean;
    /**
     * 是否在连接成功后自动点火开启 512Hz 原始脑电波 (Raw Wave) 数据流。
     * 默认为 false！
     * 🌟 关键性能说明：
     * 微信小程序运行在单线程环境。若开启 512Hz 原始波，每秒将产生 50+ 个 BLE 通知包，
     * 极易造成微信底层蓝牙消息队列严重拥塞与排队，导致 1Hz 专注度/放松度数据产生 2~4 秒的巨大回包延迟！
     * 若业务层仅需专注度/放松度/8频段/电量 (1Hz)，请保持 false；若确需示波器波形，可在页面按需调用 enableRawWave(true)。
     */
    autoEnableRawWave?: boolean;
}
/**
 * SDK 事件监听映射表
 */
export interface ZKBrainEvents {
    /** 综合脑电与多模态数据更新 (1Hz) */
    brainData: (data: MultiBrainEeg) => void;
    /** 原始脑电波数值流 (256Hz / 512Hz signed integer) */
    rawWave: (rawWaveData: number) => void;
    /** 🌟 MEMS 空间姿态 / 三轴欧拉角数据更新 (Gravity / Posture) */
    gravity: (data: Gravity) => void;
    /** 别名兼容：MEMS 三轴数据更新 */
    memsData: (data: Gravity) => void;
    /** 🌟 MEMS 3D 空间四元数旋转姿态数据更新 (Quaternion, mems_type:0) */
    quaternion: (data: Quaternion) => void;
    /** 硬件配置回包与响应流 (ASCII 回包与 XMW 响应) */
    commandResponse: (response: string) => void;
    /** 硬件故障与无数据诊断流 (eer:101/102/103/eer:0 与无数据超时) */
    hardwareError: (event: ZKBrainHardwareErrorEvent) => void;
    /** 连接状态变更 */
    connectionStateChange: (state: ZKBrainConnectionState, device?: ZKBrainDevice) => void;
    /** 扫描到新设备 */
    deviceFound: (device: ZKBrainDevice, deviceList: ZKBrainDevice[]) => void;
    /** 扫描状态改变 */
    scanStateChange: (isScanning: boolean) => void;
    /** 错误捕获 */
    error: (error: {
        code: number;
        message: string;
        originalError?: any;
    }) => void;
    /** 蓝牙适配器可用状态变更 */
    bluetoothAdapterStateChange: (available: boolean) => void;
    /** DFU 模式设备发现列表更新 */
    dfuDevices: (devices: ZKBrainDevice[]) => void;
    /** OTA 固件升级实时进度 */
    otaProgress: (progress: OtaProgress) => void;
}
/**
 * OTA 固件升级阶段枚举 
 */
export type OtaState = 'IDLE' | 'PREPARING' | 'SCANNING' | 'CONNECTING' | 'STARTING' | 'UPLOADING' | 'COMPLETED' | 'ERROR';
/**
 * OTA 固件升级实时进度对象
 */
export interface OtaProgress {
    state: OtaState;
    percent: number;
    message: string;
    speed: number;
    error?: string;
}
/**
 * 脑电硬件故障与链路诊断错误类型 
 */
export type ZKBrainHardwareErrorType = 'EEG_MODULE_DISCONNECTED' | 'EEG_COMM_UNSTABLE' | 'BLE_COMM_UNSTABLE' | 'NO_DATA_TIMEOUT' | 'UNKNOWN_HARDWARE_ERROR';
/**
 * 硬件故障与无数据诊断事件
 */
export interface ZKBrainHardwareErrorEvent {
    type: ZKBrainHardwareErrorType;
    code: number;
    message: string;
    deviceAddress: string;
    rawResponse?: string;
    isRecovered: boolean;
    timestampMs: number;
}
export interface DiagnosticCheckItem {
    name: string;
    passed: boolean;
    detail: string;
}
export interface ZKBrainSelfCheckReport {
    sdkVersion: string;
    platform: string;
    allPassed: boolean;
    checks: DiagnosticCheckItem[];
    generatedAtSec: number;
}
export interface DiagnosticBreadcrumb {
    timestampSec: number;
    category: string;
    message: string;
}
