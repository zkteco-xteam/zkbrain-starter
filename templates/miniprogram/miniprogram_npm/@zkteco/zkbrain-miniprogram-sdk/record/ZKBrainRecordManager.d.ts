import { RecordContextParams, BaselineOptions, TaskOptions, EventOptions, ReportOptions, RecordResult, BaselineInputPayload, FinishRecordOptions } from './types';
/**
 * ZKBrain 微信小程序专属脑机数据录制与落盘管理器 (Facade)
 */
export declare class ZKBrainRecordManager {
    private static instance;
    isRecording: boolean;
    currentSampleRate: number;
    lastEncryptedAesKeyBase64: string;
    lastIvBase64: string;
    baseUrl: string;
    clientKey: string;
    clientSecret: string;
    enableEncryption: boolean;
    isPersonalMode: boolean;
    private sessionContext;
    private attachedBaselineData;
    private attachedBaselineFileName;
    private attachedBaselineId;
    private readonly pipeline;
    private constructor();
    static getInstance(): ZKBrainRecordManager;
    setPersonalMode(enabled?: boolean): void;
    setEncryptionEnabled(enabled: boolean): void;
    setBaseUrl(url: string): void;
    setServerPublicKey(pem: string): void;
    setSdkPrivateKey(pem: string): void;
    configClient(config: {
        baseUrl?: string;
        clientKey?: string;
        clientSecret?: string;
        clientId?: string;
        timeoutMs?: number;
    }): void;
    configClientWithId(clientId: string, clientSecret: string, baseUrl?: string, timeoutMs?: number): void;
    configClientWithToken(token: string, signatureSecret: string, baseUrl?: string, timeoutMs?: number, tokenProvider?: any): void;
    private resolvePersonalBaseUrl;
    loginMobile(email: string, password: string): Promise<any>;
    registerMobile(email: string, password: string, name?: string): Promise<any>;
    getAccountMe(): Promise<any>;
    logoutMobile(): Promise<boolean>;
    fetchCloudReportList(params?: {
        page?: number;
        pageSize?: number;
        status?: number;
    }): Promise<any>;
    fetchSessionDetail(sessionId: string): Promise<any>;
    setRecordSessionContext(params: RecordContextParams): void;
    attachBaseline(data: BaselineInputPayload, fileName?: string, baselineId?: number | string): void;
    detachBaseline(): void;
    hasAttachedBaseline(): boolean;
    getRecordSessionContext(): RecordContextParams | null;
    private checkLocalAuthorization;
    startBaselineRecording(options?: BaselineOptions & {
        targetDurationSeconds?: number;
        sessionId?: string;
        userId?: string;
    }): Promise<boolean>;
    startRecording(): Promise<boolean>;
    finishRecording(options?: FinishRecordOptions): Promise<RecordResult | null>;
    cancelRecording(): Promise<void>;
    startBaseline(options?: BaselineOptions): void;
    stopBaseline(): void;
    startTask(options: TaskOptions): void;
    stopTask(taskName: string): void;
    markEvent(event: EventOptions): void;
    addSelfReport(report: ReportOptions): void;
    cleanOldRecords(maxAgeHours?: number): Promise<number>;
}
export declare const zkBrainRecord: ZKBrainRecordManager;
