package com.zkteco.zkbrain.composeapp.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.max
import kotlin.math.min

private data class ChartMetricSpec(
    val key: String,
    val zhLabel: String,
    val enLabel: String,
    val color: Color,
    val unit: String,
    val fixedRange: Pair<Float, Float>? = null
)

private val ALL_CHART_METRICS = listOf(
    ChartMetricSpec("Raw EEG", "原始脑电", "Raw EEG", Color(0xFF2563EB), "µV"),
    ChartMetricSpec("Signal Quality", "信号质量", "Signal Quality", Color(0xFFDC2626), "SQ", 0f to 200f),
    ChartMetricSpec("Attention", "专注度", "Attention", Color(0xFF0891B2), "", 0f to 100f),
    ChartMetricSpec("Meditation", "放松度", "Meditation", Color(0xFF059669), "", 0f to 100f),
    ChartMetricSpec("Delta", "Delta 波 (δ)", "Delta (δ)", Color(0xFF7C3AED), ""),
    ChartMetricSpec("Theta", "Theta 波 (θ)", "Theta (θ)", Color(0xFF9333EA), ""),
    ChartMetricSpec("Low Alpha", "低 Alpha (α1)", "Low Alpha (α1)", Color(0xFFD97706), ""),
    ChartMetricSpec("High Alpha", "高 Alpha (α2)", "High Alpha (α2)", Color(0xFFEA580C), ""),
    ChartMetricSpec("Low Beta", "低 Beta (β1)", "Low Beta (β1)", Color(0xFF0284C7), ""),
    ChartMetricSpec("High Beta", "高 Beta (β2)", "High Beta (β2)", Color(0xFF4F46E5), ""),
    ChartMetricSpec("Low Gamma", "低 Gamma (γ1)", "Low Gamma (γ1)", Color(0xFF16A34A), ""),
    ChartMetricSpec("Middle Gamma", "中 Gamma (γ2)", "Middle Gamma (γ2)", Color(0xFF0D9488), "")
)

@Composable
fun ChartScreen(
    chartToggles: Map<String, Boolean>,
    rawHistory: List<Float>,
    metricHistory: Map<String, List<Float>>,
    onClose: () -> Unit
) {
    val enabledMetrics = ALL_CHART_METRICS.filter { chartToggles[it.key] == true }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF8FAFC))
            .padding(horizontal = 14.dp, vertical = 12.dp)
    ) {
        // Header bar
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Button(
                onClick = onClose,
                shape = RoundedCornerShape(8.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFE2E8F0)),
                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp),
                modifier = Modifier.height(34.dp)
            ) {
                Text(
                    text = t("← 返回", "← Back"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF1E293B)
                )
            }

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = t("实时脑电图表", "Live EEG Charts"),
                    fontSize = 17.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF0F172A)
                )
                Text(
                    text = t(
                        "已同步显示 ${enabledMetrics.size}/12 项指标",
                        "Showing ${enabledMetrics.size}/12 enabled metrics"
                    ),
                    fontSize = 11.sp,
                    color = Color(0xFF64748B)
                )
            }

            LangTogglePill()
        }

        Spacer(modifier = Modifier.height(12.dp))

        if (enabledMetrics.isEmpty()) {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFE2E8F0))
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = t("未勾选任何图表指标", "No Chart Metrics Enabled"),
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF334155)
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = t(
                            "请返回仪表盘并在“图表显示设置”中勾选需要展示的波形。",
                            "Return to the dashboard and check metrics under Chart Display Settings."
                        ),
                        fontSize = 12.sp,
                        color = Color(0xFF64748B)
                    )
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                verticalArrangement = Arrangement.spacedBy(10.dp),
                contentPadding = PaddingValues(bottom = 24.dp)
            ) {
                items(enabledMetrics, key = { it.key }) { spec ->
                    val points = if (spec.key == "Raw EEG") {
                        rawHistory
                    } else {
                        metricHistory[spec.key].orEmpty()
                    }
                    MetricLineChartCard(spec = spec, points = points)
                }
            }
        }
    }
}

