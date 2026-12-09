import { ZKBrainDevice, ZKBrainConfig } from '../types';
/**
 * 微信小程序蓝牙脑机设备扫描管理器
 */
export declare class ZKBrainScanner {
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
}
