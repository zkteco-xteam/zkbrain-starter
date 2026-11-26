import { BrainscapeClientConfig, BrainscapeTokenData, BrainscapeTokenProvider, BrainscapeDeviceRequest, BrainscapeDeviceResponse, PaginatedDeviceResponse, BrainscapeInitSessionRequest, BrainscapeInitSessionResponse, BrainscapePresignedInfo, BrainscapeStartSessionResponse, BrainscapeSessionDetailResponse, BrainscapeSessionStatus, BrainscapeBaselineRequest, BrainscapeBaselineResponse } from './types';
/**
 * 脑机云端分析服务 (Brainscape) Web 官方 REST API 客户端
 * 严格对齐 API_DOCUMENTATION.zh-CN_dev_guide.md 规范接口体系与 KMP 端架构
 * - 纯浏览器 Fetch / W3C 标准 API 实现
 * - 内置 Token 自动换发与生命周期缓存
 * - 完整支持“客户服务端代理令牌模式 (Proxy Token Mode)”与动态外部令牌提供者 (BrainscapeTokenProvider)
 * - 自动化防重放与 HMAC-SHA256 签名体系 (x-nonce, x-timestamp, x-signature)
 * - 兼容 HTTP 404 非标准 FastAPI {"detail": "..."} 报错
 * - 原生支持 S3 Presigned URL 上传 (POST Multipart 与 PUT Binary 直传)
 */
export declare class BrainscapeApiClient {
    baseUrl: string;
    private clientKey;
    private clientSecret;
    private timeoutMs;
    private externalTokenProvider?;
    private currentToken;
    private signatureSecret;
    private tokenExpiresAt;
    constructor(config: BrainscapeClientConfig);
    /**
     * 静态工厂：客户服务端代理令牌模式专用配置 (前端不持有 clientSecret)
     */
    static forProxyToken(baseUrl?: string, timeoutMs?: number, externalTokenProvider?: BrainscapeTokenProvider): BrainscapeApiClient;
    /**
     * 动态更新开发者凭证配置
     */
    updateConfig(config: Partial<BrainscapeClientConfig>): void;
    /**
     * 手动注入外部代理 Token (用于代理令牌模式)
     */
    setExternalToken(token: string, signatureSecret: string, expiresIn?: number): void;
    /**
     * 注入或更新外部令牌提供者
     */
    setExternalTokenProvider(provider: BrainscapeTokenProvider): void;
    /**
     * 开发者登录 (换取 API 令牌与签名密钥)
     * POST /api/v1/auth/token
     */
    login(): Promise<BrainscapeTokenData>;
    /**
     * 确保 Token 在有效期内，若未登录或已过期则自动重新登录
     */
    ensureToken(): Promise<{
        token: string;
        signatureSecret: string;
    }>;
    getDevices(page?: number, pageSize?: number): Promise<PaginatedDeviceResponse>;
    getDevice(deviceId: string): Promise<BrainscapeDeviceResponse>;
    getDeviceBySn(sn: string): Promise<BrainscapeDeviceResponse>;
    getUserDevices(userId: string): Promise<BrainscapeDeviceResponse[]>;
    addDevice(device: BrainscapeDeviceRequest): Promise<BrainscapeDeviceResponse>;
    updateDevice(deviceId: string, data: Partial<BrainscapeDeviceRequest>): Promise<BrainscapeDeviceResponse>;
    syncDevices(): Promise<{
        synced_count: number;
        message: string;
    }>;
    initSession(req: BrainscapeInitSessionRequest): Promise<BrainscapeInitSessionResponse>;
    /**
     * 上传加密后的脑电训练数据文件至 S3 预签名 URL (支持 POST Multipart 与 PUT Binary 直传)
     */
    uploadToPresignedUrl(presignedInfo: BrainscapePresignedInfo, fileData: Uint8Array | Blob | ArrayBuffer, fileName?: string): Promise<void>;
    startSession(sessionId: string, language?: string): Promise<BrainscapeStartSessionResponse>;
    getSession(sessionId: string): Promise<BrainscapeSessionDetailResponse>;
    pollSessionUntilComplete(sessionId: string, options?: {
        intervalMs?: number;
        maxWaitMs?: number;
        onProgress?: (round: number, status: BrainscapeSessionStatus) => void;
    }): Promise<BrainscapeSessionDetailResponse>;
    getUserSessions(userId: string, limit?: number, offset?: number): Promise<BrainscapeSessionDetailResponse[]>;
    createBaseline(req: BrainscapeBaselineRequest): Promise<BrainscapeBaselineResponse>;
    getUserBaselines(userId: string, limit?: number, offset?: number): Promise<BrainscapeBaselineResponse[]>;
    getBaseline(baselineId: number | string): Promise<BrainscapeBaselineResponse>;
    updateBaseline(baselineId: number | string, data: Partial<BrainscapeBaselineRequest>): Promise<BrainscapeBaselineResponse>;
    private authedRequest;
    private authedRawResponse;
    private rawRequest;
    private normalizeResponse;
    private rawHttp;
    private generateNonce;
}