@Composable
private fun MetricLineChartCard(
    spec: ChartMetricSpec,
    points: List<Float>
) {
    val latestText = points.lastOrNull()?.let { v ->
        val num = if (v % 1f == 0f) v.toInt().toString() else String.format("%.1f", v)
        if (spec.unit.isNotEmpty()) "$num ${spec.unit}" else num
    } ?: "--"

    val (minVal, maxVal) = computeRange(points, spec.fixedRange)

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFE2E8F0))
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(10.dp)
                            .clip(CircleShape)
                            .background(spec.color)
                    )
                    Text(
                        text = t(spec.zhLabel, spec.enLabel),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF0F172A)
                    )
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "${points.size} pts",
                        fontSize = 11.sp,
                        color = Color(0xFF94A3B8)
                    )
                    Text(
                        text = latestText,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = spec.color
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(110.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .background(Color(0xFFF8FAFC))
                    .border(1.dp, Color(0xFFF1F5F9), RoundedCornerShape(8.dp))
                    .padding(horizontal = 6.dp, vertical = 8.dp)
            ) {
                Canvas(modifier = Modifier.fillMaxSize()) {
                    val w = size.width
                    val h = size.height
                    if (w <= 0f || h <= 0f) return@Canvas

                    // Subtle horizontal grid lines
                    val gridColor = Color(0xFFE2E8F0)
                    for (i in 0..2) {
                        val y = h * i / 2f
                        drawLine(
                            color = gridColor,
                            start = Offset(0f, y),
                            end = Offset(w, y),
                            strokeWidth = 1f
                        )
                    }

                    if (points.size >= 2) {
                        val span = max(1e-3f, maxVal - minVal)
                        val linePath = Path()
                        val fillPath = Path()
                        val stepX = w / (points.size - 1).toFloat()

                        points.forEachIndexed { idx, value ->
                            val x = idx * stepX
                            val normY = ((value - minVal) / span).coerceIn(0f, 1f)
                            val y = h - (normY * h)
                            if (idx == 0) {
                                linePath.moveTo(x, y)
                                fillPath.moveTo(x, h)
                                fillPath.lineTo(x, y)
                            } else {
                                linePath.lineTo(x, y)
                                fillPath.lineTo(x, y)
                            }
                        }
                        fillPath.lineTo(w, h)
                        fillPath.close()

                        drawPath(
                            path = fillPath,
                            brush = Brush.verticalGradient(
                                colors = listOf(spec.color.copy(alpha = 0.22f), spec.color.copy(alpha = 0.02f))
                            )
                        )
                        drawPath(
                            path = linePath,
                            color = spec.color,
                            style = Stroke(width = 3f, cap = StrokeCap.Round, join = StrokeJoin.Round)
                        )
                    } else if (points.size == 1) {
                        val span = max(1e-3f, maxVal - minVal)
                        val normY = ((points[0] - minVal) / span).coerceIn(0f, 1f)
                        val y = h - (normY * h)
                        drawCircle(color = spec.color, radius = 5f, center = Offset(w / 2f, y))
                    }
                }

                if (points.isEmpty()) {
                    Text(
                        text = t("等待数据...", "Waiting for data..."),
                        fontSize = 11.sp,
                        color = Color(0xFF94A3B8),
                        modifier = Modifier.align(Alignment.Center)
                    )
                }
            }

            Spacer(modifier = Modifier.height(4.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Min: ${formatCompact(minVal)}",
                    fontSize = 10.sp,
                    color = Color(0xFF94A3B8)
                )
                Text(
                    text = "Max: ${formatCompact(maxVal)}",
                    fontSize = 10.sp,
                    color = Color(0xFF94A3B8)
                )
            }
        }
    }
}

private fun computeRange(points: List<Float>, fixedRange: Pair<Float, Float>?): Pair<Float, Float> {
    if (fixedRange != null) {
        val dataMin = points.minOrNull() ?: fixedRange.first
        val dataMax = points.maxOrNull() ?: fixedRange.second
        return min(fixedRange.first, dataMin) to max(fixedRange.second, dataMax)
    }
    if (points.isEmpty()) return -100f to 100f
    val lo = points.minOrNull() ?: 0f
    val hi = points.maxOrNull() ?: 1f
    if (hi - lo < 1e-3f) {
        val pad = max(10f, kotlin.math.abs(lo) * 0.2f)
        return (lo - pad) to (hi + pad)
    }
    val pad = (hi - lo) * 0.1f
    return (lo - pad) to (hi + pad)
}

private fun formatCompact(v: Float): String {
    val absV = kotlin.math.abs(v)
    return when {
        absV >= 1_000_000f -> String.format("%.1fM", v / 1_000_000f)
        absV >= 1_000f -> String.format("%.1fK", v / 1_000f)
        v % 1f == 0f -> v.toInt().toString()
        else -> String.format("%.1f", v)
    }
}
