import { BaselineOptions, EventOptions, EventRecord, ReportOptions, TaskOptions } from './types';
export declare class RecordLocalPipeline {
    private readonly isRecordingProvider;
    startTimestamp: number;
    eventsBuffer: EventRecord[];
    private rawBatchBuffer;
    private globalSampleIndex;
    private rawFlushTimer;
    private readonly RAW_FLUSH_BATCH_SIZE;
    private readonly RAW_FLUSH_INTERVAL_MS;
    private writeQueues;
    private brainDataListener;
    private rawWaveListener;
    private activeSessionDir;
    constructor(isRecordingProvider: () => boolean);
    reset(sessionDir: string): void;
    currentTimelineMs(): number;
    markInternalEvent(type: string, name: string, code: number, extra: string | null): void;
    startBaseline(options?: BaselineOptions): void;
    stopBaseline(): void;
    startTask(options: TaskOptions): void;
    stopTask(taskName: string): void;
    markEvent(event: EventOptions): void;
    addSelfReport(report: ReportOptions): void;
    start(sessionDir: string): void;
    stop(): void;
    flushAndAwait(sessionDir: string): Promise<void>;
    private enqueueAppend;
}
