/**
 * 纯 JS 实现的 SHA256 与 HMAC-SHA256 (微信小程序沙箱安全运行，零外部依赖)
 */
export declare class HMAC {
    private static K;
    private static rotr;
    private static sha256Blocks;
    static sha256(data: Uint8Array): Uint8Array;
    static hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array;
    /**
     * 字符串转 Uint8Array (UTF-8)
     */
    static stringToBytes(str: string): Uint8Array;
    /**
     * Uint8Array 转 Hex 字符串
     */
    static bytesToHex(bytes: Uint8Array): string;
}
