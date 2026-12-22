package com.zkteco.zkbrain.nativeapp

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.text.Editable
import android.text.TextUtils
import android.text.TextWatcher
import android.text.method.ScrollingMovementMethod
import android.view.Gravity
import android.view.View
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.google.android.material.button.MaterialButton
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkrecord.api.SessionDetailResponseData
import com.zkteco.zkrecord.api.TokenResponseData
import com.zkteco.zkrecord.api.UserBaselineResponseData
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.nativeapp.databinding.ActivityCloudRecordBinding
import com.zkteco.zkbrain.record.CloudRecordStartParams
import com.zkteco.zkbrain.record.ZKBrainCloudRecordManager
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Independent Brainscape Cloud Recording & Analysis Activity (Kotlin + XML ViewBinding)
 * Aligned with shared1 4-Step Wizard + real-time bilingual switching via NativeI18n.
 */
class CloudRecordActivity : AppCompatActivity() {

    private lateinit var binding: ActivityCloudRecordBinding
    private val logs = ArrayDeque<String>(60)

    private var step1Done = false
    private var step2Done = false
    private var step3Done = false
    private var step4Done = false
    private var lastToken: TokenResponseData? = null
    private var lastSignature: String = ""
    private var lastMetricsUrl: String? = null
    private var lastPdfUrl: String? = null
    private var reportLang: String = "cn"

    private var isBaselineRecording = false
    private var baselineElapsedSec = 0L
    private var baselineRawCount = 0L
    private var baselineTimerJob: Job? = null
    private var baselineRawJob: Job? = null

    private var isSessionRecording = false
    private var sessionElapsedSec = 0L
    private var sessionRawCount = 0L
    private var sessionTimerJob: Job? = null
    private var sessionRawJob: Job? = null

    private var cachedBaselines: List<UserBaselineResponseData> = emptyList()
    private var cachedHistory: List<SessionDetailResponseData> = emptyList()

    private val prefs by lazy {
        getSharedPreferences("zkbrain_cloud_prefs", Context.MODE_PRIVATE)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityCloudRecordBinding.inflate(layoutInflater)
        setContentView(binding.root)
        binding.tvCloudLogs.movementMethod = ScrollingMovementMethod()

        restorePersistedInputs()
        observeConnectionState()
        bindListeners()
        applyLanguage()
        refreshWizardUi()
    }

    private fun restorePersistedInputs() {
        prefs.getString("baseUrl", null)?.let { binding.etBaseUrl.setText(it) }
        prefs.getString("clientId", null)?.let { binding.etClientId.setText(it) }
        prefs.getString("clientSecret", null)?.let { binding.etClientSecret.setText(it) }
        prefs.getString("userId", null)?.let { binding.etUserId.setText(it) }
        prefs.getString("sessionId", null)?.let { binding.etSessionId.setText(it) }
        reportLang = prefs.getString("reportLang", "cn") ?: "cn"
    }

