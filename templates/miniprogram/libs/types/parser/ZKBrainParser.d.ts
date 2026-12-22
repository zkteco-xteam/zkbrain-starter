import { MultiBrainEeg } from '../types';
/**
 * ZKBrain 工业级高频脑电字节流状态机解析器
 * 统一支持：
 * 1. 标准 ThinkGear 协议 (TGAM / MindWave 综合脑电与原始波形)
 * 2. 20 字节 MindWave RAW 高频波形流 (每包 10 样本 int16)
 * 3. 20 字节 FFF8 自定义特征包 (0xEA/0xEB/0xEC)
 * 4. 自研 32 字节脑机扩展协议 (0x06 偏好 / 0x07 电量 / 0x08 硬件体温磨牙扩展)
 * 5. 7 字节三轴重力加速度与 CRC16 校验包
 */
export declare class ZKBrainParser {
    readonly deviceId: string;
    private parserStatus;
    private payloadLength;
    private payloadBytesReceived;
    private payloadSum;
    private checksum;
    private payload;
    private higCRC;
    private filter;
    private lastSignal;
    private customSignal;
    private customAttention;
    private customMeditation;
    private customDelta;
    private customTheta;
    private customLowAlpha;
    private customHighAlpha;
    private customLowBeta;
    private customHighBeta;
    private customLowGamma;
    private customMidGamma;
    private hasStandardBleBattery;
    private lastBattery;
    private latestBrainData;
    onBrainData?: (data: MultiBrainEeg) => void;
    onRawWave?: (rawWave: number) => void;
    onGravity?: (x: number, y: number, z: number) => void;
    onQuaternion?: (q0: number, q1: number, q2: number, q3: number) => void;
    constructor(deviceId?: string);
    /**
     * 🌟 外部/标准蓝牙服务 (0x2A19) 更新设备电量
     * @param battery 电量百分比 (1 - 100)
     */
    updateBattery(battery: number): void;
    /**
     * 解析接收到的字节数组 (ArrayBuffer / Uint8Array / number[])
     */
    parseBytes(buffer: ArrayBuffer | Uint8Array | number[]): void;
    /**
     * 解析 20 字节 MindWave RAW 原始波形流 (10 个 16-bit 样本)
     */
    parseMindRawPacket(buffer: Uint8Array): void;
    /**
     * 解析 20 字节 FFF8 脑电自定义特征包 (EA/EB/EC)
     */
    parseCustomFff8Packet(buffer: Uint8Array): void;
    /**
     * 状态机单字节解析器
     */
    private parseByte;
    /**
     * 解码完整的 Payload 载荷并装配实体
     */
    private parsePacketPayload;
    private getRawWaveValue;
    private getEEGPower;
    /**
     * 重置解析器状态机
     */
    reset(): void;
}
