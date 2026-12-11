package com.zkteco.zkbrain.nativeapp

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Shader
import android.util.AttributeSet
import android.view.View
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/**
 * Custom lightweight real-time line chart View for Android Native template.
 */
class LineChartView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    private var points: List<Float> = emptyList()
    private var lineColor: Int = 0xFF2563EB.toInt()
    private var fixedRange: Pair<Float, Float>? = null
    private var lastMin: Float = 0f
    private var lastMax: Float = 100f

    private val gridPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = 0xFFE2E8F0.toInt()
        strokeWidth = 2f
        style = Paint.Style.STROKE
    }

    private val linePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = lineColor
        strokeWidth = 5f
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        strokeJoin = Paint.Join.ROUND
    }

    private val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
    }

    private val textPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = 0xFF94A3B8.toInt()
        textSize = 28f
        textAlign = Paint.Align.CENTER
    }

    private val linePath = Path()
    private val fillPath = Path()

    fun setData(newPoints: List<Float>, color: Int, range: Pair<Float, Float>? = null): Pair<Float, Float> {
        points = newPoints
        lineColor = color
        fixedRange = range
        linePaint.color = color
        val computed = computeRange(newPoints, range)
        lastMin = computed.first
        lastMax = computed.second
        invalidate()
        return computed
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val padH = 12f
        val padV = 14f
        val w = width - padH * 2f
        val h = height - padV * 2f
        if (w <= 0f || h <= 0f) return

        // Horizontal grid lines
        for (i in 0..2) {
            val y = padV + h * i / 2f
            canvas.drawLine(padH, y, padH + w, y, gridPaint)
        }

        if (points.isEmpty()) {
            canvas.drawText(
                t("等待数据...", "Waiting for data..."),
                width / 2f,
                height / 2f + 10f,
                textPaint
            )
            return
        }

        val span = max(1e-3f, lastMax - lastMin)
        if (points.size == 1) {
            val normY = ((points[0] - lastMin) / span).coerceIn(0f, 1f)
            val y = padV + h - (normY * h)
            val dotPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                color = lineColor
                style = Paint.Style.FILL
            }
            canvas.drawCircle(padH + w / 2f, y, 8f, dotPaint)
            return
        }

        linePath.reset()
        fillPath.reset()
        val stepX = w / (points.size - 1).toFloat()

        points.forEachIndexed { idx, value ->
            val x = padH + idx * stepX
            val normY = ((value - lastMin) / span).coerceIn(0f, 1f)
            val y = padV + h - (normY * h)
            if (idx == 0) {
                linePath.moveTo(x, y)
                fillPath.moveTo(x, padV + h)
                fillPath.lineTo(x, y)
            } else {
                linePath.lineTo(x, y)
                fillPath.lineTo(x, y)
            }
        }
        fillPath.lineTo(padH + w, padV + h)
        fillPath.close()

        val r = Color.red(lineColor)
        val g = Color.green(lineColor)
        val b = Color.blue(lineColor)
        fillPaint.shader = LinearGradient(
            0f,
            padV,
            0f,
            padV + h,
            Color.argb(56, r, g, b),
            Color.argb(6, r, g, b),
            Shader.TileMode.CLAMP
        )

        canvas.drawPath(fillPath, fillPaint)
        canvas.drawPath(linePath, linePaint)
    }

    private fun computeRange(pts: List<Float>, fixed: Pair<Float, Float>?): Pair<Float, Float> {
        if (fixed != null) {
            val dataMin = pts.minOrNull() ?: fixed.first
            val dataMax = pts.maxOrNull() ?: fixed.second
            return min(fixed.first, dataMin) to max(fixed.second, dataMax)
        }
        if (pts.isEmpty()) return -100f to 100f
        val lo = pts.minOrNull() ?: 0f
        val hi = pts.maxOrNull() ?: 1f
        if (hi - lo < 1e-3f) {
            val pad = max(10f, abs(lo) * 0.2f)
            return (lo - pad) to (hi + pad)
        }
        val pad = (hi - lo) * 0.1f
        return (lo - pad) to (hi + pad)
    }
}
