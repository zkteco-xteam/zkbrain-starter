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
 * ZKBrain 微信小程序授权状态兼容管理器
 * 已全面启用免授权直通模式：所有端侧算法、扫描、建连与特征解调默认永久全功能开放。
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
     * 兼容初始化入口（免授权直通模式：无论是否传入 licenseInput，均默认永久全功能开放）
     */
    init(licenseInput?: string | object): boolean;
    isAuthorized(): boolean;
    isFeatureSupported(featureName?: string): boolean;
    getAuthorizedDeviceIds(): string[];
    getLicenseInfo(): PythonLicensePayload | null;
    private base64Decode;
}
