# -*- coding: utf-8 -*-
"""
Protocol Oracle for ZKBrain Starter Templates E2E Test Suite.

Provides authoritative builders, parsers, and validation rules for:
1. NeuroSky XMW 20-Byte Ignition Frame Protocol
2. Standard-EEG / XMW EEG packet parsing and demodulation
3. 20-Byte Raw Wave stream framing (10 samples x 16-bit)
4. 4x3 DeviceShowTable Layout & Model verification
"""

import struct
from typing import Any, Dict, List, Optional, Tuple

# ==============================================================================
# 1. NeuroSky XMW 20-Byte Ignition Protocol Constants & Contracts
# ==============================================================================
IGNITION_HEADER = 0x77
IGNITION_LENGTH = 0x01
OPCODE_RAW = 0x15
OPCODE_BAND = 0x17

# Standard Authoritative 20-byte ignition packets
RAW_IGNITION_PACKET = bytes([
    0x77, 0x01, 0x15,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xE9
])

BAND_IGNITION_PACKET = bytes([
    0x77, 0x01, 0x17,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xE7
])

# Strictly forbidden legacy short packet
FORBIDDEN_LEGACY_IGNITION = bytes([0x02, 0x15, 0x17])

# GATT UUID Constants
MINDWAVE_SERVICE_UUID = "039afff0-2c94-11e3-9e06-0002a5d5c51b"
MINDWAVE_WRITE_UUID = "039affa0-2c94-11e3-9e06-0002a5d5c51b"
MINDWAVE_NOTIFY_UUID = "039afff4-2c94-11e3-9e06-0002a5d5c51b"

NORDIC_UART_SERVICE = "6e400001-b5a3-f393-e0a9-e50e24dcca9e"
NORDIC_UART_TX = "6e400002-b5a3-f393-e0a9-e50e24dcca9e"
NORDIC_UART_RX = "6e400003-b5a3-f393-e0a9-e50e24dcca9e"

STANDARD_FFF0_SERVICE = "0000fff0-0000-1000-8000-00805f9b34fb"


def calc_xmw_checksum(payload_bytes: bytes) -> int:
    """Calculate XMW / Standard-EEG one's complement checksum: (~sum(bytes)) & 0xFF."""
    return (~sum(payload_bytes)) & 0xFF


def build_ignition_packet(opcode: int) -> bytes:
    """Build a standard 20-byte NeuroSky XMW ignition packet."""
    if opcode not in (OPCODE_RAW, OPCODE_BAND):
        raise ValueError(f"Invalid ignition opcode: 0x{opcode:02X}. Expected 0x15 or 0x17.")
    body = bytes([IGNITION_LENGTH, opcode] + [0x00] * 16)
    chk = calc_xmw_checksum(body)
    return bytes([IGNITION_HEADER]) + body + bytes([chk])


def validate_ignition_packet(packet: bytes) -> Tuple[bool, str]:
    """Validate whether a packet conforms to the standard 20-byte ignition contract."""
    if not isinstance(packet, (bytes, bytearray)):
        return False, f"Expected bytes-like object, got {type(packet).__name__}"
    
    if bytes(packet) == FORBIDDEN_LEGACY_IGNITION:
        return False, "Legacy 3-byte ignition packet [0x02, 0x15, 0x17] is strictly forbidden."
    
    if len(packet) != 20:
        return False, f"Invalid packet length: {len(packet)} (expected exactly 20 bytes)."
    
    if packet[0] != IGNITION_HEADER:
        return False, f"Invalid ignition header: 0x{packet[0]:02X} (expected 0x77)."
    
    if packet[1] != IGNITION_LENGTH:
        return False, f"Invalid ignition length: 0x{packet[1]:02X} (expected 0x01)."
    
    opcode = packet[2]
    if opcode not in (OPCODE_RAW, OPCODE_BAND):
        return False, f"Invalid ignition opcode: 0x{opcode:02X} (expected 0x15 or 0x17)."
    
    # Bytes 3..18 must be padding 0x00
    for idx in range(3, 19):
        if packet[idx] != 0x00:
            return False, f"Non-zero padding byte at index {idx}: 0x{packet[idx]:02X}."
    
    body = packet[1:19]
    expected_chk = calc_xmw_checksum(body)
    actual_chk = packet[19]
    if actual_chk != expected_chk:
        return False, f"Checksum mismatch: 0x{actual_chk:02X} != expected 0x{expected_chk:02X}."
    
    return True, f"Valid 20-byte ignition packet for opcode 0x{opcode:02X}."


