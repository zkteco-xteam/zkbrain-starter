"""
ZKBrain Raspberry Pi / Linux IoT Edge Fatigue Alert Daemon
Technical Support: ZKTeco Brain-Computer Interface Division
Features:
  - Real Bleak BLE client with service and characteristic enumeration
  - NeuroSky XMW 20-byte standard ignition packet dispatch (0x15 Raw + 0x17 Band)
  - Real-time binary EEG streaming and ThinkGear / XMW / ASCII protocol parser
  - Dynamic cognitive fatigue index computation and threshold alerting
  - Raspberry Pi GPIO buzzer actuation with graceful non-Pi emulation fallback
  - Watchdog auto-healing and reconnection state machine
  - Shared edge state export for edge_web_dashboard.py real-time API
  - Bilingual log output via ZKBRAIN_LANG=zh|en or --lang zh|en
"""

import sys
import os
import time
import json
import asyncio
from typing import Optional, Dict, Any, List
from bleak import BleakScanner, BleakClient

# -----------------------------------------------------------------------------
# Bilingual Localization (ZKBRAIN_LANG=zh|en or --lang zh|en, default: en)
# -----------------------------------------------------------------------------
_CURRENT_LANG = "en"


def _normalize_lang(val: Optional[str]) -> str:
    if not val:
        return "en"
    return "zh" if val.strip().lower().startswith("zh") else "en"


def init_lang(argv: Optional[List[str]] = None) -> str:
    """Resolve runtime log language from --lang CLI arg or ZKBRAIN_LANG env."""
    global _CURRENT_LANG
    lang = os.environ.get("ZKBRAIN_LANG", "en")
    args = argv if argv is not None else sys.argv[1:]
    for idx, arg in enumerate(args):
        if arg.startswith("--lang="):
            lang = arg.split("=", 1)[1]
        elif arg == "--lang" and idx + 1 < len(args):
            lang = args[idx + 1]
    _CURRENT_LANG = _normalize_lang(lang)
    return _CURRENT_LANG


def tr(zh: str, en: str) -> str:
    return zh if _CURRENT_LANG == "zh" else en


init_lang()

# -----------------------------------------------------------------------------
# Configuration Constants
# -----------------------------------------------------------------------------
FATIGUE_THRESHOLD = 75     # Fatigue index alarm threshold (0-100)
ATTENTION_THRESHOLD = 30   # Distraction threshold (0-100)
STATE_FILE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "edge_state.json")

# NeuroSky / XMW Standard GATT UUIDs
NEUROSKY_SERVICE_UUID = "039afff0-2c94-11e3-9e06-0002a5d5c51b"
NEUROSKY_WRITE_CHAR_UUID = "039affa0-2c94-11e3-9e06-0002a5d5c51b"
NEUROSKY_NOTIFY_CHAR_RAW_UUID = "039afff4-2c94-11e3-9e06-0002a5d5c51b"
NEUROSKY_NOTIFY_CHAR_BAND_UUID = "039afff8-2c94-11e3-9e06-0002a5d5c51b"

# Nordic UART (NUS) for proprietary series
NUS_SERVICE_UUID = "6e400001-b5a3-f393-e0a9-e50e24dcca9e"
NUS_RX_WRITE_UUID = "6e400002-b5a3-f393-e0a9-e50e24dcca9e"
NUS_TX_NOTIFY_UUID = "6e400003-b5a3-f393-e0a9-e50e24dcca9e"

# -----------------------------------------------------------------------------
# Hardware GPIO Setup (Raspberry Pi compatibility shim)
# -----------------------------------------------------------------------------
try:
    import RPi.GPIO as GPIO
    GPIO.setmode(GPIO.BCM)
    GPIO_BUZZER_PIN = 18
    GPIO.setup(GPIO_BUZZER_PIN, GPIO.OUT)
    HAS_HARDWARE_GPIO = True
except Exception:
    HAS_HARDWARE_GPIO = False

def trigger_hardware_alarm(enable: bool) -> bool:
    """Actuate hardware buzzer or log emulation state."""
    if HAS_HARDWARE_GPIO:
        try:
            GPIO.output(GPIO_BUZZER_PIN, GPIO.HIGH if enable else GPIO.LOW)
        except Exception:
            pass
    return enable