    private fun EditText.persistOnChanged(key: String) {
        addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {}
            override fun afterTextChanged(s: Editable?) {
                prefs.edit().putString(key, s?.toString() ?: "").apply()
            }
        })
    }

    override fun onResume() {
        super.onResume()
        applyLanguage()
        refreshWizardUi()
    }

    override fun onDestroy() {
        stopBaselineJobs()
        stopSessionJobs()
        if (ZKBrainCloudRecordManager.shared.isRecording) {
            lifecycleScope.launch {
                try { ZKBrainCloudRecordManager.shared.cancelRecording() } catch (_: Exception) {}
            }
        }
        super.onDestroy()
    }

    private fun observeConnectionState() {
        lifecycleScope.launch {
            ZKBrainManager.connState.collect {
                refreshDeviceBadge()
                syncDeviceToCloudRecord()
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.connectedDevice.collect {
                refreshDeviceBadge()
                syncDeviceToCloudRecord()
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.brainData.collect { eeg ->
                ZKBrainCloudRecordManager.shared.pushBrainData(
                    com.zkteco.zkrecord.bean.MultiBrainEeg(
                        brainWaves = com.zkteco.zkrecord.bean.BrainWaves(
                            delta = eeg.brainWaves.delta,
                            theta = eeg.brainWaves.theta,
                            lowAlpha = eeg.brainWaves.lowAlpha,
                            highAlpha = eeg.brainWaves.highAlpha,
                            lowBeta = eeg.brainWaves.lowBeta,
                            highBeta = eeg.brainWaves.highBeta,
                            lowGamma = eeg.brainWaves.lowGamma,
                            middleGamma = eeg.brainWaves.middleGamma
                        ),
                        signal = eeg.signal,
                        attentionLevel = eeg.attentionLevel,
                        meditationDepth = eeg.meditationDepth,
                        batteryCapacity = eeg.batteryCapacity,
                        heartRateBPM = eeg.heartRateBPM,
                        temperature = eeg.temperature,
                        userPreference = eeg.userPreference,
                        hardwareversion = eeg.hardwareversion,
                        grindIntensity = eeg.grindIntensity
                    )
                )
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.rawdata.collect { raw ->
                ZKBrainCloudRecordManager.shared.pushRawSample(raw)
            }
        }
    }

    private fun syncDeviceToCloudRecord() {
        val dev = ZKBrainManager.connectedDevice.value
        val state = ZKBrainManager.connState.value
        val connected = dev != null && (state == ZKBrainConnectionState.READY || state == ZKBrainConnectionState.CONNECTED)
        ZKBrainCloudRecordManager.shared.setDeviceInfo(
            com.zkteco.zkbrain.record.CloudRecordDeviceInfo(
                sn = dev?.sn?.ifBlank { dev.rawSn } ?: "",
                mac = dev?.address ?: "unknown",
                model = dev?.model?.ifBlank { dev.name }?.ifBlank { "XM20" } ?: "XM20",
                firmwareVersion = dev?.deviceVersion ?: "unknown",
                deviceName = dev?.name ?: "",
                isConnected = connected
            )
        )
    }

    private fun isDeviceConnected(): Boolean {
        val dev = ZKBrainManager.connectedDevice.value
        val state = ZKBrainManager.connState.value
        return dev != null && (state == ZKBrainConnectionState.READY || state == ZKBrainConnectionState.CONNECTED)
    }

    private fun bindListeners() {
        binding.etBaseUrl.persistOnChanged("baseUrl")
        binding.etClientId.persistOnChanged("clientId")
        binding.etClientSecret.persistOnChanged("clientSecret")
        binding.etUserId.persistOnChanged("userId")
        binding.etSessionId.persistOnChanged("sessionId")

        binding.btnBack.setOnClickListener { finish() }
        binding.btnStep1Help.setOnClickListener { showStepHelp(1) }
        binding.btnStep2Help.setOnClickListener { showStepHelp(2) }
        binding.btnStep3Help.setOnClickListener { showStepHelp(3) }
        binding.btnStep4Help.setOnClickListener { showStepHelp(4) }
        binding.btnLangToggle.setOnClickListener {
            NativeI18n.toggle()
            applyLanguage()
            refreshWizardUi()
            renderBaselineList()
            renderHistoryList()
        }

        binding.btnClearLogs.setOnClickListener {
            logs.clear()
            binding.tvCloudLogs.text = t("[就绪] 等待操作...", "[Ready] Waiting for action...")
            updateLogHeader()
        }

        // Step 1: Login
        binding.btnLogin.setOnClickListener {
            lifecycleScope.launch {
                binding.btnLogin.isEnabled = false
                try {
                    configureClient()
                    val token = ZKBrainCloudRecordManager.shared.login()
                    lastToken = token
                    step1Done = true
                    updateTokenDisplay()
                    refreshWizardUi()
                    appendLog("✅ [Step 1] ${t("登录成功", "Login OK")} (expiresIn=${token.actualExpiresIn}s)")
                } catch (e: Exception) {
                    appendLog("❌ [Step 1] ${t("登录失败", "Login Failed")}: ${e.message}")
                } finally {
                    binding.btnLogin.isEnabled = true
                }
            }
        }

        // Step 2: Baseline Start / Stop / Cancel / Query
        binding.btnStartBaseline.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ensureClient()
                    ZKBrainCloudRecordManager.shared.startBaselineRecording(
                        userId = binding.etUserId.text.toString().trim(),
                        sn = resolveSn()
                    )
                    isBaselineRecording = true
                    baselineElapsedSec = 0L
                    baselineRawCount = 0L
                    startBaselineJobs()
                    updateRecordingButtons()
                    appendLog("🧘 [Step 2] ${t("开始基线采集 (目标 ≥30s)...", "Baseline recording started (Target ≥30s)...")}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 2] ${t("开启基线失败", "Start Failed")}: ${e.message}")
                }
            }
        }

        binding.btnStopBaseline.setOnClickListener {
            lifecycleScope.launch {
                binding.progressBaselineUpload.visibility = View.VISIBLE
                binding.progressBaselineUpload.progress = 0
                binding.btnStopBaseline.isEnabled = false
                try {
                    val res = ZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(
                        skipQualityCheck = false,
                        onUploadProgress = { _, _, pct ->
                            runOnUiThread { binding.progressBaselineUpload.progress = (pct * 100).toInt().coerceIn(0, 100) }
                        }
                    )
                    stopBaselineJobs()
                    isBaselineRecording = false
                    step2Done = true
                    refreshWizardUi()
                    updateRecordingButtons()
                    appendLog("✅ [Step 2] ${t("基线上传成功", "Baseline uploaded")}: fileKey=${res.fileKey}")
                    cachedBaselines = ZKBrainCloudRecordManager.shared.fetchUserBaselines(binding.etUserId.text.toString().trim())
                    renderBaselineList()
                } catch (e: Exception) {
                    if (!ZKBrainCloudRecordManager.shared.isRecording) {
                        stopBaselineJobs()
                        isBaselineRecording = false
                    }
                    updateRecordingButtons()
                    appendLog("❌ [Step 2] ${t("基线上传失败", "Upload Failed")}: ${e.message}")
                } finally {
                    binding.progressBaselineUpload.visibility = View.GONE
                }
            }
        }

        binding.btnCancelBaseline.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ZKBrainCloudRecordManager.shared.cancelRecording()
                    stopBaselineJobs()
                    isBaselineRecording = false
                    updateRecordingButtons()
                    appendLog("🛑 [Step 2] ${t("已强制终止基线采集", "Baseline capture force-stopped")}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 2] ${e.message}")
                }
            }
        }

        binding.btnQueryBaselines.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val list = ZKBrainCloudRecordManager.shared.fetchUserBaselines(binding.etUserId.text.toString().trim())
                    cachedBaselines = list
                    if (list.any { it.status == 2 }) {
                        step2Done = true
                        refreshWizardUi()
                    }
                    renderBaselineList()
                    appendLog("📋 [Step 2] ${t("查询用户基线", "User baselines")}: ${list.size} (${t("启用", "Enabled")}=${list.count { it.status == 2 }})")
                } catch (e: Exception) {
                    appendLog("❌ [Step 2] ${t("查询失败", "Fetch Failed")}: ${e.message}")
                }
            }
        }

        // Step 3: Session Capture Start / Stop / Cancel / Copy Sig
        binding.btnStartCapture.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val sn = resolveSn()
                    ZKBrainCloudRecordManager.shared.startRecording(
                        CloudRecordStartParams(
                            userId = binding.etUserId.text.toString().trim(),
                            sn = sn,
                            autoRegisterDevice = false,
                            deferSessionInit = true,
                            requireDeviceConnected = true
                        )
                    )
                    isSessionRecording = true
                    sessionElapsedSec = 0L
                    sessionRawCount = 0L
                    startSessionJobs()
                    updateRecordingButtons()
                    val target = if (step2Done) 60 else 90
                    appendLog("🔴 [Step 3] ${t("开始脑环采集", "Capture started")} (SN=$sn, target=${target}s)...")
                } catch (e: Exception) {
                    appendLog("❌ [Step 3] ${t("开启采集失败", "Start Failed")}: ${e.message}")
                }
            }
        }

        binding.btnStopCapture.setOnClickListener {
            lifecycleScope.launch {
                binding.progressUpload.visibility = View.VISIBLE
                binding.progressUpload.progress = 0
                binding.btnStopCapture.isEnabled = false
                try {
                    val res = ZKBrainCloudRecordManager.shared.finishRecordingAndUpload(
                        autoUpload = true,
                        startProcess = false,
                        skipQualityCheck = false,
                        onUploadProgress = { _, _, pct ->
                            runOnUiThread { binding.progressUpload.progress = (pct * 100).toInt().coerceIn(0, 100) }
                        }
                    )
                    stopSessionJobs()
                    isSessionRecording = false
                    step3Done = true
                    lastSignature = res.fileSignature
                    binding.etSessionId.setText(res.sessionId)
                    updateSessionEcho(res.sessionId, res.fileSignature)
                    refreshWizardUi()
                    updateRecordingButtons()
                    appendLog("✅ [Step 3] ${t("封包并上传完成", "Uploaded")}! sessionId=${res.sessionId}, ${res.fileSizeBytes / 1024}KB")
                } catch (e: Exception) {
                    if (!ZKBrainCloudRecordManager.shared.isRecording) {
                        stopSessionJobs()
                        isSessionRecording = false
                    }
                    updateRecordingButtons()
                    appendLog("❌ [Step 3] ${t("上传失败", "Upload Failed")}: ${e.message}")
                } finally {
                    binding.progressUpload.visibility = View.GONE
                }
            }
        }

        binding.btnCancelCapture.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ZKBrainCloudRecordManager.shared.cancelRecording()
                    stopSessionJobs()
                    isSessionRecording = false
                    updateRecordingButtons()
                    appendLog("🛑 [Step 3] ${t("已强制终止任务采集", "Capture force-stopped")}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 3] ${e.message}")
                }
            }
        }

        binding.btnCopySig.setOnClickListener {
            if (lastSignature.isNotBlank()) {
                copyToClipboard("fileSignature", lastSignature)
                appendLog("📋 ${t("已复制 fileSignature", "Copied fileSignature")}")
            }
        }

        // Step 4: Lang Toggle / Run Analysis / Detail / Presign / History
        binding.btnLangCn.setOnClickListener {
            reportLang = "cn"
            prefs.edit().putString("reportLang", reportLang).apply()
            updateReportLangButtons()
        }
        binding.btnLangEn.setOnClickListener {
            reportLang = "en"
            prefs.edit().putString("reportLang", reportLang).apply()
            updateReportLangButtons()
        }

        binding.btnRunAnalysis.setOnClickListener {
            val sid = binding.etSessionId.text.toString().trim()
            if (sid.isEmpty()) return@setOnClickListener
            lifecycleScope.launch {
                binding.btnRunAnalysis.isEnabled = false
                try {
                    ensureClient()
                    val startRes = ZKBrainCloudRecordManager.shared.startCloudSessionAnalysis(sid, reportLang)
                    appendLog("🚀 [Step 4] POST /session/${startRes.id} (lang=$reportLang) ➔ status=${startRes.status}")
                    val detail = ZKBrainCloudRecordManager.shared.getApiClient()!!.pollSessionUntilComplete(
                        sessionId = sid,
                        intervalMs = 3000L,
                        maxWaitMs = 120000L
                    ) { round, st ->
                        runOnUiThread {
                            binding.btnRunAnalysis.text = t("⏳ 第 $round 次轮询 · status=$st", "⏳ Poll #$round · status=$st")
                        }
                    }
                    val report = ZKBrainCloudRecordManager.shared.fetchReportPresign(sid)
                    lastMetricsUrl = report.metricsDownloadUrl ?: detail.metricsDownloadUrl
                    lastPdfUrl = report.reportDownloadUrl ?: detail.reportDownloadUrl
                    updateReportLinksUi()
                    step4Done = true
                    refreshWizardUi()
                    appendLog("🎉 [Step 4] ${t("分析完成", "Analysis Done")}! ${t("有效", "Eff")}=${detail.effectiveLen ?: 0}s")
                } catch (e: Exception) {
                    appendLog("❌ [Step 4] ${t("分析失败", "Analysis Failed")}: ${e.message}")
                } finally {
                    binding.btnRunAnalysis.isEnabled = true
                    binding.btnRunAnalysis.text = t("🚀 开始分析并轮询", "🚀 Run Analysis & Poll")
                }
            }
        }

        binding.btnFetchDetail.setOnClickListener {
            val sid = binding.etSessionId.text.toString().trim()
            if (sid.isEmpty()) return@setOnClickListener
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val detail = ZKBrainCloudRecordManager.shared.fetchSessionDetail(sid)
                    lastMetricsUrl = detail.metricsDownloadUrl ?: lastMetricsUrl
                    lastPdfUrl = detail.reportDownloadUrl ?: lastPdfUrl
                    updateReportLinksUi()
                    if (detail.status == 2) {
                        step4Done = true
                        refreshWizardUi()
                    }
                    appendLog("🔎 [Step 4] ${t("查详情", "Detail")}: status=${detail.status}, eff=${detail.effectiveLen ?: 0}s")
                } catch (e: Exception) {
                    appendLog("❌ [Step 4] ${t("查详情失败", "Detail Failed")}: ${e.message}")
                }
            }
        }

        binding.btnReportPresign.setOnClickListener {
            val sid = binding.etSessionId.text.toString().trim()
            if (sid.isEmpty()) return@setOnClickListener
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val presign = ZKBrainCloudRecordManager.shared.fetchReportPresign(sid)
                    lastMetricsUrl = presign.metricsDownloadUrl ?: lastMetricsUrl
                    lastPdfUrl = presign.reportDownloadUrl ?: lastPdfUrl
                    updateReportLinksUi()
                    if (presign.status == 2) {
                        step4Done = true
                        refreshWizardUi()
                    }
                    appendLog("🔗 [Step 4] ${t("获取报告预签名", "Report Presign")}: status=${presign.status}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 4] ${t("预签名失败", "Presign Failed")}: ${e.message}")
                }
            }
        }

        binding.btnOpenMetrics.setOnClickListener {
            lastMetricsUrl?.let { openUrlOrCopy(it, "Metrics JSON") }
        }
        binding.btnOpenPdf.setOnClickListener {
            lastPdfUrl?.let { openUrlOrCopy(it, "PDF Report") }
        }

        binding.btnUserHistory.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val list = ZKBrainCloudRecordManager.shared.fetchUserSessionHistory(binding.etUserId.text.toString().trim(), limit = 10)
                    cachedHistory = list
                    renderHistoryList()
                    appendLog("👤 [Step 4] ${t("用户历史列表", "User History")}: ${list.size}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 4] ${t("用户历史失败", "User History Failed")}: ${e.message}")
                }
            }
        }

        binding.btnPagedHistory.setOnClickListener {
            lifecycleScope.launch {
                try {
                    ensureClient()
                    val res = ZKBrainCloudRecordManager.shared.fetchSessionHistory(page = 1, pageSize = 10)
                    cachedHistory = res.data
                    renderHistoryList()
                    appendLog("📜 [Step 4] ${t("分页列表", "Paged List")}: total=${res.total}, page=${res.data.size}")
                } catch (e: Exception) {
                    appendLog("❌ [Step 4] ${t("分页列表失败", "Paged List Failed")}: ${e.message}")
                }
            }
        }
    }

    private fun startBaselineJobs() {
        stopBaselineJobs()
        val startMs = System.currentTimeMillis()
        updateBaselineCountdownBar()
        baselineTimerJob = lifecycleScope.launch {
            while (isBaselineRecording) {
                delay(500)
                baselineElapsedSec = (System.currentTimeMillis() - startMs) / 1000
                updateBaselineCountdownBar()
            }
        }
        baselineRawJob = lifecycleScope.launch {
            ZKBrainManager.rawdata.collect {
                baselineRawCount++
            }
        }
    }

    private fun stopBaselineJobs() {
        baselineTimerJob?.cancel()
        baselineRawJob?.cancel()
        baselineTimerJob = null
        baselineRawJob = null
    }

    private fun startSessionJobs() {
        stopSessionJobs()
        val startMs = System.currentTimeMillis()
        updateSessionCountdownBar()
        sessionTimerJob = lifecycleScope.launch {
            while (isSessionRecording) {
                delay(500)
                sessionElapsedSec = (System.currentTimeMillis() - startMs) / 1000
                updateSessionCountdownBar()
            }
        }
        sessionRawJob = lifecycleScope.launch {
            ZKBrainManager.rawdata.collect {
                sessionRawCount++
            }
        }
    }

    private fun stopSessionJobs() {
        sessionTimerJob?.cancel()
        sessionRawJob?.cancel()
        sessionTimerJob = null
        sessionRawJob = null
    }

    private fun updateBaselineCountdownBar() {
        if (!isBaselineRecording) {
            binding.tvBaselineCountdown.visibility = View.GONE
            return
        }
        binding.tvBaselineCountdown.visibility = View.VISIBLE
        val remaining = (30L - baselineElapsedSec).coerceAtLeast(0L)
        val reached = baselineElapsedSec >= 30L
        binding.tvBaselineCountdown.text = if (reached) {
            t(
                "✅ 基线已达标! 已采集 ${baselineElapsedSec}s / 倒计时剩余 0s · Raw 采样 $baselineRawCount pts（可停止并上传）",
                "✅ Target reached! Recorded ${baselineElapsedSec}s / Remaining 0s · Raw $baselineRawCount pts (Ready to upload)"
            )
        } else {
            t(
                "🧘 基线采集中: 已采集 ${baselineElapsedSec}s / 倒计时剩余 ${remaining}s（目标 ≥30s 达标）· Raw 采样 $baselineRawCount pts",
                "🧘 Capturing baseline: Recorded ${baselineElapsedSec}s / Remaining ${remaining}s (Target ≥30s) · Raw $baselineRawCount pts"
            )
        }
        binding.tvBaselineCountdown.setBackgroundColor(Color.parseColor(if (reached) "#ECFDF5" else "#FEF2F2"))
        binding.tvBaselineCountdown.setTextColor(Color.parseColor(if (reached) "#15803D" else "#B91C1C"))
    }

    private fun updateSessionCountdownBar() {
        if (!isSessionRecording) {
            binding.tvSessionCountdown.visibility = View.GONE
            return
        }
        binding.tvSessionCountdown.visibility = View.VISIBLE
        val targetSec = if (step2Done) 60L else 90L
        val remaining = (targetSec - sessionElapsedSec).coerceAtLeast(0L)
        val reached = sessionElapsedSec >= targetSec
        binding.tvSessionCountdown.text = if (reached) {
            t(
                "✅ 采集已达标! 已采集 ${sessionElapsedSec}s / 倒计时剩余 0s · Raw 采样 $sessionRawCount pts（可停止并上传）",
                "✅ Target reached! Recorded ${sessionElapsedSec}s / Remaining 0s · Raw $sessionRawCount pts (Ready to upload)"
            )
        } else {
            t(
                "🔴 正在采集脑电数据: 已采集 ${sessionElapsedSec}s / 倒计时剩余 ${remaining}s（目标 ≥${targetSec}s）· Raw 采样 $sessionRawCount pts",
                "🔴 Capturing EEG: Recorded ${sessionElapsedSec}s / Remaining ${remaining}s (Target ≥${targetSec}s) · Raw $sessionRawCount pts"
            )
        }
        binding.tvSessionCountdown.setBackgroundColor(Color.parseColor(if (reached) "#ECFDF5" else "#FEF2F2"))
        binding.tvSessionCountdown.setTextColor(Color.parseColor(if (reached) "#15803D" else "#B91C1C"))
    }

    private fun updateRecordingButtons() {
        val connected = isDeviceConnected()
        binding.btnStartBaseline.isEnabled = connected && !isBaselineRecording && !isSessionRecording
        binding.btnStopBaseline.isEnabled = isBaselineRecording
        binding.btnCancelBaseline.visibility = if (isBaselineRecording) View.VISIBLE else View.GONE
        updateBaselineCountdownBar()

        binding.btnStartCapture.isEnabled = connected && !isSessionRecording && !isBaselineRecording
        binding.btnStopCapture.isEnabled = isSessionRecording
        binding.btnCancelCapture.visibility = if (isSessionRecording) View.VISIBLE else View.GONE
        updateSessionCountdownBar()
    }

    private fun refreshDeviceBadge() {
        val connected = isDeviceConnected()
        val dev = ZKBrainManager.connectedDevice.value
        val name = dev?.name?.ifBlank { dev.model }?.ifBlank { "ZKBrain" } ?: ""
        binding.tvDeviceBadge.text = if (connected) {
            t("脑环已连: $name", "Connected: $name")
        } else {
            t("未连脑环", "Disconnected")
        }
        binding.tvDeviceBadge.setBackgroundColor(Color.parseColor(if (connected) "#DCFCE7" else "#F1F5F9"))
        binding.tvDeviceBadge.setTextColor(Color.parseColor(if (connected) "#15803D" else "#64748B"))
        updateRecordingButtons()
    }

    private fun refreshWizardUi() {
        styleStepPill(binding.tvStepPill1, t("1. 登录鉴权", "1. Auth"), step1Done)
        styleStepPill(binding.tvStepPill2, t("2. 用户基线", "2. Baseline"), step2Done)
        styleStepPill(binding.tvStepPill3, t("3. 采集上传", "3. Capture"), step3Done)
        styleStepPill(binding.tvStepPill4, t("4. 分析报告", "4. Report"), step4Done)

        styleStatusBadge(binding.tvStep1Status, step1Done)
        styleStatusBadge(binding.tvStep2Status, step2Done)
        styleStatusBadge(binding.tvStep3Status, step3Done)
        styleStatusBadge(binding.tvStep4Status, step4Done)

        // Cloud baseline reuse hint
        if (step2Done) {
            binding.tvBaselineReuseHint.text = t(
                "✅ 云端已有用户基线，本次任务免重复采基线（目标 ≥60s 达标）",
                "✅ Cloud baseline detected: skip baseline capture (Task target ≥60s)"
            )
            binding.tvBaselineReuseHint.setBackgroundColor(Color.parseColor("#ECFDF5"))
            binding.tvBaselineReuseHint.setTextColor(Color.parseColor("#047857"))
        } else {
            binding.tvBaselineReuseHint.text = t(
                "ℹ️ 暂未检测到启用基线，完整采集建议 ≥90s 达标（含 30s 基线 + 60s 任务）",
                "ℹ️ No active baseline detected: full capture target ≥90s (30s baseline + 60s task)"
            )
            binding.tvBaselineReuseHint.setBackgroundColor(Color.parseColor("#FFFBEB"))
            binding.tvBaselineReuseHint.setTextColor(Color.parseColor("#B45309"))
        }

        refreshDeviceBadge()
        updateReportLangButtons()
    }

    private fun styleStepPill(tv: TextView, label: String, done: Boolean) {
        tv.text = if (done) "✓ $label" else label
        val bg = GradientDrawable().apply {
            cornerRadius = dp(8).toFloat()
            setColor(Color.parseColor(if (done) "#16A34A" else "#FFFFFF"))
            setStroke(dp(1), Color.parseColor(if (done) "#16A34A" else "#CBD5E1"))
        }
        tv.background = bg
        tv.setTextColor(Color.parseColor(if (done) "#FFFFFF" else "#475569"))
    }

    private fun styleStatusBadge(tv: TextView, done: Boolean) {
        tv.text = if (done) t("已完成", "Done") else t("待执行", "Pending")
        tv.setBackgroundColor(Color.parseColor(if (done) "#DCFCE7" else "#F1F5F9"))
        tv.setTextColor(Color.parseColor(if (done) "#15803D" else "#64748B"))
    }

    private fun updateReportLangButtons() {
        val isCn = reportLang == "cn"
        binding.btnLangCn.backgroundTintList = ColorStateList.valueOf(Color.parseColor(if (isCn) "#2563EB" else "#FFFFFF"))
        binding.btnLangCn.setTextColor(Color.parseColor(if (isCn) "#FFFFFF" else "#334155"))
        binding.btnLangEn.backgroundTintList = ColorStateList.valueOf(Color.parseColor(if (!isCn) "#2563EB" else "#FFFFFF"))
        binding.btnLangEn.setTextColor(Color.parseColor(if (!isCn) "#FFFFFF" else "#334155"))
    }

    private fun updateTokenDisplay() {
        val info = lastToken ?: return
        binding.tvTokenInfo.visibility = View.VISIBLE
        binding.tvTokenInfo.text = "Token: ${info.actualToken.take(24)}... (${t("有效期", "TTL")} ${info.actualExpiresIn}s)\n" +
            "SignatureSecret: ${info.signatureSecret.take(16)}..."
    }

    private fun updateSessionEcho(sid: String, sig: String) {
        if (sid.isBlank()) {
            binding.llSessionEcho.visibility = View.GONE
            return
        }
        binding.llSessionEcho.visibility = View.VISIBLE
        binding.tvSessionEchoId.text = "Session ID: $sid"
        binding.tvSessionEchoSig.text = if (sig.isNotBlank()) "fileSignature: $sig" else ""
        binding.btnCopySig.visibility = if (sig.isNotBlank()) View.VISIBLE else View.GONE
    }

    private fun updateReportLinksUi() {
        val hasMetrics = !lastMetricsUrl.isNullOrBlank()
        val hasPdf = !lastPdfUrl.isNullOrBlank()
        binding.llReportLinks.visibility = if (hasMetrics || hasPdf) View.VISIBLE else View.GONE
        binding.btnOpenMetrics.visibility = if (hasMetrics) View.VISIBLE else View.GONE
        binding.btnOpenPdf.visibility = if (hasPdf) View.VISIBLE else View.GONE
    }

    private fun renderBaselineList() {
        val container = binding.llBaselineList
        container.removeAllViews()
        cachedBaselines.take(5).forEach { item ->
            val card = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(10), dp(8), dp(10), dp(8))
                background = GradientDrawable().apply {
                    cornerRadius = dp(8).toFloat()
                    setColor(Color.parseColor("#F8FAFC"))
                    setStroke(dp(1), Color.parseColor("#E2E8F0"))
                }
                layoutParams = LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                ).apply { topMargin = dp(6) }
            }

            val topRow = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
            }
            val tvTitle = TextView(this).apply {
                text = "ID: ${item.id} · ${item.deviceModel ?: "XM20"} (${item.sdkVersion ?: "-"})"
                textSize = 12f
                setTypeface(null, Typeface.BOLD)
                setTextColor(Color.parseColor("#0F172A"))
                maxLines = 1
                ellipsize = TextUtils.TruncateAt.END
                layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
            }
            val (badgeText, badgeBg, badgeFg) = when (item.status) {
                2 -> Triple(t("启用 (2)", "Enabled (2)"), "#DCFCE7", "#15803D")
                1 -> Triple(t("禁用 (1)", "Disabled (1)"), "#FEE2E2", "#DC2626")
                else -> Triple(t("未绑定 (${item.status})", "Unbound (${item.status})"), "#FEF3C7", "#B45309")
            }
            val tvBadge = TextView(this).apply {
                text = badgeText
                textSize = 10f
                setTypeface(null, Typeface.BOLD)
                setTextColor(Color.parseColor(badgeFg))
                setBackgroundColor(Color.parseColor(badgeBg))
                setPadding(dp(6), dp(2), dp(6), dp(2))
            }
            topRow.addView(tvTitle)
            topRow.addView(tvBadge)
            card.addView(topRow)

            item.fileKey?.takeIf { it.isNotBlank() }?.let { fk ->
                val tvFk = TextView(this).apply {
                    text = "fileKey: $fk"
                    textSize = 10f
                    typeface = Typeface.MONOSPACE
                    setTextColor(Color.parseColor("#475569"))
                    maxLines = 1
                    ellipsize = TextUtils.TruncateAt.END
                }
                card.addView(tvFk)
            }
            container.addView(card)
        }
    }

    private fun renderHistoryList() {
        val container = binding.llHistoryList
        container.removeAllViews()
        cachedHistory.take(8).forEach { s ->
            val card = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(10), dp(8), dp(8), dp(8))
                background = GradientDrawable().apply {
                    cornerRadius = dp(8).toFloat()
                    setColor(Color.parseColor("#F8FAFC"))
                    setStroke(dp(1), Color.parseColor("#E2E8F0"))
                }
                layoutParams = LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                ).apply { topMargin = dp(6) }
            }

            val leftCol = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
            }
            val tvSid = TextView(this).apply {
                text = s.displaySessionId
                textSize = 11f
                setTypeface(Typeface.MONOSPACE, Typeface.BOLD)
                setTextColor(Color.parseColor("#0F172A"))
                maxLines = 1
                ellipsize = TextUtils.TruncateAt.END
            }
            val (statusLabel, badgeBg, badgeFg) = when (s.status) {
                2 -> Triple(t("已完成", "Done"), "#DCFCE7", "#15803D")
                1 -> Triple(t("分析中", "Running"), "#DBEAFE", "#1D4ED8")
                3 -> Triple(t("失败", "Failed"), "#FEE2E2", "#DC2626")
                else -> Triple(t("未开始", "Pending"), "#F1F5F9", "#64748B")
            }
            val metaRow = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(0, dp(2), 0, 0)
            }
            val tvStatus = TextView(this).apply {
                text = statusLabel
                textSize = 9f
                setTypeface(null, Typeface.BOLD)
                setTextColor(Color.parseColor(badgeFg))
                setBackgroundColor(Color.parseColor(badgeBg))
                setPadding(dp(5), dp(1), dp(5), dp(1))
            }
            val tvEff = TextView(this).apply {
                text = "  ${t("有效", "Eff")} ${s.effectiveLen ?: 0}s"
                textSize = 10f
                setTextColor(Color.parseColor("#64748B"))
            }
            metaRow.addView(tvStatus)
            metaRow.addView(tvEff)
            leftCol.addView(tvSid)
            leftCol.addView(metaRow)
            card.addView(leftCol)

            val btnFill = MaterialButton(this, null, com.google.android.material.R.attr.borderlessButtonStyle).apply {
                text = t("填入 Step 4", "Step 4")
                isAllCaps = false
                textSize = 10f
                minWidth = 0
                minimumWidth = 0
                setPadding(dp(6), 0, dp(6), 0)
                setOnClickListener {
                    binding.etSessionId.setText(s.displaySessionId)
                    appendLog("📝 ${t("已填入 Step 4", "Filled Step 4")}: ${s.displaySessionId}")
                }
            }
            card.addView(btnFill)

            if (s.status == 2 || !s.reportDownloadUrl.isNullOrBlank()) {
                val btnPdf = MaterialButton(this, null, com.google.android.material.R.attr.borderlessButtonStyle).apply {
                    text = t("📄 查看 PDF", "📄 PDF")
                    isAllCaps = false
                    textSize = 10f
                    setTextColor(Color.parseColor("#059669"))
                    minWidth = 0
                    minimumWidth = 0
                    setPadding(dp(6), 0, dp(6), 0)
                    setOnClickListener {
                        val direct = s.reportDownloadUrl?.takeIf { it.isNotBlank() }
                        if (direct != null) {
                            openUrlOrCopy(direct, "PDF (${s.displaySessionId})")
                        } else {
                            lifecycleScope.launch {
                                try {
                                    ensureClient()
                                    val presign = ZKBrainCloudRecordManager.shared.fetchReportPresign(s.displaySessionId)
                                    val url = presign.reportDownloadUrl?.takeIf { it.isNotBlank() }
                                    if (url != null) {
                                        openUrlOrCopy(url, "PDF (${s.displaySessionId})")
                                    } else {
                                        appendLog("⚠️ [${s.displaySessionId}] ${t("暂无可用 PDF 链接", "No PDF URL available")}")
                                    }
                                } catch (e: Exception) {
                                    appendLog("❌ [PDF] ${e.message}")
                                }
                            }
                        }
                    }
                }
                card.addView(btnPdf)
            }

            container.addView(card)
        }
    }

    private fun applyLanguage() {
        binding.btnLangToggle.text = NativeI18n.switchLabel
        binding.tvCloudTitle.text = t("☁️ Brainscape 云录制中心", "☁️ Brainscape Cloud Center")
        binding.btnBack.text = t("返回", "Back")
        binding.tvWizardTitle.text = t("Brainscape 云端接入向导", "Brainscape Cloud Wizard")

        binding.tvStep1Title.text = t("步骤 1. 开发者登录与鉴权", "Step 1. Developer Auth & Token")
        binding.etBaseUrl.hint = t("服务地址 (Base URL)", "Base URL")
        binding.etClientId.hint = "X-Client-Id"
        binding.etClientSecret.hint = "X-Client-Secret"
        binding.etUserId.hint = t("用户 ID", "User ID")
        binding.btnLogin.text = t("🔑 登录并获取 API Token", "🔑 Login & Get API Token")
        updateTokenDisplay()

        binding.tvStep2Title.text = t("步骤 2. 用户基线标定", "Step 2. User Baseline")
        binding.btnStartBaseline.text = t("🔴 开始基线采集", "🔴 Start Baseline")
        binding.btnStopBaseline.text = t("⏹️ 停止并上传基线", "⏹️ Stop & Upload")
        binding.btnCancelBaseline.text = t("🛑 强制终止", "🛑 Stop")
        binding.btnQueryBaselines.text = t("🔄 查询用户基线", "🔄 Query User Baselines")
        updateBaselineCountdownBar()

        binding.tvStep3Title.text = t("步骤 3. 采集任务与上传", "Step 3. Capture & Upload")
        binding.btnStartCapture.text = t("🔴 开始脑环采集", "🔴 Start Capture")
        binding.btnStopCapture.text = t("⏹️ 停止并上传", "⏹️ Stop & Upload")
        binding.btnCancelCapture.text = t("🛑 强制终止", "🛑 Stop")
        binding.btnCopySig.text = t("复制签名", "Copy Sig")
        updateSessionCountdownBar()

        binding.tvStep4Title.text = t("步骤 4. 算法分析与历史列表", "Step 4. Analysis & History")
        binding.etSessionId.hint = t("目标 Session ID", "Target Session ID")
        binding.btnRunAnalysis.text = t("🚀 开始分析并轮询", "🚀 Run Analysis & Poll")
        binding.btnFetchDetail.text = t("🔎 查详情", "🔎 Detail")
        binding.btnReportPresign.text = t("🔗 获取报告预签名", "🔗 Report Presign")
        binding.btnOpenMetrics.text = t("📊 Metrics JSON", "📊 Metrics JSON")
        binding.btnOpenPdf.text = t("📄 查看 PDF 报告", "📄 View PDF Report")
        binding.tvHistorySectionTitle.text = t("会话历史列表", "Session History List")
        binding.btnUserHistory.text = t("👤 用户历史列表", "👤 User History")
        binding.btnPagedHistory.text = t("📜 分页列表", "📜 Paged List")

        binding.btnClearLogs.text = t("清空", "Clear")
        updateLogHeader()
        if (logs.isEmpty()) {
            binding.tvCloudLogs.text = t("[就绪] 云录制中心已初始化。", "[Ready] Cloud Record Center initialized.")
        }
    }

    private fun updateLogHeader() {
        binding.tvLogTitle.text = "${t("实时 API 日志终端", "Realtime API Log Terminal")} (${logs.size})"
    }

    private fun configureClient() {
        ZKBrainCloudRecordManager.shared.configClient(
            baseUrl = binding.etBaseUrl.text.toString().trim(),
            clientKey = binding.etClientId.text.toString().trim(),
            clientSecret = binding.etClientSecret.text.toString().trim()
        )
    }

    private fun ensureClient() {
        if (ZKBrainCloudRecordManager.shared.getApiClient() == null) {
            configureClient()
        }
    }

    private fun resolveSn(): String {
        val dev = ZKBrainManager.connectedDevice.value
        return dev?.sn?.ifBlank { dev.rawSn }?.ifBlank { "ZK_DEMO_001" } ?: "ZK_DEMO_001"
    }

    private fun openUrlOrCopy(url: String, tag: String) {
        try {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            appendLog("🔗 ${t("已打开", "Opened")} $tag")
        } catch (_: Exception) {
            copyToClipboard(tag, url)
            appendLog("📋 ${t("已复制链接", "Copied URL")}: $tag")
        }
    }

    private fun copyToClipboard(label: String, text: String) {
        val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        cm.setPrimaryClip(ClipData.newPlainText(label, text))
    }

    private fun appendLog(msg: String) {
        val ts = SimpleDateFormat("HH:mm:ss", Locale.getDefault()).format(Date())
        if (logs.size >= 60) logs.removeFirst()
        logs.addLast("[$ts] $msg")
        binding.tvCloudLogs.text = logs.joinToString("\n")
        updateLogHeader()
    }

    private fun showStepHelp(step: Int) {
        val (titleZh, titleEn, methods, http) = when (step) {
            1 -> listOf(
                "Step 1 · 配置与登录鉴权",
                "Step 1 · Config & Auth",
                "ZKBrainCloudRecordManager.shared.configClient(...)\nZKBrainCloudRecordManager.shared.login()",
                "POST /api/v1/auth/token"
            )
            2 -> listOf(
                "Step 2 · 用户基线标定与查询",
                "Step 2 · User Baseline",
                "ZKBrainCloudRecordManager.shared.startBaselineRecording(...)\nZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(...)\nZKBrainCloudRecordManager.shared.cancelRecording()\nZKBrainCloudRecordManager.shared.fetchUserBaselines(userId)",
                "POST /api/v1/baseline/init\nPOST <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}"
            )
            3 -> listOf(
                "Step 3 · 采集任务与上传",
                "Step 3 · Capture & Upload",
                "ZKBrainCloudRecordManager.shared.startRecording(...)\nZKBrainCloudRecordManager.shared.finishRecordingAndUpload(...)\nZKBrainCloudRecordManager.shared.cancelRecording()\nZKBrainCloudRecordManager.shared.syncAllPendingSessions()",
                "POST /api/v1/session/init\nPOST <Cloud Storage Upload URL>"
            )
            else -> listOf(
                "Step 4 · 算法分析与历史查询",
                "Step 4 · Analysis & History",
                "ZKBrainCloudRecordManager.shared.startCloudSessionAnalysis(sessionId, lang)\nZKBrainCloudRecordManager.shared.pollReportPresignUntilComplete(sessionId)\nZKBrainCloudRecordManager.shared.getApiClient()?.getSession(sessionId)\nZKBrainCloudRecordManager.shared.fetchReportPresign(sessionId)\nZKBrainCloudRecordManager.shared.fetchUserSessionHistory(userId)\nZKBrainCloudRecordManager.shared.fetchSessionHistory(...)",
                "POST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list"
            )
        }
        val msg = "${t("【调用 SDK 方法】", "[SDK Methods]")}\n$methods\n\n${t("【调用 HTTP 接口】", "[HTTP Endpoints]")}\n$http"
        android.app.AlertDialog.Builder(this)
            .setTitle(t(titleZh, titleEn))
            .setMessage(msg)
            .setPositiveButton(t("知道了", "Got it"), null)
            .show()
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
