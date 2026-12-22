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
 * 统一硬件错误标志 (eer:? / eer:0 / eer:101 / eer:102 / eer:103) 解析与无数据诊断追踪器 
 */
export declare class HardwareErrorTracker {
    static readonly CMD_QUERY_ERROR_STATUS = "eer:?";
    /** 硬件协议要求：至少连接 10s 后发送 eer:? 才会返回真实错误码 */
    private static readonly MIN_CONNECTED_FOR_EER_QUERY_MS;
    private static readonly STALL_DETECT_MS;
    private static readonly QUERY_COOLDOWN_MS;
    private static readonly REIGNITE_DELAY_AFTER_QUERY_MS;
    private static readonly NO_DATA_TIMEOUT_MS;
    private static readonly NO_DATA_GRACE_AFTER_EER_QUERY_MS;
    private static readonly NO_DATA_REPEAT_THROTTLE_MS;
    private static readonly UNSTABLE_CLEAR_HOLD_MS;
    private static readonly EER_REGEX;
    private currentError;
    private sessionReadyTimeMs;
    private lastEegPacketTimeMs;
    private lastEerQueryTimeMs;
    private lastNoDataEmitTimeMs;
    private hasReignitedInCurrentStall;
    private isDispatchingReignite;
    private pendingManualQuery;
    private isEegStreamExpected;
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
