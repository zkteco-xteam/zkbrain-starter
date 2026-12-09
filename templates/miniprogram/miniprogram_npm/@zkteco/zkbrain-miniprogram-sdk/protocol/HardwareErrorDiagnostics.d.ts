import { ZKBrainHardwareErrorEvent, ZKBrainHardwareErrorType } from '../types';
export type EerParseResult = {
    kind: 'not_eer';
} | {
    kind: 'normal';
    raw: string;
} | {
    kind: 'error';
    type: ZKBrainHardwareErrorType;
    code: number;
    raw: string;
};
/**
 * 统一硬件错误标志 (eer:? / eer:0 / eer:101 / eer:102 / eer:103) 解析与无数据诊断追踪器 (对齐 zkbrain SSOT)
 */
export declare class HardwareErrorTracker {
    static readonly CMD_QUERY_ERROR_STATUS = "eer:?";
    onHardwareError?: (event: ZKBrainHardwareErrorEvent) => void;
    static parseEerResponse(asciiResponse: string): EerParseResult;
    getCurrentError(): ZKBrainHardwareErrorEvent | null;
    onSessionReady(nowMs?: number): void;
    reset(): void;
    remainingWarmupForEerQueryMs(nowMs?: number): number;
    requestManualQuery(nowMs?: number): boolean;
    onOutgoingCommand(commandText: string): void;
    onOutgoingBinaryOpCode(opCode: number): void;
    onAsciiResponse(asciiResponse: string, deviceAddress: string, nowMs?: number): ZKBrainHardwareErrorEvent | null;
    onValidEegDataReceived(deviceAddress: string, nowMs?: number): void;
    checkHealthTick(deviceAddress: string, isConnected: boolean, nowMs: number, onQueryEer: () => void, onReignite: () => void): void;
}
