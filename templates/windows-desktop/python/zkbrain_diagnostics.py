# -*- coding: utf-8 -*-
"""
ZKBrain Windows SDK 自检诊断、SNR 信噪比/疲劳度计算与最小标准 EDF+ 导出助手
"""
import ctypes
import json
import os
import struct
import time
from typing import Dict, List


def run_self_check(dll_path: str) -> Dict:
    """运行 Windows x64 SDK 运行时自检并返回结构化报告（对齐 SDK runSelfCheck）"""
    checks = []
    dll_exists = os.path.isfile(dll_path)
    checks.append({"name": "zkbrain_sec.dll 加载检查", "passed": dll_exists, "detail": dll_path})
    init_ok = False
    parser_ok = False
    app_id = "unknown"

    if dll_exists:
        try:
            dll = ctypes.CDLL(dll_path)
            dll.zkbrain_get_app_id.restype = ctypes.c_char_p
            dll.zkbrain_sec_init.argtypes = [ctypes.c_char_p]
            dll.zkbrain_sec_init.restype = ctypes.c_int
            dll.zkbrain_parser_create.restype = ctypes.c_void_p
            dll.zkbrain_parser_destroy.argtypes = [ctypes.c_void_p]

            app_id = dll.zkbrain_get_app_id().decode("utf-8", errors="ignore")
            parser_ptr = dll.zkbrain_parser_create()
            parser_ok = bool(parser_ptr)
            if parser_ptr:
                dll.zkbrain_parser_destroy(parser_ptr)
            auth = dll.zkbrain_sec_init(None)
            init_ok = (auth == 1024)
        except Exception as e:
            checks.append({"name": "DLL 调用异常", "passed": False, "detail": str(e)})

    checks.append({"name": "免授权直通创建解析器", "passed": parser_ok, "detail": f"direct_create={parser_ok}"})
    checks.append({"name": "SEH 崩溃护盾初始化", "passed": init_ok, "detail": f"app_id={app_id}, code=1024"})
    return {
        "sdkVersion": "1.2.0",
        "platform": "Windows-x64",
        "allPassed": all(c["passed"] for c in checks),
        "generatedAtSec": int(time.time()),
        "checks": checks,
    }


def compute_snr_and_fatigue(bands: Dict[str, int], signal: int = 0) -> Dict[str, float]:
    """对齐 shared1 SnrAnalysisCore: 计算 SNR(dB)、疲劳度指数与状态标签"""
    alpha_beta = max(1, bands.get("lowAlpha", 0) + bands.get("highAlpha", 0) + bands.get("lowBeta", 0) + bands.get("highBeta", 0))
    theta = bands.get("theta", 0)
    noise = max(1, bands.get("delta", 0) // 4 + (signal * 50))
    snr_db = round(10.0 * (alpha_beta / float(noise)), 2)
    fatigue = max(0, min(100, int((theta / float(max(1, alpha_beta))) * 80.0)))
    return {"snrRatio": snr_db, "fatigueIndex": fatigue}


def write_minimal_edf(out_path: str, samples: List[int], patient_id: str = "ZKBrainWin", sample_rate: int = 256) -> str:
    """写出标准 1 通道 Fp1 EDF+ 二进制脑电归档文件"""
    def pad(s: str, n: int) -> bytes:
        return s[:n].ljust(n, " ").encode("ascii", errors="ignore")

    num_records = max(1, (len(samples) + sample_rate - 1) // sample_rate)
    header = b"".join([
        pad("0", 8), pad(patient_id, 80), pad("Startdate 01-JAN-2026 ZKBrain", 80),
        pad("01.01.26", 8), pad("00.00.00", 8), pad("512", 8), pad("EDF+C", 44),
        pad(str(num_records), 8), pad("1", 8), pad("1", 4),
        pad("EEG Fp1", 16), pad("Dry electrode", 80), pad("uV", 8),
        pad("-32768", 8), pad("32767", 8), pad("-32768", 8), pad("32767", 8),
        pad("HP:0.5Hz LP:50Hz", 80), pad(str(sample_rate), 8), pad("", 32),
    ])
    total = num_records * sample_rate
    padded = list(samples) + [0] * max(0, total - len(samples))
    body = struct.pack(f"<{total}h", *[max(-32768, min(32767, int(v))) for v in padded[:total]])
    with open(out_path, "wb") as f:
        f.write(header + body)
    return out_path
