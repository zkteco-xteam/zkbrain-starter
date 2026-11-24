/**
 * 🌟 XMW (MindWave / xpain / TGAM 系列) 专属 20 字节二进制通信协议
 */
export declare class XmwProtocol {
    static readonly CMD_XMW_BATTERY = 6;
    static readonly CMD_XMW_RAW_ON = 21;
    static readonly CMD_XMW_RAW_OFF = 22;
    static readonly CMD_XMW_BAND_ON = 23;
    static readonly CMD_XMW_BAND_OFF = 24;
    static readonly CMD_XMW_50HZ = 27;
    static readonly CMD_XMW_60HZ = 28;
    static readonly CMD_XMW_WRITE_SN = 242;
    static readonly RESP_XMW_WRITE_SN = 243;
    static readonly CMD_XMW_READ_SN = 244;
    static readonly RESP_XMW_READ_SN = 245;
    static readonly CMD_XMW_OTA = 246;
    static readonly CMD_XMW_READ_CLASSIC_MAC = 252;
    static readonly RESP_XMW_READ_CLASSIC_MAC = 253;
    /**
     * 解析经典蓝牙 MAC 地址 (支持 0x77 标准帧 6 字节二进制、ASCII 字符串回传以及 0xFD 直发短包)
     * 转换为标准冒号分隔的大写 MAC 格式 "AA:BB:CC:DD:EE:FF"
     */
    static parseClassicMac(bytes: Uint8Array | number[]): string | null;
    /**
     * 构建标准 20 字节 XMW 指令包
     * @param cmdCode 指令码 (如 0xF6 进入 OTA, 0xF4 读取 SN 等)
     * @param params 参数列表 (最多 16 字节)
     * @return 完整 20 字节带有 CheckSum 校验的指令包
     */
    static buildCommand(cmdCode: number, params?: Uint8Array | number[]): Uint8Array;
}
