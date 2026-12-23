/**
 * Web 端侧安全消息摘要模块（公开接口声明）
 */
export declare class HMAC {
    static sha256(data: Uint8Array): Uint8Array;
    static hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array;
}
