/**
 * 🌟 Web Bluetooth Nordic Secure DFU 固件升级模块类型定义
 */
export declare enum OtaState {
    IDLE = "IDLE",
    SCANNING = "SCANNING",
    CONNECTING = "CONNECTING",
    STARTING = "STARTING",
    PREPARING = "PREPARING",
    UPLOADING = "UPLOADING",
    VALIDATING = "VALIDATING",
    DISCONNECTING = "DISCONNECTING",
    COMPLETED = "COMPLETED",
    ABORTED = "ABORTED",
    ERROR = "ERROR"
}
export interface OtaProgress {
    state: OtaState;
    percent: number;
    message: string;
    speed?: number;
    error?: string;
}
export interface FirmwarePackage {
    initPacket?: Uint8Array;
    firmwareBin: Uint8Array;
    manifestJson?: string;
    firmwareType?: 'application' | 'bootloader' | 'softdevice' | 'softdevice_bootloader';
    totalSize: number;
}
export interface WebDfuOptions {
    /** 目标 BluetoothDevice (若已由 user gesture 获取) */
    device?: any;
    /** 固件输入 (Uint8Array, ArrayBuffer, Blob, File, 或 URL 字符串) */
    firmware: Uint8Array | ArrayBuffer | any | string | FirmwarePackage;
    /** PRN 间隔，默认 0 (单步校验模式，防止 Web 蓝牙消息队列拥塞) */
    prn?: number;
    /** 包间写入延时 (ms)，默认 15ms 防止桌面蓝牙驱动队列溢出 */
    packetDelayMs?: number;
    /** 指令重试次数，默认 2 */
    retryCount?: number;
    /** 进度回调 */
    onProgress?: (progress: OtaProgress) => void;
}
export interface WebDfuEvents {
    progress: (progress: OtaProgress) => void;
    stateChange: (state: OtaState) => void;
    completed: () => void;
    error: (error: Error) => void;
}
