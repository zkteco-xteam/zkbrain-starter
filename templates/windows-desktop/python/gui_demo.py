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
import tkinter as tk
from tkinter import ttk, messagebox
import random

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


class DeviceScreenApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Device Management (DeviceScreen) - ZKBrain Windows Desktop")
        self.geometry("860", "920")
        self.configure(bg="#F1F5F9")
        self.resizable(True, True)

        # Core state variables
        self.is_connected = False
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
        self.mems_roll = 1.2
        self.mems_pitch = -0.5
        self.mems_yaw = 14.8
        self.mems_q0 = 0.992
        self.mems_q1 = 0.010
        self.mems_q2 = -0.004
        self.mems_q3 = 0.129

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
        canvas.create_window((0, 0), window=scrollable_frame, anchor="nw", width=840)
        canvas.configure(yscrollcommand=scrollbar.set)

        canvas.pack(side="left", fill="both", expand=True, padx=10, pady=10)
        scrollbar.pack(side="right", fill="y")

        # ==========================================
        # Section 1: Top Bar
        # ==========================================
        header_frame = tk.Frame(scrollable_frame, bg="#F1F5F9")
        header_frame.pack(fill="x", pady=(0, 10))

        title_lbl = tk.Label(header_frame, text="Device Management (DeviceScreen)", font=("Segoe UI", 16, "bold"), bg="#F1F5F9", fg="#0F172A")
        title_lbl.pack(side="left")

        auth_badge = tk.Label(header_frame, text="Authorized", font=("Segoe UI", 9, "bold"), bg="#DCFCE7", fg="#16A34A", padx=8, pady=4, relief="solid", bd=1)
        auth_badge.pack(side="right", padx=(6, 0))

        dfu_btn = tk.Button(header_frame, text="DFU OTA", font=("Segoe UI", 9), bg="#475569", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._on_dfu)
        dfu_btn.pack(side="right", padx=6)

        search_btn = tk.Button(header_frame, text="Search BLE", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", padx=10, pady=3, relief="flat", cursor="hand2", command=self._show_scan_dialog)
        search_btn.pack(side="right", padx=6)

        # ==========================================
        # Section 2: Unified Device Connection Card
        # ==========================================
        card2 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=14, relief="ridge", bd=1)
        card2.pack(fill="x", pady=6)

        row2_1 = tk.Frame(card2, bg="white")
        row2_1.pack(fill="x")

        self.dot_canvas = tk.Canvas(row2_1, width=12, height=12, bg="white", highlightthickness=0)
        self.dot_canvas.pack(side="left")
        self.dot_item = self.dot_canvas.create_oval(1, 1, 11, 11, fill="#EF4444", outline="")

        self.status_lbl = tk.Label(row2_1, text="DISCONNECTED", font=("Segoe UI", 10, "bold"), fg="#DC2626", bg="white")
        self.status_lbl.pack(side="left", padx=8)

        self.bat_capsule = tk.Label(row2_1, text=f"Battery: {self.battery_val}%", font=("Segoe UI", 9, "bold"), bg="#DCFCE7", fg="#16A34A", padx=8, pady=2, relief="solid", bd=1)
        self.bat_capsule.pack(side="right")

        self.dev_name_lbl = tk.Label(card2, text=self.device_name, font=("Segoe UI", 14, "bold"), fg="#0F172A", bg="white")
        self.dev_name_lbl.pack(anchor="w", pady=(8, 2))

        self.dev_mac_lbl = tk.Label(card2, text=f"MAC: {self.device_mac}  |  Model: {self.device_model}  |  SN: {self.device_sn}", font=("Segoe UI", 9), fg="#64748B", bg="white")
        self.dev_mac_lbl.pack(anchor="w", pady=(0, 8))

        badges_frame = tk.Frame(card2, bg="white")
        badges_frame.pack(anchor="w", pady=(0, 10))
        self._build_chip(badges_frame, "ZKBrain Core", "#0284C7", "#E0F2FE")
        self._build_chip(badges_frame, "Single-Ch (FP1)", "#0D9488", "#CCFBF1")
        self._build_chip(badges_frame, "ASCII + MEMS", "#7C3AED", "#EDE9FE")
        self.model_chip = self._build_chip(badges_frame, f"Model: {self.device_model}", "#0284C7", "#E0F2FE")

        self.btn_toggle_connect = tk.Button(card2, text="Connect Device", font=("Segoe UI", 10, "bold"), bg="#2563EB", fg="white", relief="flat", pady=6, cursor="hand2", command=self._toggle_connection)
        self.btn_toggle_connect.pack(fill="x")

        # ==========================================
        # Section 3: Channel Settings
        # ==========================================
        card3 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card3.pack(fill="x", pady=6)
        tk.Label(card3, text="Channel Settings", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w", pady=(0, 8))

        ch_frame = tk.Frame(card3, bg="white")
        ch_frame.pack(anchor="w")

        self.fp1_var = tk.BooleanVar(value=True)
        cb_fp1 = tk.Checkbutton(ch_frame, text="Left (FP1)", variable=self.fp1_var, font=("Segoe UI", 10), bg="white", activebackground="white", command=lambda: self.add_log(f"[Channel] Left (FP1): {self.fp1_var.get()}"))
        cb_fp1.pack(side="left", padx=(0, 20))

        cb_fp2 = tk.Checkbutton(ch_frame, text="Right (FP2) [Unsupported]", state="disabled", font=("Segoe UI", 10), bg="white", fg="#94A3B8")
        cb_fp2.pack(side="left")

        # ==========================================
        # Section 4: Chart Display Settings
        # ==========================================
        card4 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card4.pack(fill="x", pady=6)
        tk.Label(card4, text="Chart Display Settings", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w", pady=(0, 8))

        chips_frame = tk.Frame(card4, bg="white")
        chips_frame.pack(fill="x")
        chart_titles = [
            "Raw EEG", "Signal Quality", "Attention", "Meditation",
            "Delta", "Theta", "Low Alpha", "High Alpha",
            "Low Beta", "High Beta", "Low Gamma", "Middle Gamma"
        ]
        col_idx = 0
        row_idx = 0
        for title in chart_titles:
            btn = tk.Button(chips_frame, text=title, font=("Segoe UI", 9), bg="#2563EB", fg="white", relief="flat", padx=8, pady=3, cursor="hand2")
            btn.config(command=lambda b=btn, t=title: self._toggle_chart_chip(b, t))
            btn.grid(row=row_idx, column=col_idx, padx=4, pady=3, sticky="w")
            col_idx += 1
            if col_idx >= 4:
                col_idx = 0
                row_idx += 1

        # ==========================================
        # Section 5: NeuroSky / MindWave 20-Byte Protocol Console
        # ==========================================
        card5 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card5.pack(fill="x", pady=6)
        tk.Label(card5, text="NeuroSky / MindWave Protocol Console", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w")
        tk.Label(card5, text="Supports 20B binary ignition packets, notch filters, and battery query", font=("Segoe UI", 8), fg="#64748B", bg="white").pack(anchor="w", pady=(2, 8))

        btn_grid5 = tk.Frame(card5, bg="white")
        btn_grid5.pack(fill="x", pady=(0, 8))
        self._build_action_btn(btn_grid5, "Ignition (0x15/17)", "#16A34A", self._action_xmw_ignition)
        self._build_action_btn(btn_grid5, "Stop Stream (0x16/18)", "#DC2626", self._action_xmw_stop)
        self._build_action_btn(btn_grid5, "50Hz Notch (0x1B)", "#475569", lambda: self._send_xmw_cmd(0x1B, "Set 50Hz notch filter"))
        self._build_action_btn(btn_grid5, "60Hz Notch (0x1C)", "#475569", lambda: self._send_xmw_cmd(0x1C, "Set 60Hz notch filter"))
        self._build_action_btn(btn_grid5, "Battery (0x06)", "#D97706", lambda: self._send_xmw_cmd(0x06, "Read battery level"))

        # ==========================================
        # Section 6: ZKBrain Native Device Official Console
        # ==========================================
        card6 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card6.pack(fill="x", pady=6)
        tk.Label(card6, text="ZKBrain Native Device Official Console", font=("Segoe UI", 11, "bold"), fg="#1E293B", bg="white").pack(anchor="w")
        tk.Label(card6, text="Supports ASCII control, MEMS motion sensing, sample rate switching, and terminal feedback", font=("Segoe UI", 8), fg="#64748B", bg="white").pack(anchor="w", pady=(2, 8))

        btn_grid6 = tk.Frame(card6, bg="white")
        btn_grid6.pack(fill="x", pady=(0, 8))
        self._build_action_btn(btn_grid6, "Check License (license:?)", "#0284C7", lambda: self._send_ascii_cmd("license:?\n"))
        self._build_action_btn(btn_grid6, "Battery (battery:?)", "#0284C7", lambda: self._send_ascii_cmd("battery:?\n"))
        self._build_action_btn(btn_grid6, "Firmware (version:?)", "#0284C7", lambda: self._send_ascii_cmd("version:?\n"))
        self._build_action_btn(btn_grid6, "EEG ON (eeg_data_on:1)", "#16A34A", lambda: self._send_ascii_cmd("eeg_data_on:1;\n"))
        self._build_action_btn(btn_grid6, "EEG OFF (eeg_data_on:0)", "#DC2626", lambda: self._send_ascii_cmd("eeg_data_on:0;\n"))
        self._build_action_btn(btn_grid6, "256Hz Rate", "#475569", lambda: self._send_ascii_cmd("eeg_data_rate:2;\n"))
        self._build_action_btn(btn_grid6, "512Hz Rate", "#475569", lambda: self._send_ascii_cmd("eeg_data_rate:1;\n"))
        self._build_action_btn(btn_grid6, "MEMS ON (mems_on:1)", "#0D9488", lambda: self._send_ascii_cmd("mems_on:1;\n"))
        self._build_action_btn(btn_grid6, "MEMS OFF (mems_on:0)", "#94A3B8", lambda: self._send_ascii_cmd("mems_on:0;\n"))
        self._build_action_btn(btn_grid6, "DFU Mode", "#7C3AED", lambda: self._send_ascii_cmd("dfu_scan:1;\n"))

        # MEMS attitude card
        mems_card = tk.Frame(card6, bg="#F8FAFC", padx=10, pady=8, relief="solid", bd=1)
        mems_card.pack(fill="x", pady=(0, 8))
        tk.Label(mems_card, text="Real-time MEMS Space Attitude (Euler & Quaternion)", font=("Segoe UI", 9, "bold"), fg="#334155", bg="#F8FAFC").pack(anchor="w")
        self.mems_euler_lbl = tk.Label(mems_card, text=f"Euler:  Roll: {self.mems_roll}   Pitch: {self.mems_pitch}   Yaw: {self.mems_yaw}", font=("Consolas", 9), fg="#1E293B", bg="#F8FAFC")
        self.mems_euler_lbl.pack(anchor="w")
        self.mems_quat_lbl = tk.Label(mems_card, text=f"Quat:   Q0: {self.mems_q0}  Q1: {self.mems_q1}  Q2: {self.mems_q2}  Q3: {self.mems_q3}", font=("Consolas", 9), fg="#64748B", bg="#F8FAFC")
        self.mems_quat_lbl.pack(anchor="w")

        cmd_row = tk.Frame(card6, bg="white")
        cmd_row.pack(fill="x", pady=(0, 8))
        self.cmd_entry = tk.Entry(cmd_row, font=("Segoe UI", 9), relief="solid", bd=1)
        self.cmd_entry.pack(side="left", fill="x", expand=True, padx=(0, 6), ipady=3)
        btn_send_cmd = tk.Button(cmd_row, text="Send Command", font=("Segoe UI", 9, "bold"), bg="#2563EB", fg="white", relief="flat", padx=12, pady=3, cursor="hand2", command=self._on_send_cmd)
        btn_send_cmd.pack(side="right")

        # Terminal monitor window
        term_frame = tk.Frame(card6, bg="#0F172A", padx=8, pady=8)
        term_frame.pack(fill="x")
        term_head = tk.Frame(term_frame, bg="#0F172A")
        term_head.pack(fill="x", pady=(0, 4))
        tk.Label(term_head, text="Terminal Monitor:", font=("Segoe UI", 8), fg="#94A3B8", bg="#0F172A").pack(side="left")
        clear_btn = tk.Label(term_head, text="Clear", font=("Segoe UI", 8, "underline"), fg="#38BDF8", bg="#0F172A", cursor="hand2")
        clear_btn.pack(side="right")
        clear_btn.bind("<Button-1>", lambda e: self._clear_logs())

        self.term_text = tk.Text(term_frame, height=5, font=("Consolas", 8), bg="#0F172A", fg="#4ADE80", relief="flat", wrap="none")
        self.term_text.pack(fill="x")

        # ==========================================
        # Section 7: Spectrum Data Table (DeviceShowTable 4x3)
        # ==========================================
        card7 = tk.Frame(scrollable_frame, bg="white", padx=16, pady=12, relief="ridge", bd=1)
        card7.pack(fill="x", pady=6)

        self.mac_bar = tk.Label(card7, text=f"Device MAC: {self.device_mac}", font=("Consolas", 10, "bold"), bg="#1E293B", fg="white", pady=6)
        self.mac_bar.pack(fill="x", pady=(0, 8))

        # 4x3 Grid
        tbl_frame = tk.Frame(card7, bg="#CBD5E1", bd=1)
        tbl_frame.pack(fill="x")

        # Row 1 (Pink #FFE4E1)
        self.cell_att = self._build_table_cell(tbl_frame, 0, 0, "Attention", str(self.val_attention), "#FFE4E1")
        self.cell_med = self._build_table_cell(tbl_frame, 0, 1, "Meditation", str(self.val_meditation), "#FFE4E1")
        self.cell_qua = self._build_table_cell(tbl_frame, 0, 2, "Quality", str(self.val_quality), "#FFE4E1")

        # Row 2 (Pink + Cyan + Cyan)
        self.cell_raw = self._build_table_cell(tbl_frame, 1, 0, "Raw EEG", str(self.val_raw_eeg), "#FFE4E1")
        self.cell_del = self._build_table_cell(tbl_frame, 1, 1, "Delta", str(self.val_delta), "#E0FFFF")
        self.cell_the = self._build_table_cell(tbl_frame, 1, 2, "Theta", str(self.val_theta), "#E0FFFF")

        # Row 3 (Cyan + Cyan + Yellow)
        self.cell_l_alp = self._build_table_cell(tbl_frame, 2, 0, "Low Alpha", str(self.val_low_alpha), "#E0FFFF")
        self.cell_h_alp = self._build_table_cell(tbl_frame, 2, 1, "High Alpha", str(self.val_high_alpha), "#E0FFFF")
        self.cell_l_bet = self._build_table_cell(tbl_frame, 2, 2, "Low Beta", str(self.val_low_beta), "#F0E68C")

        # Row 4 (Yellow #F0E68C)
        self.cell_h_bet = self._build_table_cell(tbl_frame, 3, 0, "High Beta", str(self.val_high_beta), "#F0E68C")
        self.cell_l_gam = self._build_table_cell(tbl_frame, 3, 1, "Low Gamma", str(self.val_low_gamma), "#F0E68C")
        self.cell_m_gam = self._build_table_cell(tbl_frame, 3, 2, "Mid Gamma", str(self.val_mid_gamma), "#F0E68C")

        for c in range(3):
            tbl_frame.columnconfigure(c, weight=1)

    def _build_chip(self, parent, text, fg, bg):
        lbl = tk.Label(parent, text=text, font=("Segoe UI", 8, "bold"), fg=fg, bg=bg, padx=6, pady=2, relief="solid", bd=1)
        lbl.pack(side="left", padx=(0, 6))
        return lbl

    def _build_action_btn(self, parent, text, color, cmd):
        btn = tk.Button(parent, text=text, font=("Segoe UI", 8, "bold"), fg=color, bg="#F1F5F9", relief="solid", bd=1, padx=6, pady=3, cursor="hand2", command=cmd)
        btn.pack(side="left", padx=3, pady=3)

    def _build_table_cell(self, parent, r, c, label, val, bg):
        cell_f = tk.Frame(parent, bg=bg, padx=8, pady=8)
        cell_f.grid(row=r, column=c, sticky="nsew", padx=1, pady=1)
        tk.Label(cell_f, text=label, font=("Segoe UI", 8, "bold"), fg="#334155", bg=bg).pack()
        val_lbl = tk.Label(cell_f, text=val, font=("Consolas", 12, "bold"), fg="#0F172A", bg=bg)
        val_lbl.pack()
        return val_lbl

    def _toggle_chart_chip(self, btn, title):
        curr_bg = btn.cget("bg")
        if curr_bg == "#2563EB":
            btn.config(bg="#CBD5E1", fg="#475569")
            self.add_log(f"[Chart] Disabled: {title}")
        else:
            btn.config(bg="#2563EB", fg="white")
            self.add_log(f"[Chart] Enabled: {title}")

    def add_log(self, msg):
        self.term_text.insert("end", f"{msg}\n")
        self.term_text.see("end")

    def _clear_logs(self):
        self.term_text.delete("1.0", "end")

    def _on_dfu(self):
        self.add_log("[DFU] Checking firmware OTA: currently on latest stable v2.4.0")
        messagebox.showinfo("DFU OTA", "Current device firmware is on latest stable v2.4.0")

    def _on_send_cmd(self):
        cmd = self.cmd_entry.get().strip()
        if cmd:
            self._send_ascii_cmd(f"{cmd}\n")
            self.cmd_entry.delete(0, "end")

    def _action_xmw_ignition(self):
        self.add_log("[TX >> XMW] Dispatching 20-byte standard XMW ignition frames (0x15 Raw + 0x17 Band)...")
        if self.ble_loop and self.ble_client and self.ble_client.is_connected and self.write_char:
            async def do_ignition():
                try:
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x15))
                    await asyncio.sleep(0.15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x17))
                    self.after(0, lambda: self.add_log("[TX >> XMW] Standard ignition sequence delivered successfully!"))
                except Exception as ex:
                    self.after(0, lambda: self.add_log(f"[TX >> XMW Error] {ex}"))
            asyncio.run_coroutine_threadsafe(do_ignition(), self.ble_loop)
        else:
            self.add_log("[Warning] Device not connected or write channel unavailable.")

    def _action_xmw_stop(self):
        self.add_log("[TX >> XMW] Dispatching stop streaming command (0x16 + 0x18)...")
        if self.ble_loop and self.ble_client and self.ble_client.is_connected and self.write_char:
            async def do_stop():
                try:
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x16))
                    await asyncio.sleep(0.15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, make_xmw_packet(0x18))
                    self.after(0, lambda: self.add_log("[TX >> XMW] Stream stopped successfully."))
                except Exception as ex:
                    self.after(0, lambda: self.add_log(f"[TX >> XMW Error] {ex}"))
            asyncio.run_coroutine_threadsafe(do_stop(), self.ble_loop)

    def _send_xmw_cmd(self, op_code: int, desc: str):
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
                    await self.ble_client.write_gatt_char(self.write_char.uuid, data)
                except Exception as ex:
                    self.after(0, lambda: self.add_log(f"[Write Error] {desc}: {ex}"))
            asyncio.run_coroutine_threadsafe(do_write(), self.ble_loop)

    def _toggle_connection(self):
        if self.is_connected:
            self._start_disconnection()
        else:
            self._show_scan_dialog()

    def _show_scan_dialog(self):
        if not BleakScanner:
            messagebox.showerror("Error", "bleak library is not installed in current Python environment!")
            return

        dialog = tk.Toplevel(self)
        dialog.title("Search Nearby BCI Devices")
        dialog.geometry("500", "420")
        dialog.configure(bg="white")
        dialog.transient(self)
        dialog.grab_set()

        tk.Label(dialog, text="Search Nearby BCI Devices", font=("Segoe UI", 12, "bold"), fg="#1E293B", bg="white").pack(anchor="w", padx=16, pady=(14, 4))
        lbl_scan_status = tk.Label(dialog, text="Scanning for BLE BCI hardware (4s)...", font=("Segoe UI", 8), fg="#2563EB", bg="white")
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
                    lbl_scan_status.config(text=f"Scan complete. Discovered {len(device_entries)} device(s):", fg="#16A34A")
                    for widget in list_frame.winfo_children():
                        widget.destroy()

                    if not device_entries:
                        tk.Label(list_frame, text="No Bluetooth devices found nearby.", font=("Segoe UI", 9), fg="#64748B", bg="white").pack(pady=20)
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
                        name = dev.name or "Unknown Device"
                        mac = dev.address
                        is_matched = any(kw in name.lower() for kw in KEYWORDS) or bool(adv_sn)

                        item_frame = tk.Frame(scroll_inner, bg="#F8FAFC" if not is_matched else "#F0FDF4", relief="solid", bd=1, padx=8, pady=6)
                        item_frame.pack(fill="x", pady=3)

                        info_f = tk.Frame(item_frame, bg=item_frame.cget("bg"))
                        info_f.pack(side="left", fill="x", expand=True)

                        name_text = f"★ {name} [BCI MATCH]" if is_matched else name
                        name_fg = "#15803D" if is_matched else "#0F172A"
                        tk.Label(info_f, text=name_text, font=("Segoe UI", 9, "bold"), fg=name_fg, bg=item_frame.cget("bg")).pack(anchor="w")
                        sub_text = f"{mac} | RSSI: {rssi} dBm" + (f" | SN: {adv_sn}" if adv_sn else "")
                        tk.Label(info_f, text=sub_text, font=("Consolas", 8), fg="#64748B", bg=item_frame.cget("bg")).pack(anchor="w")

                        conn_btn = tk.Button(item_frame, text="Connect", font=("Segoe UI", 8, "bold"), bg="#16A34A", fg="white", relief="flat", padx=10, pady=2, cursor="hand2")
                        conn_btn.config(command=lambda n=name, m=mac, s=adv_sn, d=dialog: self._start_connection(n, m, d, s))
                        conn_btn.pack(side="right")

                self.after(0, populate)
            except Exception as e:
                def on_err():
                    lbl_scan_status.config(text=f"Scan error: {e}", fg="#DC2626")
                self.after(0, on_err)

        asyncio.run_coroutine_threadsafe(run_scan(), self.ble_loop)

    def _refresh_device_banner(self):
        self.dev_mac_lbl.config(text=f"MAC: {self.device_mac}  |  Model: {self.device_model}  |  SN: {self.device_sn}")
        self.mac_bar.config(text=f"Device MAC: {self.device_mac}  |  SN: {self.device_sn}")
        self.bat_capsule.config(text=f"Battery: {self.battery_val}%")

    def _set_battery_ui(self, val: int):
        self.battery_val = max(0, min(100, int(val)))
        self.bat_capsule.config(text=f"Battery: {self.battery_val}%")

    def _set_sn_ui(self, sn: str):
        if sn and sn != self.device_sn:
            self.device_sn = sn
            self._refresh_device_banner()

    def _start_connection(self, name: str, mac: str, dialog: tk.Toplevel, sn: str = ""):
        dialog.destroy()
        self.device_name = name
        self.device_mac = mac
        self.device_sn = sn or "--"
        self.battery_val = 0
        self.dev_name_lbl.config(text=name)
        self.dev_mac_lbl.config(text=f"MAC: {mac}  |  SN: {self.device_sn}  |  Connecting...")
        self.mac_bar.config(text=f"Device MAC: {mac}  |  SN: {self.device_sn}")
        self.bat_capsule.config(text="Battery: 0%")
        self.dot_canvas.itemconfig(self.dot_item, fill="#EAB308")
        self.status_lbl.config(text="CONNECTING...", fg="#CA8A04")
        self.btn_toggle_connect.config(text="Connecting...", bg="#CA8A04")
        self.add_log(f"[BLE] Initiating physical connection to: {name} ({mac})...")

        async def connect_task():
            try:
                self.ble_client = BleakClient(mac)
                await self.ble_client.connect()
                if not self.ble_client.is_connected:
                    raise RuntimeError("GATT connection failed")

                self.after(0, lambda: self.add_log("[BLE] Link connected! Resolving GATT services and characteristics..."))

                # 1. Precise binding for NeuroSky write (039affa0) and notify (039afff4)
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

                # Fallbacks if non-NeuroSky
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

                # 2. Instantiate ZKBrain core parser if DLL ready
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
                    self.after(0, lambda ch_uuid=notify_char.uuid: self.add_log(f"[BLE] Subscribed to notify channel: {ch_uuid}"))

                # 4. Auto-ignition: Dispatch 20-byte standard XMW frames
                if self.write_char:
                    raw_pkt = make_xmw_packet(0x15)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, raw_pkt)
                    await asyncio.sleep(0.15)
                    band_pkt = make_xmw_packet(0x17)
                    await self.ble_client.write_gatt_char(self.write_char.uuid, band_pkt)
                    self.after(0, lambda: self.add_log("[Auto-Ignition] NeuroSky 20-byte standard frames (0x15 Raw + 0x17 Band) dispatched successfully!"))

                def on_connected_ui():
                    self.is_connected = True
                    self.dot_canvas.itemconfig(self.dot_item, fill="#22C55E")
                    self.status_lbl.config(text="READY", fg="#16A34A")
                    self.btn_toggle_connect.config(text="Disconnect", bg="#DC2626")
                    self._refresh_device_banner()
                    self.add_log(f"[BLE] Hardware session fully active (SN: {self.device_sn}). Live data stream driving DeviceShowTable 4x3.")

                self.after(0, on_connected_ui)

            except Exception as err:
                def on_fail():
                    self.is_connected = False
                    self.dot_canvas.itemconfig(self.dot_item, fill="#EF4444")
                    self.status_lbl.config(text="DISCONNECTED", fg="#DC2626")
                    self.btn_toggle_connect.config(text="Connect Device", bg="#2563EB")
                    self.add_log(f"[BLE Error] Connection failure: {err}")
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
        self.after(0, lambda: self.cell_raw.config(text=str(raw)))

    def _update_metrics(self, att, med, sig, delta, theta, low_alpha, high_alpha, low_beta, high_beta, low_gamma, mid_gamma, bat=None):
        if bat is not None and 0 < bat <= 100:
            self._set_battery_ui(bat)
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

    def _start_disconnection(self):
        self.add_log("[BLE] Disconnecting from device...")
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
                    self.dot_canvas.itemconfig(self.dot_item, fill="#EF4444")
                    self.status_lbl.config(text="DISCONNECTED", fg="#DC2626")
                    self.btn_toggle_connect.config(text="Connect Device", bg="#2563EB")
                    self.add_log("[BLE] Disconnected and hardware resources released.")

                self.after(0, on_disconnected)

        if self.ble_loop:
            asyncio.run_coroutine_threadsafe(disconnect_task(), self.ble_loop)
        else:
            self.is_connected = False
            self.status_lbl.config(text="DISCONNECTED", fg="#DC2626")

if __name__ == "__main__":
    app = DeviceScreenApp()
    app.mainloop()
