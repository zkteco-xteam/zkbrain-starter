# -*- coding: utf-8 -*-
"""
Lightweight bilingual i18n helper (zh / en) for ZKBrain Windows Desktop Tkinter GUI.
"""

import os

_LANG_FILE = os.path.join(os.path.expanduser("~"), ".zkbrain_desktop_lang")

DICT = {
    "zh": {
        "window_title": "设备管理 (DeviceScreen) - ZKBrain Windows 桌面端",
        "header_title": "设备管理 (DeviceScreen)",
        "lang_toggle": "EN",
        "badge_auth": "已授权",
        "btn_dfu": "DFU 升级",
        "btn_search_ble": "搜索 BLE",
        "status_disconnected": "未连接",
        "status_connecting": "连接中...",
        "status_ready": "已就绪",
        "battery_fmt": "电量: {val}%",
        "device_banner_fmt": "MAC: {mac}  |  型号: {model}  |  SN: {sn}",
        "device_connecting_fmt": "MAC: {mac}  |  SN: {sn}  |  连接中...",
        "mac_bar_fmt": "设备 MAC: {mac}  |  SN: {sn}",
        "chip_core": "ZKBrain 核心",
        "chip_single_ch": "单通道 (FP1)",
        "chip_ascii_mems": "ASCII + MEMS",
        "chip_model_fmt": "型号: {model}",
        "btn_connect": "连接设备",
        "btn_connecting": "连接中...",
        "btn_disconnect": "断开连接",
        "card_channel_title": "通道设置",
        "ch_left_fp1": "左额 (FP1)",
        "ch_right_fp2": "右额 (FP2) [不支持]",
        "card_chart_title": "图表显示设置",
        "card_neurosky_title": "NeuroSky / MindWave 协议控制台",
        "card_neurosky_sub": "支持 20 字节二进制点火包、陷波滤波与电量查询",
        "btn_ignition": "点火启动 (0x15/17)",
        "btn_stop_xmw": "停止数据流 (0x16/18)",
        "btn_50hz": "50Hz 陷波 (0x1B)",
        "btn_60hz": "60Hz 陷波 (0x1C)",
        "btn_battery_sky": "查询电量 (0x06)",
        "card_native_title": "ZKBrain 自研设备官方控制台",
        "card_native_sub": "支持 ASCII 控制指令、MEMS 姿态感知、采样率切换与终端回显",
        "btn_license": "查询授权 (license:?)",
        "btn_battery_zk": "查询电量 (battery:?)",
        "btn_version": "查询固件 (version:?)",
        "btn_eeg_on": "开启脑电 (eeg_data_on:1)",
        "btn_eeg_off": "关闭脑电 (eeg_data_on:0)",
        "btn_band_on": "开启频段 (eeg_band_on:1)",
        "btn_band_off": "关闭频段 (eeg_band_on:0)",
        "btn_rate_256": "256Hz 采样率",
        "btn_rate_512": "512Hz 采样率",
        "btn_mems_on": "开启 MEMS (mems_on:1)",
        "btn_mems_off": "关闭 MEMS (mems_on:0)",
        "btn_dfu_mode": "DFU 模式",
        "mems_title": "实时 MEMS 空间姿态（欧拉角与四元数）",
        "btn_send_cmd": "发送指令",
        "terminal_title": "终端监控:",
        "terminal_clear": "清空",
        "metric_attention": "专注度",
        "metric_meditation": "放松度",
        "metric_quality": "信号质量",
        "metric_raw_eeg": "原始脑电",
        "metric_delta": "Delta (δ)",
        "metric_theta": "Theta (θ)",
        "metric_low_alpha": "Low Alpha",
        "metric_high_alpha": "High Alpha",
        "metric_low_beta": "Low Beta",
        "metric_high_beta": "High Beta",
        "metric_low_gamma": "Low Gamma",
        "metric_mid_gamma": "Mid Gamma",
        "chart_raw_eeg": "原始脑电",
        "chart_signal_quality": "信号质量",
        "chart_attention": "专注度",
        "chart_meditation": "放松度",
        "chart_delta": "Delta",
        "chart_theta": "Theta",
        "chart_low_alpha": "Low Alpha",
        "chart_high_alpha": "High Alpha",
        "chart_low_beta": "Low Beta",
        "chart_high_beta": "High Beta",
        "chart_low_gamma": "Low Gamma",
        "chart_mid_gamma": "Middle Gamma",
        "log_init": "[系统] ZKBrain Windows 桌面控制台已初始化（原生 BLE + 核心 DLL 引擎就绪）",
        "log_lang_switched": "[系统] 界面语言已切换为：简体中文",
        "log_channel_fp1": "[通道] 左额 (FP1): {state}",
        "log_chart_disabled": "[图表] 已隐藏: {title}",
        "log_chart_enabled": "[图表] 已显示: {title}",
        "log_dfu_check": "[DFU] 固件 OTA 检查：当前已是最新稳定版 v2.4.0",
        "msg_dfu_title": "DFU 升级",
        "msg_dfu_body": "当前设备固件已是最新稳定版 v2.4.0",
        "msg_err_title": "错误",
        "msg_bleak_missing": "当前 Python 环境未安装 bleak 蓝牙库！请先执行 pip install bleak。",
        "scan_title": "搜索附近脑电设备",
        "scan_scanning": "正在扫描附近 BLE 脑电硬件 (4秒)...",
        "scan_complete": "扫描完成，共发现 {count} 台设备：",
        "scan_none": "附近未发现蓝牙设备。",
        "scan_unknown": "未知设备",
        "scan_bci_match": " [脑电匹配]",
        "scan_btn_connect": "连接",
        "scan_error": "扫描失败: {err}",
        "log_xmw_ignite_start": "[TX >> XMW] 正在下发 20 字节标准 XMW 点火帧 (0x15 Raw + 0x17 Band)...",
        "log_xmw_ignite_ok": "[TX >> XMW] 标准点火序列已成功下发！",
        "log_xmw_err": "[TX >> XMW 错误] {err}",
        "log_not_connected": "[警告] 设备未连接或写入通道不可用。",
        "log_xmw_stop_start": "[TX >> XMW] 正在下发停止数据流指令 (0x16 + 0x18)...",
        "log_xmw_stop_ok": "[TX >> XMW] 已成功停止数据流。",
        "desc_50hz": "设置 50Hz 陷波滤波",
        "desc_60hz": "设置 60Hz 陷波滤波",
        "desc_battery": "读取设备电量",
        "log_write_err": "[写入错误] {desc}: {err}",
        "log_ble_connecting": "[BLE] 正在发起物理连接：{name} ({mac})...",
        "log_ble_connected_services": "[BLE] 链路已连通！正在解析 GATT 服务与特征值...",
        "log_ble_subscribed": "[BLE] 已订阅 Notify 通道：{uuid}",
        "log_auto_ignite_ok": "[自动点火] NeuroSky 20 字节标准点火帧 (0x15 Raw + 0x17 Band) 已下发！",
        "log_ble_ready": "[BLE] 硬件会话已就绪 (SN: {sn})，实时数据流正在驱动 4x3 频谱矩阵。",
        "log_ble_conn_fail": "[BLE 错误] 连接失败：{err}",
        "log_ble_disconnecting": "[BLE] 正在断开设备连接...",
        "log_ble_disconnected": "[BLE] 已断开连接并释放硬件资源。",
        "state_on": "开启",
        "state_off": "关闭",
    },
    "en": {
        "window_title": "Device Management (DeviceScreen) - ZKBrain Windows Desktop",
        "header_title": "Device Management (DeviceScreen)",
        "lang_toggle": "中文",
        "badge_auth": "Authorized",
        "btn_dfu": "DFU OTA",
        "btn_search_ble": "Search BLE",
        "status_disconnected": "DISCONNECTED",
        "status_connecting": "CONNECTING...",
        "status_ready": "READY",
        "battery_fmt": "Battery: {val}%",
        "device_banner_fmt": "MAC: {mac}  |  Model: {model}  |  SN: {sn}",
        "device_connecting_fmt": "MAC: {mac}  |  SN: {sn}  |  Connecting...",
        "mac_bar_fmt": "Device MAC: {mac}  |  SN: {sn}",
        "chip_core": "ZKBrain Core",
        "chip_single_ch": "Single-Ch (FP1)",
        "chip_ascii_mems": "ASCII + MEMS",
        "chip_model_fmt": "Model: {model}",
        "btn_connect": "Connect Device",
        "btn_connecting": "Connecting...",
        "btn_disconnect": "Disconnect",
        "card_channel_title": "Channel Settings",
        "ch_left_fp1": "Left (FP1)",
        "ch_right_fp2": "Right (FP2) [Unsupported]",
        "card_chart_title": "Chart Display Settings",
        "card_neurosky_title": "NeuroSky / MindWave Protocol Console",
        "card_neurosky_sub": "Supports 20B binary ignition packets, notch filters, and battery query",
        "btn_ignition": "Ignition (0x15/17)",
        "btn_stop_xmw": "Stop Stream (0x16/18)",
        "btn_50hz": "50Hz Notch (0x1B)",
        "btn_60hz": "60Hz Notch (0x1C)",
        "btn_battery_sky": "Battery (0x06)",
        "card_native_title": "ZKBrain Native Device Official Console",
        "card_native_sub": "Supports ASCII control, MEMS motion sensing, sample rate switching, and terminal feedback",
        "btn_license": "Check License (license:?)",
        "btn_battery_zk": "Battery (battery:?)",
        "btn_version": "Firmware (version:?)",
        "btn_eeg_on": "EEG ON (eeg_data_on:1)",
        "btn_eeg_off": "EEG OFF (eeg_data_on:0)",
        "btn_band_on": "Band ON (eeg_band_on:1)",
        "btn_band_off": "Band OFF (eeg_band_on:0)",
        "btn_rate_256": "256Hz Rate",
        "btn_rate_512": "512Hz Rate",
        "btn_mems_on": "MEMS ON (mems_on:1)",
        "btn_mems_off": "MEMS OFF (mems_on:0)",
        "btn_dfu_mode": "DFU Mode",
        "mems_title": "Real-time MEMS Space Attitude (Euler & Quaternion)",
        "btn_send_cmd": "Send Command",
        "terminal_title": "Terminal Monitor:",
        "terminal_clear": "Clear",
        "metric_attention": "Attention",
        "metric_meditation": "Meditation",
        "metric_quality": "Quality",
        "metric_raw_eeg": "Raw EEG",
        "metric_delta": "Delta",
        "metric_theta": "Theta",
        "metric_low_alpha": "Low Alpha",
        "metric_high_alpha": "High Alpha",
        "metric_low_beta": "Low Beta",
        "metric_high_beta": "High Beta",
        "metric_low_gamma": "Low Gamma",
        "metric_mid_gamma": "Mid Gamma",
        "chart_raw_eeg": "Raw EEG",
        "chart_signal_quality": "Signal Quality",
        "chart_attention": "Attention",
        "chart_meditation": "Meditation",
        "chart_delta": "Delta",
        "chart_theta": "Theta",
        "chart_low_alpha": "Low Alpha",
        "chart_high_alpha": "High Alpha",
        "chart_low_beta": "Low Beta",
        "chart_high_beta": "High Beta",
        "chart_low_gamma": "Low Gamma",
        "chart_mid_gamma": "Middle Gamma",
        "log_init": "[System] ZKBrain Windows Desktop console initialized (Native BLE + Core DLL Engine Ready)",
        "log_lang_switched": "[System] Language switched to: English",
        "log_channel_fp1": "[Channel] Left (FP1): {state}",
        "log_chart_disabled": "[Chart] Disabled: {title}",
        "log_chart_enabled": "[Chart] Enabled: {title}",
        "log_dfu_check": "[DFU] Checking firmware OTA: currently on latest stable v2.4.0",
        "msg_dfu_title": "DFU OTA",
        "msg_dfu_body": "Current device firmware is on latest stable v2.4.0",
        "msg_err_title": "Error",
        "msg_bleak_missing": "bleak library is not installed in current Python environment!",
        "scan_title": "Search Nearby BCI Devices",
        "scan_scanning": "Scanning for BLE BCI hardware (4s)...",
        "scan_complete": "Scan complete. Discovered {count} device(s):",
        "scan_none": "No Bluetooth devices found nearby.",
        "scan_unknown": "Unknown Device",
        "scan_bci_match": " [BCI MATCH]",
        "scan_btn_connect": "Connect",
        "scan_error": "Scan error: {err}",
        "log_xmw_ignite_start": "[TX >> XMW] Dispatching 20-byte standard XMW ignition frames (0x15 Raw + 0x17 Band)...",
        "log_xmw_ignite_ok": "[TX >> XMW] Standard ignition sequence delivered successfully!",
        "log_xmw_err": "[TX >> XMW Error] {err}",
        "log_not_connected": "[Warning] Device not connected or write channel unavailable.",
        "log_xmw_stop_start": "[TX >> XMW] Dispatching stop streaming command (0x16 + 0x18)...",
        "log_xmw_stop_ok": "[TX >> XMW] Stream stopped successfully.",
        "desc_50hz": "Set 50Hz notch filter",
        "desc_60hz": "Set 60Hz notch filter",
        "desc_battery": "Read battery level",
        "log_write_err": "[Write Error] {desc}: {err}",
        "log_ble_connecting": "[BLE] Initiating physical connection to: {name} ({mac})...",
        "log_ble_connected_services": "[BLE] Link connected! Resolving GATT services and characteristics...",
        "log_ble_subscribed": "[BLE] Subscribed to notify channel: {uuid}",
        "log_auto_ignite_ok": "[Auto-Ignition] NeuroSky 20-byte standard frames (0x15 Raw + 0x17 Band) dispatched successfully!",
        "log_ble_ready": "[BLE] Hardware session fully active (SN: {sn}). Live data stream driving DeviceShowTable 4x3.",
        "log_ble_conn_fail": "[BLE Error] Connection failure: {err}",
        "log_ble_disconnecting": "[BLE] Disconnecting from device...",
        "log_ble_disconnected": "[BLE] Disconnected and hardware resources released.",
        "state_on": "ON",
        "state_off": "OFF",
    },
}


class I18n:
    def __init__(self, default_lang: str = "en"):
        self._lang = self._load_saved_lang(default_lang)

    @staticmethod
    def _load_saved_lang(default_lang: str) -> str:
        try:
            if os.path.exists(_LANG_FILE):
                with open(_LANG_FILE, "r", encoding="utf-8") as f:
                    val = f.read().strip().lower()
                    if val in ("zh", "en"):
                        return val
        except Exception:
            pass
        return default_lang if default_lang in ("zh", "en") else "zh"

    @property
    def lang(self) -> str:
        return self._lang

    def set_lang(self, lang: str) -> str:
        if lang not in ("zh", "en"):
            return self._lang
        self._lang = lang
        try:
            with open(_LANG_FILE, "w", encoding="utf-8") as f:
                f.write(lang)
        except Exception:
            pass
        return self._lang

    def toggle(self) -> str:
        return self.set_lang("en" if self._lang == "zh" else "zh")

    def t(self, key: str, **kwargs) -> str:
        table = DICT.get(self._lang, DICT["zh"])
        text = table.get(key, DICT["en"].get(key, key))
        if kwargs:
            try:
                return text.format(**kwargs)
            except Exception:
                return text
        return text
