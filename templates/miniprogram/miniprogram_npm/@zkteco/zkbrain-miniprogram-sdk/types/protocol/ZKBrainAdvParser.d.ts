export interface ZKBrainAdvFlag {
    rawByte: number;
    isProvisioningDevice: boolean;
    isBound: boolean;
    protocolVersion: number;
}
export interface ZKBrainAdvPayload {
    dataLength: number;
    adType: number;
    manufacturerId: string;
    manufacturer: 'ZK_TECO' | 'NEURO_SKY' | 'OTHER';
    sn: string;
    rawSnHex: string;
    flag?: ZKBrainAdvFlag;
}
/**
 * 🌟 ZKBrain 脑电设备广播协议专用解析器 (微信小程序版)
 * 严格对齐 Kotlin 端 ZKBrainAdvParser，解析 17 字节厂商自定义数据：
 * - dataLength: 1 字节 (0x11 = 17)
 * - ADtype: 1 字节 (0xFF)
 * - 厂商 ID: 2 字节 (如 0x5A, 0x4B 为 ZKTeco, 0x4E, 0x53 为 NeuroSky)
 * - 设备 SN: 13 字节 (ASCII 字符序列号)
 * - Flag: 1 字节 (Bit0: 配网/蓝牙, Bit1: 绑定状态, Bit5~7: 协议版本号)
 */
export declare class ZKBrainAdvParser {
    /**
     * 解析微信小程序 rawDev.advertisData (ArrayBuffer) 或完整广播字节流
     */
    static parse(data: ArrayBuffer | Uint8Array | null | undefined): ZKBrainAdvPayload | null;
    /**
     * 解析纯厂商自定义数据字段 (排除 len 与 ADtype 后的载荷，或包含完整 16 字节以上数据)
     * 标准 17 字节广播载荷由 2B MfgId + 13B SN + 1B Flag 组成
     */
    static parseManufacturerData(mfgBytes: Uint8Array, declaredLen?: number): ZKBrainAdvPayload | null;
    /**
     * 兜底：从原始 Hex 字符串中进行特征匹配并提取
     */
    static parseFromRawHex(rawHex: string): ZKBrainAdvPayload | null;
    /**
     * 从设备广播名称中提取可能附带的 SN 后缀 (如 MW_63300031、DfuTarg_63300031、BrainLink-00031)
     */
    static parseFromName(deviceName: string): string;
    private static formatToAscii;
}
