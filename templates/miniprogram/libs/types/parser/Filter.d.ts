/**
 * 脑电与生理数据滤波与平滑处理器
 */
export declare class SignalFilter {
    private preTemperature;
    private rawWaveHistory;
    private readonly rawWaveHistorySize;
    /**
     * 额温/体温防突变平滑滤波算法
     */
    smoothTemperature(tempInt: number, tempFloat: number): number;
    /**
     * 原始波形平滑滤波 (微秒级滑动平均)
     */
    filterRawWave(raw: number): number;
    /**
     * 重置滤波器状态
     */
    reset(): void;
}
