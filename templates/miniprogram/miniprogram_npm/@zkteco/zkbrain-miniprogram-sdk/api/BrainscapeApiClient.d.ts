import { BrainscapeClientConfig, BrainscapeTokenData, BrainscapeTokenProvider, BrainscapeDeviceRequest, BrainscapeDeviceResponse, PaginatedDeviceResponse, BrainscapeInitSessionRequest, BrainscapeInitSessionResponse, BrainscapePresignedInfo, BrainscapeStartSessionResponse, BrainscapeSessionDetailResponse, BrainscapeSessionStatus, BrainscapeReportPresignResponse, BrainscapeBaselineRequest, BrainscapeBaselineResponse, BrainscapeBaselinePresignRequest, BrainscapeBaselinePresignResponse, BrainscapeCreateBaselineRequest, BrainscapeBaselineAcceptedResponse, BrainscapeUserBaselineResponse } from './types';
/**
 * 脑机云端分析服务 (Brainscape) 官方 REST API 客户端
 * 100% 覆盖 SDK API 规范接口体系
 * - 内置 Token 自动换发与生命周期缓存
 * - 完整支持“客户服务端代理令牌模式 (Proxy Token Mode)”与动态外部令牌提供者 (BrainscapeTokenProvider)
 * - 自动化防重放与 HMAC-SHA256 签名体系 (x-nonce, x-timestamp, x-signature)
 * - 兼容 HTTP 404 非标准 FastAPI {"detail": "..."} 报错
 * - 原生支持微信小程序 wx.request / wx.uploadFile，兼具 Node/浏览器 fetch 自动降级
 */
