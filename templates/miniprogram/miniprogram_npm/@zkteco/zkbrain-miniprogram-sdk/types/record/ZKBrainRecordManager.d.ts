import { RecordContextParams, BaselineOptions, TaskOptions, EventOptions, ReportOptions, RecordResult, BaselineInputPayload, FinishRecordOptions } from './types';
/**
 * ZKBrain 微信小程序专属脑机数据录制与落盘管理器
 * - 纯 TS 实现，深度适配微信小程序 FileSystemManager 沙箱机制
 * - 高频 256Hz/512Hz 原始脑电波内存批量缓冲刷盘，彻底规避单线程 I/O 拥塞
 * - 原生 fs.zip 高效压缩归档 + SHA256 防篡改数字签名体系
 * - 🌟 数字信封加密：使用服务端 RSA-2048 公钥 + 动态 AES-256-CBC 对 ZIP 物理包进行高强度安全加密 (100% 对齐 KMP)
 * - 100% 严格对齐 ZKBrain 移动端 (KMP) 录制文件标准与业务打标契约
 */
export declare class ZKBrainRecordManager {
    private static instance;
    /** 是否正处于录制状态 */
    isRecording: boolean;
    /** 动态采样率 (默认 256Hz，支持 512Hz) */
    currentSampleRate: number;
    /** 最近一次加密封包生成的动态 AES 密钥 (由服务端 RSA 公钥加密，Base64 格式，交由云端解密) */
    lastEncryptedAesKeyBase64: string;
    /** 最近一次加密封包使用的动态 AES IV (Base64 格式) */
    lastIvBase64: string;
    /** 服务端 RSA 公钥 PEM (默认内置官方云端公钥，用于数字信封加密，可动态配置) */
    serverPublicKeyPem: string;
    /** SDK 签名私钥 PEM (默认内置官方 ECDSA 私钥，用于 signature.json 数字防伪签名，可动态配置) */
    sdkPrivateKeyPem: string;
    /** API 基础 URL / 服务器域名（默认 https://20.243.10.144/api/v1，支持配置与定制私有云/测试环境） */
    baseUrl: string;
    /** 开发者 ClientKey / ClientId */
    clientKey: string;
    /** 开发者 ClientSecret */
    clientSecret: string;
    /** 是否启用数字信封加密 (企业版默认为 true；个人版自动置为 false，或显式关闭) */
    enableEncryption: boolean;
    isPersonalMode: boolean;
    setPersonalMode(enabled?: boolean): void;
    setEncryptionEnabled(enabled: boolean): void;
    /**
     * 动态设置 API 基础 URL (支持带或不带斜杠，内部自动清洗规范化)
     */
    setBaseUrl(url: string): void;
    /**
     * 动态设置服务端 RSA 公钥 (用于数字信封加密)
     */
    setServerPublicKey(pem: string): void;
    /**
     * 动态设置 SDK ECDSA 私钥 PEM (用于 signature.json 数字防伪签名)
     */
    setSdkPrivateKey(pem: string): void;
    /**
     * 配置 API 客户端凭证与服务器地址，并同步打通云端录制客户端配置
     */
    configClient(config: {
        baseUrl?: string;
        clientKey?: string;
        clientSecret?: string;
        clientId?: string;
        timeoutMs?: number;
    }): void;
    /**
     * 使用 (clientId, clientSecret) 配置客户端凭据与 baseUrl
     */
    configClientWithId(clientId: string, clientSecret: string, baseUrl?: string, timeoutMs?: number): void;
    /**
     * 代理令牌模式配置入口
     */
    configClientWithToken(token: string, signatureSecret: string, baseUrl?: string, timeoutMs?: number, tokenProvider?: any): void;
    /**
     * 🌟 个人版便捷登录 (符合 API_APK_INTEGRATION.zh-CN-李娜.md 规范)
     * 登录成功后自动将返回的 access_token 挂载至会话管理器
     */
    loginMobile(email: string, password: string): Promise<any>;
    /**
     * 🌟 个人版便捷注册 (POST /api/v1/mobile/register)
     * 注册成功直接换回 access_token 并自动绑定
     */
    registerMobile(email: string, password: string, name?: string): Promise<any>;
    /**
     * 🌟 获取当前个人资料 (GET /api/v1/account/me)
     */
    getAccountMe(): Promise<any>;
    /**
     * 🌟 个人账号注销退出 (POST /api/v1/account/logout)
     */
    logoutMobile(): Promise<boolean>;
    /**
     * 🌟 获取云端历史录制会话与报告列表 (GET /api/v1/session/list)
     */
    fetchCloudReportList(params?: {
        page?: number;
        pageSize?: number;
        status?: number;
    }): Promise<any>;
    /**
     * 🌟 单独查询单个会话的最新分析结果与报告状态 (GET /api/v1/session/{sessionId})
     */
    fetchSessionDetail(sessionId: string): Promise<any>;
    private sessionContext;
    private startTimestamp;
    private eventsBuffer;
    private attachedBaselineData;
    private attachedBaselineFileName;
    private attachedBaselineId;
    private rawBatchBuffer;
    private globalSampleIndex;
    private rawFlushTimer;
    private readonly RAW_FLUSH_BATCH_SIZE;
    private readonly RAW_FLUSH_INTERVAL_MS;
    private writeQueues;
    private brainDataListener;
    private rawWaveListener;
    private constructor();
    /**
     * 获取 ZKBrainRecordManager 单例
     */
    static getInstance(): ZKBrainRecordManager;
    /**
     * 设置采集会话上下文参数 (严禁在采集进行中动态修改)
     */
    setRecordSessionContext(params: RecordContextParams): void;
    /**
     * 🌟 外部动态挂载基线数据 (可在录制中或录制结束前调用，打包时直接放入 ZIP 根目录)
     * SDK 本身不持久化保存此基线数据，打包后沙盒即销毁！
     */
    attachBaseline(data: BaselineInputPayload, fileName?: string, baselineId?: number | string): void;
    /**
     * 移除当前附加的基线数据
     */
    detachBaseline(): void;
    /**
     * 检查当前录制会话是否已挂载基线数据 (通过 setRecordSessionContext 注入或 attachBaseline 动态挂载)
     */
    hasAttachedBaseline(): boolean;
    /**
     * 获取当前设置的会话上下文
     */
    getRecordSessionContext(): RecordContextParams | null;
    private checkLocalAuthorization;
    /**
     * 🌟 便捷启动独立的静息基线标定采集 (Resting Baseline Recording)
     * 自动配置 scene='baseline', taskType='resting'，并从 0ms 自动打入 resting_start (code 51)
     */
    startBaselineRecording(options?: BaselineOptions & {
        targetDurationSeconds?: number;
        sessionId?: string;
        userId?: string;
    }): Promise<boolean>;
    /**
     * 开始录制脑电数据并开启文件流式落盘
     */
    startRecording(): Promise<boolean>;
    /**
     * 终结采集、强制刷盘、计算 SHA256 签名并原生打成 ZIP 包
     * 🌟 支持外部直接传入 baselineData，生成 ZIP 时直接包含基线，SDK 内部绝不持久化保留任何数据
     */
    finishRecording(options?: FinishRecordOptions): Promise<RecordResult | null>;
    /**
     * 中途取消本次录制并清理临时文件
     */
    cancelRecording(): Promise<void>;
    /**
     * 记录静息基线开始
     */
    startBaseline(options?: BaselineOptions): void;
    /**
     * 记录静息基线结束
     */
    stopBaseline(): void;
    /**
     * 记录范式任务开始
     */
    startTask(options: TaskOptions): void;
    /**
     * 记录范式任务结束
     */
    stopTask(taskName: string): void;
    /**
     * 记录自定义标记事件
     */
    markEvent(event: EventOptions): void;
    /**
     * 添加心理/疲劳自评量表结果
     */
    addSelfReport(report: ReportOptions): void;
    /**
     * 清理历史过期录制 ZIP 包，防止占满微信小程序本地存储配额
     * @param maxAgeHours 最长保留小时数 (默认 24 小时)
     */
    cleanOldRecords(maxAgeHours?: number): Promise<number>;
    private startDataPipeline;
    private stopDataPipeline;
    private flushRawBuffer;
    private markInternalEvent;
    private currentTimelineMs;
    /**
     * 🌟 智能三表基线缝合对齐引擎
     * 确保 eeg_raw.csv、eeg_bands.csv、events.csv 在基线区间内 100% 数据严密对应
     */
    private stitchBaselineToThreeTables;
    /**
     * 线程安全的文件追加排队系统
     */
    private enqueueAppend;
    private awaitAllWriteQueues;
    private appendFileAsync;
    private readTextFileAsync;
    private writeFileAsync;
    private readFileAsync;
    private ensureDirExists;
    private zipDirectory;
    private writeFileBytesAsync;
    private deleteDirRecursive;
    private getFileInfoAsync;
    private unlinkFileAsync;
}
/**
 * 录制管理器便捷单例导出
 */
export declare const zkBrainRecord: ZKBrainRecordManager;
