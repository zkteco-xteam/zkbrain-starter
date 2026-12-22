import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { BrainscapeBaselineResponse } from '../api/types';
import { BaselineState, ActiveBaselineInfo } from './types';
/**
 * 脑电基线智能生命周期管理器 (ZKBrainBaselineManager)
 *
 * 架构规范：
 * 🌟 纯净无状态管道 (Stateless Engine)：
 * 1. SDK 内部坚决不私自持久化或长期缓存任何用户的脑机基线、特征模型或原始脑电数据；
 * 2. 脑机数据主权 100% 归属宿主 App (由宿主自主决定存入宿主服务器、用户中心或宿主自有缓存)；
 * 3. SDK 仅提供纯粹的协议组装、云端 REST API 调用 (POST/PUT/GET) 与纯函数式的基线时效评估；
 * 4. 录制归档时，由宿主将基线作为参数传入，SDK 封包完成并销毁沙盒明文后，内存引用立即归零。
 */
export declare class ZKBrainBaselineManager {
    private static instance;
    private apiClient;
    private constructor();
    static getInstance(): ZKBrainBaselineManager;
    /**
     * 绑定 API 客户端
     */
    setApiClient(client: BrainscapeApiClient): void;
    /**
     * 评估指定基线对象的有效性状态 (纯函数评估，SDK 不读取亦不写入任何本地缓存)
     * @param baseline 宿主 App 持有的基线实体或从云端拉取的基线对象
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时，传 0 表示永久有效)
     */
    evaluateBaselineStatus(baseline: ActiveBaselineInfo | BrainscapeBaselineResponse | null | undefined, maxAgeHours?: number): {
        state: BaselineState;
        baseline: ActiveBaselineInfo | null;
        ageHours: number;
    };
    /**
     * 快捷检查指定基线对象是否处于有效窗口内 (纯布尔值返回)
     * @param baseline 宿主 App 持有的基线实体
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时)
     */
    hasValidBaseline(baseline: ActiveBaselineInfo | BrainscapeBaselineResponse | null | undefined, maxAgeHours?: number): boolean;
    /**
     * 检查指定用户当前的基线状态
     * - 若配置了 apiClient，将直接向云端实时查询最新基线并纯内存评估 (不写本地 Storage)；
     * - 若未配置 apiClient，因 SDK 不私自缓存数据，直接返回 NONE，提示由宿主端自主传入。
     * @param userId 用户 ID
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时)
     */
    checkBaselineStatus(userId: string, maxAgeHours?: number): Promise<{
        state: BaselineState;
        baseline: ActiveBaselineInfo | null;
        ageHours: number;
    }>;
    /**
     * 从云端拉取该用户的所有历史基线列表 (直接透传给宿主，SDK 绝不本地持久化)
     */
    fetchUserBaselinesFromCloud(userId: string, limit?: number): Promise<BrainscapeBaselineResponse[]>;
    /**
     * 从云端获取该用户最新的基线记录 (纯网络透传，直接返回宿主，SDK 不持久化)
     */
    getLatestBaselineFromCloud(userId: string): Promise<ActiveBaselineInfo | null>;
    /**
     * 保存新采集的基线记录并同步注册至云端
     * 🌟 核心原则：注册完成后将基线数据直接返回给宿主 App，SDK 内部零持久化、零缓存！
     * @param params 基线参数
     * @param updateExistingId 若为重新校准已有基线，则传入原有基线 ID 执行 PUT 更新，否则执行 POST 创建
     */
    registerBaseline(params: {
        userId: string;
        sn: string;
        deviceId?: string;
        modelArgs?: Record<string, any> | string;
        sdkVersion?: string;
        sessionId?: string;
        baselineDurationSeconds?: number;
    }, updateExistingId?: number): Promise<ActiveBaselineInfo>;
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，不再本地缓存脑机数据。
     */
    getActiveBaseline(_userId: string): Promise<ActiveBaselineInfo | null>;
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，基线数据请由宿主 App 自主存管。
     */
    setActiveBaseline(userId: string, baseline: ActiveBaselineInfo): Promise<void>;
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，无需调用此方法清理 SDK 本地缓存。
     */
    clearActiveBaseline(userId: string): Promise<void>;
}
export declare const zkBrainBaseline: ZKBrainBaselineManager;
