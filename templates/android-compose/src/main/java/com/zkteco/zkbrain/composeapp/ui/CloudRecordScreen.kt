package com.zkteco.zkbrain.composeapp.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import android.content.Context
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkrecord.api.ReportPresignResponseData
import com.zkteco.zkrecord.api.SessionDetailResponseData
import com.zkteco.zkrecord.api.TokenResponseData
import com.zkteco.zkrecord.api.UserBaselineResponseData
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.record.CloudRecordStartParams
import com.zkteco.zkbrain.record.ZKBrainCloudRecordManager
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Independent Brainscape Cloud Recording & Analysis Page (Compose)
 * Aligned with shared1 4-Step Wizard:
 * 1. Auth -> 2. User Baseline (30s countdown + list) -> 3. Capture & Upload (60s/90s countdown + progress) -> 4. Analysis & History
 */
@Composable
fun CloudRecordScreen(onClose: () -> Unit) {
    val scope = rememberCoroutineScope()
    val scrollState = rememberScrollState()
    val uriHandler = LocalUriHandler.current
    @Suppress("DEPRECATION")
    val clipboard = LocalClipboardManager.current

    val activeDevice by ZKBrainManager.connectedDevice.collectAsState()
    val connState by ZKBrainManager.connState.collectAsState()
    val isConnected = activeDevice != null && (
        connState == ZKBrainConnectionState.READY || connState == ZKBrainConnectionState.CONNECTED
    )
    val deviceName = activeDevice?.name?.ifBlank { activeDevice?.model }?.ifBlank { "ZKBrain" } ?: t("未连接", "Disconnected")
    val effectiveSn = activeDevice?.sn?.ifBlank { activeDevice?.rawSn }?.ifBlank { "ZK_DEMO_001" } ?: "ZK_DEMO_001"
    val effectiveModel = activeDevice?.model?.ifBlank { activeDevice?.name }?.ifBlank { "XM20" } ?: "XM20"

    val context = LocalContext.current
    val prefs = remember(context) {
        context.getSharedPreferences("zkbrain_cloud_prefs", Context.MODE_PRIVATE)
    }

    // Step 1 state
    var baseUrl by remember {
        mutableStateOf(prefs.getString("baseUrl", "https://brainscape.zktecoiot.com") ?: "https://brainscape.zktecoiot.com")
    }
    var clientId by remember { mutableStateOf(prefs.getString("clientId", "") ?: "") }
    var clientSecret by remember { mutableStateOf(prefs.getString("clientSecret", "") ?: "") }
    var userId by remember { mutableStateOf(prefs.getString("userId", "user-789") ?: "user-789") }
    var showSecret by remember { mutableStateOf(false) }
    var tokenInfo by remember { mutableStateOf<TokenResponseData?>(null) }

    // Step 2 state
    var step2Done by remember { mutableStateOf(false) }
    var isBaselineRec by remember { mutableStateOf(false) }
    var baselineElapsedSec by remember { mutableLongStateOf(0L) }
    var baselineRawCount by remember { mutableLongStateOf(0L) }
    var baselineUploadPct by remember { mutableFloatStateOf(0f) }
    var baselineList by remember { mutableStateOf<List<UserBaselineResponseData>>(emptyList()) }

    // Step 3 state
    var step3Done by remember { mutableStateOf(false) }
    var isSessionRec by remember { mutableStateOf(false) }
    var sessionElapsedSec by remember { mutableLongStateOf(0L) }
    var sessionRawCount by remember { mutableLongStateOf(0L) }
    var uploadPct by remember { mutableFloatStateOf(0f) }
    var sessionId by remember { mutableStateOf(prefs.getString("sessionId", "") ?: "") }
    var fileSignature by remember { mutableStateOf("") }

    // Step 4 state
    var step4Done by remember { mutableStateOf(false) }
    var reportLang by remember { mutableStateOf(prefs.getString("reportLang", "cn") ?: "cn") }
    var pollHint by remember { mutableStateOf("") }
    var detailResult by remember { mutableStateOf<SessionDetailResponseData?>(null) }
    var reportPresign by remember { mutableStateOf<ReportPresignResponseData?>(null) }
    var historyList by remember { mutableStateOf<List<SessionDetailResponseData>>(emptyList()) }

    var isBusy by remember { mutableStateOf(false) }
    var helpStep by remember { mutableStateOf<Int?>(null) }
    val logs = remember { mutableStateListOf<String>() }

    LaunchedEffect(baseUrl, clientId, clientSecret, userId, sessionId, reportLang) {
        prefs.edit()
            .putString("baseUrl", baseUrl)
            .putString("clientId", clientId)
            .putString("clientSecret", clientSecret)
            .putString("userId", userId)
            .putString("sessionId", sessionId)
            .putString("reportLang", reportLang)
            .apply()
    }

    fun addLog(msg: String) {
        val ts = SimpleDateFormat("HH:mm:ss", Locale.getDefault()).format(Date())
        logs.add("[$ts] $msg")
        if (logs.size > 60) logs.removeAt(0)
    }

    fun ensureConfigured() {
        if (ZKBrainCloudRecordManager.shared.getApiClient() == null) {
            ZKBrainCloudRecordManager.shared.configClient(
                baseUrl = baseUrl.trim(),
                clientKey = clientId.trim(),
                clientSecret = clientSecret.trim()
            )
        }
    }

    fun openOrCopyUrl(url: String, tag: String) {
        try {
            uriHandler.openUri(url)
            addLog("🔗 ${t("已打开", "Opened")} $tag")
        } catch (_: Exception) {
            clipboard.setText(AnnotatedString(url))
            addLog("📋 ${t("已复制链接", "Copied URL")}: $tag")
        }
    }

    // Sync connected device state & EEG data to decoupled ZKBrainCloudRecordManager
    LaunchedEffect(activeDevice, isConnected) {
        val dev = activeDevice
        ZKBrainCloudRecordManager.shared.setDeviceInfo(
            com.zkteco.zkbrain.record.CloudRecordDeviceInfo(
                sn = dev?.sn?.ifBlank { dev.rawSn } ?: "",
                mac = dev?.address ?: "unknown",
                model = dev?.model?.ifBlank { dev.name }?.ifBlank { "XM20" } ?: "XM20",
                firmwareVersion = dev?.deviceVersion ?: "unknown",
                deviceName = dev?.name ?: "",
                isConnected = isConnected
            )
        )
    }
    LaunchedEffect(Unit) {
        launch {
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
        launch { ZKBrainManager.rawdata.collect { ZKBrainCloudRecordManager.shared.pushRawSample(it) } }
    }

    // Baseline 30s timer + raw sample counter
    LaunchedEffect(isBaselineRec) {
        if (isBaselineRec) {
            val startMs = System.currentTimeMillis()
            launch {
                while (isBaselineRec) {
                    delay(500)
                    baselineElapsedSec = (System.currentTimeMillis() - startMs) / 1000
                }
            }
            launch {
                ZKBrainManager.rawdata.collect { baselineRawCount++ }
            }
        }
    }

    // Session 60s/90s timer + raw sample counter
    LaunchedEffect(isSessionRec) {
        if (isSessionRec) {
            val startMs = System.currentTimeMillis()
            launch {
                while (isSessionRec) {
                    delay(500)
                    sessionElapsedSec = (System.currentTimeMillis() - startMs) / 1000
                }
            }
            launch {
                ZKBrainManager.rawdata.collect { sessionRawCount++ }
            }
        }
    }

    DisposableEffect(Unit) {
        onDispose {
            if (ZKBrainCloudRecordManager.shared.isRecording) {
                scope.launch {
                    try { ZKBrainCloudRecordManager.shared.cancelRecording() } catch (_: Exception) {}
                }
            }
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF8FAFC))
    ) {
        // Top Header
        Surface(color = Color.White, shadowElevation = 2.dp, modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = t("☁️ Brainscape 云录制中心", "☁️ Brainscape Cloud Center"),
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF0F172A),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    LangTogglePill()
                    TextButton(
                        onClick = {
                            if (ZKBrainCloudRecordManager.shared.isRecording) {
                                scope.launch {
                                    try { ZKBrainCloudRecordManager.shared.cancelRecording() } catch (_: Exception) {}
                                }
                            }
                            onClose()
                        }
                    ) {
                        Text(t("返回", "Back"), fontWeight = FontWeight.Bold, color = Color(0xFFDC2626))
                    }
                }
            }
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            // 1. Top 4-Step Wizard Progress Banner
            WizardProgressBanner(
                step1Done = tokenInfo != null,
                step2Done = step2Done,
                step3Done = step3Done,
                step4Done = step4Done,
                isConnected = isConnected,
                deviceName = deviceName
            )

            // Step 1: Developer Auth
            StepCardContainer(
                stepNumber = 1,
                title = t("开发者登录与鉴权", "Developer Auth & Token"),
                apiTag = "POST /api/v1/auth/token",
                isDone = tokenInfo != null,
                onHelpClick = { helpStep = 1 }
            ) {
                OutlinedTextField(
                    value = baseUrl,
                    onValueChange = { baseUrl = it },
                    label = { Text(t("服务地址 (Base URL)", "Base URL")) },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                OutlinedTextField(
                    value = clientId,
                    onValueChange = { clientId = it },
                    label = { Text("X-Client-Id") },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                OutlinedTextField(
                    value = clientSecret,
                    onValueChange = { clientSecret = it },
                    label = { Text("X-Client-Secret") },
                    visualTransformation = if (showSecret) VisualTransformation.None else PasswordVisualTransformation(),
                    trailingIcon = {
                        TextButton(onClick = { showSecret = !showSecret }) {
                            Text(if (showSecret) t("隐藏", "Hide") else t("显示", "Show"), fontSize = 11.sp)
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                OutlinedTextField(
                    value = userId,
                    onValueChange = { userId = it },
                    label = { Text(t("用户 ID (基线与会话共用)", "User ID (Shared)")) },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                Button(
                    onClick = {
                        scope.launch {
                            isBusy = true
                            try {
                                ZKBrainCloudRecordManager.shared.configClient(baseUrl.trim(), clientId.trim(), clientSecret.trim())
                                val token = ZKBrainCloudRecordManager.shared.login()
                                tokenInfo = token
                                addLog("✅ [Step 1] ${t("登录成功", "Login OK")} (expiresIn=${token.actualExpiresIn}s)")
                            } catch (e: Exception) {
                                addLog("❌ [Step 1] ${t("登录失败", "Login Failed")}: ${e.message}")
                            } finally {
                                isBusy = false
                            }
                        }
                    },
                    enabled = !isBusy && baseUrl.isNotBlank() && clientId.isNotBlank() && clientSecret.isNotBlank(),
                    shape = RoundedCornerShape(8.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2563EB)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        if (isBusy) t("⏳ 正在换取凭证...", "⏳ Authenticating...")
                        else t("🔑 登录并获取 API Token", "🔑 Login & Get API Token"),
                        fontWeight = FontWeight.Bold
                    )
                }

                tokenInfo?.let { info ->
                    Surface(color = Color(0xFFF0FDF4), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Text(
                                "Token: ${info.actualToken.take(24)}... (${t("有效期", "TTL")} ${info.actualExpiresIn}s)",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                color = Color(0xFF166534)
                            )
                            Text(
                                "SignatureSecret: ${info.signatureSecret.take(16)}...",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                color = Color(0xFF475569)
                            )
                        }
                    }
                }
            }

            // Step 2: User Baseline (30s countdown + baseline list)
            StepCardContainer(
                stepNumber = 2,
                title = t("采集与上传用户基线", "User Baseline Calibration"),
                apiTag = "POST /baseline/init ➔ Upload ➔ POST /baseline",
                isDone = step2Done,
                onHelpClick = { helpStep = 2 }
            ) {
                if (isBaselineRec) {
                    val remaining = (30L - baselineElapsedSec).coerceAtLeast(0L)
                    val reached = baselineElapsedSec >= 30L
                    Surface(
                        color = if (reached) Color(0xFFECFDF5) else Color(0xFFFEF2F2),
                        shape = RoundedCornerShape(8.dp),
                        border = BorderStroke(1.dp, if (reached) Color(0xFF86EFAC) else Color(0xFFFECACA)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Text(
                                text = if (reached) {
                                    t(
                                        "✅ 基线已达标! 已采集 ${baselineElapsedSec}s / 倒计时剩余 0s · Raw 采样 $baselineRawCount pts（可停止并上传）",
                                        "✅ Target reached! Recorded ${baselineElapsedSec}s / Remaining 0s · Raw $baselineRawCount pts (Ready to upload)"
                                    )
                                } else {
                                    t(
                                        "🧘 基线采集中: 已采集 ${baselineElapsedSec}s / 倒计时剩余 ${remaining}s（目标 ≥30s 达标）· Raw 采样 $baselineRawCount pts",
                                        "🧘 Capturing baseline: Recorded ${baselineElapsedSec}s / Remaining ${remaining}s (Target ≥30s) · Raw $baselineRawCount pts"
                                    )
                                },
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold,
                                color = if (reached) Color(0xFF15803D) else Color(0xFFB91C1C)
                            )
                        }
                    }
                } else if (!isConnected) {
                    Surface(color = Color(0xFFF1F5F9), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                        Text(
                            text = t("🎧 请先在主页连接脑电设备后开始基线采集（闭眼静息 ≥30s）。", "🎧 Connect an EEG device on Home before starting baseline capture (≥30s eyes-closed)."),
                            fontSize = 11.sp,
                            color = Color(0xFF475569),
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 8.dp)
                        )
                    }
                }

                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
                    Button(
                        onClick = {
                            scope.launch {
                                try {
                                    ensureConfigured()
                                    baselineElapsedSec = 0L
                                    baselineRawCount = 0L
                                    baselineUploadPct = 0f
                                    ZKBrainCloudRecordManager.shared.startBaselineRecording(
                                        userId = userId.trim(),
                                        sn = effectiveSn
                                    )
                                    isBaselineRec = true
                                    addLog("🧘 [Step 2] ${t("开始基线采集 (目标 ≥30s)...", "Baseline recording started (Target ≥30s)...")}")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 2] ${t("开启基线失败", "Start Failed")}: ${e.message}")
                                }
                            }
                        },
                        enabled = isConnected && !isBaselineRec && !isSessionRec && !isBusy && userId.isNotBlank(),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0D9488)),
                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                    ) {
                        Text(t("🔴 开始基线采集", "🔴 Start Baseline"), fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    }

                    Button(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                baselineUploadPct = 0f
                                try {
                                    val res = ZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(
                                        skipQualityCheck = false,
                                        onUploadProgress = { _, _, pct -> baselineUploadPct = pct }
                                    )
                                    isBaselineRec = false
                                    step2Done = true
                                    addLog("✅ [Step 2] ${t("基线上传成功", "Baseline uploaded")}: fileKey=${res.fileKey}")
                                    baselineList = ZKBrainCloudRecordManager.shared.fetchUserBaselines(userId.trim())
                                } catch (e: Exception) {
                                    if (!ZKBrainCloudRecordManager.shared.isRecording) isBaselineRec = false
                                    addLog("❌ [Step 2] ${t("基线上传失败", "Upload Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = isBaselineRec && !isBusy,
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF16A34A)),
                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                    ) {
                        Text(t("⏹️ 停止并上传基线", "⏹️ Stop & Upload"), fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    }

                    if (isBaselineRec) {
                        OutlinedButton(
                            onClick = {
                                scope.launch {
                                    try {
                                        ZKBrainCloudRecordManager.shared.cancelRecording()
                                        isBaselineRec = false
                                        addLog("🛑 [Step 2] ${t("已强制终止基线采集", "Baseline capture force-stopped")}")
                                    } catch (e: Exception) {
                                        addLog("❌ [Step 2] ${e.message}")
                                    }
                                }
                            },
                            enabled = !isBusy,
                            shape = RoundedCornerShape(8.dp),
                            border = BorderStroke(1.dp, Color(0xFFDC2626)),
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                        ) {
                            Text(t("🛑 强制终止", "🛑 Stop"), fontSize = 11.sp, color = Color(0xFFDC2626), fontWeight = FontWeight.Bold)
                        }
                    }
                }

                if (isBusy && baselineUploadPct > 0f && baselineUploadPct < 1f) {
                    LinearProgressIndicator(progress = { baselineUploadPct }, modifier = Modifier.fillMaxWidth())
                }

                OutlinedButton(
                    onClick = {
                        scope.launch {
                            isBusy = true
                            try {
                                ensureConfigured()
                                val list = ZKBrainCloudRecordManager.shared.fetchUserBaselines(userId.trim())
                                baselineList = list
                                if (list.any { it.status == 2 }) step2Done = true
                                addLog("📋 [Step 2] ${t("查询用户基线", "User baselines")}: ${list.size} (${t("启用", "Enabled")}=${list.count { it.status == 2 }})")
                            } catch (e: Exception) {
                                addLog("❌ [Step 2] ${t("查询失败", "Fetch Failed")}: ${e.message}")
                            } finally {
                                isBusy = false
                            }
                        }
                    },
                    enabled = !isBusy && userId.isNotBlank(),
                    shape = RoundedCornerShape(8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(t("🔄 查询用户基线", "🔄 Query User Baselines"), fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                }

                if (baselineList.isNotEmpty()) {
                    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        baselineList.take(5).forEach { item ->
                            BaselineCardItem(item)
                        }
                    }
                }
            }

            // Step 3: EEG Capture & Upload (60s/90s countdown + progress + sessionId/fileSignature)
            val taskTargetSec = if (step2Done) 60L else 90L
            StepCardContainer(
                stepNumber = 3,
                title = t("采集任务与云端上传", "EEG Capture & Cloud Upload"),
                apiTag = "fileSignature ➔ POST /session/init ➔ Upload",
                isDone = step3Done,
                onHelpClick = { helpStep = 3 }
            ) {
                // Cloud baseline reuse hint bar
                Surface(
                    color = if (step2Done) Color(0xFFECFDF5) else Color(0xFFFFFBEB),
                    shape = RoundedCornerShape(8.dp),
                    border = BorderStroke(1.dp, if (step2Done) Color(0xFFA7F3D0) else Color(0xFFFDE68A)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = if (step2Done) {
                            t(
                                "✅ 云端已有用户基线，本次任务免重复采基线（目标 ≥60s 达标）",
                                "✅ Cloud baseline detected: skip baseline capture (Task target ≥60s)"
                            )
                        } else {
                            t(
                                "ℹ️ 暂未检测到启用基线，完整采集建议 ≥90s 达标（含 30s 基线 + 60s 任务）",
                                "ℹ️ No active baseline detected: full capture target ≥90s (30s baseline + 60s task)"
                            )
                        },
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Medium,
                        color = if (step2Done) Color(0xFF047857) else Color(0xFFB45309),
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp)
                    )
                }

                if (isSessionRec) {
                    val remaining = (taskTargetSec - sessionElapsedSec).coerceAtLeast(0L)
                    val reached = sessionElapsedSec >= taskTargetSec
                    Surface(
                        color = if (reached) Color(0xFFECFDF5) else Color(0xFFFEF2F2),
                        shape = RoundedCornerShape(8.dp),
                        border = BorderStroke(1.dp, if (reached) Color(0xFF86EFAC) else Color(0xFFFECACA)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = if (reached) {
                                t(
                                    "✅ 采集已达标! 已采集 ${sessionElapsedSec}s / 倒计时剩余 0s · Raw 采样 $sessionRawCount pts（可停止并上传）",
                                    "✅ Target reached! Recorded ${sessionElapsedSec}s / Remaining 0s · Raw $sessionRawCount pts (Ready to upload)"
                                )
                            } else {
                                t(
                                    "🔴 正在采集脑电数据: 已采集 ${sessionElapsedSec}s / 倒计时剩余 ${remaining}s（目标 ≥${taskTargetSec}s）· Raw 采样 $sessionRawCount pts",
                                    "🔴 Capturing EEG: Recorded ${sessionElapsedSec}s / Remaining ${remaining}s (Target ≥${taskTargetSec}s) · Raw $sessionRawCount pts"
                                )
                            },
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (reached) Color(0xFF15803D) else Color(0xFFB91C1C),
                            modifier = Modifier.padding(10.dp)
                        )
                    }
                } else if (!isConnected) {
                    Surface(color = Color(0xFFF1F5F9), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                        Text(
                            text = t("🎧 请先连接脑电设备后开始采集任务。", "🎧 Please connect an EEG device before starting capture."),
                            fontSize = 11.sp,
                            color = Color(0xFF475569),
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 8.dp)
                        )
                    }
                }

                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
                    Button(
                        onClick = {
                            scope.launch {
                                try {
                                    ensureConfigured()
                                    sessionElapsedSec = 0L
                                    sessionRawCount = 0L
                                    uploadPct = 0f
                                    ZKBrainCloudRecordManager.shared.startRecording(
                                        CloudRecordStartParams(
                                            userId = userId.trim(),
                                            sn = effectiveSn,
                                            autoRegisterDevice = false,
                                            deferSessionInit = true,
                                            requireDeviceConnected = true
                                        )
                                    )
                                    isSessionRec = true
                                    addLog("🔴 [Step 3] ${t("开始脑环采集", "Capture started")} (SN=$effectiveSn, target=${taskTargetSec}s)...")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 3] ${t("开启采集失败", "Start Failed")}: ${e.message}")
                                }
                            }
                        },
                        enabled = isConnected && !isSessionRec && !isBaselineRec && !isBusy && userId.isNotBlank(),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFDC2626)),
                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                    ) {
                        Text(t("🔴 开始脑环采集", "🔴 Start Capture"), fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    }

                    Button(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                uploadPct = 0f
                                try {
                                    val res = ZKBrainCloudRecordManager.shared.finishRecordingAndUpload(
                                        autoUpload = true,
                                        startProcess = false,
                                        skipQualityCheck = false,
                                        onUploadProgress = { _, _, pct -> uploadPct = pct }
                                    )
                                    isSessionRec = false
                                    sessionId = res.sessionId
                                    fileSignature = res.fileSignature
                                    step3Done = true
                                    addLog("✅ [Step 3] ${t("封包并上传完成", "Uploaded")}! sessionId=${res.sessionId}, ${res.fileSizeBytes / 1024}KB")
                                } catch (e: Exception) {
                                    if (!ZKBrainCloudRecordManager.shared.isRecording) isSessionRec = false
                                    addLog("❌ [Step 3] ${t("上传失败", "Upload Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = isSessionRec && !isBusy,
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF16A34A)),
                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                    ) {
                        Text(t("⏹️ 停止并上传", "⏹️ Stop & Upload"), fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    }

                    if (isSessionRec) {
                        OutlinedButton(
                            onClick = {
                                scope.launch {
                                    try {
                                        ZKBrainCloudRecordManager.shared.cancelRecording()
                                        isSessionRec = false
                                        addLog("🛑 [Step 3] ${t("已强制终止任务采集", "Capture force-stopped")}")
                                    } catch (e: Exception) {
                                        addLog("❌ [Step 3] ${e.message}")
                                    }
                                }
                            },
                            enabled = !isBusy,
                            shape = RoundedCornerShape(8.dp),
                            border = BorderStroke(1.dp, Color(0xFFDC2626)),
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 8.dp)
                        ) {
                            Text(t("🛑 强制终止", "🛑 Stop"), fontSize = 11.sp, color = Color(0xFFDC2626), fontWeight = FontWeight.Bold)
                        }
                    }
                }

                if (isBusy && uploadPct > 0f && uploadPct < 1f) {
                    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                        LinearProgressIndicator(progress = { uploadPct }, modifier = Modifier.fillMaxWidth())
                        Text(
                            "${t("上传进度", "Upload Progress")}: ${(uploadPct * 100).toInt()}%",
                            fontSize = 10.sp,
                            color = Color(0xFF475569)
                        )
                    }
                }

                if (sessionId.isNotBlank()) {
                    Surface(
                        color = Color(0xFFF0FDF4),
                        shape = RoundedCornerShape(8.dp),
                        border = BorderStroke(1.dp, Color(0xFFBBF7D0)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(10.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                Text(
                                    "Session ID: $sessionId",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF166534)
                                )
                                if (fileSignature.isNotBlank()) {
                                    Text(
                                        "fileSignature: $fileSignature",
                                        fontSize = 10.sp,
                                        fontFamily = FontFamily.Monospace,
                                        color = Color(0xFF475569),
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                            }
                            if (fileSignature.isNotBlank()) {
                                TextButton(
                                    onClick = {
                                        clipboard.setText(AnnotatedString(fileSignature))
                                        addLog("📋 ${t("已复制 fileSignature", "Copied fileSignature")}")
                                    },
                                    contentPadding = PaddingValues(horizontal = 6.dp, vertical = 0.dp)
                                ) {
                                    Text(t("复制签名", "Copy Sig"), fontSize = 11.sp)
                                }
                            }
                        }
                    }
                }
            }

            // Step 4: Algorithm Analysis & History List
            StepCardContainer(
                stepNumber = 4,
                title = t("算法分析与历史报告", "Analysis & Session History"),
                apiTag = "POST /session/{id} ➔ GET /session/{id} & /report-presign",
                isDone = step4Done,
                onHelpClick = { helpStep = 4 }
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = sessionId,
                        onValueChange = { sessionId = it },
                        label = { Text(t("目标 Session ID", "Target Session ID")) },
                        modifier = Modifier.weight(1f),
                        singleLine = true
                    )
                    FilterChip(
                        selected = reportLang == "cn",
                        onClick = { reportLang = "cn" },
                        label = { Text("cn", fontSize = 11.sp) }
                    )
                    FilterChip(
                        selected = reportLang == "en",
                        onClick = { reportLang = "en" },
                        label = { Text("en", fontSize = 11.sp) }
                    )
                }

                Button(
                    onClick = {
                        if (sessionId.isBlank()) return@Button
                        scope.launch {
                            isBusy = true
                            pollHint = t("正在触发处理...", "Triggering analysis...")
                            try {
                                ensureConfigured()
                                val startRes = ZKBrainCloudRecordManager.shared.startCloudSessionAnalysis(sessionId.trim(), reportLang)
                                addLog("🚀 [Step 4] POST /session/${startRes.id} (lang=$reportLang) ➔ status=${startRes.status}")
                                pollHint = t("分析中，自动轮询...", "Analyzing, polling...")
                                val detail = ZKBrainCloudRecordManager.shared.getApiClient()!!.pollSessionUntilComplete(
                                    sessionId = sessionId.trim(),
                                    intervalMs = 3000L,
                                    maxWaitMs = 120000L
                                ) { round, st ->
                                    pollHint = t("第 $round 次轮询 · status=$st", "Poll #$round · status=$st")
                                }
                                detailResult = detail
                                val presign = ZKBrainCloudRecordManager.shared.fetchReportPresign(sessionId.trim())
                                reportPresign = presign
                                step4Done = true
                                pollHint = t("分析完成 (status=2)", "Completed (status=2)")
                                addLog("🎉 [Step 4] ${t("分析完成", "Analysis Done")}! ${t("有效", "Eff")}=${detail.effectiveLen ?: 0}s")
                            } catch (e: Exception) {
                                pollHint = ""
                                addLog("❌ [Step 4] ${t("分析失败", "Analysis Failed")}: ${e.message}")
                            } finally {
                                isBusy = false
                            }
                        }
                    },
                    enabled = !isBusy && sessionId.isNotBlank(),
                    shape = RoundedCornerShape(8.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = if (step3Done) Color(0xFF7C3AED) else Color(0xFF2563EB)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        if (isBusy && pollHint.isNotBlank()) "⏳ $pollHint"
                        else t("🚀 开始分析并轮询", "🚀 Run Analysis & Poll"),
                        fontWeight = FontWeight.Bold
                    )
                }

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedButton(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                try {
                                    ensureConfigured()
                                    val detail = ZKBrainCloudRecordManager.shared.fetchSessionDetail(sessionId.trim())
                                    detailResult = detail
                                    if (detail.status == 2) step4Done = true
                                    addLog("🔎 [Step 4] ${t("查详情", "Detail")}: status=${detail.status}, eff=${detail.effectiveLen ?: 0}s")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 4] ${t("查详情失败", "Detail Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = !isBusy && sessionId.isNotBlank(),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text(t("🔎 查详情", "🔎 Detail"), fontSize = 11.sp)
                    }

                    OutlinedButton(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                try {
                                    ensureConfigured()
                                    val presign = ZKBrainCloudRecordManager.shared.fetchReportPresign(sessionId.trim())
                                    reportPresign = presign
                                    if (presign.status == 2) step4Done = true
                                    addLog("🔗 [Step 4] ${t("获取报告预签名", "Report Presign")}: status=${presign.status}")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 4] ${t("预签名失败", "Presign Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = !isBusy && sessionId.isNotBlank(),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text(t("🔗 获取报告预签名", "🔗 Report Presign"), fontSize = 11.sp)
                    }
                }

                // Metrics JSON & PDF Report Links
                val metricsUrl = reportPresign?.metricsDownloadUrl ?: detailResult?.metricsDownloadUrl
                val pdfUrl = reportPresign?.reportDownloadUrl ?: detailResult?.reportDownloadUrl
                if (!metricsUrl.isNullOrBlank() || !pdfUrl.isNullOrBlank()) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        metricsUrl?.takeIf { it.isNotBlank() }?.let { url ->
                            OutlinedButton(
                                onClick = { openOrCopyUrl(url, "Metrics JSON") },
                                shape = RoundedCornerShape(8.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                Text(t("📊 Metrics JSON", "📊 Metrics JSON"), fontSize = 11.sp)
                            }
                        }
                        pdfUrl?.takeIf { it.isNotBlank() }?.let { url ->
                            Button(
                                onClick = { openOrCopyUrl(url, "PDF Report") },
                                shape = RoundedCornerShape(8.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF059669)),
                                modifier = Modifier.weight(1f)
                            ) {
                                Text(t("📄 查看 PDF 报告", "📄 View PDF Report"), fontSize = 11.sp)
                            }
                        }
                    }
                }

                HorizontalDivider(color = Color(0xFFE2E8F0))
                Text(
                    t("会话历史列表", "Session History List"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF334155)
                )
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedButton(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                try {
                                    ensureConfigured()
                                    val list = ZKBrainCloudRecordManager.shared.fetchUserSessionHistory(userId.trim(), limit = 10)
                                    historyList = list
                                    addLog("👤 [Step 4] ${t("用户历史列表", "User History")}: ${list.size}")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 4] ${t("用户历史失败", "User History Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = !isBusy && userId.isNotBlank(),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text(t("👤 用户历史列表", "👤 User History"), fontSize = 11.sp)
                    }

                    OutlinedButton(
                        onClick = {
                            scope.launch {
                                isBusy = true
                                try {
                                    ensureConfigured()
                                    val pageRes = ZKBrainCloudRecordManager.shared.fetchSessionHistory(page = 1, pageSize = 10)
                                    historyList = pageRes.data
                                    addLog("📜 [Step 4] ${t("分页列表", "Paged List")}: total=${pageRes.total}, page=${pageRes.data.size}")
                                } catch (e: Exception) {
                                    addLog("❌ [Step 4] ${t("分页列表失败", "Paged List Failed")}: ${e.message}")
                                } finally {
                                    isBusy = false
                                }
                            }
                        },
                        enabled = !isBusy,
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text(t("📜 分页列表", "📜 Paged List"), fontSize = 11.sp)
                    }
                }

                if (historyList.isNotEmpty()) {
                    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        historyList.take(8).forEach { s ->
                            SessionHistoryCardItem(
                                item = s,
                                isBusy = isBusy,
                                onFillStep4 = {
                                    sessionId = s.displaySessionId
                                    addLog("📝 ${t("已填入 Step 4", "Filled Step 4")}: ${s.displaySessionId}")
                                },
                                onViewPdf = {
                                    val directUrl = s.reportDownloadUrl?.takeIf { it.isNotBlank() }
                                    if (directUrl != null) {
                                        openOrCopyUrl(directUrl, "PDF (${s.displaySessionId})")
                                    } else {
                                        scope.launch {
                                            isBusy = true
                                            try {
                                                ensureConfigured()
                                                val presign = ZKBrainCloudRecordManager.shared.fetchReportPresign(s.displaySessionId)
                                                val url = presign.reportDownloadUrl?.takeIf { it.isNotBlank() }
                                                if (url != null) {
                                                    openOrCopyUrl(url, "PDF (${s.displaySessionId})")
                                                } else {
                                                    addLog("⚠️ [${s.displaySessionId}] ${t("暂无可用 PDF 链接", "No PDF URL available")}")
                                                }
                                            } catch (e: Exception) {
                                                addLog("❌ [PDF] ${e.message}")
                                            } finally {
                                                isBusy = false
                                            }
                                        }
                                    }
                                }
                            )
                        }
                    }
                }
            }

            // 5. Realtime API Log Terminal (with Clear button)
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0xFF0F172A))
            ) {
                Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "${t("实时 API 日志终端", "Realtime API Log Terminal")} (${logs.size})",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF38BDF8)
                        )
                        Text(
                            text = t("清空", "Clear"),
                            fontSize = 11.sp,
                            color = Color(0xFF94A3B8),
                            modifier = Modifier.clickable { logs.clear() }
                        )
                    }
                    if (logs.isEmpty()) {
                        Text(
                            text = t("[就绪] 等待操作...", "[Ready] Waiting for action..."),
                            fontSize = 11.sp,
                            fontFamily = FontFamily.Monospace,
                            color = Color(0xFF64748B)
                        )
                    } else {
                        Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                            logs.takeLast(18).forEach { line ->
                                Text(
                                    text = line,
                                    fontSize = 11.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = when {
                                        line.contains("❌") -> Color(0xFFFCA5A5)
                                        line.contains("✅") || line.contains("🎉") -> Color(0xFF86EFAC)
                                        line.contains("⚠️") || line.contains("🛑") -> Color(0xFFFDE68A)
                                        else -> Color(0xFFE2E8F0)
                                    }
                                )
                            }
                        }
                    }
                }
            }
        }

        helpStep?.let { step ->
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
            AlertDialog(
                onDismissRequest = { helpStep = null },
                title = { Text(t(titleZh, titleEn), fontSize = 15.sp, fontWeight = FontWeight.Bold) },
                text = {
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(t("调用 SDK 方法", "SDK Methods"), fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF334155))
                        Surface(color = Color(0xFF0F172A), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                            Text(methods, fontSize = 10.sp, fontFamily = FontFamily.Monospace, color = Color(0xFFE2E8F0), modifier = Modifier.padding(10.dp))
                        }
                        Text(t("调用 HTTP 接口", "HTTP Endpoints"), fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF334155))
                        Surface(color = Color(0xFF0F172A), shape = RoundedCornerShape(8.dp), modifier = Modifier.fillMaxWidth()) {
                            Text(http, fontSize = 10.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF86EFAC), modifier = Modifier.padding(10.dp))
                        }
                    }
                },
                confirmButton = {
                    TextButton(onClick = { helpStep = null }) { Text(t("知道了", "Got it")) }
                }
            )
        }
    }
}