# -----------------------------------------------------------------------------
# NeuroSky 20-Byte Standard XMW Ignition Frame Generator
# -----------------------------------------------------------------------------
def make_xmw_packet(op_code: int) -> bytearray:
    """
    Generate official NeuroSky / XMW 20-byte binary ignition packet.
    Contract:
      - Byte 0: Header 0x77
      - Byte 1: Length 0x01
      - Byte 2: OpCode (0x15: Raw 512Hz ON, 0x17: 8-Band ON, 0x06: Battery)
      - Bytes 3-18: Reserved (0x00)
      - Byte 19: Checksum = (sum(pkt[1:19]) ^ 0xFF) & 0xFF
    """
    pkt = bytearray(20)
    pkt[0] = 0x77
    pkt[1] = 0x01
    pkt[2] = op_code & 0xFF
    checksum = sum(pkt[1:19])
    pkt[19] = (checksum ^ 0xFF) & 0xFF
    return pkt

# -----------------------------------------------------------------------------
# Dynamic Fatigue Calculation Engine
# -----------------------------------------------------------------------------
def compute_fatigue(attention: int, meditation: int, bands: Dict[str, int]) -> int:
    """
    Compute dynamic cognitive fatigue index (0 ~ 100).
    Combines attention exhaustion and spectral power ratios:
      - Inverse attention & drowsiness weighting
      - Slow waves (Theta + Alpha) vs Fast waves (Beta + Gamma)
    """
    # Base estimation from Attention and Meditation
    base_fatigue = max(0, min(100, int((100 - attention) * 0.7 + (meditation * 0.3))))

    # Spectral power ratio refinement if 8 bands available
    if bands and "theta" in bands and "low_beta" in bands:
        theta = max(1, bands.get("theta", 0))
        alpha = max(1, bands.get("low_alpha", 0) + bands.get("high_alpha", 0))
        beta = max(1, bands.get("low_beta", 0) + bands.get("high_beta", 0))
        gamma = max(1, bands.get("low_gamma", 0) + bands.get("mid_gamma", 0))

        ratio = (theta + alpha) / float(beta + gamma)
        # Normalize typical ratio (0.5 ~ 3.5) into 0 ~ 100
        spectral_fatigue = max(0, min(100, int((ratio - 0.5) / 3.0 * 100)))
        return max(0, min(100, int(base_fatigue * 0.4 + spectral_fatigue * 0.6)))

    return base_fatigue