# ==============================================================================
# 2. Standard-EEG Protocol Framing & Parsing
# ==============================================================================
SYNC_BYTE = 0xAA

CODE_POOR_SIGNAL = 0x02
CODE_ATTENTION   = 0x04
CODE_MEDITATION  = 0x05
CODE_RAW_WAVE    = 0x80
CODE_ASIC_EEG    = 0x83

ASIC_BAND_NAMES = [
    "delta", "theta", "low_alpha", "high_alpha",
    "low_beta", "high_beta", "low_gamma", "mid_gamma"
]


def build_thinkgear_packet(
    poor_signal: Optional[int] = None,
    attention: Optional[int] = None,
    meditation: Optional[int] = None,
    raw_wave: Optional[int] = None,
    asic_powers: Optional[Dict[str, int]] = None,
    force_corrupted_checksum: bool = False,
    force_corrupted_header: bool = False,
    force_oversized_payload: Optional[bytes] = None,
) -> bytes:
    """Build a standard Standard-EEG formatted packet."""
    payload = bytearray()

    if force_oversized_payload is not None:
        payload.extend(force_oversized_payload)
    else:
        if poor_signal is not None:
            payload.append(CODE_POOR_SIGNAL)
            payload.append(poor_signal & 0xFF)

        if attention is not None:
            payload.append(CODE_ATTENTION)
            payload.append(attention & 0xFF)

        if meditation is not None:
            payload.append(CODE_MEDITATION)
            payload.append(meditation & 0xFF)

        if raw_wave is not None:
            payload.append(CODE_RAW_WAVE)
            payload.append(0x02)  # 2 bytes
            payload.extend(struct.pack(">h", raw_wave))

        if asic_powers is not None:
            payload.append(CODE_ASIC_EEG)
            payload.append(0x18)  # 24 bytes (8 bands x 3 bytes)
            for band in ASIC_BAND_NAMES:
                val = asic_powers.get(band, 0) & 0xFFFFFF
                payload.append((val >> 16) & 0xFF)
                payload.append((val >> 8) & 0xFF)
                payload.append(val & 0xFF)

    length = len(payload)
    if length > 169 and force_oversized_payload is None:
        raise ValueError(f"Payload length {length} exceeds Standard-EEG max 169 bytes.")

    checksum = calc_xmw_checksum(payload)
    if force_corrupted_checksum:
        checksum = (checksum ^ 0xFF)  # Invert checksum to corrupt it

    header = bytes([0xAA, 0x55]) if force_corrupted_header else bytes([0xAA, 0xAA])
    return header + bytes([length]) + bytes(payload) + bytes([checksum])


