package com.zkteco.zkbrain.composeapp.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * 轻量级中英文实时切换状态管理 (Compose Snapshot State)
 * 修改 isZh 会自动触发所有读取 t(...) 的 Composable 重组刷新。
 */
object AppI18n {
    var isZh by mutableStateOf(false)

    fun toggle() {
        isZh = !isZh
    }

    fun t(zh: String, en: String): String = if (isZh) zh else en

    val switchLabel: String
        get() = if (isZh) "EN" else "中文"
}

fun t(zh: String, en: String): String = AppI18n.t(zh, en)

/**
 * 顶部栏胶囊式语言切换按钮（中文时显示 EN，英文时显示 中文）
 */
@Composable
fun LangTogglePill(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(50))
            .background(Color(0xFFEEF2FF))
            .border(1.dp, Color(0xFF4F46E5), RoundedCornerShape(50))
            .clickable { AppI18n.toggle() }
            .padding(horizontal = 10.dp, vertical = 5.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = AppI18n.switchLabel,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            color = Color(0xFF3730A3),
            maxLines = 1
        )
    }
}
