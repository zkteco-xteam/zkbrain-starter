/**
 * 🌟 IEEE 802.3 标准 CRC-32 校验算法 (用于 Nordic DFU 固件分包与 Init 包完整性校验)
 * 多项式: 0xEDB88320
 */
export declare class CRC32 {
    private static table;
    private static buildTable;
    /**
     * 计算指定字节数组的 CRC32 值
     * @param data 字节数据
     * @param previousCrc 增量计算时的前置 CRC 值 (默认为 0)
     * @returns 32 位无符号整数校验和
     */
    static calculate(data: Uint8Array | ArrayBuffer, previousCrc?: number): number;
}
