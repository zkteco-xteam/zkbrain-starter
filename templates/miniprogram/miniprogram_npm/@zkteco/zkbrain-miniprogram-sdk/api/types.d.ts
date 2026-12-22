/**
 * Brainscape REST API v1 数据类型契约
 * 严格对齐 SDK API 规范
 */
/** 标准统一响应结构 */
export interface BrainscapeApiResponse<T = any> {
    code: string;
    message: string;
    data: T;
    detail?: string;
}
/** 认证登录凭证 */
export interface BrainscapeTokenData {
    token: string;
    apiToken?: string;
    clientKey?: string;
    clientId?: string;
    expiresIn: number;
    signatureSecret: string;
}
/** 外部令牌提供者接口 (支持文档推荐的“客户服务端代理令牌模式”) */
export interface BrainscapeTokenProvider {
    fetchToken(): Promise<BrainscapeTokenData>;
}
/** 设备数据结构 */
export interface BrainscapeDeviceRequest {
    id?: string;
    macAddress?: string;
    name?: string;
    type?: number;
    firmwareVersion?: string;
    deviceModel?: string;
    sn: string;
    userId: string;
    tenantId?: string;
    pairTime?: string;
    upgradeTime?: string;
    updateTime?: string;
}
export interface BrainscapeDeviceResponse {
    id: string;
    pairTime?: string;
    upgradeTime?: string;
    macAddress?: string;
    name?: string;
    type?: number;
    firmwareVersion?: string;
    deviceModel?: string;
    sn: string;
    updateTime?: string;
    userId?: string;
    tenantId?: string;
    sdkSecret?: string;
}
/** 分页查询设备响应结构 */
export interface PaginatedDeviceResponse {
    total: number;
    page: number;
    pageSize: number;
    data: BrainscapeDeviceResponse[];
}
/** 会话预签名上传信息 */
export interface BrainscapePresignedInfo {
    url: string;
    fields: Record<string, string>;
}
/** 初始化会话请求与响应 */
export interface BrainscapeInitSessionRequest {
    userId: string;
    filename: string;
    fileName?: string;
    sn: string;
    fileSignature?: string;
}
export interface BrainscapeInitSessionResponse {
    userId: string;
    presignedInfo: BrainscapePresignedInfo;
    sessionId: string;
    status: number;
    sn: string;
    sdkSecret?: string;
}
/** 开始会话处理响应 */
export interface BrainscapeStartSessionResponse {
    id: string;
    status: number;
}
/** 会话状态枚举 */
export declare enum BrainscapeSessionStatus {
    NOT_STARTED = 0,
    STARTED = 1,
    COMPLETED = 2,
    FAILED = 3
}
/** 会话详细信息与报告结果 */
export interface BrainscapeSessionDetailResponse {
    id: string;
    createTime?: string;
    sessionLen?: number;
    effectiveLen?: number;
    endTime?: string;
    userId: string;
    startTime: string;
    sn: string;
    tenantId?: string;
    clientKey?: string;
    clientId?: string;
    metricsDownloadUrl?: string;
    reportDownloadUrl?: string;
    status: BrainscapeSessionStatus;
    summary?: any;
    error?: string;
}
/** 分页会话列表响应 */
export interface PaginatedSessionResponse {
    total: number;
    page: number;
    pageSize: number;
    data: BrainscapeSessionDetailResponse[];
}
/** 5.3.7 获取分析报告预签名下载 URL 响应 (GET /api/v1/session/{session_id}/report-presign) */
export interface BrainscapeReportPresignResponse {
    sessionId: string;
    status: number;
    metricsDownloadUrl?: string;
    reportDownloadUrl?: string;
}
/** 5.2.1 生成基线预签名请求 (POST /api/v1/baseline/init) */
export interface BrainscapeBaselinePresignRequest {
    userId: string;
    deviceModel?: string;
    sdkVersion?: string;
    fileName: string;
}
/** 5.2.1 生成基线预签名响应 */
export interface BrainscapeBaselinePresignResponse {
    userId: string;
    fileKey: string;
    presignedInfo?: BrainscapePresignedInfo;
}
/** 5.2.3 创建/提交异步基线处理请求 (POST /api/v1/baseline) */
export interface BrainscapeCreateBaselineRequest {
    userId: string;
    fileKey?: string;
    deviceModel?: string;
    sdkVersion?: string;
}
/** 5.2.3 异步基线创建已受理响应 */
export interface BrainscapeBaselineAcceptedResponse {
    userId: string;
    fileKey?: string;
    deviceModel?: string;
    sdkVersion?: string;
    status: number;
}
/** 5.2.4 & 5.2.5 用户基线详情响应 (status: 0=未绑定, 1=禁用, 2=启用) */
export interface BrainscapeUserBaselineResponse extends BrainscapeBaselineResponse {
    deviceModel?: string;
    fileKey?: string;
}
/** 标准错误码定义 (对齐 KMP BrainscapeErrorCodes) */
export declare const BrainscapeErrorCodes: {
    readonly SUCCESS: "BRSI0000";
    readonly ANALYSIS_UNFINISHED: "BRSI1003";
    readonly INVALID_CLIENT_CREDENTIALS: "BRSE0001";
    readonly INVALID_API_TOKEN: "BRSE0002";
    readonly TOKEN_EXPIRED: "BRSE0003";
    readonly MISSING_API_TOKEN: "BRSE0004";
    readonly TOKEN_VERIFICATION_FAILED: "BRSE0005";
    readonly INVALID_SIGNATURE: "BRSE0006";
    readonly REQUEST_INVALID_REPLAY: "BRSE0007";
    readonly RESOURCE_ALREADY_EXISTS: "BRSE0333";
    readonly FOREIGN_KEY_VIOLATION: "BRSE0334";
    readonly DATABASE_ERROR: "BRSE0335";
    readonly VALIDATION_ERROR: "BRSE0336";
    readonly SESSION_ALREADY_STARTED: "BRSE1002";
    readonly SESSION_NOT_FOUND: "BRSE1004";
    readonly PRESIGNED_INFO_MISSING: "BRSE1005";
    readonly SESSION_INIT_FAILED: "BRSE1006";
    readonly SESSION_TENANT_MISSING: "BRSE1007";
    readonly TENANT_NOT_FOUND: "BRSE1008";
    readonly DEVICE_NOT_FOUND_BY_SN: "BRSE1009";
    readonly DEVICE_MISMATCH_TENANT: "BRSE1010";
    readonly CLIENT_KEY_SESSION_MISMATCH: "BRSE1011";
    readonly SESSION_PROCESS_FAILED: "BRSE1012";
    readonly REPORT_UNAVAILABLE: "BRSE1013";
    readonly REPORT_FORBIDDEN_FOR_TENANT: "BRSE1014";
    readonly BASELINE_NOT_FOUND: "BRSE5001";
    readonly BASELINE_PRESIGN_FAILED: "BRSE5002";
    readonly BASELINE_TENANT_MISSING: "BRSE5003";
    readonly BASELINE_SUBMIT_FAILED: "BRSE5004";
    readonly SIGNATURE_VERIFY_UNAVAILABLE: "BRSE0501";
    readonly SIGNATURE_HEADERS_INVALID: "BRSE0502";
    readonly SIGNATURE_TIMESTAMP_EXPIRED: "BRSE0503";
    readonly SIGNATURE_REPLAY_DETECTED: "BRSE0504";
    readonly SIGNATURE_INVALID: "BRSE0505";
    readonly CLIENT_KEY_INVALID: "BRSE0506";
    readonly CLIENT_UNAUTHORIZED_API: "BRSE0507";
    readonly RATE_LIMIT_EXCEEDED: "BRSE0508";
    readonly TENANT_NOT_EXIST: "BRSE3001";
    readonly SYNC_TENANT_FAILED: "BRSE3002";
    readonly DEVICE_NOT_FOUND: "BRSE4001";
};
/** 用户基线数据结构 */
export interface BrainscapeBaselineRequest {
    id?: number;
    userId: string;
    deviceId?: string;
    sn: string;
    modelArgs?: string;
    sdkVersion?: string;
    status?: number;
}
export interface BrainscapeBaselineResponse {
    id: number;
    userId: string;
    deviceId?: string;
    deviceModel?: string;
    sn?: string;
    createdAt?: string;
    updatedAt?: string;
    fileKey?: string;
    modelArgs?: string;
    sdkVersion?: string;
    status: number;
}
/** 客户端全局配置 (同时兼容 clientKey / clientId；支持代理令牌模式留空凭据；支持单域名存储代理重写) */
export interface BrainscapeClientConfig {
    baseUrl?: string;
    clientKey?: string;
    clientSecret?: string;
    clientId?: string;
    timeoutMs?: number;
    externalTokenProvider?: BrainscapeTokenProvider;
    presignedUploadProxyBaseUrl?: string;
    presignedUrlRewriter?: (url: string) => string;
}
