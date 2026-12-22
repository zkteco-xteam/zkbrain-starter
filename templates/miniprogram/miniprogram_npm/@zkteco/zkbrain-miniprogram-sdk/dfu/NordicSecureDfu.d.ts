import { OtaProgress, ZKBrainDevice } from '../types';
/**
 * 微信小程序 Nordic Secure DFU (0xFE59) 空中升级管理器
 */
export declare class NordicSecureDfu {
    private dfuDeviceMap;
    private progressState;
    private isAborted;
    private isScanningDfu;
    private scanTimer;
    private currentDfuDeviceId;
    private packetChunkSize;
    onDfuDevices?: (devices: ZKBrainDevice[]) => void;
    onProgress?: (progress: OtaProgress) => void;
    getDfuDevices(): ZKBrainDevice[];
    getProgress(): OtaProgress;
    abort(): void;
    /**
     * 扫描处于 DFU Bootloader 模式的蓝牙设备
     */
    startScanDfu(timeoutMillis?: number, targetSn?: string): Promise<void>;
    stopScanDfu(): Promise<void>;
    /**
     * 执行 Nordic Secure DFU 固件空中升级
     * @param deviceId 目标蓝牙 deviceId
     * @param filePath 本地固件文件路径 (.zip 或 .bin)
     * @param targetSn 可选目标 13 位 ASCII SN（用于进入 DFU 后回连匹配）
     */
    startUpdate(deviceId: string, filePath: string, targetSn?: string): Promise<void>;
    private transferObject;
    private loadFirmwarePackage;
    private connectBle;
    private discoverDfuCharacteristics;
    private negotiateMtu;
    private setupControlPointListener;
    private writeBle;
    private emitProgress;
    private checkAborted;
    /**
     * 匹配 DFU 目标 SN（兼容 Bootloader 广播后 8 位后缀）
     */
    static matchTargetSn(targetSn: string, devName: string, asciiSn: string, rawSn: string): boolean;
    /**
     * 标准 IEEE 802.3 CRC32 计算（用于 Nordic Secure DFU 校验）
     */
    static crc32(bytes: Uint8Array): number;
}
