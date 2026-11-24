/**
 * Brainscape REST API v1 数据类型契约
 * 严格对齐 API_DOCUMENTATION.zh-CN_dev_guide.md 规范与 KMP 端 BrainscapeModels.kt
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
    sn: string;
    createdAt?: string;
    modelArgs?: string;
    sdkVersion?: string;
    status: number;
}
/** 客户端全局配置 (同时兼容 clientKey / clientId；支持代理令牌模式留空凭据) */
export interface BrainscapeClientConfig {
    baseUrl?: string;
    clientKey?: string;
    clientSecret?: string;
    clientId?: string;
    timeoutMs?: number;
    externalTokenProvider?: BrainscapeTokenProvider;
}
