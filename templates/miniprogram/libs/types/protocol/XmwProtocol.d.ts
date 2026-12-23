/**
 * 标准 20 字节二进制脑电控制协议 (XMW)
 */
export declare class XmwProtocol {
    static readonly CMD_XMW_BATTERY = 6;
    static readonly CMD_XMW_RAW_ON = 21;
    static readonly CMD_XMW_RAW_OFF = 22;
    static readonly CMD_XMW_BAND_ON = 23;
    static readonly CMD_XMW_BAND_OFF = 24;
    static readonly CMD_XMW_50HZ = 27;
    static readonly CMD_XMW_60HZ = 28;
    /**
     * 构建标准 20 字节二进制业务控制指令包
     * @param cmdCode 标准业务指令码
     * @param params 参数列表 (最多 16 字节)
     * @return 完整 20 字节带有校验和的指令包
     */
    static buildCommand(cmdCode: number, params?: Uint8Array | number[]): Uint8Array;
}
