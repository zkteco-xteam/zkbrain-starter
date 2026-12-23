/**
 * 端侧安全加密模块（公开接口声明）
 */
export declare class AESGCMCipher {
    static generateKey(): Uint8Array;
    static fromHexKey(hexKey: string): AESGCMCipher;
    constructor(key: Uint8Array);
    encryptBytes(plaintext: Uint8Array, customIv?: Uint8Array): Uint8Array;
    decryptBytes(ciphertext: Uint8Array): Uint8Array;
}
