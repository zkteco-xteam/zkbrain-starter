/**
 * 脑电与生理数据滤波与平滑处理器
 */
export declare class SignalFilter {
    private preTemperature;
    private rawWaveHistory;
    private readonly rawWaveHistorySize;
    smoothTemperature(tempInt: number, tempFloat: number): number;
    filterRawWave(raw: number): number;
    reset(): void;
}
