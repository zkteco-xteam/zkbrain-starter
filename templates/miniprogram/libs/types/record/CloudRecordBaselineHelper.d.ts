import { BrainscapeApiClient } from '../api/BrainscapeApiClient';
import { BaselineBundle } from './types';
import { CloudBaselineUploadResult } from './CloudRecordTypes';
export declare function buildStandardBaselineZipBytes(userId: string, bundle: BaselineBundle, deviceModel: string, sdkVersion: string, sampleRate: number, sn: string): Uint8Array;
export declare function trimBaselineBundleTail(bundle: BaselineBundle, targetSeconds: number): BaselineBundle;
export declare function uploadBaselineBundleInternal(client: BrainscapeApiClient, params: {
    userId: string;
    bundle: BaselineBundle;
    deviceModel: string;
    sdkVersion: string;
    sampleRate: number;
    sn: string;
    fileName?: string;
    pollUntilEnabled?: boolean;
    pollIntervalMs?: number;
    pollMaxWaitMs?: number;
}): Promise<CloudBaselineUploadResult>;
