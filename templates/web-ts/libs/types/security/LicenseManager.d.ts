export interface PythonLicensePayload {
    appId: string;
    deviceId?: string;
    features?: string[];
    issueDate?: number;
    validUntil?: number;
    minVer?: string;
    nonce?: string;
}
export interface LicenseData {
    payload: string | PythonLicensePayload;
    signature?: string;
}
/**
 * ZKBrain H5 Web 商用 License 授权与权限门禁管理器
 * 完美兼容适配 ZKBrain 官方 Python 商业授权系统 (RSA-2048 / PKCS#1 v1.5 / SHA-256)
 */
export declare class LicenseManager {
    private static instance;
    private authorized;
    private payload;
    static readonly CODE_SUCCESS = 0;
    static readonly CODE_ERR_JSON_PARSE = 2001;
    static readonly CODE_ERR_APP_ID_MISMATCH = 2002;
    static readonly CODE_ERR_EXPIRED = 2004;
    static readonly CODE_ERR_SIGNATURE_INVALID = 2005;
    private constructor();
    static getInstance(): LicenseManager;
    /**
     * 初始化并验证 License 授权
     * @param licenseInput 授权内容 (支持 .lic 原始 JSON 字符串、JSON 对象或 Base64 密文)
     */
    init(licenseInput?: string | object): boolean;
    isAuthorized(): boolean;
    isFeatureSupported(featureName: string): boolean;
    getLicenseInfo(): PythonLicensePayload | null;
    private base64Decode;
}
