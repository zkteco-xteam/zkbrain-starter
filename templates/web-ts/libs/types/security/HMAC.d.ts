/**
 * 纯 JS 实现的 SHA256 与 HMAC-SHA256 (Web 浏览器安全运行，零外部依赖)
 */
export declare class HMAC {
    private static K;
    private static rotr;
    private static sha256Blocks;
    static sha256(data: Uint8Array): Uint8Array;
    static hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array;
    static stringToBytes(str: string): Uint8Array;
    static bytesToHex(bytes: Uint8Array): string;
}