@Composable
private fun WizardProgressBanner(
    step1Done: Boolean,
    step2Done: Boolean,
    step3Done: Boolean,
    step4Done: Boolean,
    isConnected: Boolean,
    deviceName: String
) {
    Surface(
        color = Color(0xFFEFF6FF),
        shape = RoundedCornerShape(12.dp),
        border = BorderStroke(1.dp, Color(0xFFBFDBFE)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = t("Brainscape 云端接入向导", "Brainscape Cloud Wizard"),
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF1E3A8A)
                )
                Surface(
                    color = if (isConnected) Color(0xFFDCFCE7) else Color(0xFFF1F5F9),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text(
                        text = if (isConnected) t("脑环已连: $deviceName", "Connected: $deviceName") else t("未连脑环", "Disconnected"),
                        fontSize = 10.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = if (isConnected) Color(0xFF15803D) else Color(0xFF64748B),
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                    )
                }
            }
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                StepPill(t("1. 登录鉴权", "1. Auth"), step1Done, Modifier.weight(1f))
                StepPill(t("2. 用户基线", "2. Baseline"), step2Done, Modifier.weight(1f))
                StepPill(t("3. 采集上传", "3. Capture"), step3Done, Modifier.weight(1f))
                StepPill(t("4. 分析报告", "4. Report"), step4Done, Modifier.weight(1f))
            }
        }
    }
}

