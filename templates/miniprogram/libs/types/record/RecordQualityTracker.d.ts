import { EventRecord, RecordQualityConfig, RecordQualityValidationResult } from './types';
export interface EegQualitySample {
    timelineMs: number;
    signal: number;
    isEffective: boolean;
}
/**
 * 脑机数据采集质量与有效时长实时追踪与校验器 (1:1 对齐 KMP SSOT)
 */
export declare class RecordQualityTracker {
    static readonly MIN_ALLOWED_BASELINE_SECONDS = 30;
    static readonly MIN_ALLOWED_TASK_SECONDS = 60;
    private config;
    private samples;
    private maxSampleTimelineMs;
    private totalRecordedSamplesCount;
    private currentSignal;
    private realtimeEffectiveSeconds;
    constructor(config?: RecordQualityConfig);
    setConfig(config: RecordQualityConfig): void;
    getConfig(): RecordQualityConfig;
    reset(): void;
    recordSample(timelineMs: number, signal: number): void;
    onDeviceDisconnected(timelineMs: number): void;
    getCurrentSignal(): number;
    getRealtimeEffectiveSeconds(): number;
    getMaxSampleTimelineMs(): number;
    getSamplesCount(): number;
    hasSamples(): boolean;
    getSamplesSnapshot(): EegQualitySample[];
    validate(events: EventRecord[], totalDurationSeconds: number, currentScene: string, currentTaskType: string, overrideConfig?: RecordQualityConfig, attachedBaselineEffectiveSeconds?: number, attachedBaselineTotalSeconds?: number): RecordQualityValidationResult;
}
