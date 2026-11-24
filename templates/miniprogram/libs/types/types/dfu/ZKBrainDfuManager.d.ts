import { ZKBrainDevice } from '../types';
import { DfuEvents, DfuOptions, OtaProgress } from './types';
/**
 * 🌟 ZKBrain 微信小程序固件升级与 DFU 管理器 (单例门面)
 */
export declare class ZKBrainDfuManager {
    private static instance;
    private emitter;
    private currentProgress;
    private discoveredDfuDevices;
    private isScanningDfu;
    private scanTimer;
    private currentDfuEngine;
    private constructor();
    static getInstance(): ZKBrainDfuManager;
    /**
     * 注册事件监听
     */
    on<K extends keyof DfuEvents>(event: K, listener: DfuEvents[K]): this;
    off<K extends keyof DfuEvents>(event: K, listener?: DfuEvents[K]): this;
    /**
     * 获取当前升级进度状态
     */
    getProgress(): OtaProgress;
    /**
     * 获取当前扫描到的 DFU 模式设备列表
     */
    getDfuDevices(): ZKBrainDevice[];
    /**
     * 开始搜索处于 DFU / Bootloader 模式的待升级设备
     * @param timeoutMillis 搜索超时时间 (毫秒)，默认 15000ms
     * @param targetSn 可选的目标 SN 过滤与继承
     */
    startScanDfu(timeoutMillis?: number, targetSn?: string): Promise<void>;
    /**
     * 停止 DFU 设备扫描
     */
    stopScanDfu(): void;
    /**
     * 启动 DFU 固件升级
     */
    startUpdate(options: DfuOptions): Promise<void>;
    /**
     * 中止固件升级
     */
    abort(): void;
    private handleDfuDeviceDiscovered;
    private updateProgress;
    private ab2hex;
}
export declare const zkBrainDfu: ZKBrainDfuManager;
