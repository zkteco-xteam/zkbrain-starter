import { MultiBrainEeg } from '../types';
import { WebRecordEventRow } from './ZKBrainWebRecordManager';
export interface CloudClientConfig {
    baseUrl?: string;
    clientKey?: string;
    clientSecret?: string;
    token?: string;
    signatureSecret?: string;
    expiresInSeconds?: number;
}
export interface CloudStartRecordingOptions {
    userId: string;
    sn?: string;
    scene?: string;
    taskType?: string;
    sampleRate?: number;
    includeBaseline?: boolean;
}
export interface PendingCloudSession {
    sessionId: string;
    userId: string;
    sn: string;
    fileName: string;
    durationSeconds: number;
    createdAt: string;
    payloadBase64: string;
}
export interface CloudRecordUploadResult {
    sessionId: string;
    durationSeconds: number;
    validRawSeconds: number;
    uploadSuccess: boolean;
    analysisResult?: any;
    savedPending?: boolean;
}
/**
 * Web / H5 端云端一体化脑机数据录制与分析管理器 (对齐 KMP SSOT)
 */
export declare class ZKBrainCloudRecordManager {
    private static instance;
    private baseUrl;
    private clientKey;
    private clientSecret;
    private currentToken;
    private signatureSecret;
    private tokenExpiresAtMs;
    private externalTokenMode;
    private isRecording;
    private startMs;
    private sessionId;
    private userId;
    private sn;
    private scene;
    private taskType;
    private sampleRate;
    private baselineDeviceModel;
    private baselineSdkVersion;
    private rawRows;
    private bandRows;
    private events;
    private selfReports;
    private sampleIndex;
    private validBandSec;
    private constructor();
    static getInstance(): ZKBrainCloudRecordManager;
    configClient(baseUrl?: string, clientKey?: string, clientSecret?: string): void;
    configClientWithToken(baseUrl?: string, token?: string, signatureSecret?: string, expiresInSeconds?: number): void;
    setExternalToken(token: string, signatureSecret: string, expiresInSeconds?: number, baseUrl?: string): void;
    login(): Promise<any>;
    private ensureToken;
    private authedRequest;
    private uploadToPresignedUrl;
    startRecording(options: CloudStartRecordingOptions): string;
    pushRawSample(rawUv: number): void;
    pushBrainData(data: MultiBrainEeg): void;
    stopBaseline(): void;
    markEvent(eventName: string, eventCode: number, extra?: Record<string, any> | string, eventType?: string): void;
    addSelfReport(scaleName: string, itemName: string, score: number, scoreMin?: number, scoreMax?: number): void;
    getEventsCount(): number;
    getEventsSnapshot(): WebRecordEventRow[];
    cancelRecording(): void;
    private sealCurrentPackage;
    finishRecordingAndUpload(options?: {
        autoUpload?: boolean;
        startProcess?: boolean;
        language?: string;
    }): Promise<CloudRecordUploadResult>;
    hasCloudBaseline(userId: string, deviceModel?: string, sdkVersion?: string): Promise<boolean>;
    startBaselineRecording(options: {
        userId: string;
        sn?: string;
        deviceModel?: string;
        sdkVersion?: string;
        sampleRate?: number;
    }): string;
    finishBaselineRecordingAndUpload(options?: {
        pollUntilEnabled?: boolean;
        pollIntervalMs?: number;
        pollMaxWaitMs?: number;
    }): Promise<any>;
    fetchUserBaselines(userId: string, limit?: number, offset?: number): Promise<any[]>;
    startCloudSessionAnalysis(sessionId: string, language?: string): Promise<any>;
    fetchSessionHistory(page?: number, pageSize?: number, snFilter?: string, status?: number, startTime?: string, endTime?: string, keyword?: string): Promise<any>;
    fetchSessionDetail(sessionId: string): Promise<any>;
    fetchReportPresign(sessionId: string): Promise<any>;
    pollReportPresignUntilComplete(sessionId: string, intervalMs?: number, maxWaitMs?: number): Promise<any>;
    registerDevice(device: Record<string, any>): Promise<any>;
    fetchDeviceBySn(sn: string): Promise<any>;
    private savePendingSession;
    listPendingSessions(): PendingCloudSession[];
    deletePendingSession(sessionId: string): void;
    syncAllPendingSessions(language?: string): Promise<Array<{
        sessionId: string;
        success: boolean;
        error?: string;
    }>>;
}
