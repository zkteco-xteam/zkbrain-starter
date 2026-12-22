import { CloudOperationState } from './CloudRecordTypes';
export declare class CloudOperationTracker {
    private operationState;
    private listeners;
    getState(): CloudOperationState;
    onChange(listener: (state: CloudOperationState) => void): () => void;
    private update;
    run<T>(action: string, loadingMessage: string, successMessage: (res: T) => string, fn: () => Promise<T>): Promise<T>;
}
