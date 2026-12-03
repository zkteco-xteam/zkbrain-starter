/**
 * 微信小程序 / 纯 JS 高性能 AES-256-GCM 加密器
 *
 * 100% 严格对齐 Python aes_gcm_cipher(1).py 与 NIST SP 800-38D 标准规范
 * 物理封包结构：
 * ┌──────────┬───────────────────────┬──────────┐
 * │ IV (12B) │ Ciphertext (variable) │ Tag (16B)│
 * └──────────┴───────────────────────┴──────────┘
 */
export declare class AESGCMCipher {
    static readonly IV_SIZE = 12;
    static readonly TAG_SIZE = 16;
    static readonly KEY_SIZE = 32;
    private key;
    /**
     * 初始化 Cipher
     * @param key 16/24/32 字节密钥，或 64 位 Hex 字符串，或普通密钥字符串。若未提供则随机生成 32 字节密钥。
     */
    constructor(key?: Uint8Array | string);
    /**
     * 生成密码学安全的 256-bit (32 字节) 随机 AES 密钥
     */
    static generateKey(): Uint8Array;
    /**
     * 密钥智能解析与对齐
     */
    static parseKey(keyInput: Uint8Array | string): Uint8Array;
    /**
     * 获取当前密钥的 Hex 字符串
     */
    exportKeyHex(): string;
    /**
     * 从 Hex 字符串实例化
     */
    static fromHexKey(hexKey: string): AESGCMCipher;
    /**
     * 内存级加密
     * @param plaintext 明文字节
     * @param customIv 可选指定 12 字节 IV，默认随机生成
     * @returns 物理结构: [IV (12B)] + [Ciphertext] + [Tag (16B)]
     */
    encryptBytes(plaintext: Uint8Array, customIv?: Uint8Array): Uint8Array;
    /**
     * 内存级解密
     * @param data 待解密字节包: [IV (12B)] + [Ciphertext] + [Tag (16B)]
     * @returns 解密后的明文字节
     * @throws Error 当数据过短或认证标签比对失败 (防篡改检测) 时抛出
     */
    decryptBytes(data: Uint8Array): Uint8Array;
    encryptString(text: string): Uint8Array;
    decryptToString(data: Uint8Array): string;
    /**
     * 32-bit 大端自增 (用于 GCM 计数器)
     */
    private static inc32;
    /**
     * GHASH: GF(2^128) 有限域上的乘法与累加
     * 多项式约简规则: x^128 + x^7 + x^2 + x + 1 (R0 = 0xe100000000000000n)
     */
    private static ghash;
    /**
     * 获取密码学安全随机字节 (统一委托给 CryptoEnvelopeHelper CSPRNG)
     */
    private static getRandomBytes;
    private static hexToBytes;
    private static utf8Decode;
}
