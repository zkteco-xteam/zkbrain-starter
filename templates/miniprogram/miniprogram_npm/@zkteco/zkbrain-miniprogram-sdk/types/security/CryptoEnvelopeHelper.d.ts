export interface EnvelopeResult {
    encryptedZipBytes: Uint8Array;
    encryptedAesKeyBase64: string;
    ivBase64: string;
}
export declare const DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAnlyJGtoFHBuW0Rf8OGDy\nUoHQgXMlX7TdEZhjCoBIBJu5fMNSRDS49Hmyp/mEwq6PjiXuy6n/ADCeOGoR2PwC\nCBgCJ1Q5lgihaG25kLTGk3m5zBolnihzP4hN/hS50viSGD5dS7k0ikkWAkHjgEq3\nQFxVE7q+ae/lR1hS9TwgGchUxCN0dCc3aF69p5OoBLes7Yid35yuJgoyPwxV4Wj/\nzJJKbJB5XK9EbehzHs2poi/+gOtPzOcALSdErZbt6Jz6VDWRCDkL41QI5XZMSNBR\nSsAO5a8MWw9JKq1oD1mwX2Hh7caWB1jrMcjiLSoYH7R1YpcmvSMN6RY2KiT9HggA\nHQIDAQAB\n-----END PUBLIC KEY-----";
/**
 * 纯 JS / TS 实现的数字信封加密器 (对齐 KMP Android/iOS CryptoEnvelopeHelper)
 * - 文件体：采用随机生成的 32 字节 (256位) 密钥与 16 字节 IV 进行 AES-256-CBC (PKCS#7) 加密
 * - 密钥体：采用服务端 RSA-2048 公钥通过标准 RSA-OAEP-SHA1 算法加密
 * - 零依赖、纯原生运行，100% 兼容微信小程序与 Node.js 测试环境
 */
export declare class CryptoEnvelopeHelper {
    private static wxRandomSeed;
    private static wxRandomCounter;
    /**
     * 异步预热安全随机数池（兼容仅提供异步 wx.getRandomValues 的旧版微信小程序基础库）
     */
    static warmupRandomPool(): Promise<void>;
    /**
     * 生成指定字节长度的密码学安全随机数 (CSPRNG，严禁静默降级为 Math.random)
     */
    static getRandomBytes(length: number): Uint8Array;
    /**
     * 纯 JS 实现的 SHA-1 哈希算法 (FIPS 180-1)
     */
    static sha1(bytes: Uint8Array): Uint8Array;
    /**
     * PKCS#1 v2.1 掩码生成函数 MGF1 (基于 SHA-1)
     */
    private static mgf1;
    /**
     * 模幂计算 (base^exp mod mod)
     */
    private static modPow;
    /**
     * 从 X.509 SubjectPublicKeyInfo PEM 中解析 RSA-2048 公钥的模数 n 和指数 e
     */
    static parseRsaPublicKey(pem: string): {
        n: bigint;
        e: bigint;
    };
    /**
     * RSA-OAEP-SHA1 (MGF1-SHA1) 加密 32 字节 AES 密钥
     * 与 Android `Cipher.getInstance("RSA/ECB/OAEPPadding")` 和 iOS `kSecKeyAlgorithmRSAEncryptionOAEPSHA1` 完全一致
     */
    static encryptRsaOaepSha1(msg: Uint8Array, n: bigint, e: bigint): Uint8Array;
    /**
     * 使用数字信封加密 ZIP 字节流 (AES-256-CBC + RSA-OAEP-SHA1)
     */
    static encryptZipData(rawZipBytes: Uint8Array, serverPublicKeyPem?: string): EnvelopeResult;
    /**
     * Base64 编解码辅助函数
     */
    static bytesToBase64(bytes: Uint8Array): string;
    static base64ToBytes(base64: string): Uint8Array;
}