# -----------------------------------------------------------------------------
# ThinkGear / XMW Binary Stream Parser
# -----------------------------------------------------------------------------
class ThinkGearStreamParser:
    """
    Streaming binary parser for ThinkGear / XMW packets.
    Extracts signal quality, attention, meditation, 8-band powers, and raw microvolt EEG.
    """
    def __init__(self):
        self.buffer = bytearray()
        self.signal_quality = 200
        self.attention = 50
        self.meditation = 50
        self.raw_eeg = 0
        self.bands = {
            "delta": 0, "theta": 0, "low_alpha": 0, "high_alpha": 0,
            "low_beta": 0, "high_beta": 0, "low_gamma": 0, "mid_gamma": 0
        }
        self.packet_count = 0

    def feed(self, data: bytes) -> bool:
        self.buffer.extend(data)
        updated = False

        while len(self.buffer) >= 3:
            # Sync bytes: 0xAA 0xAA
            if self.buffer[0] != 0xAA or self.buffer[1] != 0xAA:
                del self.buffer[0]
                continue

            payload_len = self.buffer[2]
            if payload_len == 0xAA:
                # Extra sync byte
                del self.buffer[0]
                continue

            if payload_len > 169:
                # Invalid length, drop sync
                del self.buffer[:2]
                continue

            # Full packet: 2 sync + 1 len + payload + 1 checksum
            total_len = 3 + payload_len + 1
            if len(self.buffer) < total_len:
                break  # Wait for more bytes

            payload = self.buffer[3:3 + payload_len]
            chksum = self.buffer[3 + payload_len]
            expected_chksum = (~sum(payload)) & 0xFF

            if chksum == expected_chksum:
                self._parse_payload(payload)
                self.packet_count += 1
                updated = True
                del self.buffer[:total_len]
            else:
                # Checksum mismatch, discard first sync byte
                del self.buffer[0]

        return updated

    def _parse_payload(self, payload: bytearray):
        i = 0
        n = len(payload)
        while i < n:
            code = payload[i]
            if code >= 0x80:
                # Extended code (multi-byte)
                if i + 1 >= n:
                    break
                val_len = payload[i + 1]
                data = payload[i + 2:i + 2 + val_len]
                if code == 0x80 and len(data) >= 2:
                    # 16-bit signed raw wave
                    raw_val = int.from_bytes(data[:2], byteorder='big', signed=True)
                    self.raw_eeg = raw_val
                elif code == 0x83 and len(data) >= 24:
                    # 8 ASIC power bands (3 bytes each big-endian unsigned)
                    self.bands = {
                        "delta": int.from_bytes(data[0:3], 'big'),
                        "theta": int.from_bytes(data[3:6], 'big'),
                        "low_alpha": int.from_bytes(data[6:9], 'big'),
                        "high_alpha": int.from_bytes(data[9:12], 'big'),
                        "low_beta": int.from_bytes(data[12:15], 'big'),
                        "high_beta": int.from_bytes(data[15:18], 'big'),
                        "low_gamma": int.from_bytes(data[18:21], 'big'),
                        "mid_gamma": int.from_bytes(data[21:24], 'big'),
                    }
                i += 2 + val_len
            else:
                # Single-byte code
                if i + 1 >= n:
                    break
                val = payload[i + 1]
                if code == 0x02:
                    self.signal_quality = val
                elif code == 0x04:
                    self.attention = val
                elif code == 0x05:
                    self.meditation = val
                i += 2

# -----------------------------------------------------------------------------
# State Storage & Persistence (for Web Dashboard API)
# -----------------------------------------------------------------------------
def write_edge_state(state: Dict[str, Any]):
    """Atomically write runtime telemetry state to edge_state.json."""
    tmp_path = STATE_FILE_PATH + ".tmp"
    try:
        with open(tmp_path, "w", encoding="utf-8") as f:
            json.dump(state, f, indent=2)
        if os.path.exists(STATE_FILE_PATH):
            os.replace(tmp_path, STATE_FILE_PATH)
        else:
            os.rename(tmp_path, STATE_FILE_PATH)
    except Exception:
        pass

# -----------------------------------------------------------------------------
# Emulation Runner (Used when running in mock mode or when no hardware is found)
# -----------------------------------------------------------------------------
async def run_emulation_loop(duration_seconds: Optional[int] = None):
    """Graceful simulation mode when physical BLE hardware is unavailable."""
    print(f"[{time.strftime('%H:%M:%S')}] " + tr(
        "[仿真] 正在启动高保真脑电仿真引擎...",
        "[EMULATION] Starting high-fidelity BCI emulation engine..."
    ))
    import random
    attn = 75
    medi = 68
    step = 0

    while True:
        if duration_seconds is not None and step >= duration_seconds:
            break

        step += 1
        # Realistic cognitive drift
        attn = max(10, min(100, attn + random.randint(-4, 4)))
        medi = max(10, min(100, medi + random.randint(-3, 3)))
        raw = random.randint(-120, 120)

        bands = {
            "delta": 12000 + random.randint(-500, 500),
            "theta": 8000 + random.randint(-400, 400),
            "low_alpha": 15000 + random.randint(-600, 600),
            "high_alpha": 21000 + random.randint(-800, 800),
            "low_beta": 18000 + random.randint(-700, 700),
            "high_beta": 11000 + random.randint(-500, 500),
            "low_gamma": 4500 + random.randint(-300, 300),
            "mid_gamma": 2000 + random.randint(-200, 200)
        }

        fatigue = compute_fatigue(attn, medi, bands)
        alarm = (attn < ATTENTION_THRESHOLD) or (fatigue > FATIGUE_THRESHOLD)
        trigger_hardware_alarm(alarm)

        alarm_str = tr("🚨 疲劳报警中", "🚨 ALARM ACTIVE") if alarm else tr("⚪ 正常", "⚪ Normal")
        print(tr(
            f"[{time.strftime('%H:%M:%S')}] [仿真] 专注: {attn:2d} | 放松: {medi:2d} | 疲劳: {fatigue:2d} | 状态: {alarm_str}",
            f"[{time.strftime('%H:%M:%S')}] [EMULATION] Attn: {attn:2d} | Medi: {medi:2d} | Fatigue: {fatigue:2d} | Status: {alarm_str}"
        ))

        state = {
            "connected": True,
            "mode": "EMULATION",
            "device_name": "ZKBrain-PRO-Simulated",
            "device_mac": "DC:23:4F:9A:88:01",
            "battery": 88,
            "signal": 0,
            "attention": attn,
            "meditation": medi,
            "fatigue": fatigue,
            "raw_eeg": raw,
            "bands": bands,
            "alarm_active": alarm,
            "timestamp": time.time(),
            "last_log": tr(
                f"仿真节拍 {step}：专注={attn}，疲劳={fatigue}",
                f"Emulation tick {step}: Attention={attn}, Fatigue={fatigue}"
            )
        }
        write_edge_state(state)
        write_edge_three_table_snapshot(state, alarm)
        await asyncio.sleep(1.0)

