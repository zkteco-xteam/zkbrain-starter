import { ZKBrainDevice } from '../types';
/**
 * 🌟 OTA 固件升级阶段状态枚举 (严格对齐 KMP OtaState)
 */
export declare enum OtaState {
    IDLE = "IDLE",
    PREPARING = "PREPARING",// 准备固件/关闭脑电采集/通知设备切入 Bootloader
    SCANNING = "SCANNING",// 正在搜索 DFU Bootloader 升级模式设备
    CONNECTING = "CONNECTING",// 正在连接 DFU 设备并发现升级服务
    STARTING = "STARTING",// 正在协商 MTU / 开启 Notify / 握手就绪
    UPLOADING = "UPLOADING",// 固件分包校验与传输中
    COMPLETED = "COMPLETED",// 升级圆满完成，设备自动复位
    ERROR = "ERROR"
}
/**
 * 🌟 OTA 固件升级进度与状态实体 (严格对齐 KMP OtaProgress)
 */
export interface OtaProgress {
    /** 当前升级状态 */
    state: OtaState;
    /** 当前传输进度百分比 (0 - 100) */
    percent: number;
    /** 状态描述或提示语 */
    message: string;
    /** 传输速率 (KB/s) */
    speed?: number;
    /** 错误信息 (若存在) */
    error?: string | null;
}
/**
 * 固件二进制包解析实体
 */
export interface FirmwarePackage {
    /** Init Packet 引导参数数据 (.dat) */
    initPacket?: Uint8Array;
    /** 固件二进制本体数据 (.bin) */
    firmwareBin: Uint8Array;
    /** 固件类型 (application | softdevice | bootloader | combined) */
    firmwareType?: 'application' | 'softdevice' | 'bootloader' | 'combined';
    /** 固件文件名或版本标识 */
    versionName?: string;
    /** 固件数据总字节数 */
    totalSize?: number;
}
/**
 * DFU 执行参数配置
 */
export interface DfuOptions {
    /**
     * 固件来源：支持
     * 1. ArrayBuffer / Uint8Array (原始 zip 二进制或 bin 二进制)
     * 2. 小程序本地文件路径 (如 wxfile://xxx, http://tmp/xxx)
     * 3. 已解析好的 FirmwarePackage 实体
     */
    firmware: ArrayBuffer | Uint8Array | string | FirmwarePackage;
    /** 目标设备 MAC 地址或 deviceId */
    deviceId: string;
    /** 目标设备 SN (用于前世记忆继承与 DFU 广播过滤) */
    targetSn?: string;
    /** 单次分包重试次数 (默认 3 次) */
    retryCount?: number;
    /** PRN (Packet Receipt Notification) 间隔，0 为单步校验，默认 0 */
    prn?: number;
    /** 分片包间发送延时 (毫秒)，默认 10ms，防止微信 BLE 队列缓冲区拥塞 */
    packetDelayMs?: number;
    /** 是否在升级前自动向设备下发切入 Bootloader 指令 (0xF6 / Buttonless / dfu_scan:1) */
    autoEnterBootloader?: boolean;
    /** 引导切入 Bootloader 的最大等待/搜索时间 (毫秒)，默认 15000ms */
    bootloaderTimeoutMs?: number;
    /** 自定义进度回调 */
    onProgress?: (progress: OtaProgress) => void;
}
/**
 * DFU 管理器事件映射表
 */
export interface DfuEvents {
    /** 升级进度与状态更新 */
    progress: (progress: OtaProgress) => void;
    /** 扫描到处于 DFU 升级模式的设备列表 */
    dfuDevices: (devices: ZKBrainDevice[]) => void;
    /** 错误通知 */
    error: (error: Error) => void;
}
