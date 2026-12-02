import { ZKBrainConfig, ZKBrainDevice, ZKBrainEvents, ZKBrainConnectionState, ZKBrainHardwareErrorEvent, ZKBrainSelfCheckReport } from '../types';
/**
 * ZKBrain H5 / Web 脑机接口 SDK 统一门面单例管理器 (Blackbox Web Facade)
 */
export declare class ZKBrainWebManager {
    private static instance;
    private emitter;
    private connection;
    private licenseManager;
    private config;
    private activeParser;
    private constructor();
    /**
     * 获取 ZKBrainWebManager 单例
     */
    static getInstance(): ZKBrainWebManager;
    /**
     * 初始化 SDK 配置与 License 许可
     */
    init(config?: ZKBrainConfig): this;
    /**
     * 检查当前浏览器环境是否支持 Web Bluetooth API
     */
    isSupported(): boolean;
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
     * 🌟 弹出浏览器原生蓝牙配对对话框并连接选中的脑电设备 (需由按钮点击等用户交互触发)
     */
    requestDeviceAndConnect(customFilters?: any[]): Promise<ZKBrainDevice>;
    /**
     * 连接指定的 BluetoothDevice
     */
    connect(device: any): Promise<ZKBrainDevice>;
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
     * 🌟 智能发送 ASCII 指令 (自动识别 NeuroSky 20B 指令与 ZKTeco 自研纯 ASCII 格式)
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
     * 主动查询/刷新已连接设备的电量
     */
    queryBattery(): Promise<void>;
    /**
     * 开启或关闭高频原始脑电波 (Raw Wave) 数据流
     */
    enableRawWave(enable?: boolean): Promise<void>;
    /**
     * 开启或关闭 8 频段脑电波能量谱数据
     */
    enableBandPower(enable?: boolean): Promise<void>;
    /**
     * 设置工频滤波模式 (50Hz / 60Hz)
     */
    setNotchFilter(frequency: 50 | 60): Promise<void>;
    /**
     * 主动查询设备 SN
     */
    querySn(): Promise<void>;
    /**
     * 主动探测经典蓝牙 MAC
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
export declare const zkBrainWeb: ZKBrainWebManager;
