# -*- coding: utf-8 -*-
"""
Lightweight runtime bilingual (ZH / EN) localization helper for ZKBrain Python Research Workstation.
"""

_current_lang = "zh"


def get_lang() -> str:
    return _current_lang


def set_lang(lang: str) -> str:
    global _current_lang
    normalized = (lang or "zh").strip().lower()
    _current_lang = "en" if normalized.startswith("en") else "zh"
    return _current_lang


def toggle_lang() -> str:
    return set_lang("en" if _current_lang == "zh" else "zh")


def t(zh: str, en: str) -> str:
    return zh if _current_lang == "zh" else en


def switch_button_label() -> str:
    return "EN" if _current_lang == "zh" else "中文"
