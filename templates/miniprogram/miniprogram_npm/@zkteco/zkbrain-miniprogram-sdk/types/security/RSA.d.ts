/**
 * 纯 JS 实现的 RSA-2048 (PKCS#1 v1.5 + SHA256) 验签引擎
 * 零外部依赖，使用 ES2020 BigInt 原生大数运算，适配微信小程序独立沙箱环境
 */
export declare class RSAVerifier {
    private static readonly DEFAULT_MODULUS_HEX;
    private static readonly EXPONENT;
    /**
     * 快速模幂运算 (base^exp mod mod)
     */
    private static modPow;
    /**
     * 验证 RSA-2048 PKCS#1 v1.5 SHA-256 数字签名
     * @param payloadStr 待验证的原始 JSON 载荷字符串
     * @param signatureBase64 Base64 格式的 256 字节 RSA 签名
     * @param customModulusHex 自定义公钥模数 Hex (可选，默认使用 ZKBrain 官方公钥)
     */
    static verify(payloadStr: string, signatureBase64: string, customModulusHex?: string): boolean;
    private static base64ToBytes;
    private static hexToBytes;
}
