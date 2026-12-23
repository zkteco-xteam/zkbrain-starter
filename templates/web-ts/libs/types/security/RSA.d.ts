/**
 * Web 端侧安全签名校验模块（公开接口声明）
 */
export declare class RSAVerifier {
    static verify(message: string, signatureBase64: string): boolean;
}
