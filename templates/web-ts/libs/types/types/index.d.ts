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
 * MEMS 空间姿态 / 三轴重力加速度数据实体 (Gravity / Gyroscope)
 */
export interface Gravity {
    /** X 轴重力加速度 (单位: raw count 或 g 值) */
    x: number;
    /** Y 轴重力加速度 (单位: raw count 或 g 值) */
    y: number;
    /** Z 轴重力加速度 (单位: raw count 或 g 值) */
    z: number;
}
/**
 * MEMS 3D 空间四元数旋转姿态数据实体 (Quaternion)
 * q0, q1, q2, q3 已做 / 10000.0 归一化缩放处理
 */
export interface Quaternion {
    q0: number;
    q1: number;
    q2: number;
    q3: number;
}
/**
 * 发现/已连接的脑机设备信息
 */
export interface ZKBrainDevice {
    /** 设备广播名称 */
    name: string;
    /** 设备标识 (Web Bluetooth Device ID) */
    deviceId: string;
    /** 信号强度 RSSI */
    rssi?: number;
    /** 广播包含的 Service UUIDs */
    advertisServiceUUIDs?: string[];
    /** 是否通过白名单验证 */
    isValid: boolean;
    /** 设备类型推断 (headband: 头环, watch: 手表, scent: 香氛, other: 其他) */
    deviceType: 'headband' | 'watch' | 'scent' | 'other';
    /** 🔑 连接与业务 SN */
    sn?: string;
    /** 原始 Hex SN */
    rawSn?: string;
    /** 固件版本号 (如 "V1.1.4") */
    firmwareVersion?: string;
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
    /** 是否开启调试日志输出，默认 false */
    enableDebugLog?: boolean;
    /** 默认连接超时时间 (毫秒)，默认 10000 ms */
    connectTimeout?: number;
}
/**
 * SDK 事件监听映射表
 */
export interface ZKBrainEvents {
    /** 综合脑电与多模态数据更新 (1Hz) */
    brainData: (data: MultiBrainEeg) => void;
    /** 原始脑电波数值流 (256Hz / 512Hz signed integer) */
    rawWave: (rawWaveData: number) => void;
    /** 🌟 MEMS 空间姿态 / 三轴重力加速度数据更新 (Gravity / Gyroscope) */
    gravity: (data: Gravity) => void;
    /** 别名兼容：MEMS 三轴数据更新 */
    memsData: (data: Gravity) => void;
    /** 🌟 MEMS 3D 空间四元数旋转姿态数据更新 (Quaternion, 0xF3) */
    quaternion: (data: Quaternion) => void;
    /** 硬件配置回包与响应流 (ASCII 回包与 XMW 响应) */
    commandResponse: (response: string) => void;
    /** 硬件故障与无数据诊断流 (eer:101/102/103/eer:0 与无数据超时) */
    hardwareError: (event: ZKBrainHardwareErrorEvent) => void;
    /** 连接状态变更 */
    connectionStateChange: (state: ZKBrainConnectionState, device?: ZKBrainDevice) => void;
    /** 错误捕获 */
    error: (error: {
        code: number;
        message: string;
        originalError?: any;
    }) => void;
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
