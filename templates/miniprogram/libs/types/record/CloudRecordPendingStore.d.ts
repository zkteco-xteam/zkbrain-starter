import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { PendingCloudSession } from './types';
import { CloudRecordFinishOptions, CloudRecordResult } from './CloudRecordTypes';
export declare class CloudRecordPendingStore {
    private readonly PENDING_RECORDS_FILE;
    private activePendingRetries;
    listPendingSessions(): Promise<PendingCloudSession[]>;
    deletePendingSession(sessionId: string, deleteLocalFile?: boolean): Promise<void>;
    addOrUpdatePendingSession(session: PendingCloudSession): Promise<void>;
    removePendingSession(sessionId: string): Promise<void>;
    retryUploadPendingSession(apiClient: BrainscapeApiClient, sessionId: string, options?: CloudRecordFinishOptions): Promise<CloudRecordResult>;
    private sanitizeErr;
    syncAllPendingSessions(apiClient: BrainscapeApiClient, options?: CloudRecordFinishOptions, onProgress?: (current: number, total: number, sessionId: string) => void): Promise<Array<{
        success: boolean;
        result?: CloudRecordResult;
        error?: string;
    }>>;
    private loadPendingSessionsInternal;
    private savePendingSessionsInternal;
}
