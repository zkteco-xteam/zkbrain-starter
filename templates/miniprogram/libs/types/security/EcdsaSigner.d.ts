/**
 * 官方 ZKBrain SDK ECDSA 签名私钥 PEM (来自 NativeKeyData.h PRIVATE_KEY_BYTES ^ 0x8F)
 */
export declare const SDK_PRIVATE_KEY_PEM = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgGndSf/mt0CzxH2Ky\nINsoG+Q1hOpfFTPt7bQvCmmPNJ6hRANCAASpk1U7l2S7o1r/Esc8HiThwEgUQ9NY\nERkkVy/m+bqYGlHbpCIE5o3QMairbr8ADutvmJMRNF1btXPtSZUJMkGI\n-----END PRIVATE KEY-----";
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
    static readonly DEFAULT_PRIVATE_KEY_HEX = "1a77527ff9add02cf11f62b220db281be43584ea5f1533ededb42f0a698f349e";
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
    static signWithEcdsa(payload: string, privateKeyPemOrHex?: string): string;
}
