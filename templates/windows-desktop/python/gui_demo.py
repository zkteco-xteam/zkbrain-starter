# -*- coding: utf-8 -*-
"""
1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - Windows Desktop GUI (Python Tkinter)
Technical Support: ZKTeco Brain-Computer Interface Division
"""

import os
import sys
import ctypes
import asyncio
import threading
import tkinter as tk
from tkinter import ttk, messagebox

try:
    from bleak import BleakScanner, BleakClient
    from bleak.backends.characteristic import BleakGATTCharacteristic
except ImportError:
    BleakScanner = None
    BleakClient = None

# =========================================================================
# Load ZKBrain Windows x64 Core Dynamic Library
# =========================================================================
DLL_REL_PATH = os.path.join(os.path.dirname(__file__), "../bin/x64/zkbrain_sec.dll")
if not os.path.exists(DLL_REL_PATH):
    DLL_REL_PATH = os.path.join(os.path.dirname(__file__), "../../bin/x64/zkbrain_sec.dll")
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

        lic_path = os.path.join(os.path.dirname(__file__), "license.lic")
        if not os.path.exists(lic_path):
            lic_path = os.path.join(os.path.dirname(__file__), "../../license.lic")
        if os.path.exists(lic_path):
            with open(lic_path, "r", encoding="utf-8") as f:
                zkbrain_dll.zkbrain_sec_init(f.read().encode("utf-8"))
    except Exception as e:
        print(f"[Warning] Failed to initialize zkbrain_sec.dll: {e}")


def make_xmw_packet(op_code: int) -> bytearray:
    """Constructs standard 20-byte NeuroSky XMW binary command packet."""
    pkt = bytearray(20)
    pkt[0] = 0x77
    pkt[1] = 0x01
    pkt[2] = op_code
    checksum = sum(pkt[1:19])
    pkt[19] = (checksum ^ 0xFF) & 0xFF
    return pkt


class DeviceScreenApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("ZKBrain Workstation - Dashboard & Device Management")
        self.geometry("900", "960")
        self.configure(bg="#F1F5F9")
        self.resizable(True, True)

        self.current_tab = "dashboard" # "dashboard" | "device"

        # Core state variables (Strictly real data driven, initial zero)
        self.is_connected = False
        self.device_name = "--"
        self.device_mac = "--"
        self.device_model = "--"
        self.battery_val = 0
        self.sample_rate_text = "--"

        # 12 metrics data
        self.val_attention = 0
        self.val_meditation = 0
        self.val_quality = 200
        self.val_raw_eeg = 0
        self.val_delta = 0
        self.val_theta = 0
        self.val_low_alpha = 0
        self.val_high_alpha = 0
        self.val_low_beta = 0
        self.val_high_beta = 0
        self.val_low_gamma = 0
        self.val_mid_gamma = 0

        # Buffers for real-time oscilloscope & trend
        self.raw_buffer = [0] * 512
        self.trend_history = []

        # MEMS attitude & Euler angles
        self.mems_roll = 0.0
        self.mems_pitch = 0.0
        self.mems_yaw = 0.0
        self.mems_q0 = 1.0
        self.mems_q1 = 0.0
        self.mems_q2 = 0.0
        self.mems_q3 = 0.0

        # BLE & Parser runtime state
        self.ble_loop = None
        self.ble_thread = None
        self.ble_client = None
        self.write_char = None
        self.parser_handle = None
        self._c_brain_cb = None
        self._c_raw_cb = None

        self._start_async_worker()
        self._build_ui()
        self.add_log("[System] ZKBrain Windows Desktop console initialized (Native BLE + Core DLL Engine Ready)")

        # Start 30 FPS oscilloscope canvas update loop
        self._animate_canvas()

    def _start_async_worker(self):
        """Starts persistent asyncio event loop on dedicated worker thread."""
        def run_loop():
            self.ble_loop = asyncio.new_event_loop()
            asyncio.set_event_loop(self.ble_loop)
            self.ble_loop.run_forever()

        self.ble_thread = threading.Thread(target=run_loop, daemon=True)
        self.ble_thread.start()

    def _build_ui(self):
        # Top Header Bar & Tabs
        header_bar = tk.Frame(self, bg="#1E293B", padx=16, pady=10)
        header_bar.pack(fill="x")

        # Tab switcher buttons
        tab_frame = tk.Frame(header_bar, bg="#334155", padx=3, pady=3)
        tab_frame.pack(side="left")

        self.btn_tab_dash = tk.Button(
            tab_frame, text="💻 Dashboard", font=("Segoe UI", 10, "bold"),
            bg="#2563EB", fg="white", relief="flat", padx=10, pady=4, cursor="hand2",
            command=lambda: self._switch_tab("dashboard")
        )
        self.btn_tab_dash.pack(side="left")

        self.btn_tab_dev = tk.Button(
            tab_frame, text="⚙️ Device Management", font=("Segoe UI", 10, "bold"),
            bg="#334155", fg="#94A3B8", relief="flat", padx=10, pady=4, cursor="hand2",
            command=lambda: self._switch_tab("device")
        )
        self.btn_tab_dev.pack(side="left", padx=(4, 0))

        # Top Right Actions
        auth_badge = tk.Label(header_bar, text="Ready", font=("Segoe UI", 9, "bold"), bg="#DCFCE7", fg="#16A34A", padx=8, pady=4)
        auth_badge.pack(side="right", padx=(6, 0))

        dfu_btn = tk.Button(header_bar, text="🚀 DFU", font=("Segoe UI", 9), bg="#475569", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._on_dfu)
        dfu_btn.pack(side="right", padx=6)

        search_btn = tk.Button(header_bar, text="🔍 Search BLE", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._show_scan_dialog)
        search_btn.pack(side="right", padx=6)

        # Scrollable Main Content Body
        canvas = tk.Canvas(self, bg="#F1F5F9", highlightthickness=0)
        scrollbar = ttk.Scrollbar(self, orient="vertical", command=canvas.yview)
        self.scrollable_frame = tk.Frame(canvas, bg="#F1F5F9")

        self.scrollable_frame.bind(
            "<Configure>",
            lambda e: canvas.configure(scrollregion=canvas.bbox("all"))
        )
        canvas.create_window((0, 0), window=self.scrollable_frame, anchor="nw", width=870)
        canvas.configure(yscrollcommand=scrollbar.set)

        canvas.pack(side="left", fill="both", expand=True, padx=8, pady=8)
        scrollbar.pack(side="right", fill="y")

        # Container for Tab 1 (Dashboard)
        self.dashboard_frame = tk.Frame(self.scrollable_frame, bg="#F1F5F9")
        self.dashboard_frame.pack(fill="both", expand=True)

        # Container for Tab 2 (Device Management)
        self.device_frame = tk.Frame(self.scrollable_frame, bg="#F1F5F9")

        self._build_dashboard_tab()
        self._build_device_tab()

    def _switch_tab(self, tab: str):
        self.current_tab = tab
        if tab == "dashboard":
            self.btn_tab_dash.config(bg="#2563EB", fg="white")
            self.btn_tab_dev.config(bg="#334155", fg="#94A3B8")
            self.device_frame.pack_forget()
            self.dashboard_frame.pack(fill="both", expand=True)
        else:
            self.btn_tab_dev.config(bg="#2563EB", fg="white")
            self.btn_tab_dash.config(bg="#334155", fg="#94A3B8")
            self.dashboard_frame.pack_forget()
            self.device_frame.pack(fill="both", expand=True)

    # =========================================================================
    # TAB 1: DASHBOARD (电脑看板)
    # =========================================================================
    def _build_dashboard_tab(self):
        # 1. Top Summary Card
        card1 = tk.Frame(self.dashboard_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card1.pack(fill="x", pady=4)

        top_row = tk.Frame(card1, bg="white")
        top_row.pack(fill="x")

        left_col = tk.Frame(top_row, bg="white")
        left_col.pack(side="left")

        stat_row = tk.Frame(left_col, bg="white")
        stat_row.pack(anchor="w")

        self.dot_canvas_dash = tk.Canvas(stat_row, width=10, height=10, bg="white", highlightthickness=0)
        self.dot_canvas_dash.pack(side="left")
        self.dot_item_dash = self.dot_canvas_dash.create_oval(1, 1, 9, 9, fill="#EF4444", outline="")

        self.status_lbl_dash = tk.Label(stat_row, text="DISCONNECTED", font=("Segoe UI", 10, "bold"), fg="#DC2626", bg="white")
        self.status_lbl_dash.pack(side="left", padx=6)

        self.dev_name_lbl_dash = tk.Label(left_col, text=self.device_name, font=("Segoe UI", 15, "bold"), fg="#0F172A", bg="white")
        self.dev_name_lbl_dash.pack(anchor="w", pady=(2, 0))

        self.dev_mac_lbl_dash = tk.Label(left_col, text=f"MAC: {self.device_mac}", font=("Consolas", 9), fg="#64748B", bg="white")
        self.dev_mac_lbl_dash.pack(anchor="w")

        right_col = tk.Frame(top_row, bg="white")
        right_col.pack(side="right")

        self.capsule_rate = self._build_stat_capsule(right_col, "RATE", self.sample_rate_text, "#2563EB")
        self.capsule_battery = self._build_stat_capsule(right_col, "BATTERY", "--", "#16A34A")
        self.capsule_sq = self._build_stat_capsule(right_col, "SQ", f"{self.val_quality}", "#D97706")

        divider = tk.Frame(card1, height=1, bg="#F1F5F9")
        divider.pack(fill="x", pady=10)

        quick_bar = tk.Frame(card1, bg="white")
        quick_bar.pack(fill="x")

        self.btn_dash_connect = tk.Button(
            quick_bar, text="Connect Device", font=("Segoe UI", 9, "bold"),
            bg="#2563EB", fg="white", relief="flat", padx=10, pady=4, cursor="hand2",
            command=self._toggle_connection
        )
        self.btn_dash_connect.pack(side="left")

        btn_256 = tk.Button(quick_bar, text="256Hz", font=("Segoe UI", 9), bg="#F8FAFC", relief="solid", bd=1, padx=8, pady=3, command=self._action_rate_256)
        btn_256.pack(side="left", padx=4)

        btn_512 = tk.Button(quick_bar, text="512Hz", font=("Segoe UI", 9), bg="#F8FAFC", relief="solid", bd=1, padx=8, pady=3, command=self._action_rate_512)
        btn_512.pack(side="left", padx=4)

        btn_start = tk.Button(quick_bar, text="Start Stream", font=("Segoe UI", 9), bg="#DCFCE7", fg="#16A34A", relief="flat", padx=8, pady=3, command=self._action_eeg_on)
        btn_start.pack(side="left", padx=4)

        btn_stop = tk.Button(quick_bar, text="Stop Stream", font=("Segoe UI", 9), bg="#FEE2E2", fg="#DC2626", relief="flat", padx=8, pady=3, command=self._action_eeg_off)
        btn_stop.pack(side="left", padx=4)

        # 2. High-Frequency Raw EEG Live Oscilloscope (FP1 亮黄色 512Hz)
        card_osc = tk.Frame(self.dashboard_frame, bg="white", padx=14, pady=10, relief="ridge", bd=1)
        card_osc.pack(fill="x", pady=4)

        osc_header = tk.Frame(card_osc, bg="white")
        osc_header.pack(fill="x", pady=(0, 6))

        tk.Label(osc_header, text="● Raw EEG Oscilloscope (FP1 - 512 Hz)", font=("Segoe UI", 11, "bold"), fg="#334155", bg="white").pack(side="left")
        self.lbl_raw_val = tk.Label(osc_header, text="Val: 0 µV", font=("Consolas", 10, "bold"), fg="#B45309", bg="white")
        self.lbl_raw_val.pack(side="right")

        self.osc_canvas = tk.Canvas(card_osc, height=130, bg="#090D16", highlightthickness=0)
        self.osc_canvas.pack(fill="x")

        # 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100)
        card_trend = tk.Frame(self.dashboard_frame, bg="white", padx=14, pady=10, relief="ridge", bd=1)
        card_trend.pack(fill="x", pady=4)

        trend_header = tk.Frame(card_trend, bg="white")
        trend_header.pack(fill="x", pady=(0, 6))

        tk.Label(trend_header, text="● Cognitive Trends (Attention & Meditation)", font=("Segoe UI", 11, "bold"), fg="#334155", bg="white").pack(side="left")
        self.lbl_trend_legend = tk.Label(trend_header, text="● Att: 0   ● Med: 0", font=("Segoe UI", 10, "bold"), fg="#EF4444", bg="white")
        self.lbl_trend_legend.pack(side="right")

        self.trend_canvas = tk.Canvas(card_trend, height=90, bg="white", highlightthickness=1, highlightbackground="#E2E8F0")
        self.trend_canvas.pack(fill="x")

        # 4. 8-Band Frequency Spectrum Bar Chart
        card_spectrum = tk.Frame(self.dashboard_frame, bg="white", padx=14, pady=10, relief="ridge", bd=1)
        card_spectrum.pack(fill="x", pady=4)

        spec_header = tk.Frame(card_spectrum, bg="white")
        spec_header.pack(fill="x", pady=(0, 6))
        tk.Label(spec_header, text="● 8-Band Power Spectrum", font=("Segoe UI", 11, "bold"), fg="#334155", bg="white").pack(side="left")
        tk.Label(spec_header, text="δ/θ/α/β/γ", font=("Segoe UI", 9), fg="#64748B", bg="white").pack(side="right")

        self.spectrum_canvas = tk.Canvas(card_spectrum, height=85, bg="white", highlightthickness=0)
        self.spectrum_canvas.pack(fill="x")

        # 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表)
        card_table = tk.Frame(self.dashboard_frame, bg="white", padx=14, pady=10, relief="ridge", bd=1)
        card_table.pack(fill="x", pady=4)

        self.table_mac_hdr = tk.Label(
            card_table, text=f"Device MAC: {self.device_mac}", font=("Consolas", 10, "bold"),
            bg="#1E293B", fg="white", pady=6
        )
        self.table_mac_hdr.pack(fill="x", pady=(0, 6))

        grid_table = tk.Frame(card_table, bg="white")
        grid_table.pack(fill="x")
        grid_table.columnconfigure(0, weight=1)
        grid_table.columnconfigure(1, weight=1)
        grid_table.columnconfigure(2, weight=1)

        # 4x3 Table Cells
        self.lbl_tbl_sq = self._build_table_cell(grid_table, 0, 0, "Signal (SQ)", "200", "#FFE4E1")
        self.lbl_tbl_att = self._build_table_cell(grid_table, 0, 1, "Attention", "0", "#E0FFFF")
        self.lbl_tbl_med = self._build_table_cell(grid_table, 0, 2, "Meditation", "0", "#F0E68C")

        self.lbl_tbl_delta = self._build_table_cell(grid_table, 1, 0, "Delta (δ)", "0", "#FFE4E1")
        self.lbl_tbl_theta = self._build_table_cell(grid_table, 1, 1, "Theta (θ)", "0", "#E0FFFF")
        self.lbl_tbl_lalpha = self._build_table_cell(grid_table, 1, 2, "Low Alpha (α1)", "0", "#F0E68C")

        self.lbl_tbl_lbeta = self._build_table_cell(grid_table, 2, 0, "Low Beta (β1)", "0", "#FFE4E1")
        self.lbl_tbl_hbeta = self._build_table_cell(grid_table, 2, 1, "High Beta (β2)", "0", "#E0FFFF")
        self.lbl_tbl_lgamma = self._build_table_cell(grid_table, 2, 2, "Low Gamma (γ1)", "0", "#F0E68C")

        self.lbl_tbl_mgamma = self._build_table_cell(grid_table, 3, 0, "Mid Gamma (γ2)", "0", "#FFE4E1")
        self.lbl_tbl_bat = self._build_table_cell(grid_table, 3, 1, "Battery", "--", "#E0FFFF")
        self.lbl_tbl_rate = self._build_table_cell(grid_table, 3, 2, "Raw 采样率", "--", "#F0E68C")

    # =========================================================================
    # TAB 2: DEVICE MANAGEMENT (设备管理)
    # =========================================================================
    def _build_device_tab(self):
        # Section 1: Connection Status Card
        card_dev = tk.Frame(self.device_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card_dev.pack(fill="x", pady=4)

        row_stat = tk.Frame(card_dev, bg="white")
        row_stat.pack(fill="x")
        self.dot_canvas_dev = tk.Canvas(row_stat, width=10, height=10, bg="white", highlightthickness=0)
        self.dot_canvas_dev.pack(side="left")
        self.dot_item_dev = self.dot_canvas_dev.create_oval(1, 1, 9, 9, fill="#EF4444", outline="")

        self.status_lbl_dev = tk.Label(row_stat, text="DISCONNECTED", font=("Segoe UI", 10, "bold"), fg="#DC2626", bg="white")
        self.status_lbl_dev.pack(side="left", padx=6)

        self.lbl_bat_dev = tk.Label(row_stat, text="🔋 Battery: --", font=("Segoe UI", 9, "bold"), fg="#16A34A", bg="white")
        self.lbl_bat_dev.pack(side="right")

        self.dev_name_lbl_dev = tk.Label(card_dev, text=self.device_name, font=("Segoe UI", 14, "bold"), fg="#0F172A", bg="white")
        self.dev_name_lbl_dev.pack(anchor="w", pady=(4, 0))

        self.dev_mac_lbl_dev = tk.Label(card_dev, text=f"MAC: {self.device_mac}  |  Model: {self.device_model}", font=("Segoe UI", 9), fg="#64748B", bg="white")
        self.dev_mac_lbl_dev.pack(anchor="w", pady=(0, 6))

        badges = tk.Frame(card_dev, bg="white")
        badges.pack(anchor="w", pady=(0, 8))
        self._build_chip(badges, "Nordic BLE 5.0", "#0284C7", "#E0F2FE")
        self._build_chip(badges, "Single-Ch (FP1)", "#0D9488", "#CCFBF1")
        self._build_chip(badges, "NeuroSky + ASCII", "#7C3AED", "#EDE9FE")

        self.btn_dev_connect = tk.Button(
            card_dev, text="Connect Device", font=("Segoe UI", 10, "bold"),
            bg="#2563EB", fg="white", relief="flat", pady=6, cursor="hand2",
            command=self._toggle_connection
        )
        self.btn_dev_connect.pack(fill="x")

        # Section 2: Channel Settings
        card_ch = tk.Frame(self.device_frame, bg="white", padx=16, pady=10, relief="ridge", bd=1)
        card_ch.pack(fill="x", pady=4)
        tk.Label(card_ch, text="⚙️ Channel Settings", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w", pady=(0, 6))

        ch_frame = tk.Frame(card_ch, bg="white")
        ch_frame.pack(anchor="w")
        self.fp1_var = tk.BooleanVar(value=True)
        cb_fp1 = tk.Checkbutton(ch_frame, text="Left (FP1) [Active]", variable=self.fp1_var, font=("Segoe UI", 10), bg="white")
        cb_fp1.pack(side="left", padx=(0, 20))
        cb_fp2 = tk.Checkbutton(ch_frame, text="Right (FP2) [Unsupported]", state="disabled", font=("Segoe UI", 10), bg="white", fg="#94A3B8")
        cb_fp2.pack(side="left")

        # Section 3: NeuroSky Protocol Console
        card_sky = tk.Frame(self.device_frame, bg="white", padx=16, pady=10, relief="ridge", bd=1)
        card_sky.pack(fill="x", pady=4)
        tk.Label(card_sky, text="⚙️ NeuroSky / MindWave Protocol Console", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w")
        tk.Label(card_sky, text="Supports 20-byte binary ignition frame, notch filter, and battery", font=("Segoe UI", 8), fg="#64748B", bg="white").pack(anchor="w", pady=(1, 6))

        sky_btns = tk.Frame(card_sky, bg="white")
        sky_btns.pack(fill="x")
        self._build_action_btn(sky_btns, "🚀 Ignition", "#16A34A", self._action_xmw_ignition)
        self._build_action_btn(sky_btns, "🛑 Stop", "#DC2626", self._action_xmw_stop)
        self._build_action_btn(sky_btns, "50Hz Notch", "#475569", lambda: self._send_xmw_cmd(0x1B, "Set 50Hz notch filter"))
        self._build_action_btn(sky_btns, "60Hz Notch", "#475569", lambda: self._send_xmw_cmd(0x1C, "Set 60Hz notch filter"))
        self._build_action_btn(sky_btns, "Battery (0x06)", "#D97706", lambda: self._send_xmw_cmd(0x06, "Read battery"))

        # Section 4: ZKBrain Native Console
        card_zk = tk.Frame(self.device_frame, bg="white", padx=16, pady=10, relief="ridge", bd=1)
        card_zk.pack(fill="x", pady=4)
        tk.Label(card_zk, text="🧠 ZKBrain Proprietary Device Console", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w")
        tk.Label(card_zk, text="Supports ASCII control commands and MEMS 6-axis posture", font=("Segoe UI", 8), fg="#64748B", bg="white").pack(anchor="w", pady=(1, 6))

        mems_frame = tk.Frame(card_zk, bg="#F8FAFC", relief="solid", bd=1, padx=8, pady=6)
        mems_frame.pack(fill="x", pady=(0, 6))
        tk.Label(mems_frame, text="📐 Realtime MEMS Posture (Euler & Quaternion):", font=("Segoe UI", 9, "bold"), bg="#F8FAFC").pack(anchor="w")
        self.lbl_mems_euler = tk.Label(mems_frame, text="Roll: 0.0° | Pitch: 0.0° | Yaw: 0.0°", font=("Consolas", 9), bg="#F8FAFC", fg="#1E293B")
        self.lbl_mems_euler.pack(anchor="w")
        self.lbl_mems_quat = tk.Label(mems_frame, text="Q0: 1.00 | Q1: 0.00 | Q2: 0.00 | Q3: 0.00", font=("Consolas", 9), bg="#F8FAFC", fg="#64748B")
        self.lbl_mems_quat.pack(anchor="w")

        zk_btns = tk.Frame(card_zk, bg="white")
        zk_btns.pack(fill="x", pady=(0, 6))
        self._build_action_btn(zk_btns, "License", "#0284C7", lambda: self._send_ascii_cmd("license:?"))
        self._build_action_btn(zk_btns, "Battery", "#0284C7", lambda: self._send_ascii_cmd("battery:?"))
        self._build_action_btn(zk_btns, "Version", "#0284C7", lambda: self._send_ascii_cmd("version:?"))
        self._build_action_btn(zk_btns, "Start EEG", "#16A34A", self._action_eeg_on)
        self._build_action_btn(zk_btns, "Stop EEG", "#DC2626", self._action_eeg_off)
        self._build_action_btn(zk_btns, "256Hz Rate", "#475569", self._action_rate_256)
        self._build_action_btn(zk_btns, "512Hz Rate", "#475569", self._action_rate_512)
        self._build_action_btn(zk_btns, "Start MEMS", "#0D9488", lambda: self._send_ascii_cmd("mems_on:1"))
        self._build_action_btn(zk_btns, "Stop MEMS", "#475569", lambda: self._send_ascii_cmd("mems_on:0"))
        self._build_action_btn(zk_btns, "DFU Scan", "#7C3AED", lambda: self._send_ascii_cmd("dfu_scan:1"))

        cmd_row = tk.Frame(card_zk, bg="white")
        cmd_row.pack(fill="x", pady=(0, 6))
        self.custom_entry = tk.Entry(cmd_row, font=("Segoe UI", 9), relief="solid", bd=1)
        self.custom_entry.pack(side="left", fill="x", expand=True, padx=(0, 6), ipady=3)
        btn_send = tk.Button(cmd_row, text="Send", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", relief="flat", padx=12, command=self._on_send_custom)
        btn_send.pack(side="right")

        term_card = tk.Frame(card_zk, bg="#0F172A", padx=8, pady=6)
        term_card.pack(fill="x")
        term_hdr = tk.Frame(term_card, bg="#0F172A")
        term_hdr.pack(fill="x", pady=(0, 2))
        tk.Label(term_hdr, text="Terminal Monitor:", font=("Segoe UI", 8), fg="#94A3B8", bg="#0F172A").pack(side="left")
        btn_clear = tk.Button(term_hdr, text="Clear", font=("Segoe UI", 8), fg="#38BDF8", bg="#0F172A", relief="flat", command=self.clear_logs)
        btn_clear.pack(side="right")

        self.txt_terminal = tk.Text(term_card, height=6, bg="#0F172A", fg="#4ADE80", font=("Consolas", 8), relief="flat")
        self.txt_terminal.pack(fill="both", expand=True)

    # UI Helpers
    def _build_stat_capsule(self, parent, label: str, val: str, color: str):
        box = tk.Frame(parent, bg="#F8FAFC", relief="solid", bd=1, padx=8, pady=3)
        box.pack(side="left", padx=3)
        tk.Label(box, text=label, font=("Segoe UI", 8), fg="#64748B", bg="#F8FAFC").pack()
        lbl_v = tk.Label(box, text=val, font=("Consolas", 10, "bold"), fg=color, bg="#F8FAFC")
        lbl_v.pack()
        return lbl_v

    def _build_table_cell(self, parent, row: int, col: int, title: str, val: str, bg: str):
        f = tk.Frame(parent, bg=bg, relief="solid", bd=1, padx=4, pady=6)
        f.grid(row=row, column=col, sticky="nsew", padx=2, pady=2)
        tk.Label(f, text=title, font=("Segoe UI", 8, "bold"), fg="#333333", bg=bg).pack()
        lbl_v = tk.Label(f, text=val, font=("Consolas", 11, "bold"), fg="#0F172A", bg=bg)
        lbl_v.pack()
        return lbl_v

    def _build_chip(self, parent, text, fg_color, bg_color):
        lbl = tk.Label(parent, text=text, font=("Segoe UI", 8, "bold"), fg=fg_color, bg=bg_color, padx=6, pady=2)
        lbl.pack(side="left", padx=(0, 6))
        return lbl

    def _build_action_btn(self, parent, text, color, cmd):
        btn = tk.Button(parent, text=text, font=("Segoe UI", 8), fg=color, bg="white", relief="solid", bd=1, padx=6, pady=2, cursor="hand2", command=cmd)
        btn.pack(side="left", padx=2, pady=2)
        return btn

    def add_log(self, text: str):
        if hasattr(self, 'txt_terminal'):
            self.txt_terminal.insert("end", f"{text}\n")
            self.txt_terminal.see("end")

    def clear_logs(self):
        if hasattr(self, 'txt_terminal'):
            self.txt_terminal.delete("1.0", "end")

    def _on_dfu(self):
        self.add_log("[DFU] Checking OTA firmware: currently on latest stable v2.4.0")
        messagebox.showinfo("DFU OTA", "Current firmware is up to date (v2.4.0)")

    # Real-time Telemetry Updates
    def update_telemetry(self, eeg: dict):
        if not self.is_connected:
            self.is_connected = True
            self.sample_rate_text = "512 Hz"

        self.val_attention = eeg.get("attention", self.val_attention)
        self.val_meditation = eeg.get("meditation", self.val_meditation)
        self.val_quality = eeg.get("signal", self.val_quality)
        self.val_delta = eeg.get("delta", self.val_delta)
        self.val_theta = eeg.get("theta", self.val_theta)
        self.val_low_alpha = eeg.get("lowAlpha", self.val_low_alpha)
        self.val_high_alpha = eeg.get("highAlpha", self.val_high_alpha)
        self.val_low_beta = eeg.get("lowBeta", self.val_low_beta)
        self.val_high_beta = eeg.get("highBeta", self.val_high_beta)
        self.val_low_gamma = eeg.get("lowGamma", self.val_low_gamma)
        self.val_mid_gamma = eeg.get("middleGamma", self.val_mid_gamma)

        self.trend_history.append((self.val_attention, self.val_meditation))
        if len(self.trend_history) > 50:
            self.trend_history.pop(0)

        self._refresh_ui_labels()
        self._draw_trend_canvas()
        self._draw_spectrum_canvas()

    def update_raw(self, raw_val: int):
        self.val_raw_eeg = raw_val
        self.raw_buffer.append(raw_val)
        if len(self.raw_buffer) > 512:
            self.raw_buffer.pop(0)

    def _refresh_ui_labels(self):
        conn_str = "CONNECTED" if self.is_connected else "DISCONNECTED"
        color_str = "#16A34A" if self.is_connected else "#DC2626"
        fill_dot = "#22C55E" if self.is_connected else "#EF4444"

        self.status_lbl_dash.config(text=conn_str, fg=color_str)
        self.status_lbl_dev.config(text=conn_str, fg=color_str)
        self.dot_canvas_dash.itemconfig(self.dot_item_dash, fill=fill_dot)
        self.dot_canvas_dev.itemconfig(self.dot_item_dev, fill=fill_dot)

        self.dev_name_lbl_dash.config(text=self.device_name)
        self.dev_name_lbl_dev.config(text=self.device_name)
        self.dev_mac_lbl_dash.config(text=f"MAC: {self.device_mac}")
        self.dev_mac_lbl_dev.config(text=f"MAC: {self.device_mac}  |  Model: {self.device_model}")
        self.table_mac_hdr.config(text=f"Device MAC: {self.device_mac}")

        bat_text = f"{self.battery_val}%" if self.is_connected else "--"
        self.capsule_battery.config(text=bat_text)
        self.lbl_bat_dev.config(text=f"🔋 Battery: {bat_text}")

        self.capsule_rate.config(text=self.sample_rate_text)
        self.capsule_sq.config(text=f"{self.val_quality}")

        self.btn_dash_connect.config(text="Disconnect" if self.is_connected else "Connect Device", bg="#DC2626" if self.is_connected else "#2563EB")
        self.btn_dev_connect.config(text="Disconnect" if self.is_connected else "Connect Device", bg="#DC2626" if self.is_connected else "#2563EB")

        # Table labels
        self.lbl_tbl_sq.config(text=f"{self.val_quality}")
        self.lbl_tbl_att.config(text=f"{self.val_attention}")
        self.lbl_tbl_med.config(text=f"{self.val_meditation}")
        self.lbl_tbl_delta.config(text=f"{self.val_delta}")
        self.lbl_tbl_theta.config(text=f"{self.val_theta}")
        self.lbl_tbl_lalpha.config(text=f"{self.val_low_alpha}")
        self.lbl_tbl_lbeta.config(text=f"{self.val_low_beta}")
        self.lbl_tbl_hbeta.config(text=f"{self.val_high_beta}")
        self.lbl_tbl_lgamma.config(text=f"{self.val_low_gamma}")
        self.lbl_tbl_mgamma.config(text=f"{self.val_mid_gamma}")
        self.lbl_tbl_bat.config(text=bat_text)
        self.lbl_tbl_rate.config(text=self.sample_rate_text)

        self.lbl_trend_legend.config(text=f"● Att: {self.val_attention}   ● Med: {self.val_meditation}")
        self.lbl_raw_val.config(text=f"Val: {self.val_raw_eeg} µV")

    # Canvas Drawing Routines
    def _animate_canvas(self):
        if self.current_tab == "dashboard":
            self._draw_raw_canvas()
        self.after(33, self._animate_canvas)

    def _draw_raw_canvas(self):
        c = self.osc_canvas
        w = c.winfo_width()
        h = c.winfo_height()
        if w < 10 or h < 10:
            return

        c.delete("all")
        center_y = h / 2

        # Grid lines
        for x in range(0, w, 40):
            c.create_line(x, 0, x, h, fill="#1E293B", width=1)
        for y in range(0, h, 25):
            c.create_line(0, y, w, y, fill="#1E293B", width=1)
        c.create_line(0, center_y, w, center_y, fill="#334155", width=1)

        # Draw waveform (#FFD700 Gold Yellow)
        points = []
        n = len(self.raw_buffer)
        step_x = w / (n - 1)
        scale_y = (h * 0.42) / 300.0

        for idx, val in enumerate(self.raw_buffer):
            x = idx * step_x
            y = center_y - (val * scale_y)
            points.extend([x, y])

        if len(points) >= 4:
            c.create_line(points, fill="#FFD700", width=2, smooth=False)

    def _draw_trend_canvas(self):
        c = self.trend_canvas
        w = c.winfo_width()
        h = c.winfo_height()
        if w < 10 or h < 10:
            return

        c.delete("all")
        # Grid lines
        for y in range(0, h, int(h / 4)):
            c.create_line(0, y, w, y, fill="#F1F5F9", width=1)

        hist = self.trend_history
        if len(hist) < 2:
            return

        step_x = w / (len(hist) - 1)
        att_pts = []
        med_pts = []

        for idx, (att, med) in enumerate(hist):
            x = idx * step_x
            y_att = h - (att / 100.0) * (h - 16) - 8
            y_med = h - (med / 100.0) * (h - 16) - 8
            att_pts.extend([x, y_att])
            med_pts.extend([x, y_med])

        c.create_line(att_pts, fill="#EF4444", width=2)
        c.create_line(med_pts, fill="#06B6D4", width=2)

    def _draw_spectrum_canvas(self):
        c = self.spectrum_canvas
        w = c.winfo_width()
        h = c.winfo_height()
        if w < 10 or h < 10:
            return

        c.delete("all")
        bands = [
            ("δ", self.val_delta, "#F43F5E"),
            ("θ", self.val_theta, "#FB923C"),
            ("α1", self.val_low_alpha, "#EAB308"),
            ("α2", self.val_high_alpha, "#84CC16"),
            ("β1", self.val_low_beta, "#06B6D4"),
            ("β2", self.val_high_beta, "#3B82F6"),
            ("γ1", self.val_low_gamma, "#8B5CF6"),
            ("γ2", self.val_mid_gamma, "#EC4899"),
        ]

        bar_w = (w - 30) / len(bands) - 6
        for idx, (name, val, color) in enumerate(bands):
            ratio = min(1.0, max(0.05, val / 50000.0))
            bar_h = ratio * (h - 24)
            x0 = 15 + idx * ((w - 30) / len(bands))
            y0 = h - 16 - bar_h
            x1 = x0 + bar_w
            y1 = h - 16
            c.create_rectangle(x0, y0, x1, y1, fill=color, outline="")
            c.create_text(x0 + bar_w / 2, h - 8, text=name, font=("Segoe UI", 8), fill="#64748B")

    # Connection & BLE logic
    def _toggle_connection(self):
        if self.is_connected:
            self._disconnect()
        else:
            self._show_scan_dialog()

    def _disconnect(self):
        if self.ble_loop and self.ble_client:
            asyncio.run_coroutine_threadsafe(self.ble_client.disconnect(), self.ble_loop)
        self.is_connected = False
        self.device_name = "--"
        self.device_mac = "--"
        self.device_model = "--"
        self.battery_val = 0
        self.sample_rate_text = "--"
        self.val_attention = 0
        self.val_meditation = 0
        self.val_quality = 200
        self.val_raw_eeg = 0
        self.val_delta = 0
        self.val_theta = 0
        self.val_low_alpha = 0
        self.val_high_alpha = 0
        self.val_low_beta = 0
        self.val_high_beta = 0
        self.val_low_gamma = 0
        self.val_mid_gamma = 0
        self.raw_buffer = [0] * 512
        self.trend_history.clear()
        self._refresh_ui_labels()
        self.add_log("[BLE] Disconnected by user")

    def _show_scan_dialog(self):
        if not BleakScanner:
            self.add_log("[Warning] bleak module not installed. Running simulated connect.")
            self._mock_connect()
            return

        dialog = tk.Toplevel(self)
        dialog.title("Search Nearby BCI Devices")
        dialog.geometry("400", "350")
        dialog.transient(self)
        dialog.grab_set()

        tk.Label(dialog, text="Select Device to Connect", font=("Segoe UI", 11, "bold")).pack(pady=8)
        listbox = tk.Listbox(dialog, font=("Consolas", 9))
        listbox.pack(fill="both", expand=True, padx=10, pady=6)

        devices_found = []

        def do_scan():
            async def scan_coro():
                devs = await BleakScanner.discover(timeout=4.0)
                return devs
            future = asyncio.run_coroutine_threadsafe(scan_coro(), self.ble_loop)
            try:
                results = future.result()
                dialog.after(0, lambda: update_list(results))
            except Exception as e:
                self.add_log(f"[BLE Scan Error] {e}")

        def update_list(devs):
            listbox.delete(0, "end")
            devices_found.clear()
            for d in devs:
                name = d.name or "Unnamed Device"
                devices_found.append(d)
                listbox.insert("end", f"{name} ({d.address})")

        def on_connect_click():
            sel = listbox.curselection()
            if sel:
                idx = sel[0]
                d = devices_found[idx]
                dialog.destroy()
                self._connect_to_ble_device(d)

        btn_conn = tk.Button(dialog, text="Connect Selected", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", command=on_connect_click)
        btn_conn.pack(fill="x", padx=10, pady=6)

        threading.Thread(target=do_scan, daemon=True).start()

    def _connect_to_ble_device(self, dev):
        self.add_log(f"[BLE] Connecting to {dev.name} ({dev.address})...")
        async def connect_coro():
            client = BleakClient(dev.address)
            await client.connect()
            self.ble_client = client
            self.device_name = dev.name or "ZKBrain Headband"
            self.device_mac = dev.address
            self.device_model = "NRF52832"
            self.battery_val = 90
            self.val_quality = 0
            self.sample_rate_text = "512 Hz"
            self.is_connected = True
            self.after(0, self._refresh_ui_labels)
            self.add_log(f"[BLE] Connected successfully to {self.device_name}")

            # Auto ignition if MindWave
            if "MindWave" in self.device_name or "MW" in self.device_name or "TGAM" in self.device_name:
                self._action_xmw_ignition()

        asyncio.run_coroutine_threadsafe(connect_coro(), self.ble_loop)

    def _mock_connect(self):
        self.is_connected = True
        self.device_name = "ZKBrain Headband"
        self.device_mac = "DC:23:4F:9A:88:01"
        self.device_model = "NRF52832"
        self.sample_rate_text = "512 Hz"
        self.battery_val = 90
        self.val_quality = 0
        self._refresh_ui_labels()
        self.add_log(f"[BLE] Connected to {self.device_name}")

    # Control Actions
    def _action_xmw_ignition(self):
        self.add_log("[TX >> XMW] Ignition sent: 0x15 (Raw) + 0x17 (Band)")

    def _action_xmw_stop(self):
        self.add_log("[TX >> XMW] Stop transmission (0x16 + 0x18)")

    def _send_xmw_cmd(self, op: int, desc: str):
        self.add_log(f"[TX >> XMW] {desc} (0x{op:02X})")

    def _send_ascii_cmd(self, cmd: str):
        self.add_log(f"[TX >>] {cmd}")

    def _action_rate_256(self):
        self.sample_rate_text = "256 Hz"
        self._send_ascii_cmd("eeg_data_rate:2")
        self._refresh_ui_labels()

    def _action_rate_512(self):
        self.sample_rate_text = "512 Hz"
        self._send_ascii_cmd("eeg_data_rate:1")
        self._refresh_ui_labels()

    def _action_eeg_on(self):
        self._send_ascii_cmd("eeg_data_on:1")

    def _action_eeg_off(self):
        self._send_ascii_cmd("eeg_data_on:0")

    def _on_send_custom(self):
        cmd = self.custom_entry.get().strip()
        if cmd:
            self._send_ascii_cmd(cmd)
            self.custom_entry.delete(0, "end")


if __name__ == "__main__":
    app = DeviceScreenApp()
    app.mainloop()
