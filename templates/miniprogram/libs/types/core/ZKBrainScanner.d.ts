import { ZKBrainDevice, ZKBrainConfig } from '../types';
/**
 * 微信小程序蓝牙脑机设备扫描管理器
 */
export declare class ZKBrainScanner {
    private config;
    private isScanning;
    private scanTimer;
    private discoveredDevicesMap;
    onDeviceFound?: (device: ZKBrainDevice, deviceList: ZKBrainDevice[]) => void;
    onScanStateChange?: (isScanning: boolean) => void;
    onError?: (error: {
        code: number;
        message: string;
    }) => void;
    constructor(config?: ZKBrainConfig);
    updateConfig(config: ZKBrainConfig): void;
    getDiscoveredDevices(): ZKBrainDevice[];
    isCurrentlyScanning(): boolean;
    /**
     * 启动蓝牙设备扫描
     */
    startScan(timeout?: number): Promise<void>;
    /**
     * 停止扫描
     */
    stopScan(): Promise<void>;
    private resetTimer;
    /**
     * 处理微信发现的外设 (严格对齐 zkbrain SSOT 白名单门禁过滤)
     */
    private handleDeviceFound;
}
