package com.zkteco.zkbrain.nativeapp

/**
 * 轻量级中英文实时切换状态管理 (Native Android Singleton)
 */
object NativeI18n {
    var isZh: Boolean = false

    fun toggle() {
        isZh = !isZh
    }

    fun t(zh: String, en: String): String = if (isZh) zh else en

    val switchLabel: String
        get() = if (isZh) "EN" else "中文"
}

fun t(zh: String, en: String): String = NativeI18n.t(zh, en)
