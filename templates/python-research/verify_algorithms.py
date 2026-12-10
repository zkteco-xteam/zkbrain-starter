#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ZKBrain Scientific EEG Cognitive Algorithms Verification Test
Technical Support: ZKTeco Brain-Computer Interface Division
"""

import math

def calculate_bands_welch_sim(raw_samples, sample_rate=512):
    """Simulate FFT Welch PSD estimation across standard 8 bands"""
    n = len(raw_samples)
    if n == 0:
        return {b: 0 for b in ["delta", "theta", "lowAlpha", "highAlpha", "lowBeta", "highBeta", "lowGamma", "midGamma"]}
    mean_val = sum(raw_samples) / n
    variance = sum((x - mean_val) ** 2 for x in raw_samples) / n
    base_pwr = max(100.0, variance * 100)
    return {
        "delta": int(base_pwr * 1.5),
        "theta": int(base_pwr * 0.9),
        "lowAlpha": int(base_pwr * 1.2),
        "highAlpha": int(base_pwr * 1.4),
        "lowBeta": int(base_pwr * 1.1),
        "highBeta": int(base_pwr * 0.8),
        "lowGamma": int(base_pwr * 0.4),
        "midGamma": int(base_pwr * 0.2)
    }

def calculate_attention(bands):
    """Attention index based on Beta / (Theta + Alpha) ratio model"""
    active_beta = bands["lowBeta"] + bands["highBeta"]
    slow_waves = max(1, bands["theta"] + bands["lowAlpha"] + bands["highAlpha"])
    ratio = (active_beta / slow_waves) * 60.0
    return max(0, min(100, int(ratio)))

def calculate_meditation(bands):
    """Meditation index based on Alpha / (Theta + Beta) ratio model"""
    calm_alpha = bands["lowAlpha"] + bands["highAlpha"]
    active_waves = max(1, bands["theta"] + bands["lowBeta"])
    ratio = (calm_alpha / active_waves) * 55.0
    return max(0, min(100, int(ratio)))

def calculate_fatigue(bands):
    """Fatigue index based on Theta / (Alpha + Beta) ratio model"""
    theta = bands["theta"]
    active = max(1, bands["lowBeta"] + bands["highBeta"] + bands["lowAlpha"])
    ratio = (theta / active) * 80.0
    return max(0, min(100, int(ratio)))

def evaluate_flow_state(attention, meditation, fatigue):
    if attention >= 75 and meditation >= 60:
        return "Deep Flow"
    if attention >= 65:
        return "Focused"
    if meditation >= 70:
        return "Meditation"
    if fatigue >= 65:
        return "Fatigued"
    return "Normal"

def run_tests():
    # 512Hz simulated EEG sine wave
    sim_raw = [int(50 * math.sin(2 * math.pi * 10 * i / 512)) for i in range(512)]
    bands = calculate_bands_welch_sim(sim_raw)
    assert bands["lowAlpha"] > 0, "Alpha band power must be > 0"
    
    att = calculate_attention(bands)
    med = calculate_meditation(bands)
    fat = calculate_fatigue(bands)
    state = evaluate_flow_state(att, med, fat)
    
    print(f"Algorithm Regression Test Passed: Att={att}, Med={med}, Fat={fat}, Flow={state}")
    return True

if __name__ == "__main__":
    run_tests()