@Composable
private fun StepPill(label: String, done: Boolean, modifier: Modifier) {
    Surface(
        color = if (done) Color(0xFF16A34A) else Color.White,
        shape = RoundedCornerShape(8.dp),
        border = BorderStroke(1.dp, if (done) Color(0xFF16A34A) else Color(0xFFCBD5E1)),
        modifier = modifier
    ) {
        Text(
            text = if (done) "✓ $label" else label,
            fontSize = 10.sp,
            fontWeight = FontWeight.Bold,
            color = if (done) Color.White else Color(0xFF475569),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.padding(horizontal = 5.dp, vertical = 5.dp)
        )
    }
}

@Composable
private fun StepCardContainer(
    stepNumber: Int,
    title: String,
    apiTag: String,
    isDone: Boolean,
    onHelpClick: () -> Unit,
    content: @Composable ColumnScope.() -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, if (isDone) Color(0xFF86EFAC) else Color(0xFFE2E8F0)),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(26.dp)
                        .clip(CircleShape)
                        .background(if (isDone) Color(0xFF16A34A) else Color(0xFF2563EB)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = if (isDone) "✓" else "$stepNumber",
                        color = Color.White,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Column(modifier = Modifier.weight(1f)) {
                    Text(title, fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Color(0xFF0F172A))
                    Text(apiTag, fontSize = 10.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF3B82F6), maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
                Surface(
                    shape = CircleShape,
                    color = Color(0xFFEFF6FF),
                    border = BorderStroke(1.dp, Color(0xFF93C5FD)),
                    modifier = Modifier
                        .size(22.dp)
                        .clickable { onHelpClick() }
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text("?", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF2563EB))
                    }
                }
                Surface(
                    color = if (isDone) Color(0xFFDCFCE7) else Color(0xFFF1F5F9),
                    shape = RoundedCornerShape(6.dp)
                ) {
                    Text(
                        text = if (isDone) t("已完成", "Done") else t("待执行", "Pending"),
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (isDone) Color(0xFF15803D) else Color(0xFF64748B),
                        modifier = Modifier.padding(horizontal = 7.dp, vertical = 3.dp)
                    )
                }
            }
            content()
        }
    }
}

