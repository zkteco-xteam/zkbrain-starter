import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { BrainscapeInitSessionResponse } from '../api/types';
import { BaselineInputPayload, BaselineBundle, EventRecord, RecordQualityConfig } from './types';
import { CloudRecordFinishOptions, CloudRecordResult } from './CloudRecordTypes';
import { CloudRecordPendingStore } from './CloudRecordPendingStore';
export declare function prepareCloudSessionStorage(apiClient: BrainscapeApiClient | null, params: {
    userId: string;
    sn: string;
    fileName: string;
    isDeferredSessionInit: boolean;
    allowOffline: boolean;
    autoRegisterDevice: boolean;
    macAddress: string;
    deviceName: string;
    firmwareVersion: string;
}): Promise<{
    sessionRes: BrainscapeInitSessionResponse;
    isOffline: boolean;
    sessionDir: string;
}>;
export interface SealAndUploadContext {
    sessionInfo: BrainscapeInitSessionResponse;
    apiClient: BrainscapeApiClient | null;
    pendingStore: CloudRecordPendingStore;
    userId: string;
    sn: string;
    scene: string;
    taskType: string;
    sampleRate: number;
    startTimestamp: number;
    eventsBuffer: EventRecord[];
    attachedBaselineData: BaselineInputPayload | null;
    associatedBaselineId?: number | string;
    isBaselineReused: boolean;
    isOfflineSession: boolean;
    isDeferredSessionInit: boolean;
    isBaselineOnlyMode: boolean;
    shouldUploadBaselineOnFinish: boolean;
    activeFileName: string;
    activeDeviceModel: string;
    activeSdkVersion: string;
    activeQualityConfig?: RecordQualityConfig;
    flushRawBufferNow: (fs: any, sessionDir: string) => Promise<void>;
    onBaselineBundleExported: (bundle: BaselineBundle) => void;
}
export declare function sealAndUploadSession(ctx: SealAndUploadContext, options?: CloudRecordFinishOptions): Promise<CloudRecordResult>;
