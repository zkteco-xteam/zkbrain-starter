import { RecordQualityTracker } from './RecordQualityTracker';
import { BaselineOptions, TaskOptions, EventOptions, ReportOptions, BaselineInputPayload, BaselineBundle, RecordQualityConfig, RecordQualityValidationResult, PendingCloudSession } from './types';
import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { BrainscapeClientConfig, BrainscapeInitSessionResponse, BrainscapeSessionDetailResponse, BrainscapeSessionStatus, BrainscapeTokenProvider, BrainscapeDeviceRequest, BrainscapeDeviceResponse, PaginatedDeviceResponse } from '../api/types';
import { ActiveBaselineInfo, BaselineRecordOptions } from '../baseline/types';
/**
 * 云端录制启动配置
 */
export interface CloudRecordStartOptions {
    userId: string;
    sn?: string;
    scene?: string;
    taskType?: string;
    filename?: string;
    sampleRate?: number;
    autoRegisterDevice?: boolean;
    /** 🌟 核心离线容灾：若当前网络断开或未配置 API 客户端，是否允许降级为离线临时会话正常开录 (默认 true) */
    allowOfflineStart?: boolean;
    /** 🌟 外部直接传入的基线数据 (打包时直接放入 ZIP 根目录，SDK 本地绝不持久化保留任何数据) */
    baselineData?: BaselineInputPayload;
    /** 放入 ZIP 包内的基线文件名 (默认自动推导为 'baseline.csv' 或 'baseline.json') */
    baselineFileName?: string;
    /** 关联的历史基线 ID */
    baselineId?: number | string;
    /** 是否自动检测并沿用上次已有的有效基线 (若提供了 baselineData 则优先使用外部基线) */
    useExistingBaseline?: boolean;
    /** 是否强制重新采集基线 (若为 true 则忽略历史基线，采集后覆盖更新) */
    recalibrateBaseline?: boolean;
    /** 指定要沿用的特定基线 ID (若未指定则自动选取最新有效基线) */
    assignedBaselineId?: number;
    /** 🌟 核心防死锁自愈：若前次录制因异常未正常关闭，自动清理旧会话并重置沙盒 (默认 true) */
    forceRestart?: boolean;
    /** 🌟 脑电有效数据时长与质量校验门槛配置 */
    qualityConfig?: RecordQualityConfig;
    /** 🌟 核心防空采：必须已连接脑电设备才允许启动录制 (防无效数据包与云端会话浪费，默认 true) */
    requireDeviceConnected?: boolean;
}
/**
 * 云端录制结束与上传配置
 */
export interface CloudRecordFinishOptions {
    autoUpload?: boolean;
    startProcess?: boolean;
    pollResult?: boolean;
    language?: string;
    pollIntervalMs?: number;
    pollMaxWaitMs?: number;
    onPollProgress?: (round: number, status: BrainscapeSessionStatus) => void;
    /** 是否跳过有效数据质量强校验 (默认 false) */
    skipQualityCheck?: boolean;
    /** 🌟 终结录制时临时传入或覆盖的基线数据 */
    baselineData?: BaselineInputPayload;
    baselineFileName?: string;
    baselineId?: number | string;
}
/**
 * 云端录制与封包全流程结果
 */
export interface CloudRecordResult {
    sessionId: string;
    userId: string;
    sn: string;
    encryptedFilePath: string;
    fileSizeBytes: number;
    uploadSuccess: boolean;
    sessionStarted: boolean;
    analysisResult?: BrainscapeSessionDetailResponse;
    /** 本次会话实际沿用或关联的基线 ID (若有) */
    associatedBaselineId?: number | string;
    /** 是否为沿用历史基线模式 */
    isBaselineReused?: boolean;
    /** 🌟 本次数据包内是否包含或沿用了基线 (通过类似 startBaseline 方式打包在 events.csv 与 meta.json 中) */
    hasBaseline?: boolean;
    /** 🌟 本次数据包内有效基线数据时长 (秒，基于 events.csv 的 resting_start 到 resting_end 差值) */
    baselineDurationSeconds?: number;
    /** 🌟 若为基线录制会话，输出本次采集到的完整基线三表结构包，供宿主自控保存或直接塞入后续任务 */
    baselineBundle?: BaselineBundle;
    /** 🌟 是否为纯离线临时会话 (未联网初始化或已转入未决队列) */
    isOfflineSession?: boolean;
    /** @deprecated 基线已内嵌打包在 events.csv (code 51/52)，不再生成物理文件 */
    baselineFileName?: string;
}
/**
 * ZKBrain 微信小程序专属【云端一体化】脑机数据录制与分析管理器
 *
 * 核心特性：
 * 1. 深度对齐 Brainscape REST API v1 架构与生命周期：
 *    - 初始化云端会话 (POST /api/v1/session/init) 自动获取 sessionId、S3 上传凭据及 sdkSecret
 * 2. 100% 对齐 Python aes_gcm_cipher(1).py 标准 AES-256-GCM 加密规范：
 *    - 封包格式严格采用 [IV(12B)] + [Ciphertext] + [Tag(16B)]
 *    - 彻底告别繁琐的数字信封，使用专属 sdkSecret 进行可认证加密
 * 3. 预签名 S3 物理直传 + 自动启动算法处理任务 + 智能轮询报告下载
 * 4. 本地高频 256Hz/512Hz 批量抗抖写入 + events/bands/raw/meta/signature 标准归档
 */