@Composable
private fun BaselineCardItem(item: UserBaselineResponseData) {
    val (label, bg, fg) = when (item.status) {
        2 -> Triple(t("启用 (2)", "Enabled (2)"), Color(0xFFDCFCE7), Color(0xFF15803D))
        1 -> Triple(t("禁用 (1)", "Disabled (1)"), Color(0xFFFEE2E2), Color(0xFFDC2626))
        else -> Triple(t("未绑定 (${item.status})", "Unbound (${item.status})"), Color(0xFFFEF3C7), Color(0xFFB45309))
    }
    Surface(
        color = Color(0xFFF8FAFC),
        shape = RoundedCornerShape(8.dp),
        border = BorderStroke(1.dp, Color(0xFFE2E8F0)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(8.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "ID: ${item.id} · ${item.deviceModel ?: "XM20"} (${item.sdkVersion ?: "-"})",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF0F172A),
                    modifier = Modifier.weight(1f),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Surface(color = bg, shape = RoundedCornerShape(4.dp)) {
                    Text(
                        text = label,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = fg,
                        modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                    )
                }
            }
            item.fileKey?.takeIf { it.isNotBlank() }?.let { fk ->
                Text(
                    text = "fileKey: $fk",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = Color(0xFF475569),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}

@Composable
private fun SessionHistoryCardItem(
    item: SessionDetailResponseData,
    isBusy: Boolean,
    onFillStep4: () -> Unit,
    onViewPdf: () -> Unit
) {
    val (statusLabel, badgeBg, badgeFg) = when (item.status) {
        2 -> Triple(t("已完成", "Done"), Color(0xFFDCFCE7), Color(0xFF15803D))
        1 -> Triple(t("分析中", "Running"), Color(0xFFDBEAFE), Color(0xFF1D4ED8))
        3 -> Triple(t("失败", "Failed"), Color(0xFFFEE2E2), Color(0xFFDC2626))
        else -> Triple(t("未开始", "Pending"), Color(0xFFF1F5F9), Color(0xFF64748B))
    }
    Surface(
        color = Color(0xFFF8FAFC),
        shape = RoundedCornerShape(8.dp),
        border = BorderStroke(1.dp, Color(0xFFE2E8F0)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = item.displaySessionId,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    fontFamily = FontFamily.Monospace,
                    color = Color(0xFF0F172A),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Surface(color = badgeBg, shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = statusLabel,
                            fontSize = 9.sp,
                            fontWeight = FontWeight.Bold,
                            color = badgeFg,
                            modifier = Modifier.padding(horizontal = 5.dp, vertical = 1.dp)
                        )
                    }
                    Text(
                        text = "${t("有效", "Eff")} ${item.effectiveLen ?: 0}s",
                        fontSize = 10.sp,
                        color = Color(0xFF64748B)
                    )
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                TextButton(
                    onClick = onFillStep4,
                    contentPadding = PaddingValues(horizontal = 6.dp, vertical = 0.dp)
                ) {
                    Text(t("填入 Step 4", "Use Step 4"), fontSize = 10.sp)
                }
                if (item.status == 2 || !item.reportDownloadUrl.isNullOrBlank()) {
                    TextButton(
                        onClick = onViewPdf,
                        enabled = !isBusy,
                        contentPadding = PaddingValues(horizontal = 6.dp, vertical = 0.dp)
                    ) {
                        Text(t("📄 查看 PDF", "📄 PDF"), fontSize = 10.sp, color = Color(0xFF059669))
                    }
                }
            }
        }
    }
}
