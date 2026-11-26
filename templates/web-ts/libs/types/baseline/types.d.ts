import { BrainscapeBaselineResponse } from '../api/types';
/**
 * 脑电基线状态
 */
export declare enum BaselineState {
    NONE = "NONE",// 未校准，无可用基线
    VALID = "VALID",// 已有有效基线 (可直接沿用)
    RECORDING = "RECORDING",// 正在采集基线中
    EXPIRED = "EXPIRED"
}
/**
 * 活跃基线缓存实体 (包含本地扩展属性与算法模型参数)
 */
export interface ActiveBaselineInfo extends BrainscapeBaselineResponse {
    /** 关联生成的 Session ID */
    sessionId?: string;
    /** 本地最后更新时间戳 (ms) */
    savedTimestamp: number;
    /** 本次基线标定的有效时长 (秒) */
    baselineDurationSeconds?: number;
}
/**
 * 启动单独基线采集配置项
 */
export interface BaselineRecordOptions {
    userId: string;
    sn?: string;
    condition?: 'eyes_closed' | 'eyes_open' | 'mixed';
    targetDurationSeconds?: number;
    modelArgs?: Record<string, any> | string;
    autoSaveToCloud?: boolean;
}
/**
 * 沿用基线决策选项
 */
export interface UseBaselineDecision {
    action: 'USE_EXISTING' | 'RECALIBRATE';
    baselineId?: number;
}
