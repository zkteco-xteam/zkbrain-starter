import { ZKBrainParser } from '../parser/ZKBrainParser';
import { ZKBrainDevice, ZKBrainConfig, ZKBrainConnectionState } from '../types';
/**
 * 微信小程序 BLE 脑机设备全链路连接通道
 */
export declare class ZKBrainConnection {
    private config;
    private parserFactory;
    private connectionState;
    private connectedDevice;
    private currentServiceId;
    private currentReadCharId;
    private currentWriteCharId;
    private notifyCharIds;
    private batteryServiceId;
    private batteryCharId;
    private disServiceId;
    private fwVersionCharId;
    private snCharId;
    private modelCharId;
    private parser;
    private connectTimer;
    private snFallbackTimer;
    private batteryPollTimer;
    private onCharValueChangeBound;
    private onConnStateChangeBound;
    onStateChange?: (state: ZKBrainConnectionState, device?: ZKBrainDevice) => void;
    onError?: (error: {
        code: number;
        message: string;
    }) => void;
    constructor(config: ZKBrainConfig | undefined, parserFactory: (deviceId: string) => ZKBrainParser);
    updateConfig(config: ZKBrainConfig): void;
    getState(): ZKBrainConnectionState;
    getConnectedDevice(): ZKBrainDevice | null;
    private setState;
    /**
     * 发起连接设备
     */
    connect(target: ZKBrainDevice | string): Promise<void>;
    /**
     * 执行 MindWave / NeuroSky 专属点火与 SN 读取时序
     */
    private performMindWaveIgnitionSequence;
    onCommandResponse?: (response: string) => void;
    /**
     * 下发 Key-Value 字典配置指令给 ZKTeco 自研设备 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    sendConfigCommand(config: Record<string, string | number>): Promise<void>;
    /**
     * 🌟 智能 ASCII 指令路由器 (参考 shared1 MainApp.kt 设计)
     * 自动根据当前连接设备类型 (NeuroSky vs ZKTeco 自研) 进行精准指令分发与封包
     */
    sendAsciiCommand(command: string): Promise<void>;
    /**
     * 主动开启或关闭高频原始脑电波 (Raw Wave) 数据流 (兼容自研 ASCII 指令与 NeuroSky XMW 指令)
     * @param enable 是否开启 (true 开启, false 关闭)
     */
    enableRawWave(enable?: boolean): Promise<void>;
    /**
     * 设置 ZKTeco 自研脑电采样率 (128Hz / 256Hz / 512Hz)
     */
    setEegDataRate(rate: 128 | 256 | 512): Promise<void>;
    /**
     * 开关 ZKTeco 自研 MEMS 重力姿态传感器
     */
    setMemsOn(enable?: boolean): Promise<void>;
    /**
     * 开关 8 频段脑电波能量谱 (EEG Power Spectrum) 数据
     * @param enable 是否开启 (true 开启 0x17, false 关闭 0x18)
     */
    enableBandPower(enable?: boolean): Promise<void>;
    /**
     * 设置工频陷波滤波模式 (50Hz / 60Hz)
     * @param frequency 50 或 60 (Hz)
     */
    setNotchFilter(frequency: 50 | 60): Promise<void>;
    /**
     * 主动查询设备固件版本
     */
    queryVersion(): Promise<void>;
    /**
     * 主动查询设备硬件 SN
     */
    querySn(): Promise<void>;
    /**
     * 主动发送 0xFC 探测经典蓝牙 MAC 地址
     */
    queryClassicMac(): Promise<void>;
    /**
     * 激活 ZKTeco / BrainLink 系列重力加速度传感器
     */
    activateBrainLinkGravity(): Promise<void>;
    /**
     * 发送 XMW (MindWave) 专属 20 字节二进制指令包 (1:1 对齐 shared1 规范)
     */
    sendXmwCommand(cmdCode: number, params?: Uint8Array | number[]): Promise<void>;
    /**
     * 写入设备 SN (OpCode 0xF2, 最多 16 字节 ASCII)
     */
    writeSn(sn: string): Promise<void>;
    /**
     * 进入 OTA 升级模式 (OpCode 0xF6)
     */
    enterOta(): Promise<void>;
    /**
     * 写入控制指令到脑机设备 (支持 write 与 writeNoResponse 双模自动切换)
     */
    writeCommand(data: ArrayBuffer | Uint8Array | string): Promise<void>;
    /**
     * 主动读取设备当前电量 (支持 0x2A19 标准服务、battery:? 自研指令与 0x06 XMW 指令)
     */
    readBattery(): Promise<void>;
    /**
     * 开启定时电量轮询 (每 30 秒轮询一次)
     */
    private startBatteryPolling;
    /**
     * 断开当前连接
     */
    disconnect(): Promise<void>;
    private handleCharacteristicValueChange;
    private cleanup;
}
