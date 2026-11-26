/**
 * 纯 JS 实现的 RSA-2048 (PKCS#1 v1.5 + SHA256) 验签引擎
 * 零外部依赖，使用 ES2020 BigInt 原生大数运算，适配 Web 浏览器与 H5 环境
 */
export declare class RSAVerifier {
    private static readonly DEFAULT_MODULUS_HEX;
    private static readonly EXPONENT;
    private static modPow;
    static verify(payloadStr: string, signatureBase64: string, customModulusHex?: string): boolean;
    private static base64ToBytes;
    private static hexToBytes;
}
