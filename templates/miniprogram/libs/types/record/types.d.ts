import { BrainscapePresignedInfo } from '../api/types';
/**
 * ZKBrain 微信小程序脑机数据录制与落盘模块类型定义
 * 严格对齐 ZKBrain 移动端 (KMP) 架构规范与数据格式
 */
/**
 * 完整基线数据结构 (用于外部注入、宿主缓存回放，确保 raw、bands、events 三表数据完全对应)
 */
export interface BaselineBundle {
    /** 基线唯一标识 ID */
    baselineId?: number | string;
    /** 基线时长 (秒，默认 30) */
    durationSeconds?: number;
    /** 基线眼动状态，默认 'eyes_closed' */
    condition?: 'eyes_open' | 'eyes_closed' | string;
    /** 基线 1Hz 频段数据 (CSV 行字符串数组、纯文本或频段对象列表) */
    bandsData?: string | string[] | any[];
    /** 基线高频原始波形数据 (CSV 行字符串数组、纯文本或采样点数组) */
    rawSamples?: string | string[] | number[];
    /** 算法模型参数 (如 alpha_peak, power_threshold 等) */
    modelArgs?: Record<string, any> | string;
    /** 标定时间戳 (ISO 字符串) */
    calibratedAt?: string;
}
/** 外部注入的基线数据载荷 (BaselineBundle 对象、CSV 文本、JSON 字符串、Uint8Array 或 ArrayBuffer) */
export type BaselineInputPayload = BaselineBundle | string | Uint8Array | ArrayBuffer | Record<string, any>;
export interface RecordContextParams {
    /** 业务采集会话 ID (全局唯一) */
    sessionId: string;
    /** 防重放随机字符串 */
    nonce: string;
    /** 任务 ID */
    taskId: string;
    /** 用户唯一标识 UUID */
    userId: string;
    /** 采集应用场景 (如 "meditation", "sleep", "focus", "assessment") */
    scene: string;
    /** 任务类型 (如 "baseline", "stroop", "nback") */
    taskType: string;
    /** 会话授权凭证过期截止时间 (ISO-8601 字符串格式，如 "2026-10-13T18:00:00Z") */
    sessionExpiresAt: string;
    /** 设备序列号 (如 "P7SC263300031"，对齐服务端 session) */
    deviceSn?: string;
    /** 🌟 外部直接传入的基线数据 (打包时直接放入 ZIP 根目录，SDK 本地不存储) */
    baselineData?: BaselineInputPayload;
    /** 放入 ZIP 包内的基线文件名 (默认自动推导为 'baseline.csv' 或 'baseline.json') */
    baselineFileName?: string;
    /** 关联的历史基线 ID 或版本标识 (记录至 meta.json) */
    baselineId?: number | string;
}
export interface FinishRecordOptions {
    /** 🌟 打包时临时注入或覆盖的基线数据 (打包完成后随沙盒销毁，SDK 不持久化) */
    baselineData?: BaselineInputPayload;
    /** 放入 ZIP 包内的基线文件名 (默认 'baseline.csv' 或 'baseline.json') */
    baselineFileName?: string;
    /** 关联的历史基线 ID */
    baselineId?: number | string;
    /** 是否对导出的 ZIP 文件进行数字信封加密 (默认根据是否配置了公钥动态判断，个人版接入应为 false) */
    isEncrypted?: boolean;
}
export interface BaselineOptions {
    /** 静息基线状态，默认 'eyes_open'，可选 'eyes_closed' */
    condition?: 'eyes_open' | 'eyes_closed' | string;
}
export interface TaskOptions {
    /** 任务名称 (如 "stroop_congruent") */
    taskName: string;
    /** 任务业务代号 */
    taskCode: number;
}
export interface EventOptions {
    /** 事件名称 (如 "stimulus_onset", "button_press") */
    eventName: string;
    /** 事件数字代号 */
    eventCode: number;
    /** 额外拓展元信息键值对 */
    extra?: Record<string, string | number> | string;
}
export interface ReportOptions {
    /** 量表名称，如 "fatigue", "panas", "sleepiness" */
    scaleName: string;
    /** 评分项目名称，如 "current_fatigue" */
    itemName: string;
    /** 评分数值 */
    score: number;
    /** 最小评分分值 (默认 1) */
    scoreMin?: number;
    /** 最大评分分值 (默认 10) */
    scoreMax?: number;
}
export interface EventRecord {
    /** 相对本次会话开始的毫秒时间戳 */
    timestampMs: number;
    /** 事件类型 (如 "recording", "resting_baseline", "task", "marker") */
    eventType: string;
    /** 事件名称 */
    eventName: string;
    /** 事件代码 */
    eventCode: number;
    /** 额外键值对信息 (以分号分隔或空字符串) */
    extra: string;
}
export interface MetaDeviceInfo {
    sn: string;
    mac: string;
    model: string;
    firmware_version: string;
}
export interface MetaSdkInfo {
    sdk_id: string;
    sdk_version: string;
    app_version: string;
}
export interface MetaJson {
    session_id: string;
    user_uuid: string;
    start_time: string;
    end_time: string;
    duration_seconds: number;
    sample_rate: number;
    scene: string;
    task_type: string;
    channels: string[];
    eeg_unit: string;
    timestamp_unit: string;
    baseline_id?: number | string;
    baseline_reused?: boolean;
    has_baseline?: boolean;
    effective_duration_seconds?: number;
    baseline_effective_seconds?: number;
    task_effective_seconds?: number;
    device: MetaDeviceInfo;
    sdk: MetaSdkInfo;
}
export interface RecordSignatureJson {
    signature_version: string;
    session_id: string;
    nonce: string;
    sn: string;
    content_hash: Record<string, string>;
    package_digest: string;
    signed_by: string;
    sdk_id: string;
    signature_algorithm: string;
    sdk_signature: string;
}
export interface RecordResult {
    /** 最终生成的 ZIP 压缩包在小程序本地的物理路径 (若启用加密，则指向已加密的安全包) */
    zipPath: string;
    /** 录制会话 ID */
    sessionId: string;
    /** 整个数据包核心哈希摘要 (标准 4 核心文件字母序拼接后 SHA256) */
    packageDigest: string;
    /** 签名防伪结果 */
    signature: RecordSignatureJson;
    /** 采集持续总时长 (秒) */
    durationSeconds: number;
    /** 压缩包大小 (字节数，若可用) */
    sizeBytes?: number;
    /** 是否已启用数字信封高强度加密 */
    isEncrypted?: boolean;
    /** 经服务端 RSA-2048 公钥加密的 32 字节 AES 密钥 (Base64 编码，交由云端解密) */
    encryptedAesKeyBase64?: string;
    /** 动态 16 字节 AES 初始向量 IV (Base64 编码) */
    ivBase64?: string;
    /** 🌟 本次数据包内是否包含或沿用了基线 (通过类似 startBaseline 方式打包在 events.csv 与 meta.json 中) */
    hasBaseline?: boolean;
    /** 🌟 本次数据包内有效基线数据时长 (秒，基于 events.csv 的 resting_start 到 resting_end 差值) */
    baselineDurationSeconds?: number;
    /** 🌟 若为基线录制会话，输出本次采集到的完整基线三表结构包，供宿主自控保存或直接塞入后续任务 */
    baselineBundle?: BaselineBundle;
}
/** 有效脑电信号质量上限（不含，即 signal in 0..99 视为有效） */
export declare const EFFECTIVE_SIGNAL_MAX_EXCLUSIVE = 100;
/** 判断信号质量是否在 100 以内 (0..99 为有效数据，>=100 为接触不良/脱落) */
export declare function isEffectiveSignal(signal: number): boolean;
/**
 * 脑机数据采集有效时长配置 (底线要求: 基线 >= 30s, 任务 >= 60s / 1分钟, 总有效 >= 90s)
 */