# -----------------------------------------------------------------------------
# Main BLE Daemon
# -----------------------------------------------------------------------------
async def run_daemon(force_emulation: bool = False, max_loops: Optional[int] = None):
    gpio_desc = tr(
        "BCM Pin 18 已就绪" if HAS_HARDWARE_GPIO else "虚拟 / 兼容回退模式",
        "BCM Pin 18 READY" if HAS_HARDWARE_GPIO else "Virtual / Fallback Mode"
    )
    print("=" * 65)
    print(tr(
        "  ZKBrain 树莓派边缘网关疲劳与专注度监测守护进程",
        "  ZKBrain Raspberry Pi Edge Gateway Fatigue & Attention Daemon"
    ))
    print(tr(f"  GPIO 硬件：{gpio_desc}", f"  GPIO Hardware: {gpio_desc}"))
    print(tr(
        f"  告警阈值：专注度分心 < {ATTENTION_THRESHOLD}，疲劳指数告警 > {FATIGUE_THRESHOLD}",
        f"  Thresholds: Attention Distraction < {ATTENTION_THRESHOLD}, Fatigue Alarm > {FATIGUE_THRESHOLD}"
    ))
    print(tr(
        f"  日志语言：简体中文（可通过 --lang en 或 ZKBRAIN_LANG=en 切换英文）",
        f"  Log Language: English (use --lang zh or ZKBRAIN_LANG=zh for Chinese)"
    ))
    print("=" * 65)

    if force_emulation:
        await run_emulation_loop(max_loops)
        return

    parser = ThinkGearStreamParser()
    consecutive_scan_failures = 0

    while True:
        try:
            print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                "正在扫描附近的 BLE 脑机设备 (超时=5.0s)...",
                "Scanning for nearby BLE BCI devices (timeout=5.0s)..."
            ))
            devices = await BleakScanner.discover(timeout=5.0)
            target = None
            for d in devices:
                name = d.name or ""
                if any(k in name for k in ["MindWave", "MW", "ZKBrain", "TGAM", "xpain", "BrainLink", "XMind"]):
                    target = d
                    break

            if not target:
                consecutive_scan_failures += 1
                print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                    f"未发现目标设备（第 {consecutive_scan_failures} 次尝试）。",
                    f"No target device found (attempt {consecutive_scan_failures})."
                ))
                if consecutive_scan_failures >= 3:
                    print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                        f"连续 {consecutive_scan_failures} 次未检测到硬件，自动切入高保真仿真模式...",
                        f"No hardware detected after {consecutive_scan_failures} scans. Entering graceful emulation mode..."
                    ))
                    await run_emulation_loop(max_loops)
                    return
                await asyncio.sleep(3)
                continue

            consecutive_scan_failures = 0
            print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                f"发现目标设备：{target.name} ({target.address})，正在建立 GATT 连接...",
                f"Found target: {target.name} ({target.address}). Establishing GATT link..."
            ))

            async with BleakClient(target.address) as client:
                if not client.is_connected:
                    print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                        "连接建立失败，准备重试...",
                        "Failed to establish connection, retrying..."
                    ))
                    await asyncio.sleep(2)
                    continue

                print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                    f"已成功连接 {target.name}，正在枚举 GATT 服务与特征值...",
                    f"Connected successfully to {target.name}. Enumerating services..."
                ))

                # Service & Characteristic Discovery
                write_char = None
                notify_chars = []

                for service in client.services:
                    for char in service.characteristics:
                        props = char.properties
                        uuid_str = char.uuid.lower()

                        if "write" in props or "write-without-response" in props:
                            if "039affa0" in uuid_str or "6e400002" in uuid_str or not write_char:
                                write_char = char

                        if "notify" in props or "indicate" in props:
                            if any(k in uuid_str for k in ["039afff4", "039afff8", "6e400003"]):
                                notify_chars.append(char)
                            elif not notify_chars:
                                notify_chars.append(char)

                print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                    f"通道绑定完成：写入={write_char.uuid if write_char else '无'}，通知特征数={len(notify_chars)}",
                    f"Target channels bound: Write={write_char.uuid if write_char else 'None'}, Notify={len(notify_chars)} characteristics"
                ))

                # Notification handler
                def notification_handler(sender, data: bytearray):
                    parser.feed(data)

                # Subscribe to notify characteristics
                for nc in notify_chars:
                    try:
                        await client.start_notify(nc, notification_handler)
                        print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                            f"已订阅通知特征值：{nc.uuid}",
                            f"Subscribed to notification characteristic: {nc.uuid}"
                        ))
                    except Exception as ex:
                        print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                            f"订阅通知警告：{ex}",
                            f"Notification subscribe warning: {ex}"
                        ))

                # Send NeuroSky 20-byte standard ignition sequence
                if write_char:
                    print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                        "正在下发 20 字节 NeuroSky 标准点火指令...",
                        "Dispatching 20-byte NeuroSky ignition commands..."
                    ))
                    # 1. 0x15: Start 512Hz Raw microvolt waveform
                    raw_cmd = make_xmw_packet(0x15)
                    await client.write_gatt_char(write_char, raw_cmd, response=False)
                    await asyncio.sleep(0.15)

                    # 2. 0x17: Start 8-band power spectrum
                    band_cmd = make_xmw_packet(0x17)
                    await client.write_gatt_char(write_char, band_cmd, response=False)
                    await asyncio.sleep(0.10)

                    # 3. 0x06: Battery status query
                    bat_cmd = make_xmw_packet(0x06)
                    await client.write_gatt_char(write_char, bat_cmd, response=False)
                    print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                        "点火指令下发完成，硬件数据流已激活。",
                        "Ignition completed. Hardware stream active."
                    ))

                # Real-time Telemetry & Alerting Loop
                loop_count = 0
                while client.is_connected:
                    if max_loops is not None and loop_count >= max_loops:
                        break

                    loop_count += 1
                    attn = parser.attention
                    medi = parser.meditation
                    bands = parser.bands
                    raw = parser.raw_eeg
                    signal = parser.signal_quality

                    fatigue = compute_fatigue(attn, medi, bands)
                    alarm = (attn < ATTENTION_THRESHOLD) or (fatigue > FATIGUE_THRESHOLD)
                    trigger_hardware_alarm(alarm)

                    alarm_str = tr("🚨 疲劳报警中", "🚨 ALARM ACTIVE") if alarm else tr("⚪ 正常", "⚪ Normal")
                    print(tr(
                        f"[{time.strftime('%H:%M:%S')}] [BLE 实时] 专注: {attn:2d} | 放松: {medi:2d} | 疲劳: {fatigue:2d} | 信号: {signal:3d} | 包数: {parser.packet_count} | 状态: {alarm_str}",
                        f"[{time.strftime('%H:%M:%S')}] [BLE LIVE] Attn: {attn:2d} | Medi: {medi:2d} | Fatigue: {fatigue:2d} | Signal: {signal:3d} | Packets: {parser.packet_count} | Status: {alarm_str}"
                    ))

                    # Update shared state
                    state = {
                        "connected": True,
                        "mode": "BLE_PHYSICAL",
                        "device_name": target.name or "NeuroSky BCI",
                        "device_mac": target.address,
                        "battery": 85,
                        "signal": signal,
                        "attention": attn,
                        "meditation": medi,
                        "fatigue": fatigue,
                        "raw_eeg": raw,
                        "bands": bands,
                        "alarm_active": alarm,
                        "timestamp": time.time(),
                        "last_log": tr(
                            f"实时数据流：专注={attn}，疲劳={fatigue}，累计包数={parser.packet_count}",
                            f"Live stream: Attn={attn}, Fatigue={fatigue}, Packets={parser.packet_count}"
                        )
                    }
                    write_edge_state(state)
                    write_edge_three_table_snapshot(state, alarm)
                    await asyncio.sleep(1.0)

        except Exception as e:
            print(f"[{time.strftime('%H:%M:%S')}] " + tr(
                f"连接中断 / 异常：{e}。看门狗将在 5 秒后自动自愈重连...",
                f"Connection broken / error: {e}. Watchdog auto-healing in 5 seconds..."
            ))
            trigger_hardware_alarm(False)
            write_edge_state({
                "connected": False,
                "mode": "DISCONNECTED",
                "device_name": "None",
                "device_mac": "N/A",
                "battery": 0,
                "signal": 200,
                "attention": 0,
                "meditation": 0,
                "fatigue": 0,
                "raw_eeg": 0,
                "bands": {},
                "alarm_active": False,
                "timestamp": time.time(),
                "last_log": tr(f"连接已断开：{e}", f"Connection dropped: {e}")
            })
            await asyncio.sleep(5)

