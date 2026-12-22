import { BaselineInputPayload, BaselineBundle, RecordQualityConfig } from './types';
import { BrainscapeSessionDetailResponse, BrainscapeSessionStatus, BrainscapeUserBaselineResponse } from '../api/types';
/**
 * 云端录制启动配置
 */
export interface CloudRecordStartOptions {
    userId: string;
    sn?: string;
    scene?: string;
    taskType?: string;
    filename?: string;
    sampleRate?: number;
    autoRegisterDevice?: boolean;
    allowOfflineStart?: boolean;
    baselineData?: BaselineInputPayload;
    baselineFileName?: string;
    baselineId?: number | string;
    useExistingBaseline?: boolean;
    recalibrateBaseline?: boolean;
    assignedBaselineId?: number;
    forceRestart?: boolean;
    qualityConfig?: RecordQualityConfig;
    requireDeviceConnected?: boolean;
    deferSessionInit?: boolean;
    uploadBaselineToCloud?: boolean;
    baselineOnly?: boolean;
    deviceModel?: string;
    sdkVersion?: string;
}
/**
 * 云端录制结束与上传配置
 */
export interface CloudRecordFinishOptions {
    autoUpload?: boolean;
    startProcess?: boolean;
    pollResult?: boolean;
    language?: string;
    pollIntervalMs?: number;
    pollMaxWaitMs?: number;
    onPollProgress?: (round: number, status: BrainscapeSessionStatus) => void;
    skipQualityCheck?: boolean;
    baselineData?: BaselineInputPayload;
    baselineFileName?: string;
    baselineId?: number | string;
}
/** 云端基线上传与提交结果 (对齐 KMP CloudBaselineUploadResult) */
export interface CloudBaselineUploadResult {
    userId: string;
    fileKey: string;
    deviceModel: string;
    sdkVersion: string;
    acceptedStatus: number;
    userBaseline?: BrainscapeUserBaselineResponse;
}
/** 云端操作状态跟踪模型 (对齐 KMP CloudOperationState) */
export interface CloudOperationState {
    status: 'idle' | 'loading' | 'success' | 'error';
    action: string;
    message: string;
    progress?: number;
    error?: string;
    updatedAt: number;
}
/**
 * 云端录制与封包全流程结果
 */
export interface CloudRecordResult {
    sessionId: string;
    userId: string;
    sn: string;
    encryptedFilePath: string;
    fileSizeBytes: number;
    fileSignature?: string;
    uploadSuccess: boolean;
    sessionStarted: boolean;
    analysisResult?: BrainscapeSessionDetailResponse;
    cloudBaselineResult?: CloudBaselineUploadResult;
    associatedBaselineId?: number | string;
    isBaselineReused?: boolean;
    hasBaseline?: boolean;
    baselineDurationSeconds?: number;
    baselineBundle?: BaselineBundle;
    isOfflineSession?: boolean;
    baselineFileName?: string;
}
