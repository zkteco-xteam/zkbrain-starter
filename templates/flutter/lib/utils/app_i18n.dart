import 'package:flutter/foundation.dart';

/// Lightweight runtime Chinese / English i18n helper (no external packages).
class AppI18n {
  AppI18n._();

  /// `true` = 简体中文 (default), `false` = English.
  static final ValueNotifier<bool> isZh = ValueNotifier<bool>(false);

  static String t(String zh, String en) => isZh.value ? zh : en;

  static void toggle() {
    isZh.value = !isZh.value;
  }
}
