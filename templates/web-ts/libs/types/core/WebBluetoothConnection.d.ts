import { ZKBrainParser } from '../parser/ZKBrainParser';
import { ZKBrainConfig, ZKBrainDevice, ZKBrainConnectionState, ZKBrainHardwareErrorEvent } from '../types';
/**
 * ZKBrain W3C Web Bluetooth (Web/H5) 蓝牙物理传输与协议管理层
 */
export declare class WebBluetoothConnection {
    private parserFactory;
    private state;
    private connectedDevice;
    private bluetoothDevice;
    private gattServer;
    private dataService;
    private batteryService;
    private writeCharacteristic;
    private notifyCharacteristics;
    private parser;
    private config;
    private dataHealthTimer;
    private hardwareErrorTracker;
    onStateChange?: (state: ZKBrainConnectionState, device?: ZKBrainDevice) => void;
    onCommandResponse?: (response: string) => void;
    onHardwareError?: (event: ZKBrainHardwareErrorEvent) => void;
    onError?: (error: {
        code: number;
        message: string;
        originalError?: any;
    }) => void;
    constructor(config: ZKBrainConfig | undefined, parserFactory: (deviceId: string) => ZKBrainParser);
    updateConfig(config: ZKBrainConfig): void;
    getState(): ZKBrainConnectionState;
    getConnectedDevice(): ZKBrainDevice | null;
    /**
     * 🌟 弹出浏览器原生蓝牙配对对话框并连接选中的脑电设备 (需在用户交互事件中触发)
     */
    requestDeviceAndConnect(customFilters?: any[]): Promise<ZKBrainDevice>;
    /**
     * 连接已获取到的 BluetoothDevice
     */
    connectToDevice(device: any): Promise<ZKBrainDevice>;
    /**
     * 断开当前连接
     */
    disconnect(): Promise<void>;
    /**
     * 写入指令 (支持 ArrayBuffer, Uint8Array, Hex 字符串 或 纯 ASCII 字符串)
     */
    writeCommand(command: ArrayBuffer | Uint8Array | string): Promise<void>;
    /**
     * 主动查询固件错误状态标志 (eer:?)（若连接未满 10s 则自动顺延至满 10s 时补发）
     */
    queryHardwareErrorStatus(): Promise<void>;
    getCurrentHardwareError(): ZKBrainHardwareErrorEvent | null;
    private startDataHealthWatchdog;
    /**
     * 下发 Key-Value 配置字典 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    sendConfigCommand(config: Record<string, string | number>): Promise<void>;
    /**
     * 🌟 智能发送 ASCII / 协议指令 (自动识别 NeuroSky 20B 与 ZKTeco 纯 ASCII 格式)
     */
    sendAsciiCommand(command: string): Promise<void>;
    /**
     * 设置 ZKTeco 脑电采样率 (128Hz / 256Hz / 512Hz)
     */
    setEegDataRate(rate: 128 | 256 | 512): Promise<void>;
    /**
     * 开关 ZKTeco MEMS 空间姿态传感器
     */
    setMemsOn(enable?: boolean): Promise<void>;
    /**
     * 查询固件版本
     */
    queryVersion(): Promise<void>;
    /**
     * 查询/刷新电量
     */
    readBattery(): Promise<void>;
    /**
     * 开启/关闭 Raw 脑电波形流
     */
    enableRawWave(enable?: boolean): Promise<void>;
    /**
     * 开启/关闭 8 频段能量谱
     */
    enableBandPower(enable?: boolean): Promise<void>;
    /**
     * 设置 50Hz / 60Hz 工频滤波
     */
    setNotchFilter(frequency: 50 | 60): Promise<void>;
    /**
     * 查询 SN
     */
    querySn(): Promise<void>;
    /**
     * 查询经典蓝牙 MAC
     */
    queryClassicMac(): Promise<void>;
    private setupServicesAndCharacteristics;
    private handleCharacteristicValueChange;
    private handleDisconnected;
    private setState;
}
