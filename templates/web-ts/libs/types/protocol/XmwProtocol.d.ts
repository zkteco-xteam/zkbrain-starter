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
    static parseClassicMac(bytes: Uint8Array | number[]): string | null;
    static buildCommand(cmdCode: number, params?: Uint8Array | number[]): Uint8Array;
}