export declare class BrainscapeApiClient {
    baseUrl: string;
    private clientKey;
    private clientSecret;
    private timeoutMs;
    private externalTokenProvider?;
    private presignedUploadProxyBaseUrl?;
    private presignedUrlRewriter?;
    private currentToken;
    private signatureSecret;
    private tokenExpiresAt;
    constructor(config: BrainscapeClientConfig);
    rewritePresignedUploadUrl(rawUrl: string): string;
    /**
     * 规范化拼接接口 URL：当 baseUrl 已包含 /api/v1 后缀时自动去重，避免拼出 /api/v1/api/v1/...
     */
    buildEndpointUrl(path: string): string;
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
     * 5.1.1 开发者登录 (换取 API 令牌与签名密钥)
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
    /**
     * 5.2.1 分页查询设备列表 (GET /api/v1/device/list)
     */
    getDevices(page?: number, pageSize?: number): Promise<PaginatedDeviceResponse>;
    /**
     * 5.2.2 根据 ID 获取设备 (GET /api/v1/device/{device_id})
     */
    getDevice(deviceId: string): Promise<BrainscapeDeviceResponse>;
    /**
     * 5.2.3 根据 SN 获取设备 (GET /api/v1/device/sn/{sn})
     */
    getDeviceBySn(sn: string): Promise<BrainscapeDeviceResponse>;
    /**
     * 5.2.4 获取用户的设备列表 (GET /api/v1/device/user/{user_id})
     */
    getUserDevices(userId: string): Promise<BrainscapeDeviceResponse[]>;
    /**
     * 5.2.5 创建/注册设备 (POST /api/v1/device)
     */
    addDevice(device: BrainscapeDeviceRequest): Promise<BrainscapeDeviceResponse>;
    /**
     * 5.2.6 更新设备信息 (PUT /api/v1/device/{device_id})
     */
    updateDevice(deviceId: string, data: Partial<BrainscapeDeviceRequest>): Promise<BrainscapeDeviceResponse>;
    /**
     * 5.2.7 同步设备到缓存 (POST /api/v1/device/sync)
     */
    syncDevices(): Promise<{
        synced_count: number;
        message: string;
    }>;
    /**
     * 5.3.1 初始化会话 (POST /api/v1/session/init)
     */
    initSession(req: BrainscapeInitSessionRequest): Promise<BrainscapeInitSessionResponse>;
    /**
     * 5.3.2 上传加密后的训练数据文件 (POST presignedInfo.url)
     */
    uploadToPresignedUrl(presignedInfo: BrainscapePresignedInfo, fileData: string | Uint8Array, fileName?: string): Promise<void>;
    /**
     * 5.3.3 触发云端开始处理会话 (POST /api/v1/session/{session_id})
     * 对齐李娜文档标准规范：路径为 /api/v1/session/{id}，并向下兼容 /start
     */
    startSession(sessionId: string, language?: string): Promise<BrainscapeStartSessionResponse>;
    /**
     * 5.3.4 获取会话详情 (GET /api/v1/session/{session_id})
     */
    getSession(sessionId: string): Promise<BrainscapeSessionDetailResponse>;
    /**
     * 轮询会话直到算法处理完成或超时
     */
    pollSessionUntilComplete(sessionId: string, options?: {
        intervalMs?: number;
        maxWaitMs?: number;
        onProgress?: (round: number, status: BrainscapeSessionStatus) => void;
    }): Promise<BrainscapeSessionDetailResponse>;
    /**
     * 5.3.5 获取用户的会话列表 (GET /api/v1/session/user/{user_id})
     */
    getUserSessions(userId: string, limit?: number, offset?: number): Promise<BrainscapeSessionDetailResponse[]>;
    /**
     * 5.3.6 分页查询会话历史与报告列表 (GET /api/v1/session/list)
     * 对应文档规范：支持 page, page_size, status, keyword, start_time, end_time
     */
    listSessions(params?: {
        page?: number;
        pageSize?: number;
        status?: number;
        keyword?: string;
        startTime?: string;
        endTime?: string;
    }): Promise<any>;
    /**
     * 5.3.7 获取分析报告预签名下载 URL (GET /api/v1/session/{session_id}/report-presign)
     */
    getReportPresign(sessionId: string): Promise<BrainscapeReportPresignResponse>;
    /**
     * 5.4.0 生成基线预签名上传信息 (POST /api/v1/baseline/init)
     */
    initBaseline(req: BrainscapeBaselinePresignRequest): Promise<BrainscapeBaselinePresignResponse>;
    /**
     * 5.4.1 创建/提交异步基线处理请求 (POST /api/v1/baseline)
     */
    submitBaseline(req: BrainscapeCreateBaselineRequest): Promise<BrainscapeBaselineAcceptedResponse>;
    /**
     * 5.4.1 (旧版兼容别名) 创建/登记基线记录 (POST /api/v1/baseline)
     */
    createBaseline(req: BrainscapeBaselineRequest): Promise<BrainscapeBaselineResponse>;
    /**
     * 5.2.4 按 (userId, deviceModel, sdkVersion) 三元组获取用户基线 (不存在 404 时返回 null)
     */
    getUserBaselineByKey(userId: string, deviceModel?: string, sdkVersion?: string): Promise<BrainscapeUserBaselineResponse | null>;
    /**
     * 5.2.5 获取用户的基线列表 (GET /api/v1/baseline/user/{user_id})
     */
    getUserBaselines(userId: string, limit?: number, offset?: number): Promise<BrainscapeUserBaselineResponse[]>;
    /**
     * 5.4.3 获取指定基线记录 (GET /api/v1/baseline/{baseline_id})
     */
    getUserBaseline(baselineId: number | string): Promise<BrainscapeUserBaselineResponse>;
    /**
     * 5.4.3 (旧版兼容别名) 获取指定基线记录
     */
    getBaseline(baselineId: number | string): Promise<BrainscapeUserBaselineResponse>;
    /**
     * 5.4.5 更新基线 (PUT /api/v1/baseline/{baseline_id})
     */
    updateBaseline(baselineId: number | string, data: Partial<BrainscapeBaselineRequest>): Promise<BrainscapeBaselineResponse>;
    /**
     * 发起需要 Bearer Token 和 HMAC 防重放签名的业务请求 (内置 Token 失效自愈重试)
     */
    private authedRequest;
    private authedRawResponse;
    /**
     * 强制清除当前 Token 缓存
     */
    invalidateToken(): void;
    /**
     * 无需认证或自定义认证头的原始请求 (如 Baseline、Mobile 登录注册等)
     */
    private rawRequest;
    /**
     * 规范化 HTTP 响应，提取 code / message / detail 并兼容非标准报文
     */
    private normalizeResponse;
    /**
     * 跨平台 HTTP 传输适配层 (自动适配微信小程序 wx.request 与 Node/Fetch)
     */
    private rawHttp;
    /**
     * Node 环境下的 multipart/form-data 流式直传
     */
    private uploadMultipartNode;
    /**
     * 1. 个人版注册 (POST /api/v1/mobile/register)
     * 注册成功直接返回包含 access_token 的用户信息
     */
    registerMobile(req: {
        email: string;
        password: string;
        name?: string;
    }): Promise<any>;
    /**
     * 2. 个人版登录 (POST /api/v1/mobile/login)
     * 邮箱与密码登录换取 7 天有效的 access_token
     */
    loginMobile(req: {
        email: string;
        password: string;
    }): Promise<any>;
    /**
     * 3. 获取个人资料 (GET /api/v1/account/me)
     */
    getAccountMe(): Promise<any>;
    /**
     * 4. 修改个人昵称 (PATCH /api/v1/account/me)
     */
    updateProfile(name: string): Promise<any>;
    /**
     * 5. 修改密码 (POST /api/v1/account/password)
     */
    changePassword(currentPassword: string, newPassword: string): Promise<any>;
    /**
     * 6. 退出登录 (POST /api/v1/account/logout)
     */
    logoutMobile(): Promise<boolean>;
    private generateNonce;
}
