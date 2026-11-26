import { BaselineBundle, BaselineInputPayload, BaselineStitchOutcome, EventRecord } from './types';
export interface FileIoOperations {
    readTextFileAsync(filePath: string): Promise<string>;
    writeFileAsync(filePath: string, data: string): Promise<void>;
    fileExistsAsync?(filePath: string): Promise<boolean>;
}
/**
 * 脑机数据三表 (eeg_raw, eeg_bands, events) 智能基线缝合与特征抽取引擎 (小程序端)
 * 严格 1:1 对齐 KMP RecordStitchEngine.kt
 *
 * 核心设计准则：
 * 1. 严格确保数据真实性：严禁使用任何算法或数学公式伪造脑电波形或频段数据；
 * 2. 严格时钟单调性保障：基线原始采样时间戳平滑映射在 [0, baselineDurationMs - 1] 区间，
 *    任务采样点严格向后平移 +baselineDurationMs，sample_index 严格自增无断点；
 * 3. 0ms 全包容器封闭规范：
 *    recording_start (code 1) 锚定在 0ms，中间事件平移，recording_end (code 9) 封闭全包。
 */
export declare class RecordStitchEngine {
    /**
     * 将现场基线或外部挂载基线智能缝合/抽取至会话沙盒三表
     */
    static stitchBaselineToThreeTables(io: FileIoOperations, sessionDir: string, sessionId: string, sampleRate: number, sessionDurationMs: number, isBaselineSession: boolean, eventsBuffer: EventRecord[], baselinePayload: BaselineInputPayload | null, baselineId: number | string | undefined, isBaselineReusedFlag: boolean): Promise<BaselineStitchOutcome>;
    /**
     * 写出标准未拼接的 events.csv
     */
    static writeStandardEventsCsv(io: FileIoOperations, eventsFilePath: string, events: EventRecord[]): Promise<void>;
    /**
     * 从现场录制沙盒提取高保真可复用的 BaselineBundle
     */
    static extractBaselineBundle(io: FileIoOperations, sessionDir: string, sessionId: string, durationSecs: number, baselineId?: number | string, startMs?: number): Promise<BaselineBundle>;
    /**
     * 将挂载的历史基线包物理前置缝合进任务三表并平移时间轴
     */
    static prependAttachedBaselineToSession(io: FileIoOperations, sessionDir: string, sampleRate: number, sessionDurationMs: number, eventsBuffer: EventRecord[], baselinePayload: BaselineInputPayload | null, baselineId?: number | string): Promise<BaselineStitchOutcome>;
}
/**
 * 纯内存虚拟文件 I/O 适配器 (专为 Web 浏览器零落盘设计)
 */
export declare class MemoryFileIo implements FileIoOperations {
    files: Map<string, string>;
    readTextFileAsync(filePath: string): Promise<string>;
    writeFileAsync(filePath: string, data: string): Promise<void>;
    fileExistsAsync(filePath: string): Promise<boolean>;
    get(filePath: string): string | undefined;
    set(filePath: string, data: string): void;
    clear(): void;
}
