package com.zkteco.zkbrain.nativeapp

import com.zkteco.zkbrain.bean.MultiBrainEeg
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow

/**
 * Shared state for Chart Display Settings (12 metrics) and rolling waveform history buffers.
 */
object ChartState {

    data class MetricSpec(
        val key: String,
        val zhLabel: String,
        val enLabel: String,
        val colorHex: Int,
        val unit: String,
        val fixedRange: Pair<Float, Float>? = null
    )

    val ALL_METRICS: List<MetricSpec> = listOf(
        MetricSpec("Raw EEG", "原始脑电", "Raw EEG", 0xFF2563EB.toInt(), "µV"),
        MetricSpec("Signal Quality", "信号质量", "Signal Quality", 0xFFDC2626.toInt(), "SQ", 0f to 200f),
        MetricSpec("Attention", "专注度", "Attention", 0xFF0891B2.toInt(), "", 0f to 100f),
        MetricSpec("Meditation", "放松度", "Meditation", 0xFF059669.toInt(), "", 0f to 100f),
        MetricSpec("Delta", "Delta 波 (δ)", "Delta (δ)", 0xFF7C3AED.toInt(), ""),
        MetricSpec("Theta", "Theta 波 (θ)", "Theta (θ)", 0xFF9333EA.toInt(), ""),
        MetricSpec("Low Alpha", "低 Alpha (α1)", "Low Alpha (α1)", 0xFFD97706.toInt(), ""),
        MetricSpec("High Alpha", "高 Alpha (α2)", "High Alpha (α2)", 0xFFEA580C.toInt(), ""),
        MetricSpec("Low Beta", "低 Beta (β1)", "Low Beta (β1)", 0xFF0284C7.toInt(), ""),
        MetricSpec("High Beta", "高 Beta (β2)", "High Beta (β2)", 0xFF4F46E5.toInt(), ""),
        MetricSpec("Low Gamma", "低 Gamma (γ1)", "Low Gamma (γ1)", 0xFF16A34A.toInt(), ""),
        MetricSpec("Middle Gamma", "中 Gamma (γ2)", "Middle Gamma (γ2)", 0xFF0D9488.toInt(), "")
    )

    val toggles: LinkedHashMap<String, Boolean> = LinkedHashMap<String, Boolean>().apply {
        ALL_METRICS.forEach { put(it.key, true) }
    }

    private val rawBuffer = ArrayDeque<Float>(256)
    private val metricBuffers = HashMap<String, ArrayDeque<Float>>().apply {
        ALL_METRICS.filter { it.key != "Raw EEG" }.forEach { put(it.key, ArrayDeque(60)) }
    }

    private var lastRawEmitMs = 0L

    private val _updates = MutableSharedFlow<String>(extraBufferCapacity = 64)
    val updates = _updates.asSharedFlow()

    @Synchronized
    fun pushRaw(value: Int) {
        if (rawBuffer.size >= 256) rawBuffer.removeFirst()
        rawBuffer.addLast(value.toFloat())
        val now = System.currentTimeMillis()
        if (now - lastRawEmitMs >= 33L) {
            lastRawEmitMs = now
            _updates.tryEmit("RAW")
        }
    }

    @Synchronized
    fun pushEeg(eeg: MultiBrainEeg) {
        fun append(key: String, value: Float) {
            val buf = metricBuffers.getOrPut(key) { ArrayDeque(60) }
            if (buf.size >= 60) buf.removeFirst()
            buf.addLast(value)
        }
        append("Signal Quality", eeg.signal.toFloat())
        append("Attention", eeg.attentionLevel.toFloat())
        append("Meditation", eeg.meditationDepth.toFloat())
        append("Delta", eeg.brainWaves.delta.toFloat())
        append("Theta", eeg.brainWaves.theta.toFloat())
        append("Low Alpha", eeg.brainWaves.lowAlpha.toFloat())
        append("High Alpha", eeg.brainWaves.highAlpha.toFloat())
        append("Low Beta", eeg.brainWaves.lowBeta.toFloat())
        append("High Beta", eeg.brainWaves.highBeta.toFloat())
        append("Low Gamma", eeg.brainWaves.lowGamma.toFloat())
        append("Middle Gamma", eeg.brainWaves.middleGamma.toFloat())
        _updates.tryEmit("EEG")
    }

    @Synchronized
    fun getPoints(key: String): List<Float> {
        return if (key == "Raw EEG") {
            rawBuffer.toList()
        } else {
            metricBuffers[key]?.toList().orEmpty()
        }
    }
}
