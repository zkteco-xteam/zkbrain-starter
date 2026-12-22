import { BaselineInputPayload, EventRecord, FinishRecordOptions, RecordContextParams, RecordResult } from './types';
export interface LocalPackContext {
    fs: any;
    context: RecordContextParams;
    sampleRate: number;
    startTimestamp: number;
    eventsBuffer: EventRecord[];
    attachedBaselineData: BaselineInputPayload | null;
    attachedBaselineId?: number | string;
    enableEncryption: boolean;
    flushAndAwait: (sessionDir: string) => Promise<void>;
    onEnvelopeKeys: (aesKeyBase64: string, ivBase64: string) => void;
}
export declare function packAndEncryptLocalSession(ctx: LocalPackContext, options?: FinishRecordOptions): Promise<RecordResult | null>;
