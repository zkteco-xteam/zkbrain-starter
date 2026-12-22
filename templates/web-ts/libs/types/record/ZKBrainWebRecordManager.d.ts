import { MultiBrainEeg } from '../types';
export interface WebRecordEventRow {
    timestampMs: number;
    eventType: string;
    eventName: string;
    eventCode: number;
    extra: string;
}
export interface WebRecordPackage {
    sessionId: string;
    metaJson: string;
    eventsCsv: string;
    eegRawCsv: string;
    eegBandsCsv: string;
    durationSeconds: number;
    validRawSeconds: number;
    isQualityValid: boolean;
}
/**
 * Web / H5 端三表合规会话录制与 EDF 导出管理器 (对齐 SSOT 三表时间轴铁律)
 */
export declare class ZKBrainWebRecordManager {
    private static instance;
    private isRecording;
    private startMs;
    private sessionId;
    private userId;
    private scene;
    private sampleRate;
    private rawRows;
    private bandRows;
    private events;
    private validBandSec;
    private constructor();
    static getInstance(): ZKBrainWebRecordManager;
    startRecording(options?: {
        userId?: string;
        scene?: string;
        sampleRate?: number;
        includeBaseline?: boolean;
    }): string;
    pushRawSample(rawUv: number): void;
    pushBrainData(data: MultiBrainEeg): void;
    stopBaseline(): void;
    markEvent(eventName: string, eventCode: number, extra?: Record<string, any>): void;
    finishRecording(): WebRecordPackage;
    /** 生成轻量标准 EDF+ (1-Channel Fp1 uV) 二进制头部与数据帧 */
    static buildMinimalEdfBytes(samples: number[], patientId?: string, sampleRate?: number): Uint8Array;
}
