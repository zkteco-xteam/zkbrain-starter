import { BaselineBundle, BaselineInputPayload, EventRecord } from './types';
export declare function stitchLocalBaselineToThreeTables(fs: any, sessionDir: string, eventsBuffer: EventRecord[], sampleRate: number, baselinePayload: BaselineInputPayload | null, baselineId: number | string | undefined, sessionDurationMs: number, isBaselineSession: boolean): Promise<{
    hasBaseline: boolean;
    baselineDurationSecs: number;
    totalDurationSecs: number;
    baselineBundle?: BaselineBundle;
}>;
