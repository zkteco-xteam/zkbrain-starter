# -*- coding: utf-8 -*-
"""
1:1 Device Management Console (DeviceScreen + DeviceShowTable) - Windows Desktop GUI (Python Tkinter)
Technical Support: ZKTeco Brain-Computer Interface Division
"""

import os
import sys
import ctypes
import asyncio
import threading
from collections import deque
import tkinter as tk
from tkinter import ttk, messagebox

_SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if _SCRIPT_DIR not in sys.path:
    sys.path.insert(0, _SCRIPT_DIR)

from i18n import I18n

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
        GRAVITY_CB = ctypes.CFUNCTYPE(None, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_void_p)
        QUATERNION_CB = ctypes.CFUNCTYPE(None, ctypes.c_float, ctypes.c_float, ctypes.c_float, ctypes.c_float, ctypes.c_void_p)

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
            GRAVITY_CB,
            ctypes.c_void_p,
            QUATERNION_CB,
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
    ("chart_raw_eeg", "#EF4444"),
    ("chart_signal_quality", "#F59E0B"),
    ("chart_attention", "#2563EB"),
    ("chart_meditation", "#16A34A"),
    ("chart_delta", "#0891B2"),
    ("chart_theta", "#0D9488"),
    ("chart_low_alpha", "#6366F1"),
    ("chart_high_alpha", "#8B5CF6"),
    ("chart_low_beta", "#EC4899"),
    ("chart_high_beta", "#E11D48"),
    ("chart_low_gamma", "#D97706"),
    ("chart_mid_gamma", "#65A30D"),
]


class DeviceScreenApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.i18n = I18n(default_lang="en")
        self.geometry("960x900")
        self.minsize(780, 680)
        self.configure(bg="#F1F5F9")
        self.resizable(True, True)

        # Core state variables
        self.is_connected = False
        self.is_connecting = False
        self.device_name = "ZKBrain Headband"
        self.device_mac = "DC:23:4F:9A:88:01"
        self.device_model = "NRF52832"
        self.device_sn = "--"
        self.battery_val = 0

        # 12 metrics data
        self.val_attention = 75
        self.val_meditation = 68
        self.val_quality = 0
        self.val_raw_eeg = 128
        self.val_delta = 14500
        self.val_theta = 8900
        self.val_low_alpha = 16200
        self.val_high_alpha = 21500
        self.val_low_beta = 19800
        self.val_high_beta = 11400
        self.val_low_gamma = 4800
        self.val_mid_gamma = 2200

        # MEMS attitude & Euler angles
        self.mems_roll = 0.0
        self.mems_pitch = 0.0
        self.mems_yaw = 0.0
        self.mems_q0 = 1.000
        self.mems_q1 = 0.000
        self.mems_q2 = 0.000
        self.mems_q3 = 0.000
        self.mems_q3 = 0.129

        # BLE & Parser runtime state
        self.ble_loop = None
        self.ble_thread = None
        self.ble_client = None
        self.write_char = None
        self.parser_handle = None
        self._c_brain_cb = None
        self._c_raw_cb = None

        # Widget bindings for live language switching: list of (widget, i18n_key)
        self._i18n_widgets = []

        # View & Charts state
        self.active_view = "console"
        self.chart_enabled = {key: True for key, _ in CHART_METRIC_SPECS}
        self.chart_history = {key: deque(maxlen=120) for key, _ in CHART_METRIC_SPECS}
        self.chart_widgets = {}
        self._charts_dirty = False

        self._start_async_worker()
        self._build_ui()
        self.apply_language()
        self.add_log(self.i18n.t("log_init"))
        self.after(150, self._refresh_charts_loop)

    def _register_i18n(self, widget, key: str):
        self._i18n_widgets.append((widget, key))
        return widget

    def _toggle_language(self):
        self.i18n.toggle()
        self.apply_language()
        self.add_log(self.i18n.t("log_lang_switched"))

    def apply_language(self):
        """Refreshes window title, all static labels/buttons, status bar, and dynamic banners."""
        t = self.i18n.t
        self.title(t("window_title"))

        for widget, key in self._i18n_widgets:
            widget.config(text=t(key))

        # Status & connect button
        if self.is_connecting:
            self.status_lbl.config(text=t("status_connecting"), fg="#CA8A04")
            self.btn_toggle_connect.config(text=t("btn_connecting"), bg="#CA8A04")
        elif self.is_connected:
            self.status_lbl.config(text=t("status_ready"), fg="#16A34A")
            self.btn_toggle_connect.config(text=t("btn_disconnect"), bg="#DC2626")
        else:
            self.status_lbl.config(text=t("status_disconnected"), fg="#DC2626")
            self.btn_toggle_connect.config(text=t("btn_connect"), bg="#2563EB")

        self._refresh_device_banner()
        self._update_nav_buttons()
        if self.active_view == "charts":
            self._redraw_charts()

    def _start_async_worker(self):
        """Starts persistent asyncio event loop on dedicated worker thread."""
        def run_loop():
            self.ble_loop = asyncio.new_event_loop()
            asyncio.set_event_loop(self.ble_loop)
            self.ble_loop.run_forever()

        self.ble_thread = threading.Thread(target=run_loop, daemon=True)
        self.ble_thread.start()

    def _build_ui(self):
        canvas = tk.Canvas(self, bg="#F1F5F9", highlightthickness=0)
        scrollbar = ttk.Scrollbar(self, orient="vertical", command=canvas.yview)
        scrollable_frame = tk.Frame(canvas, bg="#F1F5F9")

        scrollable_frame.bind(
            "<Configure>",
            lambda e: canvas.configure(scrollregion=canvas.bbox("all"))
        )
        self._canvas_win = canvas.create_window((0, 0), window=scrollable_frame, anchor="nw", width=920)
        canvas.bind("<Configure>", lambda e: canvas.itemconfig(self._canvas_win, width=max(e.width - 4, 320)))
        canvas.configure(yscrollcommand=scrollbar.set)

        canvas.pack(side="left", fill="both", expand=True, padx=10, pady=10)
        scrollbar.pack(side="right", fill="y")
        self._main_canvas = canvas

        # ==========================================
        # Section 1: Top Bar
        # ==========================================
        header_frame = tk.Frame(scrollable_frame, bg="#F1F5F9")
        header_frame.pack(fill="x", pady=(0, 8))

        title_lbl = self._register_i18n(
            tk.Label(header_frame, text="", font=("Segoe UI", 14, "bold"), bg="#F1F5F9", fg="#0F172A"),
            "header_title"
        )
        title_lbl.pack(side="left")

        auth_badge = self._register_i18n(
            tk.Label(header_frame, text="", font=("Segoe UI", 9, "bold"), bg="#DCFCE7", fg="#16A34A", padx=8, pady=4, relief="solid", bd=1),
            "badge_auth"
        )
        auth_badge.pack(side="right", padx=(6, 0))

        dfu_btn = self._register_i18n(
            tk.Button(header_frame, text="", font=("Segoe UI", 9), bg="#475569", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._on_dfu),
            "btn_dfu"
        )
        dfu_btn.pack(side="right", padx=6)

        search_btn = self._register_i18n(
            tk.Button(header_frame, text="", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._show_scan_dialog),
            "btn_search_ble"
        )
        search_btn.pack(side="right", padx=6)

        self.lang_btn = self._register_i18n(
            tk.Button(header_frame, text="", font=("Segoe UI", 9, "bold"), bg="#0F172A", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._toggle_language),
            "lang_toggle"
        )
        self.lang_btn.pack(side="right", padx=6)

        # View Switcher (Console / Charts)
        nav_frame = tk.Frame(scrollable_frame, bg="#E2E8F0", padx=4, pady=4)
        nav_frame.pack(fill="x", pady=(0, 8))
        self.btn_tab_console = self._register_i18n(
            tk.Button(
                nav_frame, text="", font=("Segoe UI", 9, "bold"),
                relief="flat", padx=16, pady=4, cursor="hand2",
                command=lambda: self._switch_view("console")
            ),
            "tab_console"
        )
        self.btn_tab_console.pack(side="left", padx=(0, 4))

        self.btn_tab_charts = self._register_i18n(
            tk.Button(
                nav_frame, text="", font=("Segoe UI", 9, "bold"),
                relief="flat", padx=16, pady=4, cursor="hand2",
                command=lambda: self._switch_view("charts")
            ),
            "tab_charts"
        )
        self.btn_tab_charts.pack(side="left")

        self.console_frame = tk.Frame(scrollable_frame, bg="#F1F5F9")
        self.console_frame.pack(fill="x")

        self.charts_frame = tk.Frame(scrollable_frame, bg="#F1F5F9")
        self._build_charts_page()

        # ==========================================
        # Section 2: Unified Device Connection Card
        # ==========================================
        card2 = tk.Frame(self.console_frame, bg="white", padx=16, pady=14, relief="ridge", bd=1)
        card2.pack(fill="x", pady=6)

        row2_1 = tk.Frame(card2, bg="white")
        row2_1.pack(fill="x")

        self.dot_canvas = tk.Canvas(row2_1, width=12, height=12, bg="white", highlightthickness=0)
        self.dot_canvas.pack(side="left")
        self.dot_item = self.dot_canvas.create_oval(1, 1, 11, 11, fill="#EF4444", outline="")

        self.status_lbl = tk.Label(row2_1, text="", font=("Segoe UI", 10, "bold"), fg="#DC2626", bg="white")
        self.status_lbl.pack(side="left", padx=8)

        self.bat_capsule = tk.Label(row2_1, text="", font=("Segoe UI", 9, "bold"), bg="#DCFCE7", fg="#16A34A", padx=8, pady=2, relief="solid", bd=1)
        self.bat_capsule.pack(side="right")

        self.dev_name_lbl = tk.Label(card2, text=self.device_name, font=("Segoe UI", 14, "bold"), fg="#0F172A", bg="white")
        self.dev_name_lbl.pack(anchor="w", pady=(8, 2))

        self.dev_mac_lbl = tk.Label(card2, text="", font=("Segoe UI", 9), fg="#64748B", bg="white")
        self.dev_mac_lbl.pack(anchor="w", pady=(0, 8))

        badges_frame = tk.Frame(card2, bg="white")
        badges_frame.pack(anchor="w", pady=(0, 10))
        self._register_i18n(self._build_chip(badges_frame, "", "#0284C7", "#E0F2FE"), "chip_core")
        self._register_i18n(self._build_chip(badges_frame, "", "#0D9488", "#CCFBF1"), "chip_single_ch")
        self._register_i18n(self._build_chip(badges_frame, "", "#7C3AED", "#EDE9FE"), "chip_ascii_mems")
        self.model_chip = self._build_chip(badges_frame, "", "#0284C7", "#E0F2FE")

        self.btn_toggle_connect = tk.Button(card2, text="", font=("Segoe UI", 10, "bold"), bg="#2563EB", fg="white", relief="flat", pady=6, cursor="hand2", command=self._toggle_connection)
        self.btn_toggle_connect.pack(fill="x")

        # ==========================================
        # Section 3: Channel Settings
        # ==========================================
        card3 = tk.Frame(self.console_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card3.pack(fill="x", pady=6)
        self._register_i18n(
            tk.Label(card3, text="", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white"),
            "card_channel_title"
        ).pack(anchor="w", pady=(0, 8))

        ch_frame = tk.Frame(card3, bg="white")
        ch_frame.pack(anchor="w")

        self.fp1_var = tk.BooleanVar(value=True)
        cb_fp1 = self._register_i18n(
            tk.Checkbutton(
                ch_frame,
                text="",
                variable=self.fp1_var,
                font=("Segoe UI", 10),
                bg="white",
                activebackground="white",
                command=lambda: self.add_log(
                    self.i18n.t("log_channel_fp1", state=self.i18n.t("state_on") if self.fp1_var.get() else self.i18n.t("state_off"))
                )
            ),
            "ch_left_fp1"
        )
        cb_fp1.pack(side="left", padx=(0, 20))

        cb_fp2 = self._register_i18n(
            tk.Checkbutton(ch_frame, text="", state="disabled", font=("Segoe UI", 10), bg="white", fg="#94A3B8"),
            "ch_right_fp2"
        )
        cb_fp2.pack(side="left")

        # ==========================================
        # Section 4: Chart Display Settings
        # ==========================================
        card4 = tk.Frame(self.console_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card4.pack(fill="x", pady=6)
        self._register_i18n(
            tk.Label(card4, text="", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white"),
            "card_chart_title"
        ).pack(anchor="w", pady=(0, 8))

        chips_frame = tk.Frame(card4, bg="white")
        chips_frame.pack(fill="x")
        chart_keys = [
            "chart_raw_eeg", "chart_signal_quality", "chart_attention", "chart_meditation",
            "chart_delta", "chart_theta", "chart_low_alpha", "chart_high_alpha",
            "chart_low_beta", "chart_high_beta", "chart_low_gamma", "chart_mid_gamma"
        ]
        col_idx = 0
        row_idx = 0
        for key in chart_keys:
            btn = tk.Button(chips_frame, text="", font=("Segoe UI", 9), bg="#2563EB", fg="white", relief="flat", padx=8, pady=3, cursor="hand2")
            btn.config(command=lambda b=btn, k=key: self._toggle_chart_chip(b, k))
            btn.grid(row=row_idx, column=col_idx, padx=4, pady=3, sticky="w")
            self._register_i18n(btn, key)
            col_idx += 1
            if col_idx >= 4:
                col_idx = 0
                row_idx += 1

        # ==========================================
        # Section 5: NeuroSky / MindWave 20-Byte Protocol Console
        # ==========================================
        card5 = tk.Frame(self.console_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card5.pack(fill="x", pady=6)
        self._register_i18n(
            tk.Label(card5, text="", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white"),
            "card_neurosky_title"
        ).pack(anchor="w")
        self._register_i18n(
            tk.Label(card5, text="", font=("Segoe UI", 8), fg="#64748B", bg="white"),
            "card_neurosky_sub"
        ).pack(anchor="w", pady=(2, 8))

        btn_grid5 = tk.Frame(card5, bg="white")
        btn_grid5.pack(fill="x", pady=(0, 8))
        for col in range(3):
            btn_grid5.columnconfigure(col, weight=1, uniform="ns_btn")
        ns_buttons = [
            ("btn_raw_on", "#16A34A", lambda: self._send_xmw_cmd(0x15, "desc_raw_on")),
            ("btn_raw_off", "#DC2626", lambda: self._send_xmw_cmd(0x16, "desc_raw_off")),
            ("btn_50hz", "#475569", lambda: self._send_xmw_cmd(0x1B, "desc_50hz")),
            ("btn_band_xmw_on", "#16A34A", lambda: self._send_xmw_cmd(0x17, "desc_band_xmw_on")),
            ("btn_band_xmw_off", "#DC2626", lambda: self._send_xmw_cmd(0x18, "desc_band_xmw_off")),
            ("btn_60hz", "#475569", lambda: self._send_xmw_cmd(0x1C, "desc_60hz")),
        ]
        for idx, (key, color, cmd) in enumerate(ns_buttons):
            b = self._build_action_btn(btn_grid5, "", color, cmd, use_pack=False)
            b.grid(row=idx // 3, column=idx % 3, sticky="ew", padx=3, pady=3)
            self._register_i18n(b, key)

        # ==========================================
        # Section 6: ZKBrain Native Device Official Console
        # ==========================================
        card6 = tk.Frame(self.console_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card6.pack(fill="x", pady=6)
        self._register_i18n(
            tk.Label(card6, text="", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white"),
            "card_native_title"
        ).pack(anchor="w")
        self._register_i18n(
            tk.Label(card6, text="", font=("Segoe UI", 8), fg="#64748B", bg="white"),
            "card_native_sub"
        ).pack(anchor="w", pady=(2, 8))

        btn_grid6 = tk.Frame(card6, bg="white")
        btn_grid6.pack(fill="x", pady=(0, 8))
        for col in range(4):
            btn_grid6.columnconfigure(col, weight=1, uniform="zk_btn")
        zk_buttons = [
            ("btn_eeg_on", "#16A34A", lambda: self._send_ascii_cmd("eeg_data_on:1;\n")),
            ("btn_eeg_off", "#DC2626", lambda: self._send_ascii_cmd("eeg_data_on:0;\n")),
            ("btn_band_on", "#16A34A", lambda: self._send_ascii_cmd("eeg_band_on:1;\n")),
            ("btn_band_off", "#DC2626", lambda: self._send_ascii_cmd("eeg_band_on:0;\n")),
            ("btn_rate_128", "#475569", lambda: self._send_ascii_cmd("eeg_data_rate:128;\n")),
            ("btn_rate_256", "#475569", lambda: self._send_ascii_cmd("eeg_data_rate:256;\n")),
            ("btn_rate_512", "#475569", lambda: self._send_ascii_cmd("eeg_data_rate:512;\n")),
            ("btn_mems_on", "#0D9488", lambda: self._send_ascii_cmd("mems_on:1;\n")),
            ("btn_mems_off", "#64748B", lambda: self._send_ascii_cmd("mems_on:0;\n")),
            ("btn_dfu_mode", "#7C3AED", lambda: self._send_ascii_cmd("dfu_scan:1;\n")),
        ]
        for idx, (key, color, cmd) in enumerate(zk_buttons):
            b = self._build_action_btn(btn_grid6, "", color, cmd, use_pack=False)
            b.grid(row=idx // 4, column=idx % 4, sticky="ew", padx=3, pady=3)
            self._register_i18n(b, key)

        # MEMS attitude card
        mems_card = tk.Frame(card6, bg="#F8FAFC", padx=10, pady=8, relief="solid", bd=1)
        mems_card.pack(fill="x", pady=(0, 8))
        self._register_i18n(
            tk.Label(mems_card, text="", font=("Segoe UI", 9, "bold"), fg="#334155", bg="#F8FAFC"),
            "mems_title"
        ).pack(anchor="w")
        self.mems_euler_lbl = tk.Label(mems_card, text=f"Euler:  Roll: {self.mems_roll:.1f}°   Pitch: {self.mems_pitch:.1f}°   Yaw: {self.mems_yaw:.1f}°", font=("Consolas", 9), fg="#1E293B", bg="#F8FAFC")
        self.mems_euler_lbl.pack(anchor="w")
        self.mems_quat_lbl = tk.Label(mems_card, text=f"Quat:   Q0: {self.mems_q0:.3f}  Q1: {self.mems_q1:.3f}  Q2: {self.mems_q2:.3f}  Q3: {self.mems_q3:.3f}", font=("Consolas", 9), fg="#64748B", bg="#F8FAFC")
        self.mems_quat_lbl.pack(anchor="w")

        cmd_row = tk.Frame(card6, bg="white")
        cmd_row.pack(fill="x", pady=(0, 8))
        self.cmd_entry = tk.Entry(cmd_row, font=("Segoe UI", 9), relief="solid", bd=1)
        self.cmd_entry.pack(side="left", fill="x", expand=True, padx=(0, 6), ipady=3)
        btn_send_cmd = self._register_i18n(
            tk.Button(cmd_row, text="", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", relief="flat", padx=12, pady=3, cursor="hand2", command=self._on_send_cmd),
            "btn_send_cmd"
        )
        btn_send_cmd.pack(side="right")

        # Terminal monitor window
        term_frame = tk.Frame(card6, bg="#0F172A", padx=8, pady=8)
        term_frame.pack(fill="x")
        term_head = tk.Frame(term_frame, bg="#0F172A")
        term_head.pack(fill="x", pady=(0, 4))
        self._register_i18n(
            tk.Label(term_head, text="", font=("Segoe UI", 8), fg="#94A3B8", bg="#0F172A"),
            "terminal_title"
        ).pack(side="left")
        clear_btn = self._register_i18n(
            tk.Label(term_head, text="", font=("Segoe UI", 8, "underline"), fg="#38BDF8", bg="#0F172A", cursor="hand2"),
            "terminal_clear"
        )
        clear_btn.pack(side="right")
        clear_btn.bind("<Button-1>", lambda e: self._clear_logs())

        self.term_text = tk.Text(term_frame, height=5, font=("Consolas", 8), bg="#0F172A", fg="#4ADE80", relief="flat", wrap="none")
        self.term_text.pack(fill="x")

        # ==========================================
        # Section 7: Spectrum Data Table (DeviceShowTable 4x3)
        # ==========================================
        card7 = tk.Frame(self.console_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card7.pack(fill="x", pady=6)

        self.mac_bar = tk.Label(card7, text="", font=("Consolas", 10, "bold"), bg="#1E293B", fg="white", pady=6)
        self.mac_bar.pack(fill="x", pady=(0, 8))

        # 4x3 Grid
        tbl_frame = tk.Frame(card7, bg="#CBD5E1", bd=1)
        tbl_frame.pack(fill="x")

        # Row 1 (Pink #FFE4E1)
        self.cell_att = self._build_table_cell(tbl_frame, 0, 0, "metric_attention", str(self.val_attention), "#FFE4E1")
        self.cell_med = self._build_table_cell(tbl_frame, 0, 1, "metric_meditation", str(self.val_meditation), "#FFE4E1")
        self.cell_qua = self._build_table_cell(tbl_frame, 0, 2, "metric_quality", str(self.val_quality), "#FFE4E1")

        # Row 2 (Pink + Cyan + Cyan)
        self.cell_raw = self._build_table_cell(tbl_frame, 1, 0, "metric_raw_eeg", str(self.val_raw_eeg), "#FFE4E1")
        self.cell_del = self._build_table_cell(tbl_frame, 1, 1, "metric_delta", str(self.val_delta), "#E0FFFF")
        self.cell_the = self._build_table_cell(tbl_frame, 1, 2, "metric_theta", str(self.val_theta), "#E0FFFF")

        # Row 3 (Cyan + Cyan + Yellow)
        self.cell_l_alp = self._build_table_cell(tbl_frame, 2, 0, "metric_low_alpha", str(self.val_low_alpha), "#E0FFFF")
        self.cell_h_alp = self._build_table_cell(tbl_frame, 2, 1, "metric_high_alpha", str(self.val_high_alpha), "#E0FFFF")
        self.cell_l_bet = self._build_table_cell(tbl_frame, 2, 2, "metric_low_beta", str(self.val_low_beta), "#F0E68C")

        # Row 4 (Yellow #F0E68C)
        self.cell_h_bet = self._build_table_cell(tbl_frame, 3, 0, "metric_high_beta", str(self.val_high_beta), "#F0E68C")
        self.cell_l_gam = self._build_table_cell(tbl_frame, 3, 1, "metric_low_gamma", str(self.val_low_gamma), "#F0E68C")
        self.cell_m_gam = self._build_table_cell(tbl_frame, 3, 2, "metric_mid_gamma", str(self.val_mid_gamma), "#F0E68C")

        for c in range(3):
            tbl_frame.columnconfigure(c, weight=1)

    def _build_chip(self, parent, text, fg, bg):
        lbl = tk.Label(parent, text=text, font=("Segoe UI", 8, "bold"), fg=fg, bg=bg, padx=6, pady=2, relief="solid", bd=1)
        lbl.pack(side="left", padx=(0, 6))
        return lbl

    def _build_action_btn(self, parent, text, color, cmd, use_pack=True):
        btn = tk.Button(parent, text=text, font=("Segoe UI", 8, "bold"), fg=color, bg="#F1F5F9", relief="solid", bd=1, padx=6, pady=4, cursor="hand2", command=cmd)
        if use_pack:
            btn.pack(side="left", padx=3, pady=3)
        return btn

    def _build_table_cell(self, parent, r, c, label_key, val, bg):
        cell_f = tk.Frame(parent, bg=bg, padx=8, pady=8)
        cell_f.grid(row=r, column=c, sticky="nsew", padx=1, pady=1)
        hdr = tk.Label(cell_f, text="", font=("Segoe UI", 8, "bold"), fg="#334155", bg=bg)
        hdr.pack()
        self._register_i18n(hdr, label_key)
        val_lbl = tk.Label(cell_f, text=val, font=("Consolas", 12, "bold"), fg="#0F172A", bg=bg)
        val_lbl.pack()
        return val_lbl

    def _toggle_chart_chip(self, btn, key):
        title = self.i18n.t(key)
        enabled = not self.chart_enabled.get(key, True)
        self.chart_enabled[key] = enabled
        if not enabled:
            btn.config(bg="#CBD5E1", fg="#475569")
            self.add_log(self.i18n.t("log_chart_disabled", title=title))
        else:
            btn.config(bg="#2563EB", fg="white")
            self.add_log(self.i18n.t("log_chart_enabled", title=title))
        self._rebuild_charts_cards()
        if self.active_view == "charts":
            self._redraw_charts()

    def _update_nav_buttons(self):
        if self.active_view == "console":
            self.btn_tab_console.config(bg="#2563EB", fg="white")
            self.btn_tab_charts.config(bg="#E2E8F0", fg="#334155")
        else:
            self.btn_tab_console.config(bg="#E2E8F0", fg="#334155")
            self.btn_tab_charts.config(bg="#2563EB", fg="white")

    def _switch_view(self, view: str):
        if view == self.active_view:
            return
        self.active_view = view
        self._update_nav_buttons()
        if view == "console":
            self.charts_frame.pack_forget()
            self.console_frame.pack(fill="x")
        else:
            self.console_frame.pack_forget()
            self.charts_frame.pack(fill="x")
            self._redraw_charts()
        if hasattr(self, "_main_canvas"):
            self._main_canvas.yview_moveto(0)

    def _build_charts_page(self):
        header_card = tk.Frame(self.charts_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        header_card.pack(fill="x", pady=6)
        self._register_i18n(
            tk.Label(header_card, text="", font=("Segoe UI", 12, "bold"), fg="#0F172A", bg="white"),
            "charts_page_title"
        ).pack(anchor="w")
        self._register_i18n(
            tk.Label(header_card, text="", font=("Segoe UI", 9), fg="#64748B", bg="white"),
            "charts_page_sub"
        ).pack(anchor="w", pady=(2, 0))

        self.charts_empty_lbl = self._register_i18n(
            tk.Label(self.charts_frame, text="", font=("Segoe UI", 10), fg="#64748B", bg="white", padx=16, pady=24, relief="ridge", bd=1),
            "charts_none_selected"
        )
        self.charts_list_frame = tk.Frame(self.charts_frame, bg="#F1F5F9")
        self.charts_list_frame.pack(fill="x")
        self._rebuild_charts_cards()

    def _rebuild_charts_cards(self):
        for w in self.charts_list_frame.winfo_children():
            w.destroy()
        self.chart_widgets.clear()

        enabled_specs = [(k, c) for k, c in CHART_METRIC_SPECS if self.chart_enabled.get(k, True)]
        if not enabled_specs:
            self.charts_empty_lbl.pack(fill="x", pady=6)
            return

        self.charts_empty_lbl.pack_forget()
        for key, color in enabled_specs:
            card = tk.Frame(self.charts_list_frame, bg="white", padx=14, pady=10, relief="ridge", bd=1)
            card.pack(fill="x", pady=5)

            top = tk.Frame(card, bg="white")
            top.pack(fill="x", pady=(0, 6))

            dot = tk.Canvas(top, width=10, height=10, bg="white", highlightthickness=0)
            dot.pack(side="left", padx=(0, 6))
            dot.create_oval(1, 1, 9, 9, fill=color, outline="")

            title_lbl = tk.Label(top, text=self.i18n.t(key), font=("Segoe UI", 10, "bold"), fg="#1E293B", bg="white")
            title_lbl.pack(side="left")

            stats_lbl = tk.Label(top, text=self.i18n.t("charts_waiting"), font=("Consolas", 9), fg="#64748B", bg="white")
            stats_lbl.pack(side="right")

            chart_canvas = tk.Canvas(card, width=780, height=110, bg="#F8FAFC", highlightthickness=1, highlightbackground="#E2E8F0")
            chart_canvas.pack(fill="x")

            self.chart_widgets[key] = (title_lbl, stats_lbl, chart_canvas, color)

    def _redraw_charts(self):
        t = self.i18n.t
        for key, (title_lbl, stats_lbl, cnv, color) in self.chart_widgets.items():
            title_lbl.config(text=t(key))
            cnv.delete("all")
            w = cnv.winfo_width()
            if w < 100:
                w = 780
            h = 110
            pad_x, pad_y = 8, 10

            for frac in (0.25, 0.5, 0.75):
                gy = int(h * frac)
                cnv.create_line(0, gy, w, gy, fill="#E2E8F0", dash=(3, 3))

            pts = list(self.chart_history.get(key, ()))
            if not pts:
                stats_lbl.config(text=t("charts_waiting"))
                cnv.create_text(w // 2, h // 2, text=t("charts_waiting"), fill="#94A3B8", font=("Segoe UI", 9))
                continue

            min_v = min(pts)
            max_v = max(pts)
            latest_v = pts[-1]
            stats_lbl.config(text=t("charts_latest_fmt", val=latest_v, min_v=min_v, max_v=max_v))

            span = (max_v - min_v) if max_v != min_v else 1.0
            n = len(pts)
            if n == 1:
                y = h / 2
                cnv.create_oval(w // 2 - 3, y - 3, w // 2 + 3, y + 3, fill=color, outline="")
                continue

            coords = []
            usable_w = max(1, w - 2 * pad_x)
            usable_h = max(1, h - 2 * pad_y)
            for idx, val in enumerate(pts):
                x = pad_x + (idx / (n - 1)) * usable_w
                norm = (val - min_v) / span
                y = h - pad_y - norm * usable_h
                coords.extend((x, y))
            cnv.create_line(*coords, fill=color, width=2, smooth=False)

    def _refresh_charts_loop(self):
        if self.active_view == "charts" and self._charts_dirty:
            self._charts_dirty = False
            self._redraw_charts()
        self.after(150, self._refresh_charts_loop)

    def add_log(self, msg):
        self.term_text.insert("end", f"{msg}\n")
        self.term_text.see("end")

    def _clear_logs(self):
        self.term_text.delete("1.0", "end")

    def _on_dfu(self):
        self.add_log(self.i18n.t("log_dfu_check"))
        messagebox.showinfo(self.i18n.t("msg_dfu_title"), self.i18n.t("msg_dfu_body"))

    def _on_send_cmd(self):
        cmd = self.cmd_entry.get().strip()
        if cmd:
            self._send_ascii_cmd(f"{cmd}\n")
            self.cmd_entry.delete(0, "end")

    def _action_xmw_ignition(self):
        self.add_log(self.i18n.t("log_xmw_ignite_start"))
        if self.ble_loop and self.ble_client and self.ble_client.is_connected and self.write_char:
            async def do_ignition():
                try:
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x15))
                    await asyncio.sleep(0.15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x17))
                    self.after(0, lambda: self.add_log(self.i18n.t("log_xmw_ignite_ok")))
                except Exception as ex:
                    self.after(0, lambda e=ex: self.add_log(self.i18n.t("log_xmw_err", err=e)))
            asyncio.run_coroutine_threadsafe(do_ignition(), self.ble_loop)
        else:
            self.add_log(self.i18n.t("log_not_connected"))

    def _action_xmw_stop(self):
        self.add_log(self.i18n.t("log_xmw_stop_start"))
        if self.ble_loop and self.ble_client and self.ble_client.is_connected and self.write_char:
            async def do_stop():
                try:
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x16))
                    await asyncio.sleep(0.15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x18))
                    self.after(0, lambda: self.add_log(self.i18n.t("log_xmw_stop_ok")))
                except Exception as ex:
                    self.after(0, lambda e=ex: self.add_log(self.i18n.t("log_xmw_err", err=e)))
            asyncio.run_coroutine_threadsafe(do_stop(), self.ble_loop)

    def _send_xmw_cmd(self, op_code: int, desc_key: str):
        desc = self.i18n.t(desc_key)
        self.add_log(f"[TX >> XMW] {desc} (0x{op_code:02X})")
        pkt = make_xmw_packet(op_code)
        self._async_write_bytes(pkt, desc)

    def _send_ascii_cmd(self, cmd: str):
        self.add_log(f"[TX >> ASCII] {cmd.strip()}")
        self._async_write_bytes(cmd.encode("utf-8"), cmd.strip())

    def _async_write_bytes(self, data: bytes, desc: str):
        if self.ble_loop and self.ble_client and self.ble_client.is_connected and self.write_char:
            async def do_write():
                try:
                    use_resp = "write" in self.write_char.properties
                    await self.ble_client.write_gatt_char(self.write_char.uuid, data, response=use_resp)
                except Exception as ex:
                    self.after(0, lambda e=ex: self.add_log(self.i18n.t("log_write_err", desc=desc, err=e)))
            asyncio.run_coroutine_threadsafe(do_write(), self.ble_loop)

    def _toggle_connection(self):
        if self.is_connected:
            self._start_disconnection()
        else:
            self._show_scan_dialog()

    def _show_scan_dialog(self):
        t = self.i18n.t
        if not BleakScanner:
            messagebox.showerror(t("msg_err_title"), t("msg_bleak_missing"))
            return

        dialog = tk.Toplevel(self)
        dialog.title(t("scan_title"))
        dialog.geometry("500x420")
        dialog.configure(bg="white")
        dialog.transient(self)
        dialog.grab_set()

        tk.Label(dialog, text=t("scan_title"), font=("Segoe UI", 12, "bold"), fg="#1E293B", bg="white").pack(anchor="w", padx=16, pady=(14, 4))
        lbl_scan_status = tk.Label(dialog, text=t("scan_scanning"), font=("Segoe UI", 8), fg="#2563EB", bg="white")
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
                    if not dialog.winfo_exists():
                        return
                    lbl_scan_status.config(text=t("scan_complete", count=len(device_entries)), fg="#16A34A")
                    for widget in list_frame.winfo_children():
                        widget.destroy()

                    if not device_entries:
                        tk.Label(list_frame, text=t("scan_none"), font=("Segoe UI", 9), fg="#64748B", bg="white").pack(pady=20)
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
                        name = dev.name or t("scan_unknown")
                        mac = dev.address
                        is_matched = any(kw in name.lower() for kw in KEYWORDS) or bool(adv_sn)

                        item_frame = tk.Frame(scroll_inner, bg="#F8FAFC" if not is_matched else "#F0FDF4", relief="solid", bd=1, padx=8, pady=6)
                        item_frame.pack(fill="x", pady=3)

                        info_f = tk.Frame(item_frame, bg=item_frame.cget("bg"))
                        info_f.pack(side="left", fill="x", expand=True)

                        name_text = f"★ {name}{t('scan_bci_match')}" if is_matched else name
                        name_fg = "#15803D" if is_matched else "#0F172A"
                        tk.Label(info_f, text=name_text, font=("Segoe UI", 9, "bold"), fg=name_fg, bg=item_frame.cget("bg")).pack(anchor="w")
                        sub_text = f"{mac} | RSSI: {rssi} dBm" + (f" | SN: {adv_sn}" if adv_sn else "")
                        tk.Label(info_f, text=sub_text, font=("Consolas", 8), fg="#64748B", bg=item_frame.cget("bg")).pack(anchor="w")

                        conn_btn = tk.Button(item_frame, text=t("scan_btn_connect"), font=("Segoe UI", 8, "bold"), bg="#16A34A", fg="white", relief="flat", padx=10, pady=2, cursor="hand2")
                        conn_btn.config(command=lambda n=name, m=mac, s=adv_sn, d=dialog: self._start_connection(n, m, d, s))
                        conn_btn.pack(side="right")

                self.after(0, populate)
            except Exception as e:
                def on_err(err=e):
                    if dialog.winfo_exists():
                        lbl_scan_status.config(text=t("scan_error", err=err), fg="#DC2626")
                self.after(0, on_err)

        asyncio.run_coroutine_threadsafe(run_scan(), self.ble_loop)

    def _refresh_device_banner(self):
        t = self.i18n.t
        if self.is_connecting:
            self.dev_mac_lbl.config(text=t("device_connecting_fmt", mac=self.device_mac, sn=self.device_sn))
        else:
            self.dev_mac_lbl.config(text=t("device_banner_fmt", mac=self.device_mac, model=self.device_model, sn=self.device_sn))
        self.mac_bar.config(text=t("mac_bar_fmt", mac=self.device_mac, sn=self.device_sn))
        self.bat_capsule.config(text=t("battery_fmt", val=self.battery_val))
        self.model_chip.config(text=t("chip_model_fmt", model=self.device_model))

    def _set_battery_ui(self, val: int):
        self.battery_val = max(0, min(100, int(val)))
        self.bat_capsule.config(text=self.i18n.t("battery_fmt", val=self.battery_val))

    def _set_sn_ui(self, sn: str):
        if sn and sn != self.device_sn:
            self.device_sn = sn
            self._refresh_device_banner()
        self._update_nav_buttons()
        if self.active_view == "charts":
            self._redraw_charts()

    def _start_connection(self, name: str, mac: str, dialog: tk.Toplevel, sn: str = ""):
        dialog.destroy()
        self.device_name = name
        self.device_mac = mac
        self.device_sn = sn or "--"
        self.battery_val = 0
        self.is_connecting = True
        self.dev_name_lbl.config(text=name)
        self.dot_canvas.itemconfig(self.dot_item, fill="#EAB308")
        self.apply_language()
        self.add_log(self.i18n.t("log_ble_connecting", name=name, mac=mac))

        async def connect_task():
            def on_ble_disconnected(_client):
                def _ui_disc():
                    if self.is_connected or self.is_connecting:
                        self.is_connecting = False
                        self.is_connected = False
                        self.dot_canvas.itemconfig(self.dot_item, fill="#EF4444")
                        self.apply_language()
                        self.add_log(self.i18n.t("log_ble_disconnected"))
                self.after(0, _ui_disc)

            try:
                self.ble_client = BleakClient(mac, disconnected_callback=on_ble_disconnected)
                await self.ble_client.connect()
                if not self.ble_client.is_connected:
                    raise RuntimeError("GATT connection failed")

                self.after(0, lambda: self.add_log(self.i18n.t("log_ble_connected_services")))

                # 1. Precise binding for NeuroSky write (039affa0) and notify (039afff4)
                NEUROSKY_NOTIFY_UUID = "039afff4-2c94-11e3-9e06-0002a5d5c51b"
                NEUROSKY_WRITE_UUID = "039affa0-2c94-11e3-9e06-0002a5d5c51b"
                ZKTECO_WRITE_HINTS = ("6e400002", "0000fff2", "0000fff1", "0000ffe9", "0000ff01")
                ZKTECO_NOTIFY_HINTS = ("6e400003", "0000fff4", "0000fff1", "0000ffe4", "0000ff02")
                SKIP_SVC_HINTS = ("00001800", "00001801", "0000180a", "0000180f")

                notify_char = None
                self.write_char = None
                is_neurosky = False

                for service in self.ble_client.services:
                    for ch in service.characteristics:
                        if ch.uuid.lower() == NEUROSKY_WRITE_UUID.lower():
                            self.write_char = ch
                            is_neurosky = True
                        elif ch.uuid.lower() == NEUROSKY_NOTIFY_UUID.lower():
                            notify_char = ch
                            is_neurosky = True

                # Prefer ZKTeco / Nordic UART / FFF0 characteristics before generic fallback
                if not self.write_char or not notify_char:
                    for service in self.ble_client.services:
                        su = service.uuid.lower()
                        if any(h in su for h in SKIP_SVC_HINTS):
                            continue
                        for ch in service.characteristics:
                            cu = ch.uuid.lower()
                            if not self.write_char and any(h in cu for h in ZKTECO_WRITE_HINTS) and ("write" in ch.properties or "write-without-response" in ch.properties):
                                self.write_char = ch
                            if not notify_char and any(h in cu for h in ZKTECO_NOTIFY_HINTS) and "notify" in ch.properties:
                                notify_char = ch

                # Generic fallback skipping standard GAP/GATT/DeviceInfo/Battery services
                if not self.write_char:
                    for service in self.ble_client.services:
                        if any(h in service.uuid.lower() for h in SKIP_SVC_HINTS):
                            continue
                        for ch in service.characteristics:
                            if "write" in ch.properties or "write-without-response" in ch.properties:
                                self.write_char = ch
                                break
                        if self.write_char:
                            break

                if not notify_char:
                    for service in self.ble_client.services:
                        if any(h in service.uuid.lower() for h in SKIP_SVC_HINTS):
                            continue
                        for ch in service.characteristics:
                            if "notify" in ch.properties and "2a19" not in ch.uuid.lower():
                                notify_char = ch
                                break
                        if notify_char:
                            break

                # 2. Instantiate ZKBrain core parser if DLL ready
                if zkbrain_dll:
                    if self.parser_handle:
                        zkbrain_dll.zkbrain_parser_destroy(self.parser_handle)
                    self.parser_handle = zkbrain_dll.zkbrain_parser_create()

                    self._c_brain_cb = BRAIN_DATA_CB(self._native_brain_data_cb)
                    self._c_raw_cb = RAW_WAVE_CB(self._native_raw_wave_cb)
                    self._c_gravity_cb = GRAVITY_CB(self._native_gravity_cb)
                    self._c_quat_cb = QUATERNION_CB(self._native_quaternion_cb)

                    zkbrain_dll.zkbrain_parser_set_callbacks(
                        self.parser_handle,
                        self._c_brain_cb,
                        self._c_raw_cb,
                        self._c_gravity_cb,
                        None,
                        self._c_quat_cb,
                        None
                    )

                # 2.5 Read Device Information (0x2A24 Model / 0x2A25 Serial) & Battery Service (0x2A19)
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
                                        self.battery_val = max(0, min(100, int(raw_bat[0])))
                                if "notify" in ch.properties:
                                    def on_bat_rx(_char, bdata: bytearray):
                                        if len(bdata) > 0:
                                            val = max(0, min(100, int(bdata[0])))
                                            self.after(0, lambda v=val: self._set_battery_ui(v))
                                    await self.ble_client.start_notify(ch.uuid, on_bat_rx)
                            except Exception:
                                pass

                # 3. Subscribe notify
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
                    self.after(0, lambda ch_uuid=notify_char.uuid: self.add_log(self.i18n.t("log_ble_subscribed", uuid=ch_uuid)))

                # 4. Auto-ignition: Dispatch protocol-matched start command (non-fatal)
                if self.write_char:
                    try:
                        use_resp = "write" in self.write_char.properties
                        if is_neurosky or name.lower().startswith(("mindwave", "mw", "tgam", "brainlink", "xpain")):
                            raw_pkt = make_xmw_packet(0x15)
                            await self.ble_client.write_gatt_char(self.write_char.uuid, raw_pkt, response=use_resp)
                            await asyncio.sleep(0.15)
                            band_pkt = make_xmw_packet(0x17)
                            await self.ble_client.write_gatt_char(self.write_char.uuid, band_pkt, response=use_resp)
                        else:
                            await self.ble_client.write_gatt_char(self.write_char.uuid, b"eeg_data_on:1;\n", response=use_resp)
                        self.after(0, lambda: self.add_log(self.i18n.t("log_auto_ignite_ok")))
                    except Exception as ign_err:
                        self.after(0, lambda e=ign_err: self.add_log(self.i18n.t("log_write_err", desc="Auto-ignite", err=e)))

                def on_connected_ui():
                    self.is_connecting = False
                    self.is_connected = True
                    self.dot_canvas.itemconfig(self.dot_item, fill="#22C55E")
                    self.apply_language()
                    self.add_log(self.i18n.t("log_ble_ready", sn=self.device_sn))

                self.after(0, on_connected_ui)

            except Exception as err:
                def on_fail(e=err):
                    self.is_connecting = False
                    self.is_connected = False
                    self.dot_canvas.itemconfig(self.dot_item, fill="#EF4444")
                    self.apply_language()
                    self.add_log(self.i18n.t("log_ble_conn_fail", err=e))
                self.after(0, on_fail)

        asyncio.run_coroutine_threadsafe(connect_task(), self.ble_loop)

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

        self.after(0, lambda: self._update_metrics(att, med, sig, delta, theta, low_alpha, high_alpha, low_beta, high_beta, low_gamma, mid_gamma, bat))

    def _native_raw_wave_cb(self, raw, user_data):
        self.after(0, lambda r=raw: self._update_raw_wave(r))

    def _native_gravity_cb(self, x, y, z, user_data):
        self.after(0, lambda gx=x, gy=y, gz=z: self._update_gravity(gx, gy, gz))

    def _native_quaternion_cb(self, q0, q1, q2, q3, user_data):
        self.after(0, lambda w=q0, x=q1, y=q2, z=q3: self._update_quaternion(w, x, y, z))

    def _update_gravity(self, x, y, z):
        self.mems_pitch = float(x)
        self.mems_roll = float(y)
        self.mems_yaw = float(z)
        self.mems_euler_lbl.config(text=f"Euler:  Roll: {self.mems_roll:.1f}°   Pitch: {self.mems_pitch:.1f}°   Yaw: {self.mems_yaw:.1f}°")

    def _update_quaternion(self, q0, q1, q2, q3):
        self.mems_q0 = float(q0)
        self.mems_q1 = float(q1)
        self.mems_q2 = float(q2)
        self.mems_q3 = float(q3)
        self.mems_quat_lbl.config(text=f"Quat:   Q0: {self.mems_q0:.3f}  Q1: {self.mems_q1:.3f}  Q2: {self.mems_q2:.3f}  Q3: {self.mems_q3:.3f}")

    def _update_raw_wave(self, raw):
        self.val_raw_eeg = raw
        self.cell_raw.config(text=str(raw))
        self.chart_history["chart_raw_eeg"].append(raw)
        self._charts_dirty = True

    def _update_metrics(self, att, med, sig, delta, theta, low_alpha, high_alpha, low_beta, high_beta, low_gamma, mid_gamma, bat=None):
        if bat is not None and 0 < bat <= 100:
            self._set_battery_ui(bat)
        self.val_attention = att
        self.val_meditation = med
        self.val_quality = sig
        self.val_delta = delta
        self.val_theta = theta
        self.val_low_alpha = low_alpha
        self.val_high_alpha = high_alpha
        self.val_low_beta = low_beta
        self.val_high_beta = high_beta
        self.val_low_gamma = low_gamma
        self.val_mid_gamma = mid_gamma

        self.cell_att.config(text=str(att))
        self.cell_med.config(text=str(med))
        self.cell_qua.config(text=str(sig))
        self.cell_del.config(text=str(delta))
        self.cell_the.config(text=str(theta))
        self.cell_l_alp.config(text=str(low_alpha))
        self.cell_h_alp.config(text=str(high_alpha))
        self.cell_l_bet.config(text=str(low_beta))
        self.cell_h_bet.config(text=str(high_beta))
        self.cell_l_gam.config(text=str(low_gamma))
        self.cell_m_gam.config(text=str(mid_gamma))

        self.chart_history["chart_signal_quality"].append(sig)
        self.chart_history["chart_attention"].append(att)
        self.chart_history["chart_meditation"].append(med)
        self.chart_history["chart_delta"].append(delta)
        self.chart_history["chart_theta"].append(theta)
        self.chart_history["chart_low_alpha"].append(low_alpha)
        self.chart_history["chart_high_alpha"].append(high_alpha)
        self.chart_history["chart_low_beta"].append(low_beta)
        self.chart_history["chart_high_beta"].append(high_beta)
        self.chart_history["chart_low_gamma"].append(low_gamma)
        self.chart_history["chart_mid_gamma"].append(mid_gamma)
        self._charts_dirty = True

    def _start_disconnection(self):
        self.add_log(self.i18n.t("log_ble_disconnecting"))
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
                    self.is_connecting = False
                    self.is_connected = False
                    self.dot_canvas.itemconfig(self.dot_item, fill="#EF4444")
                    self.apply_language()
                    self.add_log(self.i18n.t("log_ble_disconnected"))

                self.after(0, on_disconnected)

        if self.ble_loop:
            asyncio.run_coroutine_threadsafe(disconnect_task(), self.ble_loop)
        else:
            self.is_connecting = False
            self.is_connected = False
            self.apply_language()


if __name__ == "__main__":
    app = DeviceScreenApp()
    app.mainloop()
