import { OtaProgress, WebDfuEvents, WebDfuOptions } from './types';
/**
 * 🌟 ZKBrain Web 端固件升级与 DFU 管理器 (单例门面)
 */
export declare class ZKBrainWebDfuManager {
    private static instance;
    private emitter;
    private currentProgress;
    private currentDfuEngine;
    private constructor();
    static getInstance(): ZKBrainWebDfuManager;
    on<K extends keyof WebDfuEvents>(event: K, listener: WebDfuEvents[K]): this;
    off<K extends keyof WebDfuEvents>(event: K, listener?: WebDfuEvents[K]): this;
    getProgress(): OtaProgress;
    /**
     * 中止当前升级流程
     */
    abort(): void;
    /**
     * 🌟 阶段 1：请求已连接的脑电设备切入 Bootloader 升级模式
     * 设备将复位重启，广播名称变更为 "DfuTarg"，原有 GATT 连接将断开
     */
    triggerEnterBootloader(connectedDevice?: any): Promise<void>;
    /**
     * 🌟 阶段 2 辅助：通过 Web Bluetooth 弹出原生设备选取框，供用户点击选取处于 Bootloader 模式的 DfuTarg 设备
     * ⚠️ 强制规范：此方法必须在按钮点击等明确的用户手势 (User Gesture) 回调中直接同步调用！
     */
    requestBootloaderDevice(): Promise<any>;
    /**
     * 启动 DFU 固件升级传输
     */
    startUpdate(options: WebDfuOptions): Promise<void>;
    private updateProgress;
}
export declare const zkBrainWebDfu: ZKBrainWebDfuManager;
