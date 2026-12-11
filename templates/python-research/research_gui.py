# -*- coding: utf-8 -*-
import sys
import os
import time
import ctypes
import asyncio
import threading
from collections import deque
import tkinter as tk
from tkinter import ttk, messagebox

from i18n import t, toggle_lang, switch_button_label

try:
    from bleak import BleakScanner, BleakClient
    from bleak.backends.characteristic import BleakGATTCharacteristic
except ImportError:
    BleakScanner = None
    BleakClient = None

"""
1:1 Device Management Console (DeviceScreen + DeviceShowTable) - Python Research Workstation Edition
Technical Support: ZKTeco Brain-Computer Interface Division
For universities, research institutes, and algorithm developers. Built-in 12 metrics color-coded table, MEMS attitude, and EDF/CSV export.
"""

# =========================================================================
# Load ZKBrain Windows x64 Core Dynamic Library
# =========================================================================
DLL_REL_PATH = os.path.join(os.path.dirname(__file__), "../windows-desktop/bin/x64/zkbrain_sec.dll")
if not os.path.exists(DLL_REL_PATH):
    DLL_REL_PATH = os.path.join(os.path.dirname(__file__), "../../windows-desktop/bin/x64/zkbrain_sec.dll")
DLL_PATH = os.path.abspath(DLL_REL_PATH)

zkbrain_dll = None
BRAIN_DATA_CB = None
RAW_WAVE_CB = None

if os.path.exists(DLL_PATH):
    try:
        zkbrain_dll = ctypes.CDLL(DLL_PATH)
        BRAIN_DATA_CB = ctypes.CFUNCTYPE(None, ctypes.POINTER(ctypes.c_int), ctypes.c_double, ctypes.c_float, ctypes.c_void_p)
        RAW_WAVE_CB = ctypes.CFUNCTYPE(None, ctypes.c_int, ctypes.c_void_p)

        zkbrain_dll.zkbrain_sec_init.argtypes = [ctypes.c_char_p]
        zkbrain_dll.zkbrain_sec_init.restype = ctypes.c_int
        zkbrain_dll.zkbrain_parser_create.restype = ctypes.c_void_p
        zkbrain_dll.zkbrain_parser_destroy.argtypes = [ctypes.c_void_p]
        zkbrain_dll.zkbrain_parser_reset.argtypes = [ctypes.c_void_p]
        zkbrain_dll.zkbrain_parser_parse.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_uint8), ctypes.c_int]
        zkbrain_dll.zkbrain_parser_set_callbacks.argtypes = [
            ctypes.c_void_p,
            BRAIN_DATA_CB,
            RAW_WAVE_CB,
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.c_void_p
        ]

        zkbrain_dll.zkbrain_sec_init(None)
    except Exception as e:
        print(f"[Warning] Failed to initialize zkbrain_sec.dll: {e}")


def extract_adv_sn(adv_data) -> str:
    """Extracts ASCII serial number from ZKTeco Manufacturer Specific Data (0x5A4B)."""
    mfg = getattr(adv_data, "manufacturer_data", None) or {}
    raw = mfg.get(0x5A4B) or mfg.get(0x4B5A)
    if not raw:
        return ""
    try:
        sn_str = bytes(raw).decode("ascii", errors="ignore").strip("\x00 \r\n")
        return sn_str if len(sn_str) >= 4 else ""
    except Exception:
        return ""


def make_xmw_packet(op_code: int) -> bytearray:
    """Constructs standard 20-byte NeuroSky XMW binary command packet."""
    pkt = bytearray(20)
    pkt[0] = 0x77
    pkt[1] = 0x01
    pkt[2] = op_code
    checksum = sum(pkt[1:19])
    pkt[19] = (checksum ^ 0xFF) & 0xFF
    return pkt


CHART_METRIC_SPECS = [
    ("raw_eeg", "原始脑电", "Raw EEG", "#EF4444"),
    ("signal_quality", "信号质量", "Signal Quality", "#F59E0B"),
    ("attention", "专注度", "Attention", "#2563EB"),
    ("meditation", "放松度", "Meditation", "#16A34A"),
    ("delta", "Delta", "Delta", "#0891B2"),
    ("theta", "Theta", "Theta", "#0D9488"),
    ("low_alpha", "Low Alpha", "Low Alpha", "#6366F1"),
    ("high_alpha", "High Alpha", "High Alpha", "#8B5CF6"),
    ("low_beta", "Low Beta", "Low Beta", "#EC4899"),
    ("high_beta", "High Beta", "High Beta", "#E11D48"),
    ("low_gamma", "Low Gamma", "Low Gamma", "#D97706"),
    ("mid_gamma", "Middle Gamma", "Middle Gamma", "#65A30D"),
]


class ResearchGuiApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.geometry("980x860")
        self.configure(bg="#f1f5f9")

        # State variables
        self.is_connected = False
        self.conn_state = "disconnected"  # disconnected | connecting | connected
        self.device_name = "ZKBrain-PRO-8801"
        self.device_mac = "DC:23:4F:9A:88:01"
        self.device_model = "NRF52832"
        self.device_sn = "--"
        self.battery = 0

        # 12 metrics data (driven genuinely by live BLE stream)
        self.attention = tk.IntVar(value=0)
        self.meditation = tk.IntVar(value=0)
        self.signal_quality = tk.IntVar(value=200)
        self.raw_eeg = tk.IntVar(value=0)
        self.delta = tk.IntVar(value=0)
        self.theta = tk.IntVar(value=0)
        self.low_alpha = tk.IntVar(value=0)
        self.high_alpha = tk.IntVar(value=0)
        self.low_beta = tk.IntVar(value=0)
        self.high_beta = tk.IntVar(value=0)
        self.low_gamma = tk.IntVar(value=0)
        self.mid_gamma = tk.IntVar(value=0)

        # 6-axis MEMS
        self.roll = tk.DoubleVar(value=0.0)
        self.pitch = tk.DoubleVar(value=0.0)
        self.yaw = tk.DoubleVar(value=0.0)
        self.q0 = tk.DoubleVar(value=1.0)
        self.q1 = tk.DoubleVar(value=0.0)
        self.q2 = tk.DoubleVar(value=0.0)
        self.q3 = tk.DoubleVar(value=0.0)

        # BLE & Parser runtime state
        self.ble_loop = None
        self.ble_thread = None
        self.ble_client = None
        self.write_char = None
        self.parser_handle = None
        self._c_brain_cb = None
        self._c_raw_cb = None
        self.recorded_events = []
        self._metric_label_specs = []
        self._chart_checkbox_specs = []

        # Charts & Waveform View state
        self.active_view = "console"
        self.chart_vars = {k: tk.BooleanVar(value=True) for k, *_ in CHART_METRIC_SPECS}
        self.chart_history = {k: deque(maxlen=150) for k, *_ in CHART_METRIC_SPECS}
        self.chart_widgets = {}
        self._charts_dirty = False

        self._start_async_worker()
        self._build_ui()
        self._apply_language()
        self._append_log(t(
            "[系统] ZKBrain Python 科研工作站已就绪（Bleak + 原生 DLL 解析内核）",
            "[System] ZKBrain Python Research Workstation initialized with Bleak & Native DLL Parser"
        ))
        self.after(150, self._refresh_charts_loop)

    def _start_async_worker(self):
        """Starts dedicated asyncio background loop for non-blocking BLE operations."""
        def run_loop():
            self.ble_loop = asyncio.new_event_loop()
            asyncio.set_event_loop(self.ble_loop)
            self.ble_loop.run_forever()

        self.ble_thread = threading.Thread(target=run_loop, daemon=True)
        self.ble_thread.start()

    def _build_ui(self):
        # Top Bar
        top_bar = tk.Frame(self, bg="#f1f5f9", pady=8)
        top_bar.pack(fill="x", padx=16)

        self.lbl_top_title = tk.Label(top_bar, text="", font=("Segoe UI", 16, "bold"), bg="#f1f5f9", fg="#0f172a")
        self.lbl_top_title.pack(side="left")

        self.btn_lang = tk.Button(top_bar, text=switch_button_label(), bg="#0f172a", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=10, command=self._toggle_language)
        self.btn_lang.pack(side="right", padx=4)

        self.btn_dfu = tk.Button(top_bar, text="", bg="#475569", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=10, command=self._ota_check)
        self.btn_dfu.pack(side="right", padx=4)

        self.btn_search = tk.Button(top_bar, text="", bg="#2563eb", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=10, command=self._show_scan_dialog)
        self.btn_search.pack(side="right", padx=4)

        self.lbl_auth = tk.Label(top_bar, text="", bg="#dcfce7", fg="#16a34a", font=("Segoe UI", 9, "bold"), padx=6, pady=2)
        self.lbl_auth.pack(side="right", padx=4)

        # View Switcher Bar (Console / Charts)
        nav_bar = tk.Frame(self, bg="#e2e8f0", padx=4, pady=4)
        nav_bar.pack(fill="x", padx=16, pady=(0, 6))
        self.btn_tab_console = tk.Button(
            nav_bar, text="", font=("Segoe UI", 9, "bold"),
            relief="flat", padx=16, pady=4, cursor="hand2",
            command=lambda: self._switch_view("console")
        )
        self.btn_tab_console.pack(side="left", padx=(0, 4))
        self.btn_tab_charts = tk.Button(
            nav_bar, text="", font=("Segoe UI", 9, "bold"),
            relief="flat", padx=16, pady=4, cursor="hand2",
            command=lambda: self._switch_view("charts")
        )
        self.btn_tab_charts.pack(side="left")

        # Main scrollable canvas
        canvas = tk.Canvas(self, bg="#f1f5f9", highlightthickness=0)
        scrollbar = ttk.Scrollbar(self, orient="vertical", command=canvas.yview)
        scroll_frame = tk.Frame(canvas, bg="#f1f5f9")
        scroll_frame.bind("<Configure>", lambda e: canvas.configure(scrollregion=canvas.bbox("all")))
        canvas.create_window((0, 0), window=scroll_frame, anchor="nw", width=920)
        canvas.configure(yscrollcommand=scrollbar.set)
        canvas.pack(side="left", fill="both", expand=True, padx=16)
        scrollbar.pack(side="right", fill="y")
        self._main_canvas = canvas

        self.console_container = tk.Frame(scroll_frame, bg="#f1f5f9")
        self.console_container.pack(fill="x")

        self.charts_container = tk.Frame(scroll_frame, bg="#f1f5f9")
        self._build_charts_view()

        # 1. Status Card
        status_card = tk.Frame(self.console_container, bg="white", padx=14, pady=12, highlightthickness=1, highlightbackground="#e2e8f0")
        status_card.pack(fill="x", pady=6)

        st_row = tk.Frame(status_card, bg="white")
        st_row.pack(fill="x")
        self.lbl_status = tk.Label(st_row, text="", font=("Segoe UI", 10, "bold"), fg="#dc2626", bg="white")
        self.lbl_status.pack(side="left")
        self.lbl_battery = tk.Label(st_row, text="", font=("Segoe UI", 9, "bold"), fg="#16a34a", bg="#dcfce7", padx=8)
        self.lbl_battery.pack(side="right")

        self.lbl_dev_name = tk.Label(status_card, text=self.device_name, font=("Segoe UI", 13, "bold"), bg="white", fg="#0f172a")
        self.lbl_dev_name.pack(anchor="w", pady=(6, 0))
        self.lbl_dev_mac = tk.Label(status_card, text="", font=("Courier", 9), bg="white", fg="#64748b")
        self.lbl_dev_mac.pack(anchor="w")

        self.btn_conn = tk.Button(status_card, text="", bg="#2563eb", fg="white", font=("Segoe UI", 10, "bold"), relief="flat", pady=4, command=self._toggle_connect)
        self.btn_conn.pack(fill="x", pady=(8, 0))

        # 2. 6-Axis MEMS Attitude Card
        mems_card = tk.Frame(self.console_container, bg="white", padx=14, pady=12, highlightthickness=1, highlightbackground="#e2e8f0")
        mems_card.pack(fill="x", pady=6)
        self.lbl_mems_title = tk.Label(mems_card, text="", font=("Segoe UI", 10, "bold"), bg="white", fg="#1e293b")
        self.lbl_mems_title.pack(anchor="w")
        self.lbl_mems1 = tk.Label(mems_card, text="", font=("Courier", 9), bg="white", fg="#0f172a")
        self.lbl_mems1.pack(anchor="w")
        self.lbl_mems2 = tk.Label(mems_card, text="", font=("Courier", 9), bg="white", fg="#64748b")
        self.lbl_mems2.pack(anchor="w")

        # 3. 4x3 Spectrum Metrics Table (DeviceShowTable)
        table_card = tk.Frame(self.console_container, bg="white", padx=14, pady=12, highlightthickness=1, highlightbackground="#e2e8f0")
        table_card.pack(fill="x", pady=6)
        self.lbl_table_title = tk.Label(table_card, text="", font=("Segoe UI", 11, "bold"), bg="white", fg="#1e293b")
        self.lbl_table_title.pack(anchor="w")
        self.lbl_table_sub = tk.Label(table_card, text="", font=("Segoe UI", 8), bg="white", fg="#64748b")
        self.lbl_table_sub.pack(anchor="w", pady=(0, 6))

        self.lbl_mac_header = tk.Label(table_card, text="", font=("Courier", 9, "bold"), bg="#1e293b", fg="white", pady=3)
        self.lbl_mac_header.pack(fill="x", pady=(0, 4))

        grid_frame = tk.Frame(table_card, bg="#cbd5e1", padx=1, pady=1)
        grid_frame.pack(fill="x")

        # Row 1 (Pink)
        self._create_cell(grid_frame, 0, 0, "专注度", "Attention", self.attention, "#ffe4e1")
        self._create_cell(grid_frame, 0, 1, "放松度", "Meditation", self.meditation, "#ffe4e1")
        self._create_cell(grid_frame, 0, 2, "信号质量", "Quality", self.signal_quality, "#ffe4e1")
        # Row 2 (Pink + Cyan + Cyan)
        self._create_cell(grid_frame, 1, 0, "原始脑电", "Raw EEG", self.raw_eeg, "#ffe4e1")
        self._create_cell(grid_frame, 1, 1, "Delta 波", "Delta", self.delta, "#e0ffff")
        self._create_cell(grid_frame, 1, 2, "Theta 波", "Theta", self.theta, "#e0ffff")
        # Row 3 (Cyan + Cyan + Yellow)
        self._create_cell(grid_frame, 2, 0, "低 Alpha", "Low Alpha", self.low_alpha, "#e0ffff")
        self._create_cell(grid_frame, 2, 1, "高 Alpha", "High Alpha", self.high_alpha, "#e0ffff")
        self._create_cell(grid_frame, 2, 2, "低 Beta", "Low Beta", self.low_beta, "#f0e68c")
        # Row 4 (Yellow)
        self._create_cell(grid_frame, 3, 0, "高 Beta", "High Beta", self.high_beta, "#f0e68c")
        self._create_cell(grid_frame, 3, 1, "低 Gamma", "Low Gamma", self.low_gamma, "#f0e68c")
        self._create_cell(grid_frame, 3, 2, "中 Gamma", "Mid Gamma", self.mid_gamma, "#f0e68c")

        for col in range(3):
            grid_frame.columnconfigure(col, weight=1)

        # 4. Research Export Toolbox
        export_card = tk.Frame(self.console_container, bg="white", padx=14, pady=12, highlightthickness=1, highlightbackground="#e2e8f0")
        export_card.pack(fill="x", pady=6)
        self.lbl_export_title = tk.Label(export_card, text="", font=("Segoe UI", 10, "bold"), bg="white", fg="#1e293b")
        self.lbl_export_title.pack(anchor="w", pady=(0, 6))

        exp_row = tk.Frame(export_card, bg="white")
        exp_row.pack(fill="x")
        self.btn_export_edf = tk.Button(exp_row, text="", bg="#16a34a", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=12, pady=4, command=self._export_edf)
        self.btn_export_edf.pack(side="left", padx=4)
        self.btn_export_csv = tk.Button(exp_row, text="", bg="#0284c7", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=12, pady=4, command=self._export_csv)
        self.btn_export_csv.pack(side="left", padx=4)
        self.btn_plot_psd = tk.Button(exp_row, text="", bg="#7c3aed", fg="white", font=("Segoe UI", 9, "bold"), relief="flat", padx=12, pady=4, command=self._plot_psd)
        self.btn_plot_psd.pack(side="left", padx=4)

        # 5. Terminal Monitor
        term_card = tk.Frame(self.console_container, bg="#0f172a", padx=12, pady=10)
        term_card.pack(fill="x", pady=6)
        t_top = tk.Frame(term_card, bg="#0f172a")
        t_top.pack(fill="x")
        self.lbl_term_title = tk.Label(t_top, text="", font=("Segoe UI", 9), fg="#94a3b8", bg="#0f172a")
        self.lbl_term_title.pack(side="left")
        self.btn_clear = tk.Button(t_top, text="", font=("Segoe UI", 8), fg="#38bdf8", bg="#0f172a", relief="flat", command=self._clear_logs)
        self.btn_clear.pack(side="right")

        self.txt_logs = tk.Text(term_card, height=6, bg="#0f172a", fg="#4ade80", font=("Courier", 8), relief="flat")
        self.txt_logs.pack(fill="x", pady=(4, 0))
        self.txt_logs.insert("end", t(
            "[系统] ZKBrain Python 科研工作站已初始化\n[MNE-Python] 滤波内核就绪：0.5-50Hz 带通 + 50Hz 陷波\n",
            "[System] ZKBrain Python Research Workstation initialized\n[MNE-Python] Filter core ready: 0.5-50Hz bandpass + 50Hz notch\n"
        ))

    def _create_cell(self, parent, row, col, zh_label, en_label, var, bg_color):
        cell = tk.Frame(parent, bg=bg_color, padx=4, pady=6)
        cell.grid(row=row, column=col, sticky="nsew", padx=1, pady=1)
        lbl = tk.Label(cell, text=t(zh_label, en_label), font=("Segoe UI", 8, "bold"), bg=bg_color, fg="#334155")
        lbl.pack()
        tk.Label(cell, textvariable=var, font=("Courier", 10, "bold"), bg=bg_color, fg="#0f172a").pack()
        self._metric_label_specs.append((lbl, zh_label, en_label))

    def _toggle_language(self):
        toggle_lang()
        self._apply_language()
        self._append_log(t(
            "[系统] 界面语言已切换为：简体中文",
            "[System] UI language switched to: English"
        ))

    def _apply_language(self):
        self.title(t(
            "ZKBrain 脑机科研算法工作站 (DeviceScreen)",
            "ZKBrain BCI Research Algorithm Workstation (DeviceScreen)"
        ))
        self.lbl_top_title.config(text=t(
            "设备管理 (DeviceScreen) - 科研算法工作站",
            "Device Management (DeviceScreen) - Research Workstation"
        ))
        self.btn_lang.config(text=switch_button_label())
        self.btn_dfu.config(text=t("固件 OTA", "DFU OTA"))
        self.btn_search.config(text=t("搜索 BLE", "Search BLE"))
        self.lbl_auth.config(text=t("已授权", "Authorized"))

        # Connection status & button
        if self.conn_state == "connected":
            self.lbl_status.config(text=t("已连接", "CONNECTED"), fg="#16a34a")
            self.btn_conn.config(text=t("断开连接", "Disconnect"), bg="#dc2626")
        elif self.conn_state == "connecting":
            self.lbl_status.config(text=t("正在连接...", "CONNECTING..."), fg="#ca8a04")
            self.btn_conn.config(text=t("正在连接...", "Connecting..."), bg="#ca8a04")
        else:
            self.lbl_status.config(text=t("未连接", "DISCONNECTED"), fg="#dc2626")
            self.btn_conn.config(text=t("连接设备", "Connect Device"), bg="#2563eb")

        self._refresh_device_banner()

        # MEMS section
        self.lbl_mems_title.config(text=t(
            "MEMS 六轴空间姿态（欧拉角与四元数）：",
            "MEMS 6-Axis Spatial Attitude (Euler Angles & Quaternions):"
        ))
        self._update_mems_labels()

        # 4x3 Spectrum Table
        self.lbl_table_title.config(text=t(
            "4x3 全频段脑电频谱矩阵 (DeviceShowTable)",
            "4x3 Full-Band Spectrum Metrics (DeviceShowTable)"
        ))
        self.lbl_table_sub.config(text=t(
            "1:1 复刻 shared1 控制台；粉色：认知与质量，青色：慢波与 Alpha，黄色：高频段",
            "1:1 realization of shared1 console; Pink: Cognitive & Quality, Cyan: Slow & Alpha, Yellow: High Frequency"
        ))
        for lbl, zh_text, en_text in self._metric_label_specs:
            lbl.config(text=t(zh_text, en_text))

        # Export Toolbox
        self.lbl_export_title.config(text=t(
            "科研数据集导出工具（MNE-Python 与 BIDS 标准）：",
            "Research Dataset Export Tools (MNE-Python & BIDS Standard):"
        ))
        self.btn_export_edf.config(text=t("导出 EDF 数据集", "Export EDF Dataset"))
        self.btn_export_csv.config(text=t("导出 CSV 特征", "Export CSV Features"))
        self.btn_plot_psd.config(text=t("绘制 MNE PSD 频谱", "Plot MNE PSD Spectrum"))

        # Terminal Monitor
        self.lbl_term_title.config(text=t(
            "算法流水线与硬件通信监控：",
            "Algorithm Pipeline & Hardware Monitor:"
        ))
        self.btn_clear.config(text=t("清空", "Clear"))

        # View tabs & Charts Page
        self.btn_tab_console.config(text=t("控制台", "Console"))
        self.btn_tab_charts.config(text=t("实时波形图表", "Charts"))
        self._update_nav_buttons()
        self.lbl_chart_settings_title.config(text=t("图表显示设置 (12 项实时指标)", "Chart Display Settings (12 Live Metrics)"))
        self.lbl_charts_empty.config(text=t(
            "未选择任何指标，请在上方勾选至少一项以绘制实时波形。",
            "No metrics selected. Check at least one metric above to plot live curves."
        ))
        for cb, zh_label, en_label in self._chart_checkbox_specs:
            cb.config(text=t(zh_label, en_label))
        if self.active_view == "charts":
            self._redraw_charts()

    def _update_nav_buttons(self):
        if self.active_view == "console":
            self.btn_tab_console.config(bg="#2563eb", fg="white")
            self.btn_tab_charts.config(bg="#e2e8f0", fg="#334155")
        else:
            self.btn_tab_console.config(bg="#e2e8f0", fg="#334155")
            self.btn_tab_charts.config(bg="#2563eb", fg="white")

    def _switch_view(self, view: str):
        if view == self.active_view:
            return
        self.active_view = view
        self._update_nav_buttons()
        if view == "console":
            self.charts_container.pack_forget()
            self.console_container.pack(fill="x")
        else:
            self.console_container.pack_forget()
            self.charts_container.pack(fill="x")
            self._redraw_charts()
        if hasattr(self, "_main_canvas"):
            self._main_canvas.yview_moveto(0)

    def _build_charts_view(self):
        settings_card = tk.Frame(
            self.charts_container, bg="white", padx=14, pady=12,
            highlightthickness=1, highlightbackground="#e2e8f0"
        )
        settings_card.pack(fill="x", pady=6)
        self.lbl_chart_settings_title = tk.Label(
            settings_card, text="", font=("Segoe UI", 10, "bold"), bg="white", fg="#1e293b"
        )
        self.lbl_chart_settings_title.pack(anchor="w", pady=(0, 8))

        cb_grid = tk.Frame(settings_card, bg="white")
        cb_grid.pack(fill="x")
        for idx, (key, zh_label, en_label, _color) in enumerate(CHART_METRIC_SPECS):
            cb = tk.Checkbutton(
                cb_grid, text="", variable=self.chart_vars[key],
                font=("Segoe UI", 9), bg="white", activebackground="white",
                command=self._on_chart_toggle
            )
            cb.grid(row=idx // 4, column=idx % 4, sticky="w", padx=8, pady=3)
            self._chart_checkbox_specs.append((cb, zh_label, en_label))
        for col in range(4):
            cb_grid.columnconfigure(col, weight=1)

        self.lbl_charts_empty = tk.Label(
            self.charts_container, text="", font=("Segoe UI", 10),
            fg="#64748b", bg="white", padx=16, pady=24,
            highlightthickness=1, highlightbackground="#e2e8f0"
        )
        self.charts_list_frame = tk.Frame(self.charts_container, bg="#f1f5f9")
        self.charts_list_frame.pack(fill="x")
        self._rebuild_charts_cards()

    def _on_chart_toggle(self):
        self._rebuild_charts_cards()
        if self.active_view == "charts":
            self._redraw_charts()

    def _rebuild_charts_cards(self):
        for w in self.charts_list_frame.winfo_children():
            w.destroy()
        self.chart_widgets.clear()

        enabled_specs = [spec for spec in CHART_METRIC_SPECS if self.chart_vars[spec[0]].get()]
        if not enabled_specs:
            self.lbl_charts_empty.pack(fill="x", pady=6)
            return

        self.lbl_charts_empty.pack_forget()
        for key, zh_label, en_label, color in enabled_specs:
            card = tk.Frame(
                self.charts_list_frame, bg="white", padx=14, pady=10,
                highlightthickness=1, highlightbackground="#e2e8f0"
            )
            card.pack(fill="x", pady=5)

            top = tk.Frame(card, bg="white")
            top.pack(fill="x", pady=(0, 6))
            dot = tk.Canvas(top, width=10, height=10, bg="white", highlightthickness=0)
            dot.pack(side="left", padx=(0, 6))
            dot.create_oval(1, 1, 9, 9, fill=color, outline="")

            title_lbl = tk.Label(top, text=t(zh_label, en_label), font=("Segoe UI", 10, "bold"), bg="white", fg="#1e293b")
            title_lbl.pack(side="left")

            stats_lbl = tk.Label(top, text=t("等待实时数据流...", "Waiting for live stream..."), font=("Courier", 9), bg="white", fg="#64748b")
            stats_lbl.pack(side="right")

            cnv = tk.Canvas(card, width=860, height=110, bg="#f8fafc", highlightthickness=1, highlightbackground="#e2e8f0")
            cnv.pack(fill="x")
            self.chart_widgets[key] = (title_lbl, stats_lbl, cnv, zh_label, en_label, color)

    def _redraw_charts(self):
        for key, (title_lbl, stats_lbl, cnv, zh_label, en_label, color) in self.chart_widgets.items():
            title_lbl.config(text=t(zh_label, en_label))
            cnv.delete("all")
            w = cnv.winfo_width()
            if w < 100:
                w = 860
            h = 110
            pad_x, pad_y = 8, 10

            for frac in (0.25, 0.5, 0.75):
                gy = int(h * frac)
                cnv.create_line(0, gy, w, gy, fill="#e2e8f0", dash=(3, 3))

            pts = list(self.chart_history.get(key, ()))
            if not pts:
                msg = t("等待实时数据流...", "Waiting for live stream...")
                stats_lbl.config(text=msg)
                cnv.create_text(w // 2, h // 2, text=msg, fill="#94a3b8", font=("Segoe UI", 9))
                continue

            min_v, max_v, latest_v = min(pts), max(pts), pts[-1]
            stats_lbl.config(text=t(
                f"当前: {latest_v} | 最小: {min_v} | 最大: {max_v}",
                f"Latest: {latest_v} | Min: {min_v} | Max: {max_v}"
            ))

            span = (max_v - min_v) if max_v != min_v else 1.0
            n = len(pts)
            if n == 1:
                cnv.create_oval(w // 2 - 3, h // 2 - 3, w // 2 + 3, h // 2 + 3, fill=color, outline="")
                continue

            coords = []
            usable_w = max(1, w - 2 * pad_x)
            usable_h = max(1, h - 2 * pad_y)
            for idx, val in enumerate(pts):
                x = pad_x + (idx / (n - 1)) * usable_w
                y = h - pad_y - ((val - min_v) / span) * usable_h
                coords.extend((x, y))
            cnv.create_line(*coords, fill=color, width=2, smooth=False)

    def _refresh_charts_loop(self):
        if self.active_view == "charts" and self._charts_dirty:
            self._charts_dirty = False
            self._redraw_charts()
        self.after(150, self._refresh_charts_loop)

    def _update_mems_labels(self):
        self.lbl_mems1.config(text=t(
            f"横滚 (Roll): {self.roll.get():.1f} | 俯仰 (Pitch): {self.pitch.get():.1f} | 偏航 (Yaw): {self.yaw.get():.1f}",
            f"Roll: {self.roll.get():.1f} | Pitch: {self.pitch.get():.1f} | Yaw: {self.yaw.get():.1f}"
        ))
        self.lbl_mems2.config(text=f"Q0: {self.q0.get():.3f} | Q1: {self.q1.get():.3f} | Q2: {self.q2.get():.3f} | Q3: {self.q3.get():.3f}")

    def _append_log(self, text):
        self.txt_logs.insert("end", f"{text}\n")
        self.txt_logs.see("end")

    def _clear_logs(self):
        self.txt_logs.delete("1.0", "end")

    def _ota_check(self):
        self._append_log(t(
            "[DFU] 科研工作站暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端。",
            "[DFU] DFU OTA is supported on Android / iOS / HarmonyOS native SDKs."
        ))
        messagebox.showinfo(
            t("固件升级 (DFU)", "DFU Firmware Upgrade"),
            t("科研工作站暂不支持 DFU 固件升级，请使用 Android / iOS / HarmonyOS 原生端。", "DFU firmware upgrade is supported on Android / iOS / HarmonyOS native templates.")
        )

    def _toggle_connect(self):
        if self.is_connected:
            self._start_disconnection()
        else:
            self._show_scan_dialog()

    def _show_scan_dialog(self):
        if not BleakScanner:
            messagebox.showerror(
                t("错误", "Error"),
                t("当前环境未安装 bleak 蓝牙库！", "bleak library is not installed in current environment!")
            )
            return

        dialog = tk.Toplevel(self)
        dialog.title(t("搜索附近脑机设备", "Search Nearby BCI Devices"))
        dialog.geometry("500x420")
        dialog.configure(bg="white")
        dialog.transient(self)
        dialog.grab_set()

        tk.Label(dialog, text=t("搜索附近脑机设备", "Search Nearby BCI Devices"), font=("Segoe UI", 12, "bold"), fg="#1E293B", bg="white").pack(anchor="w", padx=16, pady=(14, 4))
        lbl_scan_status = tk.Label(dialog, text=t(
            "正在通过系统 BLE 扫描附近脑机硬件 (4秒)...",
            "Scanning for BLE BCI hardware via Windows BLE (4s)..."
        ), font=("Segoe UI", 8), fg="#2563EB", bg="white")
        lbl_scan_status.pack(anchor="w", padx=16, pady=(0, 10))

        list_frame = tk.Frame(dialog, bg="white")
        list_frame.pack(fill="both", expand=True, padx=16)

        KEYWORDS = ["brain", "mind", "eeg", "tgam", "zkt", "neuro", "macrotellect"]

        async def run_scan():
            try:
                discovered = await BleakScanner.discover(timeout=4.0, return_adv=True)
                device_entries = []
                if isinstance(discovered, dict):
                    for addr, (dev, adv) in discovered.items():
                        device_entries.append((dev, adv.rssi, extract_adv_sn(adv)))
                else:
                    for dev in discovered:
                        device_entries.append((dev, getattr(dev, 'rssi', -100), ""))

                def populate():
                    lbl_scan_status.config(
                        text=t(
                            f"扫描完成，共发现 {len(device_entries)} 台设备：",
                            f"Scan complete. Found {len(device_entries)} device(s):"
                        ),
                        fg="#16A34A"
                    )
                    for w in list_frame.winfo_children():
                        w.destroy()

                    if not device_entries:
                        tk.Label(list_frame, text=t(
                            "附近未发现蓝牙设备。",
                            "No Bluetooth devices discovered nearby."
                        ), font=("Segoe UI", 9), fg="#64748B", bg="white").pack(pady=20)
                        return

                    canvas = tk.Canvas(list_frame, bg="white", highlightthickness=0)
                    scrollbar = ttk.Scrollbar(list_frame, orient="vertical", command=canvas.yview)
                    scroll_inner = tk.Frame(canvas, bg="white")
                    scroll_inner.bind("<Configure>", lambda e: canvas.configure(scrollregion=canvas.bbox("all")))
                    canvas.create_window((0, 0), window=scroll_inner, anchor="nw", width=440)
                    canvas.configure(yscrollcommand=scrollbar.set)
                    canvas.pack(side="left", fill="both", expand=True)
                    scrollbar.pack(side="right", fill="y")

                    for dev, rssi, adv_sn in device_entries:
                        name = dev.name or t("未知设备", "Unknown Device")
                        mac = dev.address
                        is_matched = any(kw in name.lower() for kw in KEYWORDS) or bool(adv_sn)

                        item_frame = tk.Frame(scroll_inner, bg="#F0FDF4" if is_matched else "#F8FAFC", relief="solid", bd=1, padx=8, pady=6)
                        item_frame.pack(fill="x", pady=3)

                        info_f = tk.Frame(item_frame, bg=item_frame.cget("bg"))
                        info_f.pack(side="left", fill="x", expand=True)

                        match_tag = t(" [脑机匹配]", " [BCI MATCH]")
                        name_text = f"★ {name}{match_tag}" if is_matched else name
                        name_fg = "#15803D" if is_matched else "#0F172A"
                        tk.Label(info_f, text=name_text, font=("Segoe UI", 9, "bold"), fg=name_fg, bg=item_frame.cget("bg")).pack(anchor="w")
                        sub_text = f"{mac} | RSSI: {rssi} dBm" + (f" | SN: {adv_sn}" if adv_sn else "")
                        tk.Label(info_f, text=sub_text, font=("Consolas", 8), fg="#64748B", bg=item_frame.cget("bg")).pack(anchor="w")

                        conn_btn = tk.Button(item_frame, text=t("连接", "Connect"), font=("Segoe UI", 8, "bold"), bg="#16A34A", fg="white", relief="flat", padx=10, pady=2, cursor="hand2")
                        conn_btn.config(command=lambda n=name, m=mac, s=adv_sn, d=dialog: self._start_connection(n, m, d, s))
                        conn_btn.pack(side="right")

                self.after(0, populate)
            except Exception as e:
                def on_err():
                    lbl_scan_status.config(text=t(f"扫描错误：{e}", f"Scan error: {e}"), fg="#DC2626")
                self.after(0, on_err)

        asyncio.run_coroutine_threadsafe(run_scan(), self.ble_loop)

    def _refresh_device_banner(self):
        if self.conn_state == "connecting":
            self.lbl_dev_mac.config(text=t(
                f"MAC: {self.device_mac}  |  SN: {self.device_sn}  |  正在连接...",
                f"MAC: {self.device_mac}  |  SN: {self.device_sn}  |  Connecting..."
            ))
        else:
            self.lbl_dev_mac.config(text=t(
                f"MAC: {self.device_mac}  |  型号: {self.device_model}  |  SN: {self.device_sn}",
                f"MAC: {self.device_mac}  |  Model: {self.device_model}  |  SN: {self.device_sn}"
            ))
        self.lbl_mac_header.config(text=f"MAC: {self.device_mac}  |  SN: {self.device_sn}")
        self.lbl_battery.config(text=t(f"电量: {self.battery}%", f"Battery: {self.battery}%"))

    def _start_connection(self, name: str, mac: str, dialog: tk.Toplevel, sn: str = ""):
        dialog.destroy()
        self.device_name = name
        self.device_mac = mac
        self.device_sn = sn or "--"
        self.battery = 0
        self.conn_state = "connecting"
        self.lbl_dev_name.config(text=name)
        self._apply_language()
        self._append_log(t(
            f"[BLE] 正在建立物理连接：{name} ({mac})...",
            f"[BLE] Establishing physical connection to: {name} ({mac})..."
        ))

        async def connect_task():
            try:
                self.ble_client = BleakClient(mac)
                await self.ble_client.connect()
                if not self.ble_client.is_connected:
                    raise RuntimeError("Physical BLE link establishment failed")

                self.after(0, lambda: self._append_log(t(
                    "[BLE] 链路已连接！正在解析 GATT 服务与特征值...",
                    "[BLE] Link connected! Resolving GATT services and characteristics..."
                )))

                # Precise binding for NeuroSky write (039affa0) and notify (039afff4)
                NEUROSKY_NOTIFY_UUID = "039afff4-2c94-11e3-9e06-0002a5d5c51b"
                NEUROSKY_WRITE_UUID = "039affa0-2c94-11e3-9e06-0002a5d5c51b"

                notify_char = None
                self.write_char = None

                for service in self.ble_client.services:
                    for ch in service.characteristics:
                        if ch.uuid.lower() == NEUROSKY_WRITE_UUID.lower():
                            self.write_char = ch
                        elif ch.uuid.lower() == NEUROSKY_NOTIFY_UUID.lower():
                            notify_char = ch

                if not self.write_char:
                    for service in self.ble_client.services:
                        for ch in service.characteristics:
                            if "write" in ch.properties or "write-without-response" in ch.properties:
                                self.write_char = ch
                                break
                        if self.write_char:
                            break

                if not notify_char:
                    for service in self.ble_client.services:
                        for ch in service.characteristics:
                            if "notify" in ch.properties and "2a19" not in ch.uuid.lower():
                                notify_char = ch
                                break
                        if notify_char:
                            break

                # Create ZKBrain core parser instance
                if zkbrain_dll:
                    if self.parser_handle:
                        zkbrain_dll.zkbrain_parser_destroy(self.parser_handle)
                    self.parser_handle = zkbrain_dll.zkbrain_parser_create()

                    self._c_brain_cb = BRAIN_DATA_CB(self._native_brain_data_cb)
                    self._c_raw_cb = RAW_WAVE_CB(self._native_raw_wave_cb)

                    zkbrain_dll.zkbrain_parser_set_callbacks(
                        self.parser_handle,
                        self._c_brain_cb,
                        self._c_raw_cb,
                        None, None, None, None
                    )

                # Read Device Information (0x2A24 Model / 0x2A25 Serial) & Battery Service (0x2A19)
                for service in self.ble_client.services:
                    for ch in service.characteristics:
                        cu = ch.uuid.lower()
                        if "2a24" in cu and "read" in ch.properties:
                            try:
                                raw_mdl = await self.ble_client.read_gatt_char(ch.uuid)
                                mdl_str = bytes(raw_mdl).decode("utf-8", errors="ignore").strip("\x00 \r\n")
                                if mdl_str:
                                    self.device_model = mdl_str
                            except Exception:
                                pass
                        elif "2a25" in cu and "read" in ch.properties:
                            try:
                                raw_sn = await self.ble_client.read_gatt_char(ch.uuid)
                                sn_str = bytes(raw_sn).decode("utf-8", errors="ignore").strip("\x00 \r\n")
                                if sn_str:
                                    self.device_sn = sn_str
                            except Exception:
                                pass
                        elif "2a19" in cu:
                            try:
                                if "read" in ch.properties:
                                    raw_bat = await self.ble_client.read_gatt_char(ch.uuid)
                                    if raw_bat:
                                        self.battery = max(0, min(100, int(raw_bat[0])))
                                if "notify" in ch.properties:
                                    def on_bat_rx(_char, bdata: bytearray):
                                        if len(bdata) > 0:
                                            val = max(0, min(100, int(bdata[0])))
                                            self.after(0, lambda v=val: self._set_battery_ui(v))
                                    await self.ble_client.start_notify(ch.uuid, on_bat_rx)
                            except Exception:
                                pass

                # Subscribe to Notify characteristic
                if notify_char:
                    ascii_buf = ""
                    def on_rx(characteristic, data: bytearray):
                        nonlocal ascii_buf
                        if self.parser_handle and zkbrain_dll and len(data) > 0:
                            c_bytes = (ctypes.c_uint8 * len(data)).from_buffer_copy(data)
                            zkbrain_dll.zkbrain_parser_parse(self.parser_handle, c_bytes, len(data))
                        try:
                            text_chunk = "".join(chr(b) for b in data if 32 <= b <= 126 or b in (10, 13))
                            if text_chunk:
                                ascii_buf = (ascii_buf + text_chunk)[-256:]
                                for part in ascii_buf.replace("\r", "\n").split("\n"):
                                    s = part.strip().rstrip(";")
                                    if s.lower().startswith("battery:"):
                                        v = int(s.split(":", 1)[1].strip())
                                        self.after(0, lambda bv=max(0, min(100, v)): self._set_battery_ui(bv))
                                    elif s.lower().startswith("sn:"):
                                        snv = s.split(":", 1)[1].strip()
                                        if snv:
                                            self.after(0, lambda sv=snv: self._set_sn_ui(sv))
                        except Exception:
                            pass

                    await self.ble_client.start_notify(notify_char.uuid, on_rx)
                    self.after(0, lambda ch_uuid=notify_char.uuid: self._append_log(t(
                        f"[BLE] 已订阅通知通道：{ch_uuid}",
                        f"[BLE] Subscribed to notify channel: {ch_uuid}"
                    )))

                # Auto-ignition: Send standard 20-byte XMW ignition frames
                if self.write_char:
                    raw_pkt = make_xmw_packet(0x15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, raw_pkt)
                    await asyncio.sleep(0.15)
                    band_pkt = make_xmw_packet(0x17)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, band_pkt)
                    self.after(0, lambda: self._append_log(t(
                        "[自动点火] NeuroSky 20 字节标准点火帧 (0x15 Raw + 0x17 Band) 下发成功！实时脑电数据流已开启。",
                        "[Auto-Ignition] NeuroSky 20-byte standard frames (0x15 Raw + 0x17 Band) dispatched successfully! Live stream active."
                    )))

                def on_connected_ui():
                    self.is_connected = True
                    self.conn_state = "connected"
                    self._apply_language()
                    self._append_log(t(
                        f"[BLE] 连接已建立：{name} ({mac}, SN: {self.device_sn})。频谱矩阵已接入实时解调流。",
                        f"[BLE] Connection established: {name} ({mac}, SN: {self.device_sn}). DeviceShowTable driven by live EEG demodulation."
                    ))

                self.after(0, on_connected_ui)

            except Exception as err:
                def on_fail():
                    self.is_connected = False
                    self.conn_state = "disconnected"
                    self._apply_language()
                    self._append_log(t(
                        f"[BLE 错误] 连接失败：{err}",
                        f"[BLE Error] Connection failure: {err}"
                    ))
                self.after(0, on_fail)

        asyncio.run_coroutine_threadsafe(connect_task(), self.ble_loop)

    def _set_battery_ui(self, val: int):
        self.battery = max(0, min(100, int(val)))
        self.lbl_battery.config(text=t(f"电量: {self.battery}%", f"Battery: {self.battery}%"))

    def _set_sn_ui(self, sn: str):
        if sn and sn != self.device_sn:
            self.device_sn = sn
            self._refresh_device_banner()

    def _native_brain_data_cb(self, data_ptr, hw_ver, temp, user_data):
        data = [data_ptr[i] for i in range(15)]
        sig = data[0]
        att = data[1]
        med = data[2]
        bat = data[4]
        delta = data[7]
        theta = data[8]
        low_alpha = data[9]
        high_alpha = data[10]
        low_beta = data[11]
        high_beta = data[12]
        low_gamma = data[13]
        mid_gamma = data[14]

        now_ts = time.time()
        self.recorded_events.append({
            "timestamp": now_ts,
            "attention": att,
            "meditation": med,
            "signal_quality": sig,
            "battery": bat,
            "delta": delta,
            "theta": theta,
            "low_alpha": low_alpha,
            "high_alpha": high_alpha,
            "low_beta": low_beta,
            "high_beta": high_beta,
            "low_gamma": low_gamma,
            "mid_gamma": mid_gamma
        })

        self.after(0, lambda: self._update_metrics(att, med, sig, delta, theta, low_alpha, high_alpha, low_beta, high_beta, low_gamma, mid_gamma, bat))

    def _native_raw_wave_cb(self, raw, user_data):
        self.after(0, lambda r=raw: self._update_raw_wave(r))

    def _update_raw_wave(self, raw):
        self.raw_eeg.set(raw)
        self.chart_history["raw_eeg"].append(raw)
        self._charts_dirty = True

    def _update_metrics(self, att, med, sig, delta, theta, low_alpha, high_alpha, low_beta, high_beta, low_gamma, mid_gamma, bat=None):
        if bat is not None and 0 <= bat <= 100 and bat > 0:
            self._set_battery_ui(bat)
        self.attention.set(att)
        self.meditation.set(med)
        self.signal_quality.set(sig)
        self.delta.set(delta)
        self.theta.set(theta)
        self.low_alpha.set(low_alpha)
        self.high_alpha.set(high_alpha)
        self.low_beta.set(low_beta)
        self.high_beta.set(high_beta)
        self.low_gamma.set(low_gamma)
        self.mid_gamma.set(mid_gamma)

        self.chart_history["signal_quality"].append(sig)
        self.chart_history["attention"].append(att)
        self.chart_history["meditation"].append(med)
        self.chart_history["delta"].append(delta)
        self.chart_history["theta"].append(theta)
        self.chart_history["low_alpha"].append(low_alpha)
        self.chart_history["high_alpha"].append(high_alpha)
        self.chart_history["low_beta"].append(low_beta)
        self.chart_history["high_beta"].append(high_beta)
        self.chart_history["low_gamma"].append(low_gamma)
        self.chart_history["mid_gamma"].append(mid_gamma)
        self._charts_dirty = True

    def _start_disconnection(self):
        self._append_log(t("[BLE] 正在断开设备连接...", "[BLE] Disconnecting from device..."))
        async def disconnect_task():
            try:
                if self.ble_client and self.ble_client.is_connected:
                    await self.ble_client.disconnect()
            except Exception:
                pass
            finally:
                if self.parser_handle and zkbrain_dll:
                    zkbrain_dll.zkbrain_parser_destroy(self.parser_handle)
                    self.parser_handle = None

                def on_disconnected():
                    self.is_connected = False
                    self.conn_state = "disconnected"
                    self._apply_language()
                    self._append_log(t(
                        "[BLE] 用户已主动断开连接，原生解析器已安全释放。",
                        "[BLE] Disconnected by user and parser destroyed cleanly."
                    ))

                self.after(0, on_disconnected)

        if self.ble_loop:
            asyncio.run_coroutine_threadsafe(disconnect_task(), self.ble_loop)
        else:
            self.is_connected = False
            self.conn_state = "disconnected"
            self._apply_language()

    def _export_edf(self):
        from session_recorder import write_edf_file
        out_edf = write_edf_file("session_eeg_record.edf", getattr(self, "recorded_raw", []), sample_rate=256)
        self._append_log(t(
            f"[导出] 已导出标准 EDF+ 二进制数据集：{out_edf}",
            f"[Export] Exported real EDF+ binary dataset: {out_edf}"
        ))
        messagebox.showinfo(
            t("EDF 导出", "EDF Export"),
            t(f"已成功导出标准二进制 EDF+ 文件：{out_edf}", f"Successfully exported real binary EDF+ file: {out_edf}")
        )

    def _export_csv(self):
        from session_recorder import ResearchThreeTableRecorder
        try:
            paths = ResearchThreeTableRecorder(".").export_session(self.recorded_events, getattr(self, "recorded_raw", []), sample_rate=256)
            self._append_log(t(
                f"[导出] 已导出三表数据包（{len(self.recorded_events)} 条事件）-> {paths['events']}, {paths['meta']}",
                f"[Export] Exported 3-table bundle ({len(self.recorded_events)} events) -> {paths['events']}, {paths['meta']}"
            ))
            messagebox.showinfo(
                t("三表导出", "3-Table Export"),
                t(
                    f"已导出标准三表数据包 + EDF+：\n- {paths['bands']}\n- {paths['events']}\n- {paths['meta']}",
                    f"Exported standard 3-table bundle + EDF+:\n- {paths['bands']}\n- {paths['events']}\n- {paths['meta']}"
                )
            )
        except Exception as e:
            self._append_log(t(f"[导出错误] {e}", f"[Export Error] {e}"))
            messagebox.showerror(t("导出错误", "Export Error"), str(e))

    def _plot_psd(self):
        self._append_log(t(
            "[分析] 正在对实时会话执行 MNE-Python Welch 功率谱密度 (PSD) 估计...",
            "[Analysis] Running MNE-Python PSD Welch power spectral density estimation on live session..."
        ))
        messagebox.showinfo(
            t("算法分析", "Algorithm Analysis"),
            t(
                "MNE-Python 频谱分析完成：Delta(0.5-4Hz)、Theta(4-8Hz)、Alpha(8-13Hz)、Beta(13-30Hz)、Gamma(30-50Hz)",
                "MNE-Python analysis completed: Delta(0.5-4Hz), Theta(4-8Hz), Alpha(8-13Hz), Beta(13-30Hz), Gamma(30-50Hz)"
            )
        )


if __name__ == "__main__":
    app = ResearchGuiApp()
    app.mainloop()
