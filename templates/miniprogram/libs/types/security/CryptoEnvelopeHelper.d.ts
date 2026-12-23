/**
 * 端侧安全封包结果
 */
export interface EnvelopeResult {
    encryptedAesKeyBase64: string;
    ivBase64: string;
    ciphertext: Uint8Array;
}
export declare const DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM: string;
/**
 * 端侧安全加密封包模块（公开接口声明）
 */
export declare class CryptoEnvelopeHelper {
    static seal(plaintext: Uint8Array, publicKeyPem?: string): EnvelopeResult;
}