def parse_thinkgear_packet(data: bytes) -> Tuple[Optional[Dict[str, Any]], int, Optional[str]]:
    """
    Parse a single Standard-EEG packet from data buffer.
    Returns: (parsed_dict, bytes_consumed, error_message)
    """
    if len(data) < 3:
        return None, 0, "Buffer too short for header"

    # Search for sync header
    sync_idx = -1
    for i in range(len(data) - 1):
        if data[i] == SYNC_BYTE and data[i + 1] == SYNC_BYTE:
            sync_idx = i
            break

    if sync_idx == -1:
        return None, len(data), "No sync header found"

    # Discard any leading noise
    offset = sync_idx + 2
    if len(data) < offset + 1:
        return None, sync_idx, "Truncated length byte"

    payload_len = data[offset]
    offset += 1

    if payload_len > 169:
        return None, offset, f"Payload length {payload_len} exceeds max 169"

    total_expected = offset + payload_len + 1  # payload + checksum
    if len(data) < total_expected:
        return None, sync_idx, "Partial packet, awaiting more bytes"

    payload = data[offset:offset + payload_len]
    actual_chk = data[offset + payload_len]
    expected_chk = calc_xmw_checksum(payload)

    if actual_chk != expected_chk:
        return None, total_expected, f"Checksum failure: 0x{actual_chk:02X} != 0x{expected_chk:02X}"

    # Parse payload contents
    result: Dict[str, Any] = {}
    p_idx = 0
    while p_idx < len(payload):
        code = payload[p_idx]
        p_idx += 1
        if code == CODE_POOR_SIGNAL:
            if p_idx < len(payload):
                result["poor_signal"] = payload[p_idx]
                p_idx += 1
        elif code == CODE_ATTENTION:
            if p_idx < len(payload):
                result["attention"] = payload[p_idx]
                p_idx += 1
        elif code == CODE_MEDITATION:
            if p_idx < len(payload):
                result["meditation"] = payload[p_idx]
                p_idx += 1
        elif code == CODE_RAW_WAVE:
            if p_idx < len(payload):
                v_len = payload[p_idx]
                p_idx += 1
                if p_idx + v_len <= len(payload) and v_len == 2:
                    result["raw_eeg"] = struct.unpack(">h", payload[p_idx:p_idx + 2])[0]
                    p_idx += v_len
        elif code == CODE_ASIC_EEG:
            if p_idx < len(payload):
                v_len = payload[p_idx]
                p_idx += 1
                if p_idx + v_len <= len(payload) and v_len == 24:
                    powers = {}
                    for b_idx, b_name in enumerate(ASIC_BAND_NAMES):
                        start = p_idx + b_idx * 3
                        val = (payload[start] << 16) | (payload[start + 1] << 8) | payload[start + 2]
                        powers[b_name] = val
                    result["asic_powers"] = powers
                    # Also flatten for table convenience
                    for k, v in powers.items():
                        result[k] = v
                    p_idx += v_len
        else:
            # Multi-byte code (>0x7F) has length byte, single byte does not
            if code > 0x7F:
                if p_idx < len(payload):
                    skip_len = payload[p_idx]
                    p_idx += 1 + skip_len
            else:
                p_idx += 1

    return result, total_expected, None


# ==============================================================================
# 3. 20-Byte Raw Stream Protocol Framing (10 Samples x 16-bit Big-Endian)
# ==============================================================================
def build_20byte_raw_frame(samples: List[int]) -> bytes:
    """Build a 20-byte raw wave frame containing exactly 10 16-bit signed samples."""
    if len(samples) != 10:
        raise ValueError(f"Raw frame requires exactly 10 samples, got {len(samples)}")
    frame = bytearray()
    for s in samples:
        # Clamp to 16-bit signed range [-32768, 32767]
        clamped = max(-32768, min(32767, int(s)))
        frame.extend(struct.pack(">h", clamped))
    return bytes(frame)


def parse_20byte_raw_frame(data: bytes) -> List[int]:
    """Parse 10 16-bit signed raw samples from a 20-byte buffer."""
    if len(data) != 20:
        raise ValueError(f"20-byte raw frame requires 20 bytes, got {len(data)}")
    samples = []
    for i in range(10):
        val = struct.unpack(">h", data[i * 2:(i + 1) * 2])[0]
        samples.append(val)
    return samples


# ==============================================================================
# 4. DeviceShowTable 4x3 Metric Layout Contract & Model
# ==============================================================================
TABLE_METRICS = [
    ["Attention", "Meditation", "Poor Signal"],
    ["Delta", "Theta", "Low Alpha"],
    ["High Alpha", "Low Beta", "High Beta"],
    ["Low Gamma", "Middle Gamma", "Raw EEG"],
]

TABLE_METRICS_FLAT = [
    "Attention", "Meditation", "Poor Signal",
    "Delta", "Theta", "Low Alpha",
    "High Alpha", "Low Beta", "High Beta",
    "Low Gamma", "Middle Gamma", "Raw EEG"
]

