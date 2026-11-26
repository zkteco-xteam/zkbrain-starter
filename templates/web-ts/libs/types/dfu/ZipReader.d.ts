import { FirmwarePackage } from './types';
export interface ZipEntry {
    name: string;
    data: Uint8Array;
    compressedSize: number;
    uncompressedSize: number;
    compressionMethod: number;
}
/**
 * 🌟 纯 TypeScript 轻量 Zip / 固件包解析器 (针对 Web 端 Nordic DFU 固件包格式优化)
 */
export declare class ZipReader {
    /**
     * 解析固件输入源为标准 FirmwarePackage
     */
    static parseFirmware(input: ArrayBuffer | Uint8Array | any | string | FirmwarePackage): Promise<FirmwarePackage>;
    static unzip(zipBytes: Uint8Array): ZipEntry[];
    private static inflateRaw;
    private static bytesToString;
    private static readBytesFromUrlOrPath;
}
