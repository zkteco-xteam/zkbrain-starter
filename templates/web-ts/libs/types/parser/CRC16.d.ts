/**
 * CRC16-CCITT (Poly: 0x1021, Init: 0xFFFF) 校验算法
 */
export declare class CRC16 {
    /**
     * 计算指定缓冲区的前 len 字节的 CRC16 (CCITT 0x1021)
     * @param buffer 字节数组 (Uint8Array 或 number[])
     * @param len 计算长度
     * @returns [highByte, lowByte]
     */
    static calculate1021(buffer: Uint8Array | number[], len: number): [number, number];
}