METRIC_KEY_MAP = {
    "attention": (0, 0, "Attention"),
    "meditation": (0, 1, "Meditation"),
    "poor_signal": (0, 2, "Poor Signal"),
    "poorsignal": (0, 2, "Poor Signal"),
    "signal": (0, 2, "Poor Signal"),
    "delta": (1, 0, "Delta"),
    "theta": (1, 1, "Theta"),
    "low_alpha": (1, 2, "Low Alpha"),
    "lowalpha": (1, 2, "Low Alpha"),
    "high_alpha": (2, 0, "High Alpha"),
    "highalpha": (2, 0, "High Alpha"),
    "low_beta": (2, 1, "Low Beta"),
    "lowbeta": (2, 1, "Low Beta"),
    "high_beta": (2, 2, "High Beta"),
    "highbeta": (2, 2, "High Beta"),
    "low_gamma": (3, 0, "Low Gamma"),
    "lowgamma": (3, 0, "Low Gamma"),
    "middle_gamma": (3, 1, "Middle Gamma"),
    "middlegamma": (3, 1, "Middle Gamma"),
    "mid_gamma": (3, 1, "Middle Gamma"),
    "raw_eeg": (3, 2, "Raw EEG"),
    "raweeg": (3, 2, "Raw EEG"),
    "raw": (3, 2, "Raw EEG"),
}


class DeviceShowTable:
    """Authoritative 4x3 DeviceShowTable model adhering to PROJECT.md Contract."""

    def __init__(self) -> None:
        self.cells: List[List[Any]] = [
            [0, 0, 200],  # Default: Attention=0, Meditation=0, Poor Signal=200 (disconnected)
            [0, 0, 0],    # Delta, Theta, Low Alpha
            [0, 0, 0],    # High Alpha, Low Beta, High Beta
            [0, 0, 0],    # Low Gamma, Middle Gamma, Raw EEG
        ]
        self.update_count: int = 0

    def update_cell(self, row: int, col: int, value: Any) -> None:
        if not (0 <= row < 4 and 0 <= col < 3):
            raise IndexError(f"Cell index ({row}, {col}) out of 4x3 bounds.")
        self.cells[row][col] = value
        self.update_count += 1

    def get_cell(self, row: int, col: int) -> Any:
        return self.cells[row][col]

    def update_from_dict(self, data: Dict[str, Any]) -> int:
        """Update table metrics from parsed dictionary keys. Returns number of cells updated."""
        updated = 0
        for key, val in data.items():
            norm_key = key.lower().replace("-", "_").replace(" ", "")
            if norm_key in METRIC_KEY_MAP:
                r, c, _ = METRIC_KEY_MAP[norm_key]
                self.update_cell(r, c, val)
                updated += 1
        return updated

    def validate_layout(self) -> Tuple[bool, str]:
        """Validate table geometry and metric constraints."""
        if len(self.cells) != 4:
            return False, f"Table rows count is {len(self.cells)} (must be 4)"
        for r_idx, row in enumerate(self.cells):
            if len(row) != 3:
                return False, f"Table row {r_idx} columns count is {len(row)} (must be 3)"
        
        # Validate ranges
        att = self.cells[0][0]
        med = self.cells[0][1]
        sig = self.cells[0][2]
        raw = self.cells[3][2]

        if not (0 <= att <= 100):
            return False, f"Attention {att} out of bounds [0, 100]"
        if not (0 <= med <= 100):
            return False, f"Meditation {med} out of bounds [0, 100]"
        if not (0 <= sig <= 200):
            return False, f"Poor Signal {sig} out of bounds [0, 200]"
        if not (-32768 <= raw <= 32767):
            return False, f"Raw EEG {raw} out of 16-bit signed bounds [-32768, 32767]"

        return True, "4x3 table geometry and metric boundaries valid."

    def as_matrix(self) -> List[List[Any]]:
        return [row[:] for row in self.cells]

    def format_ascii(self) -> str:
        """Render a formatted ASCII representation of the 4x3 table."""
        lines = []
        lines.append("+----------------------+----------------------+----------------------+")
        for r in range(4):
            labels = TABLE_METRICS[r]
            vals = self.cells[r]
            cell_strs = [f"{labels[c]}: {vals[c]}" for c in range(3)]
            lines.append(f"| {cell_strs[0]:<20} | {cell_strs[1]:<20} | {cell_strs[2]:<20} |")
            lines.append("+----------------------+----------------------+----------------------+")
        return "\n".join(lines)
