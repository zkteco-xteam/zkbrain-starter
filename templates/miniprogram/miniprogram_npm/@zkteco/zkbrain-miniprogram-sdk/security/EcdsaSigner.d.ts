/**
 * SDK 内置签名密钥（仅限内部使用，严禁在类型声明中内联字面量）
 */
export declare const SDK_PRIVATE_KEY_PEM: string;
/**
 * 纯 TS / BigInt 实现的 NIST P-256 (secp256r1) ECDSA 签名器
 * 零外部依赖，100% 兼容微信小程序与 Node.js 运行环境
 * 与移动端 KMP (Android Signature / iOS SecKeyCreateSignature) 标准 ASN.1 DER 格式 100% 互通
 */
export declare class EcdsaSigner {
    private static readonly P;
    private static readonly A;
    private static readonly B;
    private static readonly GX;
    private static readonly GY;
    private static readonly N;
    /**
     * 内置的 ZKBrain 官方移动端 SDK 私钥标量 d
     */
    /**
     * 从 PEM 文本或 Hex 字符串中提取 32 字节私钥标量十六进制
     */
    static extractPrivateKeyHex(pemOrHex: string): string;
    private static mod;
    private static modInverse;
    private static pointAdd;
    private static scalarMult;
    private static getRandomK;
    private static bigintToDerInt;
    /**
     * 使用 ECDSA P-256 (SHA-256) 对 payload 字符串进行签名
     * @param payload 待签名的原始载荷字符串
     * @param privateKeyHex 32 字节私钥十六进制 (可选，默认使用内置官方 SDK 私钥)
     * @returns Base64 格式的标准 ASN.1 DER 签名 (与 Android/iOS 对齐)
     */
    /**
     * 使用 ECDSA_P256_SHA256 对原始二进制字节进行标准 DER Base64 签名
     */
    static signBytesWithEcdsa(msgBytes: Uint8Array, privateKeyPemOrHex?: string): string;
    static signWithEcdsa(payload: string, privateKeyPemOrHex?: string): string;
}
