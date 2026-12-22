/**
 * 纯 TypeScript / BigInt 实现的 RFC 8032 Ed25519 签名器
 * 零外部依赖，兼容微信小程序与 Node.js 运行环境，与 KMP Android/JVM Ed25519Signer 100% 对齐
 */
export declare class Ed25519Signer {
    private static readonly P;
    private static readonly L;
    private static readonly D;
    private static readonly SQRT_M1;
    private static readonly GX;
    private static readonly GY;
    private static readonly SHA512_K;
    private static readonly OBF_SEED;
    private static getDefaultHexSeed;
    static signWithDefaultKey(message: Uint8Array): string;
    static signHex(privateKeyHex64: string, message: Uint8Array): string;
    static hexToBytes32(hex: string): Uint8Array;
    static sign(seed32: Uint8Array, message: Uint8Array): Uint8Array;
    private static modP;
    private static modPow;
    private static inv;
    private static pointAdd;
    private static scalarMult;
    private static encodePoint;
    private static decodeIntLE;
    private static encodeIntLE;
    private static sha512;
    private static bytesToBase64;
}
