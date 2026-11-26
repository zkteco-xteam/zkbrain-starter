import { BaselineOptions, TaskOptions, EventOptions, ReportOptions, RecordSignatureJson, BaselineInputPayload, BaselineBundle, RecordQualityConfig } from './types';
import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { BrainscapeClientConfig, BrainscapeInitSessionResponse, BrainscapeSessionDetailResponse, BrainscapeSessionStatus } from '../api/types';
/**
 * Web 云端录制启动配置
 */
export interface CloudRecordStartOptions {
    userId: string;
    sn?: string;
    scene?: string;
    taskType?: string;
    filename?: string;
    sampleRate?: number;
    autoRegisterDevice?: boolean;
    /** 核心离线容灾：若当前网络断开或未配置 API 客户端，是否允许降级为离线临时会话正常开录 (默认 true) */
    allowOfflineStart?: boolean;
    /** 外部直接传入的基线数据 */
    baselineData?: BaselineInputPayload;
    baselineFileName?: string;
    baselineId?: number | string;
    /** 是否自动检测并沿用上次已有的有效基线 */
    useExistingBaseline?: boolean;
    recalibrateBaseline?: boolean;
    assignedBaselineId?: number;
    /** 核心防死锁自愈：若前次录制未正常关闭，自动重置旧会话 (默认 true) */
    forceRestart?: boolean;
    /** 脑电有效数据时长与质量校验门槛配置 */
    qualityConfig?: RecordQualityConfig;
    /** 核心防空采：必须已连接脑电设备才允许启动录制 (默认 true) */
    requireDeviceConnected?: boolean;
}
/**
 * Web 云端录制结束与上传配置
 */
export interface CloudRecordFinishOptions {
    autoUpload?: boolean;
    startProcess?: boolean;
    pollResult?: boolean;
    language?: string;
    pollIntervalMs?: number;
    pollMaxWaitMs?: number;
    onPollProgress?: (round: number, status: BrainscapeSessionStatus) => void;
    /** 是否跳过有效数据质量校验 (默认 false) */
    skipQualityCheck?: boolean;
    /** 是否同时在浏览器端自动触发下载归档 (默认 false) */
    autoDownload?: boolean;
    baselineData?: BaselineInputPayload;
    baselineFileName?: string;
    baselineId?: number | string;
}
/**
 * Web 云端录制与封包全流程结果
 */
export interface CloudRecordResult {
    sessionId: string;
    userId: string;
    sn: string;
    zipBytes: Uint8Array;
    encryptedBytes?: Uint8Array;
    fileSizeBytes: number;
    uploadSuccess: boolean;
    sessionStarted: boolean;
    analysisResult?: BrainscapeSessionDetailResponse;
    associatedBaselineId?: number | string;
    isBaselineReused?: boolean;
    hasBaseline?: boolean;
    baselineDurationSeconds?: number;
    baselineBundle?: BaselineBundle;
    isOfflineSession?: boolean;
    signature: RecordSignatureJson;
    packageDigest: string;
}
/**
 * ZKBrain Web / 浏览器专属【云端一体化】脑机数据录制与分析管理器
 *
 * 核心设计：
 * 1. 深度对齐 Brainscape REST API v1 架构与生命周期；
 * 2. 100% 对齐 Python aes_gcm_cipher(1).py 标准 AES-256-GCM 加密规范；
 * 3. 严格遵循 zkbrain 单一权威母本 (SSOT) 规范：
 *    - 3 表结构：eeg_raw.csv, eeg_bands.csv, events.csv
 *    - 0ms 锚定：recording_start (code 1) 严格固定在 0ms
 *    - 基线事件：resting_start (code 51, 0ms), resting_end (code 52, 30000ms)
 *    - 基线复用：任务时间轴向后平移 +30000ms
 *    - 时长一致：meta.json end_time - start_time == duration_seconds == CSV 实际行数
 * 4. 纯内存虚拟文件 I/O (零落盘，保障用户隐私)，支持直接浏览器 <a download> 导出与 S3 预签名 PUT 直传。
 */
export declare class ZKBrainCloudRecordManager {
    private static instance;
    isRecording: boolean;
    currentSampleRate: number;
    private apiClient;
    private associatedBaselineId?;
    private isBaselineReused;
    private attachedBaselineData;
    private activeSessionInfo;
    private isOfflineSession;
    private currentUserId;
    private currentSn;
    private currentScene;
    private currentTaskType;
    private startTimestamp;
    private eventsBuffer;
    private rawLinesBuffer;
    private bandsLinesBuffer;
    private globalSampleIndex;
    private totalRawSamplesCount;
    private totalBandsCount;
    private totalGoodSignalCount;
    private baselineGoodSignalCount;
    private baselineTotalCount;
    private taskGoodSignalCount;
    private taskTotalCount;
    private currentSignalQuality;
    private virtualFs;
    private brainDataHandler;
    private rawWaveHandler;
    private constructor();
    static getInstance(): ZKBrainCloudRecordManager;
    /**
     * 初始化/绑定 Brainscape REST API 客户端
     */
    initApiClient(config: BrainscapeClientConfig): BrainscapeApiClient;
    getApiClient(): BrainscapeApiClient | null;
    /**
     * 启动云端一体化录制
     */
    startRecord(options: CloudRecordStartOptions): Promise<BrainscapeInitSessionResponse>;
    /**
     * 结束录制、智能质检、三表缝合、防伪签名、数字加密与上传
     */
    finishRecord(options?: CloudRecordFinishOptions): Promise<CloudRecordResult>;
    recordBaselineStart(options?: BaselineOptions): void;
    recordBaselineEnd(options?: BaselineOptions): void;
    recordTaskStart(options: TaskOptions): void;
    recordTaskEnd(options: TaskOptions): void;
    recordMarker(options: EventOptions): void;
    recordScaleReport(options: ReportOptions): void;
    /**
     * 触发浏览器原生文件下载 (无持久落盘，内存级 Blob 导出)
     */
    downloadBlobFile(filename: string, data: Uint8Array): void;
    private bindHardwareStreamListeners;
    private unbindHardwareStreamListeners;
    private validateRecordQuality;
    private buildMetaJson;
    private resetState;
}
export declare const zkBrainCloudRecord: ZKBrainCloudRecordManager;
