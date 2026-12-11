package com.zkteco.zkbrain.nativeapp

import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.google.android.material.button.MaterialButton
import com.google.android.material.card.MaterialCardView
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import kotlin.math.abs

/**
 * Dedicated Charts Page synchronized with the 12 Chart Display Settings toggles.
 */
class ChartsActivity : AppCompatActivity() {

    private data class CardViews(
        val spec: ChartState.MetricSpec,
        val titleTv: TextView,
        val ptsTv: TextView,
        val valueTv: TextView,
        val chartView: LineChartView,
        val minTv: TextView,
        val maxTv: TextView
    )

    private val cardViewsMap = LinkedHashMap<String, CardViews>()
    private lateinit var btnBack: MaterialButton
    private lateinit var tvTitle: TextView
    private lateinit var tvSubtitle: TextView
    private lateinit var btnLang: MaterialButton
    private lateinit var containerLayout: LinearLayout
    private var emptyTitleTv: TextView? = null
    private var emptyDescTv: TextView? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        supportActionBar?.hide()
        buildUi()
        refreshAllCharts()
        observeUpdates()
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    private fun buildUi() {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(0xFFFAFAFA.toInt())
            setPadding(dp(14), dp(12), dp(14), dp(12))
        }

        // Header bar
        val header = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(0, 0, 0, dp(12))
        }

        btnBack = MaterialButton(this, null, com.google.android.material.R.attr.materialButtonOutlinedStyle).apply {
            text = t("← 返回", "← Back")
            textSize = 12f
            isAllCaps = false
            setTextColor(0xFF1E293B.toInt())
            backgroundTintList = android.content.res.ColorStateList.valueOf(0xFFFFFFFF.toInt())
            strokeColor = android.content.res.ColorStateList.valueOf(0xFFCBD5E1.toInt())
            strokeWidth = dp(1)
            cornerRadius = dp(8)
            insetTop = 0
            insetBottom = 0
            minimumHeight = dp(34)
            setPadding(dp(12), 0, dp(12), 0)
            setOnClickListener { finish() }
        }
        header.addView(btnBack, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(34)))

        val titleCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), 0, dp(8), 0)
        }
        tvTitle = TextView(this).apply {
            text = t("实时脑电图表", "Live EEG Charts")
            textSize = 17f
            setTypeface(null, Typeface.BOLD)
            setTextColor(0xFF0F172A.toInt())
        }
        val enabledCount = ChartState.ALL_METRICS.count { ChartState.toggles[it.key] == true }
        tvSubtitle = TextView(this).apply {
            text = t("已同步显示 $enabledCount/12 项指标", "Showing $enabledCount/12 enabled metrics")
            textSize = 11f
            setTextColor(0xFF64748B.toInt())
        }
        titleCol.addView(tvTitle)
        titleCol.addView(tvSubtitle)
        header.addView(titleCol, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))

        btnLang = MaterialButton(this, null, com.google.android.material.R.attr.materialButtonOutlinedStyle).apply {
            text = NativeI18n.switchLabel
            textSize = 11f
            isAllCaps = false
            setTextColor(0xFF3730A3.toInt())
            setBackgroundColor(0xFFEEF2FF.toInt())
            cornerRadius = dp(16)
            insetTop = 0
            insetBottom = 0
            minWidth = dp(46)
            setPadding(dp(10), 0, dp(10), 0)
            setOnClickListener {
                NativeI18n.toggle()
                applyLanguage()
            }
        }
        header.addView(btnLang, LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(32)))

        root.addView(header, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))

        // Scrollable chart cards
        val scroll = ScrollView(this).apply {
            isFillViewport = true
        }
        containerLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }

        val enabledMetrics = ChartState.ALL_METRICS.filter { ChartState.toggles[it.key] == true }
        if (enabledMetrics.isEmpty()) {
            val emptyCard = MaterialCardView(this).apply {
                radius = dp(12).toFloat()
                cardElevation = 0f
                setCardBackgroundColor(Color.WHITE)
                strokeColor = 0xFFE2E8F0.toInt()
                strokeWidth = dp(1)
            }
            val emptyCol = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER_HORIZONTAL
                setPadding(dp(20), dp(24), dp(20), dp(24))
            }
            emptyTitleTv = TextView(this).apply {
                text = t("未勾选任何图表指标", "No Chart Metrics Enabled")
                textSize = 15f
                setTypeface(null, Typeface.BOLD)
                setTextColor(0xFF334155.toInt())
            }
            emptyDescTv = TextView(this).apply {
                text = t(
                    "请返回主页并在“图表显示设置”中勾选需要展示的波形。",
                    "Return to the dashboard and check metrics under Chart Display Settings."
                )
                textSize = 12f
                setTextColor(0xFF64748B.toInt())
                gravity = Gravity.CENTER
                setPadding(0, dp(6), 0, 0)
            }
            emptyCol.addView(emptyTitleTv)
            emptyCol.addView(emptyDescTv)
            emptyCard.addView(emptyCol)
            containerLayout.addView(emptyCard)
        } else {
            enabledMetrics.forEach { spec ->
                val card = createMetricCard(spec)
                val lp = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                    bottomMargin = dp(10)
                }
                containerLayout.addView(card, lp)
            }
        }

        scroll.addView(containerLayout)
        root.addView(scroll, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        setContentView(root)
    }

    private fun createMetricCard(spec: ChartState.MetricSpec): MaterialCardView {
        val card = MaterialCardView(this).apply {
            radius = dp(12).toFloat()
            cardElevation = 0f
            setCardBackgroundColor(Color.WHITE)
            strokeColor = 0xFFE2E8F0.toInt()
            strokeWidth = dp(1)
        }

        val col = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(12), dp(12), dp(12), dp(10))
        }

        // Top row
        val topRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }

        val dot = View(this).apply {
            background = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(spec.colorHex)
            }
        }
        topRow.addView(dot, LinearLayout.LayoutParams(dp(10), dp(10)).apply { marginEnd = dp(8) })

        val titleTv = TextView(this).apply {
            text = t(spec.zhLabel, spec.enLabel)
            textSize = 14f
            setTypeface(null, Typeface.BOLD)
            setTextColor(0xFF0F172A.toInt())
        }
        topRow.addView(titleTv, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))

        val ptsTv = TextView(this).apply {
            text = "0 pts"
            textSize = 11f
            setTextColor(0xFF94A3B8.toInt())
            setPadding(0, 0, dp(8), 0)
        }
        topRow.addView(ptsTv)

        val valueTv = TextView(this).apply {
            text = "--"
            textSize = 14f
            setTypeface(null, Typeface.BOLD)
            setTextColor(spec.colorHex)
        }
        topRow.addView(valueTv)
        col.addView(topRow)

        // Chart container
        val chartView = LineChartView(this).apply {
            background = GradientDrawable().apply {
                cornerRadius = dp(8).toFloat()
                setColor(0xFFF8FAFC.toInt())
                setStroke(dp(1), 0xFFF1F5F9.toInt())
            }
        }
        col.addView(
            chartView,
            LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(110)).apply {
                topMargin = dp(8)
                bottomMargin = dp(4)
            }
        )

        // Footer min/max
        val footerRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
        }
        val minTv = TextView(this).apply {
            text = "Min: --"
            textSize = 10f
            setTextColor(0xFF94A3B8.toInt())
        }
        val maxTv = TextView(this).apply {
            text = "Max: --"
            textSize = 10f
            setTextColor(0xFF94A3B8.toInt())
            gravity = Gravity.END
        }
        footerRow.addView(minTv, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
        footerRow.addView(maxTv, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
        col.addView(footerRow)

        card.addView(col)
        cardViewsMap[spec.key] = CardViews(spec, titleTv, ptsTv, valueTv, chartView, minTv, maxTv)
        return card
    }

    private fun observeUpdates() {
        lifecycleScope.launch {
            ChartState.updates.collectLatest { kind ->
                if (kind == "RAW") {
                    cardViewsMap["Raw EEG"]?.let { updateCard(it) }
                } else {
                    cardViewsMap.values.filter { it.spec.key != "Raw EEG" }.forEach { updateCard(it) }
                }
            }
        }
    }

    private fun refreshAllCharts() {
        cardViewsMap.values.forEach { updateCard(it) }
    }

    private fun updateCard(views: CardViews) {
        val points = ChartState.getPoints(views.spec.key)
        views.ptsTv.text = "${points.size} pts"
        views.valueTv.text = points.lastOrNull()?.let { v ->
            val num = if (v % 1f == 0f) v.toInt().toString() else String.format("%.1f", v)
            if (views.spec.unit.isNotEmpty()) "$num ${views.spec.unit}" else num
        } ?: "--"
        val (minVal, maxVal) = views.chartView.setData(points, views.spec.colorHex, views.spec.fixedRange)
        views.minTv.text = "Min: ${formatCompact(minVal)}"
        views.maxTv.text = "Max: ${formatCompact(maxVal)}"
    }

    private fun applyLanguage() {
        btnLang.text = NativeI18n.switchLabel
        btnBack.text = t("← 返回", "← Back")
        tvTitle.text = t("实时脑电图表", "Live EEG Charts")
        val enabledCount = cardViewsMap.size
        tvSubtitle.text = t("已同步显示 $enabledCount/12 项指标", "Showing $enabledCount/12 enabled metrics")
        emptyTitleTv?.text = t("未勾选任何图表指标", "No Chart Metrics Enabled")
        emptyDescTv?.text = t(
            "请返回主页并在“图表显示设置”中勾选需要展示的波形。",
            "Return to the dashboard and check metrics under Chart Display Settings."
        )
        cardViewsMap.values.forEach { views ->
            views.titleTv.text = t(views.spec.zhLabel, views.spec.enLabel)
            views.chartView.invalidate()
        }
    }

    private fun formatCompact(v: Float): String {
        val absV = abs(v)
        return when {
            absV >= 1_000_000f -> String.format("%.1fM", v / 1_000_000f)
            absV >= 1_000f -> String.format("%.1fK", v / 1_000f)
            v % 1f == 0f -> v.toInt().toString()
            else -> String.format("%.1f", v)
        }
    }
}
