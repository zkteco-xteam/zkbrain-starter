import { ZKBrainConfig, ZKBrainDevice, ZKBrainEvents, ZKBrainConnectionState, ZKBrainHardwareErrorEvent, ZKBrainSelfCheckReport, MultiBrainEeg, OtaProgress } from '../types';
/**
 * ZKBrain 微信小程序脑机 SDK 统一门面单例管理器 (Blackbox Facade)
 */
export declare class ZKBrainManager {
    private static instance;
    private emitter;
    private scanner;
    private connection;
    private licenseManager;
    private dfuManager;
    private config;
    private activeParser;
    private constructor();
    /**
     * 获取 ZKBrainManager 单例
     */
    static getInstance(): ZKBrainManager;
    /**
     * 初始化 SDK 配置与 License 许可
     */
    init(config?: ZKBrainConfig): this;
    /**
     * 注册事件监听器
     */
    on<K extends keyof ZKBrainEvents>(event: K, listener: ZKBrainEvents[K]): this;
    /**
     * 注册一次性事件监听器
     */
    once<K extends keyof ZKBrainEvents>(event: K, listener: ZKBrainEvents[K]): this;
    /**
     * 移除事件监听器
     */
    off<K extends keyof ZKBrainEvents>(event: K, listener?: ZKBrainEvents[K]): this;
    /**
     * 🌟 外部/模拟数据注入通道：用于虚拟模拟器、自动化测试或回放
     */
    emit<K extends keyof ZKBrainEvents>(event: K, ...args: Parameters<ZKBrainEvents[K]>): boolean;
    /**
     * 🌟 注入原始脑电波数值 (如 256Hz/512Hz 实时点)
     */
    injectRawWave(raw: number): void;
    /**
     * 🌟 注入 1Hz 综合脑电多维生理指标数据
     */
    injectBrainData(data: MultiBrainEeg): void;
    /**
     * 开始扫描附近的脑机/多模态设备
     * @param timeout 扫描超时毫秒数 (默认取 config.connectTimeout 或 10000ms)
     */
    startScan(timeout?: number): Promise<void>;
    /**
     * 停止设备扫描
     */
    stopScan(): Promise<void>;
    /**
     * 连接指定脑机设备
     * @param target 设备对象或 deviceId
     */
    connect(target: ZKBrainDevice | string): Promise<void>;
    /**
     * 断开当前连接
     */
    disconnect(): Promise<void>;
    /**
     * 发送指令/配置给已连接的设备 (支持 ArrayBuffer, Uint8Array, Hex 字符串 或 纯 ASCII 字符串)
     */
    writeCommand(command: ArrayBuffer | Uint8Array | string): Promise<void>;
    /**
     * 下发 Key-Value 配置字典 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    sendConfigCommand(config: Record<string, string | number>): Promise<void>;
    /**
     * 🌟 智能发送 ASCII 指令 (参考 shared1 MainApp.kt 设计，自动识别 NeuroSky 与 ZKTeco 自研设备协议)
     * @param command 纯文本指令 (如 "battery:?", "eeg_data_on:1", "0x15", "mems_on:1")
     */
    sendAsciiCommand(command: string): Promise<void>;
    /**
     * 设置 ZKTeco 自研脑电数据采样率 (128Hz / 256Hz / 512Hz)
     */
    setEegDataRate(rate: 128 | 256 | 512): Promise<void>;
    /**
     * 开关 ZKTeco 自研 MEMS 空间姿态传感器
     */
    setMemsOn(enable?: boolean): Promise<void>;
    /**
     * 主动查询设备固件版本
     */
    queryVersion(): Promise<void>;
    /**
     * 主动查询/刷新已连接设备的电量 (支持标准 0x2A19 蓝牙电池服务、battery:? 自研指令与 0x06 XMW 指令)
     */
    queryBattery(): Promise<void>;
    /**
     * 主动开启或关闭高频原始脑电波 (Raw Wave) 数据流 (默认开启)
     * @param enable 是否开启 (true 开启, false 关闭)
     */
    enableRawWave(enable?: boolean): Promise<void>;
    /**
     * 主动开启或关闭 8 频段脑电波能量谱数据
     * @param enable 是否开启 (true 开启, false 关闭)
     */
    enableBandPower(enable?: boolean): Promise<void>;
    /**
     * 设置工频滤波模式 (50Hz / 60Hz)
     */
    setNotchFilter(frequency: 50 | 60): Promise<void>;
    /**
     * 主动发送 0xF4 或 sn:? 读取 SN
     */
    querySn(): Promise<void>;
    /**
     * 主动发送 0xFC 探测经典蓝牙 MAC
     */
    queryClassicMac(): Promise<void>;
    /**
     * 主动查询固件错误标志 (eer:?)
     */
    queryHardwareErrorStatus(): Promise<void>;
    /**
     * 获取当前激活的硬件故障状态 (无异常返回 null)
     */
    getCurrentHardwareError(): ZKBrainHardwareErrorEvent | null;
    /**
     * 获取当前连接状态
     */
    getConnectionState(): ZKBrainConnectionState;
    /**
     * 获取当前已连接的设备
     */
    getConnectedDevice(): ZKBrainDevice | null;
    /**
     * 获取本次扫描已发现的所有设备列表
     */
    getScannedDevices(): ZKBrainDevice[];
    /**
     * 扫描处于 DFU Bootloader 模式的蓝牙设备
     */
    startScanDfu(timeoutMillis?: number, targetSn?: string): Promise<void>;
    /**
     * 停止 DFU 扫描
     */
    stopScanDfu(): Promise<void>;
    /**
     * 获取已发现的 DFU 设备列表
     */
    getDfuDevices(): ZKBrainDevice[];
    /**
     * 获取当前 OTA 升级进度
     */
    getOtaProgress(): OtaProgress;
    /**
     * 发起 Nordic Secure DFU 固件升级
     * 若目标当前为正常脑机连接态，支持先发送 0xF6/dfu 指令切换或直接连接 DFU 设备刷写
     */
    startOtaUpgrade(deviceId: string, filePath: string, targetSn?: string): Promise<void>;
    /**
     * 中止当前 OTA 固件升级
     */
    abortOta(): void;
    /**
     * 检查当前商用授权状态
     */
    isAuthorized(): boolean;
    /**
     * SDK 运行时自检与可追溯诊断快照导出
     */
    runSelfCheck(): ZKBrainSelfCheckReport;
    exportDiagnosticReport(): string;
    /**
     * 销毁并释放所有资源
     */
    destroy(): void;
    private bindInternalEvents;
}
/**
 * 默认单例便捷导出
 */
export declare const zkBrain: ZKBrainManager;
