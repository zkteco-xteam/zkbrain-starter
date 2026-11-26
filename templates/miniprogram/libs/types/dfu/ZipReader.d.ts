import { FirmwarePackage } from './types';
/**
 * 🌟 纯 TypeScript 轻量 Zip / 固件包解压与解析器 (针对 Nordic DFU & 脑机固件格式优化)
 * 支持：
 * 1. 标准 Nordic DFU 复合 Zip 固件包 (内含 manifest.json, *.dat, *.bin)
 * 2. 纯二进制 .bin / .ufw 固件本体
 * 3. 兼容未压缩 (Stored, method 0) 与标准 Deflate (method 8) 压缩
 */
export declare class ZipReader {
    /**
     * 解析固件输入源为标准 FirmwarePackage
     */
    static parseFirmware(input: ArrayBuffer | Uint8Array | string | FirmwarePackage): Promise<FirmwarePackage>;
    /**
     * 从微信小程序环境读取本地文件
     */
    static readFileFromPath(path: string): Promise<Uint8Array>;
    /**
     * 解包 Zip 容器中的全部文件项
     */
    static unzip(data: Uint8Array): Array<{
        name: string;
        data: Uint8Array;
    }>;
    /**
     * RFC 1951 Raw Deflate 解压实现
     */
    static inflateRaw(data: Uint8Array, expectedSize?: number): Uint8Array;
    private static decodeFixedHuffman;
    private static decodeDynamicHuffman;
    static bytesToString(bytes: Uint8Array): string;
    static stringToBytes(str: string): Uint8Array;
}
