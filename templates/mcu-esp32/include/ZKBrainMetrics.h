#pragma once
/**
 * ZKBrain Embedded Cognitive Metrics, SNR Quality & ASCII Command Helpers (Zero-Heap Header Library)
 */
#include "ZKBrain.h"
#include <cstdio>

namespace zkbrain_metrics {

inline int computeFatigueIndex(const ZKBrainData& d) {
    long active = (long)d.lowBeta + (long)d.highBeta + (long)d.lowAlpha;
    if (active < 1) active = 1;
    long val = ((long)d.theta * 80L) / active;
    if (val < 0) return 0;
    if (val > 100) return 100;
    return (int)val;
}

inline int computeSnrScore(const ZKBrainData& d) {
    if (!d.isGoodContact()) return 0;
    long signalPower = (long)d.lowAlpha + (long)d.highAlpha + (long)d.lowBeta;
    long noiseFloor = (long)(d.delta / 4) + 1;
    long snr = (signalPower * 10L) / noiseFloor;
    return snr > 100 ? 100 : (int)snr;
}

inline const char* evaluateFlowState(const ZKBrainData& d) {
    if (d.attention >= 75 && d.meditation >= 60) return "DeepFlow";
    if (d.attention >= 65) return "Focused";
    if (d.meditation >= 70) return "Meditation";
    if (computeFatigueIndex(d) >= 65) return "Fatigued";
    return "Normal";
}

inline void setSampleRate(ZKBrain& sdk, int hz) {
    int code = (hz == 512) ? 1 : (hz == 128 ? 3 : 2);
    char buf[32];
    std::snprintf(buf, sizeof(buf), "eeg_data_rate:%d;", code);
    sdk.sendCommand(buf);
}

inline void setMemsEnabled(ZKBrain& sdk, bool enabled) {
    sdk.sendCommand(enabled ? "mems_on:1;" : "mems_on:0;");
}

inline void queryBattery(ZKBrain& sdk) { sdk.sendCommand("battery:?;"); }
inline void queryVersion(ZKBrain& sdk) { sdk.sendCommand("version:?;"); }

} // namespace zkbrain_metrics
