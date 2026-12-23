# Helper package for ZKBrain Starter Templates E2E Test Suite
"""
ZKBrain Starter Templates E2E Test Helpers:
- protocol_oracle: 20-byte ignition validator & builder, Standard-EEG/XMW parser, 4x3 table matrix verifier
- mock_bci_peripheral: Simulated BCI peripheral generating standard 20B/TGAM streams and fault injection
- ast_template_auditor: Cross-platform AST/regex code auditor across all 15 templates
- terminal_reporter: Terminal ANSI/ASCII test matrix table formatter
"""

from .protocol_oracle import (
    IGNITION_HEADER,
    IGNITION_LENGTH,
    OPCODE_RAW,
    OPCODE_BAND,
    RAW_IGNITION_PACKET,
    BAND_IGNITION_PACKET,
    FORBIDDEN_LEGACY_IGNITION,
    TABLE_METRICS,
    TABLE_METRICS_FLAT,
    calc_xmw_checksum,
    build_ignition_packet,
    validate_ignition_packet,
    build_thinkgear_packet,
    parse_thinkgear_packet,
    build_20byte_raw_frame,
    parse_20byte_raw_frame,
    DeviceShowTable,
)

from .mock_bci_peripheral import (
    MockBCIPeripheral,
    BCIState,
)

from .ast_template_auditor import (
    TemplateAuditor,
    AuditReport,
    PLATFORMS,
)

from .terminal_reporter import (
    TerminalReporter,
)

__all__ = [
    "IGNITION_HEADER",
    "IGNITION_LENGTH",
    "OPCODE_RAW",
    "OPCODE_BAND",
    "RAW_IGNITION_PACKET",
    "BAND_IGNITION_PACKET",
    "FORBIDDEN_LEGACY_IGNITION",
    "TABLE_METRICS",
    "TABLE_METRICS_FLAT",
    "calc_xmw_checksum",
    "build_ignition_packet",
    "validate_ignition_packet",
    "build_thinkgear_packet",
    "parse_thinkgear_packet",
    "build_20byte_raw_frame",
    "parse_20byte_raw_frame",
    "DeviceShowTable",
    "MockBCIPeripheral",
    "BCIState",
    "TemplateAuditor",
    "AuditReport",
    "PLATFORMS",
    "TerminalReporter",
]