export interface RecordQualityConfig {
    /** 基线阶段最小有效时长（秒，要求 signal < 100），底线不低于 30 秒 */
    minBaselineEffectiveSeconds?: number;
    /** 任务阶段最小有效时长（秒，要求 signal < 100），底线不低于 60 秒 */
    minTaskEffectiveSeconds?: number;
    /** 会话总最小有效时长（秒，要求 signal < 100），默认 90 秒 */
    minTotalEffectiveSeconds?: number;
    /** 是否在封包时强制执行有效性与时长校验 (默认 true) */
    enforceValidation?: boolean;
    /** 是否强制要求会话包含基线采集阶段 (默认 false) */
    requireBaseline?: boolean;
}
/**
 * 脑机数据有效性校验与阶段时长统计结果
 */
export interface RecordQualityValidationResult {
    isValid: boolean;
    totalPhysicalDurationSeconds: number;
    totalEffectiveSeconds: number;
    baselineEffectiveSeconds: number;
    taskEffectiveSeconds: number;
    baselineTotalSeconds: number;
    taskTotalSeconds: number;
    goodSignalRatio: number;
    totalSamplesCount: number;
    effectiveSamplesCount: number;
    currentSignal: number;
    hasBaselinePhase: boolean;
    hasTaskPhase: boolean;
    errorMessage?: string;
}
/**
 * 离线未决上传会话记录 (断网/异常容灾)
 * 用于网络断开/请求异常时暂存本地密文文件与会话元数据，支持网络恢复后静默或主动重传
 */
export interface PendingCloudSession {
    sessionId: string;
    userId: string;
    sn: string;
    scene?: string;
    taskType?: string;
    sampleRate?: number;
    encryptedFilePath: string;
    fileSizeBytes: number;
    createdAt: number;
    presignedInfo?: BrainscapePresignedInfo;
    sdkSecret?: string;
    retryCount?: number;
    lastError?: string;
    /** 🌟 标识此离线会话是否为纯离线开录产生，补传时需要首先向云端发起 initSession 补建正式会话 */
    needSessionInit?: boolean;
}
/**
 * 基线缝合与提取处理结果模型 (对齐 KMP BaselineStitchOutcome)
 */
export interface BaselineStitchOutcome {
    hasBaseline: boolean;
    isBaselineReused: boolean;
    baselineDurationSecs: number;
    totalDurationSecs: number;
    baselineBundle?: BaselineBundle;
}