export declare class ZKBrainCloudRecordManager {
    private static instance;
    /** 是否正处于录制状态 */
    isRecording: boolean;
    /** 动态采样率 (默认 256Hz，支持 512Hz) */
    currentSampleRate: number;
    /** 内置 REST API 客户端 */
    private apiClient;
    /** 当前录制关联或沿用的基线 ID */
    private associatedBaselineId?;
    /** 是否为沿用历史基线模式 */
    private isBaselineReused;
    /** 🌟 外部直接挂载的基线数据 (打包时直接放入 ZIP 根目录，SDK 本地绝不持久化存储) */
    private attachedBaselineData;
    private attachedBaselineFileName;
    /** 当前会话初始化凭据 */
    private activeSessionInfo;
    /** 当前录制是否处于降级离线临时会话模式 */
    private isOfflineSession;
    /** 离线未决会话持久化存储文件名 */
    private readonly PENDING_RECORDS_FILE;
    /** 并发补传执行互斥集合 (防止同一会话重复并发补传) */
    private activePendingRetries;
    private currentUserId;
    private currentSn;
    private currentScene;
    private currentTaskType;
    private startTimestamp;
    private eventsBuffer;
    private rawBatchBuffer;
    private globalSampleIndex;
    private rawFlushTimer;
    private readonly RAW_FLUSH_BATCH_SIZE;
    private readonly RAW_FLUSH_INTERVAL_MS;
    private writeQueues;
    private brainDataListener;
    private rawWaveListener;
    private connectionStateListener;
    private qualityTracker;
    private qualityConfig;
    private constructor();
    /**
     * 获取单例
     */
    static getInstance(): ZKBrainCloudRecordManager;
    /**
     * 获取所有待补传的离线未决会话列表
     */
    listPendingSessions(): Promise<PendingCloudSession[]>;
    /**
     * 删除指定的离线未决会话
     */
    deletePendingSession(sessionId: string, deleteLocalFile?: boolean): Promise<void>;
    /**
     * 重试补传指定的离线未决会话 (支持纯离线会话事后补建正式云端 Session)
     */
    retryUploadPendingSession(sessionId: string, options?: CloudRecordFinishOptions): Promise<CloudRecordResult>;
    /**
     * 批量自动补传所有离线未决会话
     */
    syncAllPendingSessions(options?: CloudRecordFinishOptions, onProgress?: (current: number, total: number, sessionId: string) => void): Promise<Array<{
        success: boolean;
        result?: CloudRecordResult;
        error?: string;
    }>>;
    private loadPendingSessionsInternal;
    private savePendingSessionsInternal;
    private addOrUpdatePendingSessionInternal;
    private removePendingSessionInternal;
    /**
     * 配置云端 API 客户端凭据
     */
    configClient(config: BrainscapeClientConfig): void;
    /**
     * 🌟 客户服务端代理令牌模式便捷配置 (前端无需持有 clientSecret，由业务后端下发 Token)
     */
    configClientWithToken(token: string, signatureSecret: string, baseUrl?: string, timeoutMs?: number, tokenProvider?: BrainscapeTokenProvider): void;
    /**
     * 开发者凭据便捷配置 (以 clientId 为主)
     */
    configClientWithId(clientId: string, clientSecret: string, baseUrl?: string, timeoutMs?: number): void;
    /**
     * 查询指定用户的历史脑电会话列表 (对齐 API 文档 5.3.5)
     */
    fetchUserSessionHistory(userId: string, limit?: number, offset?: number): Promise<BrainscapeSessionDetailResponse[]>;
    /**
     * 分页查询设备列表 (对齐 API 文档 5.2.1)
     */
    fetchDeviceList(page?: number, pageSize?: number): Promise<PaginatedDeviceResponse>;
    /**
     * 根据 SN 查询设备 (对齐 API 文档 5.2.3)
     */
    fetchDeviceBySn(sn: string): Promise<BrainscapeDeviceResponse>;
    /**
     * 根据用户 ID 查询名下设备 (对齐 API 文档 5.2.4)
     */
    fetchDevicesByUserId(userId: string): Promise<BrainscapeDeviceResponse[]>;
    /**
     * 注册设备 (对齐 API 文档 5.2.5)
     */
    registerDevice(device: BrainscapeDeviceRequest): Promise<BrainscapeDeviceResponse>;
    /**
     * 更新设备 (对齐 API 文档 5.2.6)
     */
    updateDevice(deviceId: string, data: Partial<BrainscapeDeviceRequest>): Promise<BrainscapeDeviceResponse>;
    /**
     * 注入或获取已有 API 客户端
     */
    setApiClient(client: BrainscapeApiClient): void;
    getApiClient(): BrainscapeApiClient | null;
    /**
     * 🌟 外部动态挂载基线数据 (可在录制中或录制结束前调用，打包时类似 startBaseline 方式打入 events.csv)
     * SDK 本身不持久化保存此基线数据，打包后沙盒即销毁！
     */
    attachBaseline(data: BaselineInputPayload, fileName?: string, baselineId?: number | string): void;
    /**
     * 移除当前附加的基线数据
     */
    detachBaseline(): void;
    /**
     * 启动云端录制：
     * 1. 登录云端换发 Token
     * 2. 调用 /session/init 获取会话凭据、S3 上传路径及 sdkSecret
     * 3. 开启本地 Fp1 Raw 与 8 频段数据落盘管线
     * 4. 🌟 若断网或未配置 API 客户端，支持平滑降级为离线临时会话 (allowOfflineStart 默认为 true)
     */
    startRecording(options: CloudRecordStartOptions): Promise<BrainscapeInitSessionResponse>;
    /**
     * 取消并废弃当前录制会话，销毁沙盒明文缓存
     */
    cancelRecording(): Promise<void>;
    /**
     * 彻底重置录制管理器状态机 (强制停止采集流、关闭并清理沙盒残留)
     */
    resetRecording(): Promise<void>;
    /**
     * 终结录制、打包、使用 AES-256-GCM (对齐 Python) 加密，并一键完成云端直传与算法处理
     * 🌟 支持离线开录事后自动在线升级会话、或断网时登记至未决队列容灾
     */
    finishRecordingAndUpload(options?: CloudRecordFinishOptions): Promise<CloudRecordResult>;
    /**
     * 🌟 专用：开启独立的基线标定采集 (Resting EEG Baseline)
     *
     * 自动配置 scene='baseline', taskType='resting', 并打入 resting_start 事件。
     * 下次训练时，系统即可直接沿用此基线，无需重新静息等待。
     */
    startBaselineRecording(options?: Partial<BaselineRecordOptions>): Promise<BrainscapeInitSessionResponse>;
    /**
     * 🌟 专用：终结独立基线采集、加密直传 S3，并一键完成云端基线注册与本地持久化激活
     */
    finishBaselineRecordingAndSave(options?: CloudRecordFinishOptions & {
        updateExistingId?: number;
        modelArgs?: Record<string, any> | string;
    }): Promise<CloudRecordResult & {
        activeBaseline: ActiveBaselineInfo;
    }>;
    startBaseline(options: BaselineOptions): void;
    stopBaseline(): void;
    startTask(options: TaskOptions): void;
    stopTask(taskName: string): void;
    markEvent(event: EventOptions): void;
    addSelfReport(report: ReportOptions): void;
    private markInternalEvent;
    private currentTimelineMs;
    private startDataPipeline;
    private stopDataPipeline;
    private flushRawBuffer;
    private flushRawBufferNow;
    private enqueueWrite;
    private ensureDirAsync;
    private writeFileAsync;
    private writeFileBytesAsync;
    private appendFileAsync;
    private readFileAsync;
    private readTextFileAsync;
    private unlinkFileAsync;
    private deleteDirRecursive;
    private zipDirectory;
    /**
     * 预检当前录制会话的脑机数据有效性与各阶段时长 (非破坏性，UI 与业务层可随时调用)
     */
    validateRecordQuality(overrideConfig?: RecordQualityConfig): RecordQualityValidationResult;
    /** 获取实时数据质量追踪器实例 */
    getQualityTracker(): RecordQualityTracker;
    /** 更新录制质检门槛配置 */
    setQualityConfig(config: RecordQualityConfig): void;
    /** 获取当前质检配置 */
    getQualityConfig(): RecordQualityConfig;
}
export declare const zkBrainCloudRecord: ZKBrainCloudRecordManager;