def write_edge_three_table_snapshot(state: Dict[str, Any], alarm: bool) -> None:
    """Append real-time EEG band row & fatigue alarm marker into ./edge_sessions/ (offline archival)."""
    sess_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "edge_sessions")
    os.makedirs(sess_dir, exist_ok=True)
    bands_csv = os.path.join(sess_dir, "eeg_bands.csv")
    events_csv = os.path.join(sess_dir, "events.csv")
    meta_json = os.path.join(sess_dir, "meta.json")
    now_ms = int(time.time() * 1000)
    b = state.get("bands", {})

    if not os.path.exists(bands_csv):
        with open(bands_csv, "w", encoding="utf-8") as f:
            f.write("timestamp_ms,signal,attention,meditation,fatigue,delta,theta,low_alpha,high_alpha,low_beta,high_beta,low_gamma,mid_gamma\n")
    with open(bands_csv, "a", encoding="utf-8") as f:
        f.write(
            f"{now_ms},{state.get('signal',200)},{state.get('attention',0)},{state.get('meditation',0)},{state.get('fatigue',0)},"
            f"{b.get('delta',0)},{b.get('theta',0)},{b.get('low_alpha',0)},{b.get('high_alpha',0)},"
            f"{b.get('low_beta',0)},{b.get('high_beta',0)},{b.get('low_gamma',0)},{b.get('mid_gamma',0)}\n"
        )

    if not os.path.exists(events_csv):
        with open(events_csv, "w", encoding="utf-8") as f:
            f.write("timestamp_ms,event_type,event_name,event_code,extra\n0,lifecycle,recording_start,1,{}\n")
    if alarm:
        with open(events_csv, "a", encoding="utf-8") as f:
            f.write(f"{now_ms},alert,fatigue_alarm,701,{{\"fatigue\":{state.get('fatigue',0)}}}\n")

    with open(meta_json, "w", encoding="utf-8") as fm:
        json.dump({"session_id": "rpi_edge_daemon", "updated_at": now_ms, "eeg_unit": "uV"}, fm)


if __name__ == "__main__":
    init_lang(sys.argv[1:])
    emulation = "--mock" in sys.argv or "--emulation" in sys.argv
    try:
        asyncio.run(run_daemon(force_emulation=emulation))
    except KeyboardInterrupt:
        trigger_hardware_alarm(False)
        print("\n" + tr("守护进程已由用户终止。", "Daemon terminated by user."))
