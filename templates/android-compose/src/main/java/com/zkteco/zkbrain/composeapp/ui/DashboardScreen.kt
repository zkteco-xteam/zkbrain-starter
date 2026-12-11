package com.zkteco.zkbrain.composeapp.ui

import android.Manifest
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.OpenableColumns
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.ota.OtaState
import com.zkteco.zkbrain.protocol.XmwProtocol
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import java.io.File
import kotlin.math.round

/**
 * 1:1 Complete Device Management Console (DeviceScreen) - Jetpack Compose Native
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DashboardScreen() {
    val context = LocalContext.current
    val coroutineScope = rememberCoroutineScope()

    // Reactive state flows
    val connState by ZKBrainManager.connState.collectAsState()
    val connectedDevice by ZKBrainManager.connectedDevice.collectAsState()
    val scannedDevices by ZKBrainManager.scannedDevices.collectAsState()
    val scanState by ZKBrainManager.scanState.collectAsState()
    val dfuDevices by ZKBrainManager.dfuDevices.collectAsState()
    val otaProgress by ZKBrainManager.otaProgress.collectAsState()

    var brainData by remember { mutableStateOf<MultiBrainEeg?>(null) }
    var batteryLevel by remember { mutableIntStateOf(0) }
    var terminalLogs by remember { mutableStateOf<List<String>>(emptyList()) }
    var showScanDialog by remember { mutableStateOf(false) }
    var showDfuDialog by remember { mutableStateOf(false) }
    var showCloudScreen by remember { mutableStateOf(false) }
    var showChartScreen by remember { mutableStateOf(false) }
    var rawEegHistory by remember { mutableStateOf<List<Float>>(emptyList()) }
    val metricHistory = remember { mutableStateMapOf<String, List<Float>>() }
    var selectedFirmwarePath by remember { mutableStateOf<String?>(null) }
    var selectedFirmwareName by remember { mutableStateOf<String?>(null) }
    var selectedDfuDevice by remember { mutableStateOf<ZKBrainDevice?>(null) }

    // MEMS attitude & Euler angles
    var memsX by remember { mutableFloatStateOf(0f) }
    var memsY by remember { mutableFloatStateOf(0f) }
    var memsZ by remember { mutableFloatStateOf(0f) }
    var memsQ0 by remember { mutableFloatStateOf(1f) }
    var memsQ1 by remember { mutableFloatStateOf(0f) }
    var memsQ2 by remember { mutableFloatStateOf(0f) }
    var memsQ3 by remember { mutableFloatStateOf(0f) }

    // Channels & charts display settings
    var isFp1Visible by remember { mutableStateOf(true) }
    var isFp2Visible by remember { mutableStateOf(false) }
    val chartToggles = remember {
        mutableStateMapOf(
            "Raw EEG" to true,
            "Signal Quality" to true,
            "Attention" to true,
            "Meditation" to true,
            "Delta" to true,
            "Theta" to true,
            "Low Alpha" to true,
            "High Alpha" to true,
            "Low Beta" to true,
            "High Beta" to true,
            "Low Gamma" to true,
            "Middle Gamma" to true
        )
    }

    var customCmdInput by remember { mutableStateOf("") }
    var isManualDfuScanning by remember { mutableStateOf(false) }

    val dfuStatus = if (isManualDfuScanning && otaProgress.state == OtaState.IDLE) {
        t("DFU: 正在扫描 OTA 设备...", "DFU: Scanning for OTA devices...")
    } else {
        when (otaProgress.state) {
            OtaState.IDLE -> t("DFU: 空闲就绪", "DFU: Idle & Ready")
            OtaState.PREPARING -> t("DFU: 正在准备设备...", "DFU: Preparing device...")
            OtaState.SCANNING -> t("DFU: 正在扫描引导程序...", "DFU: Scanning DFU bootloader...")
            OtaState.CONNECTING -> t("DFU: 正在连接...", "DFU: Connecting...")
            OtaState.STARTING -> t("DFU: 正在进入引导模式...", "DFU: Entering bootloader...")
            OtaState.UPLOADING -> t(
                "DFU: 正在上传 ${otaProgress.percent}% (${String.format("%.1f", otaProgress.speed)} KB/s)",
                "DFU: Uploading ${otaProgress.percent}% (${String.format("%.1f", otaProgress.speed)} KB/s)"
            )
            OtaState.COMPLETED -> t("DFU: 固件升级完成！", "DFU: Upgrade Completed!")
            OtaState.ERROR -> t("DFU 错误: ${otaProgress.error ?: otaProgress.message}", "DFU Error: ${otaProgress.error ?: otaProgress.message}")
        }
    }

    fun chartDisplayLabel(key: String): String = when (key) {
        "Raw EEG" -> t("原始脑电", "Raw EEG")
        "Signal Quality" -> t("信号质量", "Signal Quality")
        "Attention" -> t("专注度", "Attention")
        "Meditation" -> t("放松度", "Meditation")
        "Delta" -> t("Delta 波", "Delta")
        "Theta" -> t("Theta 波", "Theta")
        "Low Alpha" -> t("低 Alpha", "Low Alpha")
        "High Alpha" -> t("高 Alpha", "High Alpha")
        "Low Beta" -> t("低 Beta", "Low Beta")
        "High Beta" -> t("高 Beta", "High Beta")
        "Low Gamma" -> t("低 Gamma", "Low Gamma")
        "Middle Gamma" -> t("中 Gamma", "Middle Gamma")
        else -> key
    }

    val isConnected = (connState == ZKBrainConnectionState.READY || connState == ZKBrainConnectionState.CONNECTED)
    val deviceName = connectedDevice?.name ?: "ZKBrain"
    val isNeuroSky = deviceName.contains("MindWave", ignoreCase = true) ||
            deviceName.contains("MW", ignoreCase = true) ||
            deviceName.contains("TGAM", ignoreCase = true) ||
            deviceName.contains("xpain", ignoreCase = true)

    // Android runtime BLE permissions
    val requiredBlePermissions = remember {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            arrayOf(
                Manifest.permission.BLUETOOTH_SCAN,
                Manifest.permission.BLUETOOTH_CONNECT
            )
        } else {
            arrayOf(
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            )
        }
    }

    val blePermissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestMultiplePermissions()
    ) { results ->
        if (results.values.all { it }) {
            ZKBrainManager.startScan(timeoutMillis = 10000L)
            showScanDialog = true
        } else {
            Toast.makeText(context, t("蓝牙权限被拒绝，无法扫描设备", "Bluetooth permissions denied, cannot scan devices"), Toast.LENGTH_SHORT).show()
        }
    }

    fun checkAndStartScan() {
        val missing = requiredBlePermissions.filter {
            ContextCompat.checkSelfPermission(context, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isEmpty()) {
            ZKBrainManager.startScan(timeoutMillis = 10000L)
            showScanDialog = true
        } else {
            blePermissionLauncher.launch(missing.toTypedArray())
        }
    }

    fun appendTerminal(msg: String) {
        terminalLogs = (listOf(msg) + terminalLogs).take(50)
    }

    val firmwarePickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        try {
            var fileName = "firmware_${System.currentTimeMillis()}.zip"
            context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
                val nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                if (cursor.moveToFirst() && nameIndex >= 0) {
                    fileName = cursor.getString(nameIndex) ?: fileName
                }
            }
            val firmwareDir = File(context.cacheDir, "dfu_firmware").apply { mkdirs() }
            val destFile = File(firmwareDir, fileName)
            context.contentResolver.openInputStream(uri)?.use { input ->
                destFile.outputStream().use { output ->
                    input.copyTo(output)
                }
            }
            selectedFirmwarePath = destFile.absolutePath
            selectedFirmwareName = "$fileName (${destFile.length() / 1024} KB)"
            appendTerminal("[DFU] Firmware ready: $fileName")
        } catch (e: Exception) {
            Toast.makeText(context, t("加载固件失败: ${e.message}", "Failed to load firmware: ${e.message}"), Toast.LENGTH_SHORT).show()
        }
    }

    fun startDfuScanWithPermissionCheck() {
        val missing = requiredBlePermissions.filter {
            ContextCompat.checkSelfPermission(context, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isEmpty()) {
            val targetSn = connectedDevice?.targetOtaSn?.takeIf { it.isNotBlank() }
            ZKBrainManager.startScanDfu(timeoutMillis = 15000L, targetSn = targetSn)
            isManualDfuScanning = true
            appendTerminal("[DFU] Scanning DFU devices (targetSn=${targetSn ?: "ANY"})")
            showDfuDialog = true
        } else {
            blePermissionLauncher.launch(missing.toTypedArray())
        }
    }

    LaunchedEffect(otaProgress) {
        if (otaProgress.state != OtaState.IDLE) {
            isManualDfuScanning = false
        }
    }

    // State flow collectors
    LaunchedEffect(Unit) {
        launch {
            ZKBrainManager.brainData.collectLatest { eeg ->
                brainData = eeg
                if (eeg.batteryCapacity in 1..100) batteryLevel = eeg.batteryCapacity

                fun pushMetric(key: String, value: Float) {
                    val existing = metricHistory[key].orEmpty()
                    val next = if (existing.size >= 60) existing.drop(existing.size - 59) + value else existing + value
                    metricHistory[key] = next
                }
                pushMetric("Signal Quality", eeg.signal.toFloat())
                pushMetric("Attention", eeg.attentionLevel.toFloat())
                pushMetric("Meditation", eeg.meditationDepth.toFloat())
                pushMetric("Delta", eeg.brainWaves.delta.toFloat())
                pushMetric("Theta", eeg.brainWaves.theta.toFloat())
                pushMetric("Low Alpha", eeg.brainWaves.lowAlpha.toFloat())
                pushMetric("High Alpha", eeg.brainWaves.highAlpha.toFloat())
                pushMetric("Low Beta", eeg.brainWaves.lowBeta.toFloat())
                pushMetric("High Beta", eeg.brainWaves.highBeta.toFloat())
                pushMetric("Low Gamma", eeg.brainWaves.lowGamma.toFloat())
                pushMetric("Middle Gamma", eeg.brainWaves.middleGamma.toFloat())
            }
        }
        launch {
            val localRaw = ArrayDeque<Float>(256)
            var lastUiPush = 0L
            ZKBrainManager.rawdata.collect { raw ->
                if (localRaw.size >= 256) localRaw.removeFirst()
                localRaw.addLast(raw.toFloat())
                val now = System.currentTimeMillis()
                if (now - lastUiPush >= 33L) {
                    lastUiPush = now
                    rawEegHistory = localRaw.toList()
                }
            }
        }
        launch {
            ZKBrainManager.commandResponse.collectLatest { resp ->
                appendTerminal("[RX <<] $resp")
            }
        }
        launch {
            ZKBrainManager.gravityData.collectLatest { g ->
                memsX = g.x
                memsY = g.y
                memsZ = g.z
            }
        }
        launch {
            ZKBrainManager.quaternionData.collectLatest { q ->
                memsQ0 = q.q0
                memsQ1 = q.q1
                memsQ2 = q.q2
                memsQ3 = q.q3
            }
        }
    }

    if (showCloudScreen) {
        CloudRecordScreen(onClose = { showCloudScreen = false })
        return
    }
    if (showChartScreen) {
        ChartScreen(
            chartToggles = chartToggles,
            rawHistory = rawEegHistory,
            metricHistory = metricHistory,
            onClose = { showChartScreen = false }
        )
        return
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(Color.White)
            .padding(horizontal = 14.dp),
        contentPadding = PaddingValues(top = 14.dp, bottom = 32.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // ==========================================
        // Section 1: Top Bar (BLE Scan + DFU OTA + License Badge)
        // ==========================================
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Button(
                    onClick = { checkAndStartScan() },
                    shape = RoundedCornerShape(6.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1E88E5)),
                    contentPadding = PaddingValues(horizontal = 4.dp, vertical = 6.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Text(
                        text = if (scanState == com.zkteco.zkbrain.bean.ZKBrainScanState.SCANNING) t("扫描中...", "Scanning...") else t("搜索蓝牙", "Search BLE"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Button(
                    onClick = {
                        showDfuDialog = true
                    },
                    shape = RoundedCornerShape(6.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFE65100)),
                    contentPadding = PaddingValues(horizontal = 4.dp, vertical = 6.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Text(
                        text = t("固件升级", "DFU OTA"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Button(
                    onClick = { showCloudScreen = true },
                    shape = RoundedCornerShape(6.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0284C7)),
                    contentPadding = PaddingValues(horizontal = 4.dp, vertical = 6.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Text(
                        text = t("云录制", "Cloud"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        maxLines = 1
                    )
                }

                Button(
                    onClick = { showChartScreen = true },
                    shape = RoundedCornerShape(6.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0F766E)),
                    contentPadding = PaddingValues(horizontal = 4.dp, vertical = 6.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Text(
                        text = t("图表", "Charts"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        maxLines = 1
                    )
                }

                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(4.dp))
                        .background(Color(0xFFE8F5E9))
                        .padding(horizontal = 6.dp, vertical = 6.dp)
                ) {
                    Text(
                        text = t("授权正常", "Active"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF2E7D32),
                        maxLines = 1
                    )
                }

                LangTogglePill()
            }
        }

        // ==========================================
        // Section 2: Unified Device Connection Card
        // ==========================================
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(
                    containerColor = when (connState) {
                        ZKBrainConnectionState.READY -> Color(0xFFF1F8E9)
                        ZKBrainConnectionState.CONNECTING, ZKBrainConnectionState.CONNECTED, ZKBrainConnectionState.DISCOVERING_SERVICES -> Color(0xFFFFF8E1)
                        ZKBrainConnectionState.DISCONNECTED -> Color(0xFFF5F5F5)
                        else -> Color(0xFFFFEBEE)
                    }
                ),
                border = androidx.compose.foundation.BorderStroke(
                    width = 1.dp,
                    color = when (connState) {
                        ZKBrainConnectionState.READY -> Color(0xFFC8E6C9)
                        ZKBrainConnectionState.CONNECTING, ZKBrainConnectionState.CONNECTED, ZKBrainConnectionState.DISCOVERING_SERVICES -> Color(0xFFFFE082)
                        ZKBrainConnectionState.DISCONNECTED -> Color(0xFFE0E0E0)
                        else -> Color(0xFFFFCDD2)
                    }
                )
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.weight(1f, fill = false)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(10.dp)
                                    .clip(CircleShape)
                                    .background(
                                        when (connState) {
                                            ZKBrainConnectionState.READY -> Color(0xFF4CAF50)
                                            ZKBrainConnectionState.CONNECTING, ZKBrainConnectionState.CONNECTED, ZKBrainConnectionState.DISCOVERING_SERVICES -> Color(0xFFFF9800)
                                            ZKBrainConnectionState.DISCONNECTED -> Color.Gray
                                            else -> Color(0xFFF44336)
                                        }
                                    )
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = when (connState) {
                                    ZKBrainConnectionState.READY -> t("已连接 (就绪)", "Connected (Ready)")
                                    ZKBrainConnectionState.CONNECTING -> t("正在连接...", "Connecting...")
                                    ZKBrainConnectionState.DISCOVERING_SERVICES -> t("发现服务中...", "Discovering Services...")
                                    ZKBrainConnectionState.CONNECTED -> t("物理已连接", "Physically Connected")
                                    ZKBrainConnectionState.DISCONNECTED -> t("未连接", "Disconnected")
                                    else -> t("状态异常 (${connState.name})", "Abnormal (${connState.name})")
                                },
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = when (connState) {
                                    ZKBrainConnectionState.READY -> Color(0xFF2E7D32)
                                    ZKBrainConnectionState.CONNECTING, ZKBrainConnectionState.CONNECTED, ZKBrainConnectionState.DISCOVERING_SERVICES -> Color(0xFFE65100)
                                    ZKBrainConnectionState.DISCONNECTED -> Color(0xFF616161)
                                    else -> Color(0xFFC62828)
                                },
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }

                        if (isConnected) {
                            Button(
                                onClick = { ZKBrainManager.disconnect() },
                                shape = RoundedCornerShape(6.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFD32F2F)),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                                modifier = Modifier.height(30.dp)
                            ) {
                                Text(t("断开连接", "Disconnect"), fontSize = 12.sp, color = Color.White)
                            }
                        } else {
                            Button(
                                onClick = { checkAndStartScan() },
                                shape = RoundedCornerShape(6.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1E88E5)),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                                modifier = Modifier.height(30.dp)
                            ) {
                                Text(t("扫描连接", "Scan & Connect"), fontSize = 12.sp, color = Color.White)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    if (isConnected && connectedDevice != null) {
                        val dev = connectedDevice!!
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = dev.name.ifEmpty { "ZKBrain" },
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF212121),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f, fill = false)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(6.dp))
                                    .background(Color(0xFFE8F5E9))
                                    .padding(horizontal = 8.dp, vertical = 4.dp)
                            ) {
                                Text(
                                    text = "${t("电量", "Battery")}: ${if (batteryLevel > 0) "$batteryLevel%" else "--"}",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF2E7D32)
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(if (isNeuroSky) Color(0xFFFFF3E0) else Color(0xFFE8F5E9))
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = if (isNeuroSky) t("NeuroSky (神念)", "NeuroSky (MindWave)") else t("ZKBrain 自研设备", "ZKBrain Native Device"),
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isNeuroSky) Color(0xFFE65100) else Color(0xFF2E7D32)
                                )
                            }

                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(Color(0xFFEDE7F6))
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = t("采样率: 512Hz", "Raw Rate: 512Hz"),
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF512DA8)
                                )
                            }

                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(Color(0xFFE1F5FE))
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = "${t("固件", "FW")}: ${dev.deviceVersion.ifEmpty { "V1.2.1" }}",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF0288D1)
                                )
                            }

                            if (dev.model.isNotEmpty()) {
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(Color(0xFFEDE7F6))
                                        .padding(horizontal = 6.dp, vertical = 2.dp)
                                ) {
                                    Text(
                                        text = "${t("型号", "Model")}: ${dev.model}",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = Color(0xFF512DA8)
                                    )
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "MAC: ${dev.address}" + if (dev.model.isNotEmpty()) "  |  ${t("型号", "Model")}: ${dev.model}" else "  |  ${t("型号", "Model")}: NRF52832",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                color = Color(0xFF616161)
                            )
                            if (dev.sn.isNotEmpty()) {
                                Text(
                                    text = "SN: ${dev.sn}",
                                    fontSize = 11.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = Color(0xFF757575)
                                )
                            }
                        }
                    } else {
                        Text(
                            text = t("未连接脑电设备。请点击上方「扫描连接」或「搜索蓝牙」进行配对。", "No BCI device connected. Click 'Scan & Connect' or 'Search BLE' above to pair."),
                            fontSize = 12.sp,
                            color = Color(0xFF757575),
                            lineHeight = 18.sp
                        )
                    }
                }
            }
        }

        // ==========================================
        // Section 3: Channel Settings
        // ==========================================
        item {
            Column {
                Text(
                    text = t("通道设置", "Channel Settings"),
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.Black
                )
                Spacer(modifier = Modifier.height(6.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Checkbox(checked = isFp1Visible, onCheckedChange = { isFp1Visible = it })
                        Text(text = t("左通道 (FP1)", "Left (FP1)"), fontSize = 14.sp, color = Color.Black)
                    }

                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Checkbox(checked = isFp2Visible, onCheckedChange = { }, enabled = false)
                        Text(
                            text = t("右通道 (FP2) [暂不支持]", "Right (FP2) [Unsupported]"),
                            fontSize = 14.sp,
                            color = Color.Gray
                        )
                    }
                }
            }
        }

        // ==========================================
        // Section 4: Chart Display Settings
        // ==========================================
        item {
            Column {
                Text(
                    text = t("图表显示设置", "Chart Display Settings"),
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.Black
                )
                Spacer(modifier = Modifier.height(6.dp))

                val pairs = listOf(
                    "Raw EEG" to "Signal Quality",
                    "Attention" to "Meditation",
                    "Delta" to "Theta",
                    "Low Alpha" to "High Alpha",
                    "Low Beta" to "High Beta",
                    "Low Gamma" to "Middle Gamma"
                )

                pairs.forEach { (first, second) ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(modifier = Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {
                            Checkbox(
                                checked = chartToggles[first] ?: true,
                                onCheckedChange = { chartToggles[first] = it }
                            )
                            Text(text = chartDisplayLabel(first), fontSize = 13.sp, color = Color.Black)
                        }
                        Row(modifier = Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {
                            Checkbox(
                                checked = chartToggles[second] ?: true,
                                onCheckedChange = { chartToggles[second] = it }
                            )
                            Text(text = chartDisplayLabel(second), fontSize = 13.sp, color = Color.Black)
                        }
                    }
                }
            }
        }

        // ==========================================
        // Section 5: NeuroSky / MindWave 20-Byte Protocol Console
        // ==========================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color(0xFFFFFDF5))
                    .border(1.dp, Color(0xFFFFE082), RoundedCornerShape(10.dp))
                    .padding(14.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = t("NeuroSky / MindWave 20字节协议控制台", "NeuroSky / MindWave 20-Byte Protocol Console"),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFFE65100),
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Text(
                        text = t("经典 20B XMW", "Classic 20B XMW"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Medium,
                        color = Color(0xFFE65100),
                        modifier = Modifier
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFFFFECB3))
                            .padding(horizontal = 6.dp, vertical = 2.dp)
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                // 1. Ignition & Stream Control
                Text(t("1. 数据流控制 (Raw 与 8 频段能量)", "1. Stream Control (Raw & 8-Band Power)"), fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF424242))
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON))
                                appendTerminal("[TX >>] Start Raw stream (0x15)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2E7D32))
                    ) {
                        Text(t("开启Raw(0x15)", "Start Raw(0x15)"), fontSize = 10.sp, color = Color.White)
                    }

                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_OFF))
                                appendTerminal("[TX >>] Stop Raw stream (0x16)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFC62828))
                    ) {
                        Text(t("关闭Raw(0x16)", "Stop Raw(0x16)"), fontSize = 10.sp, color = Color.White)
                    }

                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_ON))
                                appendTerminal("[TX >>] Start 8-band stream (0x17)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1565C0))
                    ) {
                        Text(t("开启频段(0x17)", "Start 8-Band(0x17)"), fontSize = 10.sp, color = Color.White)
                    }

                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_OFF))
                                appendTerminal("[TX >>] Stop 8-band stream (0x18)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF6A1B9A))
                    ) {
                        Text(t("关闭频段(0x18)", "Stop 8-Band(0x18)"), fontSize = 10.sp, color = Color.White)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                // 2. Notch Filter
                Text(t("2. 50Hz/60Hz 工频陷波滤波", "2. 50Hz/60Hz Notch Filter"), fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF424242))
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_50HZ))
                                appendTerminal("[TX >>] Set 50Hz notch filter (0x1B)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF00695C))
                    ) {
                        Text(t("50Hz 陷波 (0x1B)", "50Hz Notch (0x1B)"), fontSize = 12.sp, color = Color.White)
                    }

                    Button(
                        onClick = {
                            connectedDevice?.let { dev ->
                                ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_60HZ))
                                appendTerminal("[TX >>] Set 60Hz notch filter (0x1C)")
                            }
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF0277BD))
                    ) {
                        Text(t("60Hz 陷波 (0x1C)", "60Hz Notch (0x1C)"), fontSize = 12.sp, color = Color.White)
                    }
                }

            }
        }

        // ==========================================
        // Section 6: ZKBrain Native Device Official Console
        // ==========================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color(0xFFF5F9FF))
                    .border(1.dp, if (!isNeuroSky) Color(0xFF42A5F5) else Color(0xFFD0E1FD), RoundedCornerShape(10.dp))
                    .padding(14.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = t("ZKBrain 自研设备官方控制台", "ZKBrain Native Device Official Console"),
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF0D47A1)
                    )
                    Text(
                        text = if (!isNeuroSky) t("已激活 (官方 ASCII)", "Active (Official ASCII)") else t("仅 ASCII", "ASCII Only"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Medium,
                        color = if (!isNeuroSky) Color(0xFF1565C0) else Color(0xFF757575),
                        modifier = Modifier
                            .clip(RoundedCornerShape(4.dp))
                            .background(if (!isNeuroSky) Color(0xFFE3F2FD) else Color(0xFFEEEEEE))
                            .padding(horizontal = 6.dp, vertical = 2.dp)
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = t("授权状态: 已激活 (永久)", "License: Active (Permanent)"),
                        fontSize = 12.sp,
                        color = Color(0xFF333333)
                    )
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("zk_check_license" to ""))
                            appendTerminal("[TX >>] Query license status (zk_check_license)")
                        },
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                    ) {
                        Text(t("检测授权", "Check License"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(6.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "${t("电量", "Battery")}: ${if (batteryLevel > 0) "$batteryLevel%" else "--"} (${t("正常", "Normal")})",
                        fontSize = 12.sp,
                        color = Color(0xFF333333)
                    )
                }

                Spacer(modifier = Modifier.height(6.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "${t("固件版本", "Firmware")}: ${connectedDevice?.deviceVersion?.ifEmpty { "V1.2.1" } ?: "V1.2.1"}",
                        fontSize = 12.sp,
                        color = Color(0xFF333333)
                    )
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("version" to "?"))
                            appendTerminal("[TX >>] version:?")
                        },
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                    ) {
                        Text(t("读取版本", "Read Version"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = t("脑电原始数据流 (eeg_data_on)", "EEG Data Stream (eeg_data_on)"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF555555)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "1"))
                            appendTerminal("[TX >>] eeg_data_on:1")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("开启 (:1)", "ON (:1)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "0"))
                            appendTerminal("[TX >>] eeg_data_on:0")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("关闭 (:0)", "OFF (:0)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "?"))
                            appendTerminal("[TX >>] eeg_data_on:?")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("查询 (:?)", "Query (:?)"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = t("脑电频段数据流 (eeg_band_on)", "EEG Band Stream (eeg_band_on)"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF555555)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_band_on" to "1"))
                            appendTerminal("[TX >>] eeg_band_on:1")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("开启 (:1)", "ON (:1)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_band_on" to "0"))
                            appendTerminal("[TX >>] eeg_band_on:0")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("关闭 (:0)", "OFF (:0)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_band_on" to "?"))
                            appendTerminal("[TX >>] eeg_band_on:?")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("查询 (:?)", "Query (:?)"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = t("脑电采样率 (eeg_data_rate)", "EEG Sample Rate (eeg_data_rate)"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF555555)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "128"))
                            appendTerminal("[TX >>] eeg_data_rate:128")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(4.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp)
                    ) {
                        Text("128Hz", fontSize = 11.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "256"))
                            appendTerminal("[TX >>] eeg_data_rate:256")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(4.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp)
                    ) {
                        Text("256Hz", fontSize = 11.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "512"))
                            appendTerminal("[TX >>] eeg_data_rate:512")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(4.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp)
                    ) {
                        Text("512Hz", fontSize = 11.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "?"))
                            appendTerminal("[TX >>] eeg_data_rate:?")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(4.dp),
                        contentPadding = PaddingValues(horizontal = 2.dp, vertical = 4.dp)
                    ) {
                        Text(t("查询", "Query"), fontSize = 11.sp)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = t("MEMS 运动传感器控制 (mems_on)", "MEMS Motion Sensor Control (mems_on)"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF555555)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("mems_on" to "1"))
                            appendTerminal("[TX >>] mems_on:1")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("开启 (:1)", "ON (:1)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("mems_on" to "0"))
                            appendTerminal("[TX >>] mems_on:0")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("关闭 (:0)", "OFF (:0)"), fontSize = 12.sp)
                    }
                    Button(
                        onClick = {
                            ZKBrainManager.sendConfigCommand(mapOf("mems_on" to "?"))
                            appendTerminal("[TX >>] mems_on:?")
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(t("查询 (:?)", "Query (:?)"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                // Real-time Euler angles display
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(6.dp))
                        .background(Color(0xFFE8EEF5))
                        .padding(8.dp)
                ) {
                    Text(
                        text = t("MEMS 欧拉角 (mems_type:1):", "MEMS Euler Angles (mems_type:1):"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF1565C0)
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text("Pitch: ${round(memsX * 10) / 10f}°", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF0D47A1))
                        Text("Roll: ${round(memsY * 10) / 10f}°", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF0D47A1))
                        Text("Yaw: ${round(memsZ * 10) / 10f}°", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF0D47A1))
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = t("MEMS 四元数 (mems_type:0):", "MEMS Quaternions (mems_type:0):"),
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF2E7D32)
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = "q0: ${round(memsQ0 * 100) / 100f}, q1: ${round(memsQ1 * 100) / 100f}, q2: ${round(memsQ2 * 100) / 100f}, q3: ${round(memsQ3 * 100) / 100f}",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = Color(0xFF1B5E20)
                    )
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = t("发送自定义键值指令", "Send Custom Key-Value Command"),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF555555)
                )
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    OutlinedTextField(
                        value = customCmdInput,
                        onValueChange = { customCmdInput = it },
                        placeholder = { Text(t("输入指令，如 mems_type:0 或 sn:?", "Enter command, e.g. mems_type:0 or sn:?"), fontSize = 12.sp) },
                        modifier = Modifier.weight(1f),
                        singleLine = true,
                        textStyle = androidx.compose.ui.text.TextStyle(fontSize = 12.sp)
                    )

                    Button(
                        onClick = {
                            val trimmed = customCmdInput.trim()
                            if (trimmed.isNotBlank()) {
                                if (trimmed.contains(":")) {
                                    val parts = trimmed.split(":", limit = 2)
                                    ZKBrainManager.sendConfigCommand(mapOf(parts[0].trim() to parts[1].trim()))
                                } else {
                                    connectedDevice?.let { dev ->
                                        ZKBrainManager.writeCommand(dev.address, "$trimmed\n".toByteArray())
                                    }
                                }
                                appendTerminal("[TX >>] $trimmed")
                                customCmdInput = ""
                            }
                        },
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                    ) {
                        Text(t("发送指令", "Send Command"), fontSize = 12.sp)
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = t("硬件响应日志 (commandResponse)", "Hardware Response Log (commandResponse)"),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF2E7D32)
                    )
                    OutlinedButton(
                        onClick = { terminalLogs = emptyList() },
                        shape = RoundedCornerShape(4.dp),
                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 2.dp)
                    ) {
                        Text(t("清空", "Clear"), fontSize = 11.sp)
                    }
                }

                Spacer(modifier = Modifier.height(4.dp))

                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(110.dp)
                        .clip(RoundedCornerShape(6.dp))
                        .background(Color(0xFF1E1E1E))
                        .padding(8.dp)
                ) {
                    LazyColumn(modifier = Modifier.fillMaxSize()) {
                        items(terminalLogs) { log ->
                            Text(
                                text = log,
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                color = Color(0xFF00E676)
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Button(
                        onClick = {
                            startDfuScanWithPermissionCheck()
                        },
                        shape = RoundedCornerShape(6.dp),
                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                    ) {
                        Text(t("扫描 DFU", "Scan DFU"), fontSize = 11.sp)
                    }

                    Text(
                        text = dfuStatus,
                        fontSize = 11.sp,
                        color = Color(0xFF333333),
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }

        // ==========================================
        // Section 7: Spectrum Data Table (DeviceShowTable)
        // ==========================================
        item {
            Column {
                Text(
                    text = t("频谱数据", "Spectrum Data"),
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.Black
                )
                Spacer(modifier = Modifier.height(6.dp))

                DeviceShowTable(
                    macAddress = if (connectedDevice != null) "MAC: ${connectedDevice!!.address}" else t("MAC: 未连接", "MAC: Disconnected"),
                    data = brainData
                )
            }
        }
    }

    // ==========================================
    // Bluetooth Scan Dialog (BleScanDialog)
    // ==========================================
    if (showScanDialog) {
        Dialog(
            onDismissRequest = {
                ZKBrainManager.stopScan()
                showScanDialog = false
            },
            properties = DialogProperties(usePlatformDefaultWidth = false)
        ) {
            Card(
                modifier = Modifier
                    .fillMaxWidth(0.92f)
                    .fillMaxHeight(0.72f),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(16.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                text = t("搜索附近脑电设备", "Search Nearby BCI Devices"),
                                fontSize = 17.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF1E293B)
                            )
                            Text(
                                text = t("点击设备即可立即连接", "Tap a device to connect instantly"),
                                fontSize = 12.sp,
                                color = Color(0xFF64748B)
                            )
                        }
                        Button(
                            onClick = { checkAndStartScan() },
                            shape = RoundedCornerShape(8.dp),
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                        ) {
                            Text(t("刷新", "Refresh"), fontSize = 12.sp)
                        }
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    if (scannedDevices.isEmpty()) {
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth(),
                            contentAlignment = Alignment.Center
                        ) {
                            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                                CircularProgressIndicator(color = Color(0xFF3B82F6), modifier = Modifier.size(36.dp))
                                Spacer(modifier = Modifier.height(10.dp))
                                Text(t("正在扫描蓝牙脑电硬件...", "Scanning for BLE BCI hardware..."), color = Color(0xFF64748B), fontSize = 13.sp)
                            }
                        }
                    } else {
                        LazyColumn(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth(),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            items(scannedDevices) { dev ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(Color(0xFFF8FAFC))
                                        .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(8.dp))
                                        .clickable {
                                            ZKBrainManager.stopScan()
                                            ZKBrainManager.connect(dev)
                                            showScanDialog = false
                                        }
                                        .padding(12.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(
                                            text = dev.name.ifEmpty { t("未知脑电设备", "Unknown BCI Device") },
                                            fontSize = 14.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = Color(0xFF0F172A)
                                        )
                                        Spacer(modifier = Modifier.height(2.dp))
                                        Text(
                                            text = "MAC: ${dev.address}" + if (dev.model.isNotEmpty()) " | ${t("型号", "Model")}: ${dev.model}" else "" + " | RSSI: ${dev.rssi} dBm",
                                            fontSize = 11.sp,
                                            fontFamily = FontFamily.Monospace,
                                            color = Color(0xFF64748B)
                                        )
                                    }
                                    Button(
                                        onClick = {
                                            ZKBrainManager.stopScan()
                                            ZKBrainManager.connect(dev)
                                            showScanDialog = false
                                        },
                                        shape = RoundedCornerShape(6.dp),
                                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1E88E5))
                                    ) {
                                        Text(t("连接", "Connect"), fontSize = 12.sp, color = Color.White)
                                    }
                                }
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.End
                    ) {
                        OutlinedButton(
                            onClick = {
                                ZKBrainManager.stopScan()
                                showScanDialog = false
                            },
                            shape = RoundedCornerShape(8.dp)
                        ) {
                            Text(t("关闭", "Close"))
                        }
                    }
                }
            }
        }
    }

    // DFU OTA Upgrade Dialog
    if (showDfuDialog) {
        val activeTarget = selectedDfuDevice ?: connectedDevice
        val isOtaBusy = otaProgress.state == OtaState.PREPARING ||
            otaProgress.state == OtaState.CONNECTING ||
            otaProgress.state == OtaState.STARTING ||
            otaProgress.state == OtaState.UPLOADING

        Dialog(
            onDismissRequest = {
                if (!isOtaBusy) {
                    ZKBrainManager.stopScanDfu()
                    showDfuDialog = false
                }
            },
            properties = DialogProperties(usePlatformDefaultWidth = false)
        ) {
            Card(
                modifier = Modifier
                    .fillMaxWidth(0.94f)
                    .fillMaxHeight(0.82f),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(t("DFU 固件升级", "DFU Firmware Upgrade"), fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
                            Text(t("Nordic / 杰理 OTA 管理器", "Nordic / Jieli OTA Manager"), fontSize = 12.sp, color = Color(0xFF64748B))
                        }
                        Button(
                            onClick = { startDfuScanWithPermissionCheck() },
                            enabled = !isOtaBusy,
                            shape = RoundedCornerShape(8.dp),
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                        ) {
                            Text(t("扫描 DFU", "Scan DFU"), fontSize = 12.sp)
                        }
                    }

                    // 1. Firmware selection
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0xFFF8FAFC))
                            .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(8.dp))
                            .padding(10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = selectedFirmwareName ?: t("未选择固件 (.zip / .bin)", "No firmware selected (.zip / .bin)"),
                            fontSize = 12.sp,
                            color = Color(0xFF334155),
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f).padding(end = 8.dp)
                        )
                        Button(
                            onClick = { firmwarePickerLauncher.launch(arrayOf("*/*")) },
                            enabled = !isOtaBusy,
                            shape = RoundedCornerShape(6.dp),
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Text(t("选择文件", "Select File"), fontSize = 11.sp)
                        }
                    }

                    // 2. Target Device Selection
                    Text(
                        text = "${t("目标设备", "Target")}: ${activeTarget?.let { "${it.name} (${it.address}) SN:${it.targetOtaSn.ifEmpty { "--" }}" } ?: t("未选择", "None selected")}",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium,
                        color = Color(0xFF0F172A)
                    )

                    LazyColumn(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxWidth()
                            .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(8.dp))
                            .padding(6.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        if (connectedDevice != null && dfuDevices.none { it.address == connectedDevice?.address }) {
                            item {
                                val dev = connectedDevice!!
                                val isSelected = activeTarget?.address == dev.address
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(if (isSelected) Color(0xFFE0F2FE) else Color(0xFFF8FAFC))
                                        .clickable(enabled = !isOtaBusy) { selectedDfuDevice = dev }
                                        .padding(10.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text("${dev.name} (${t("已连接", "Connected")})", fontSize = 13.sp, fontWeight = FontWeight.Bold)
                                        Text("${dev.address} | OTA SN: ${dev.targetOtaSn.ifEmpty { "--" }}", fontSize = 11.sp, color = Color(0xFF64748B))
                                    }
                                    Text(if (isSelected) t("已选", "Selected") else t("选择", "Select"), fontSize = 11.sp, color = Color(0xFF0284C7), fontWeight = FontWeight.Bold)
                                }
                            }
                        }

                        if (dfuDevices.isEmpty() && connectedDevice == null) {
                            item {
                                Text(
                                    text = t("未发现 DFU 设备，请点击「扫描 DFU」搜索。", "No DFU devices found. Tap 'Scan DFU' to search."),
                                    fontSize = 12.sp,
                                    color = Color(0xFF64748B),
                                    modifier = Modifier.padding(12.dp)
                                )
                            }
                        } else {
                            items(dfuDevices) { dev ->
                                val isSelected = activeTarget?.address == dev.address
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(if (isSelected) Color(0xFFE0F2FE) else Color(0xFFF8FAFC))
                                        .clickable(enabled = !isOtaBusy) { selectedDfuDevice = dev }
                                        .padding(10.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(dev.name.ifEmpty { t("DFU 设备", "DFU Device") }, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                                        Text("${dev.address} | SN: ${dev.targetOtaSn.ifEmpty { "--" }} | RSSI: ${dev.rssi}", fontSize = 11.sp, color = Color(0xFF64748B))
                                    }
                                    Text(if (isSelected) t("已选", "Selected") else t("选择", "Select"), fontSize = 11.sp, color = Color(0xFF0284C7), fontWeight = FontWeight.Bold)
                                }
                            }
                        }
                    }

                    // 3. Progress Section
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0xFFF1F5F9))
                            .padding(10.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(dfuStatus, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF1E293B))
                        LinearProgressIndicator(
                            progress = { (otaProgress.percent.coerceIn(0, 100)) / 100f },
                            modifier = Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp))
                        )
                        if (otaProgress.message.isNotEmpty()) {
                            Text(otaProgress.message, fontSize = 11.sp, color = Color(0xFF475569))
                        }
                    }

                    // 4. Action Buttons
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.End)
                    ) {
                        if (isOtaBusy) {
                            OutlinedButton(
                                onClick = {
                                    ZKBrainManager.abortOta()
                                    appendTerminal("[DFU] OTA aborted by user")
                                },
                                shape = RoundedCornerShape(8.dp)
                            ) {
                                Text(t("中止", "Abort"), color = Color(0xFFDC2626))
                            }
                        } else {
                            OutlinedButton(
                                onClick = {
                                    ZKBrainManager.stopScanDfu()
                                    showDfuDialog = false
                                },
                                shape = RoundedCornerShape(8.dp)
                            ) {
                                Text(t("关闭", "Close"))
                            }
                            Button(
                                onClick = {
                                    val target = activeTarget
                                    val fwPath = selectedFirmwarePath
                                    if (target == null) {
                                        Toast.makeText(context, t("请先选择目标设备", "Please select a target device"), Toast.LENGTH_SHORT).show()
                                    } else if (fwPath.isNullOrBlank()) {
                                        Toast.makeText(context, t("请先选择固件文件 (.zip/.bin)", "Please select a firmware file (.zip/.bin)"), Toast.LENGTH_SHORT).show()
                                    } else {
                                        ZKBrainManager.stopScanDfu()
                                        ZKBrainManager.startOtaUpgrade(
                                            macAddress = target.address,
                                            filePath = fwPath,
                                            targetSn = target.targetOtaSn.takeIf { it.isNotBlank() }
                                        )
                                        appendTerminal("[DFU] Starting OTA -> ${target.address}, file=${selectedFirmwareName ?: ""}")
                                    }
                                },
                                shape = RoundedCornerShape(8.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFE65100))
                            ) {
                                Text(t("开始升级", "Start OTA"), color = Color.White, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
    }
}

/**
 * 1:1 DeviceShowTable with 4x3 color-coded metrics matrix
 */
@Composable
fun DeviceShowTable(
    macAddress: String,
    data: MultiBrainEeg?,
    modifier: Modifier = Modifier
) {
    val bgPink = Color(0xFFFFE4E1)    // #FFE4E1 (Pink)
    val bgCyan = Color(0xFFE0FFFF)    // #E0FFFF (Cyan)
    val bgYellow = Color(0xFFF0E68C)  // #F0E68C (Yellow)

    val waves = data?.brainWaves

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(8.dp))
            .background(Color.White)
            .padding(8.dp)
    ) {
        // Top MAC address centered
        Text(
            text = macAddress,
            fontSize = 16.sp,
            fontWeight = FontWeight.Bold,
            color = Color.Black,
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 6.dp),
            textAlign = TextAlign.Center
        )

        // Row 1: Signal | Attention | Meditation
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            TableCell(title = t("信号质量 (SQ)", "Signal (SQ)"), value = "${data?.signal ?: 200}", bgColor = bgPink, modifier = Modifier.weight(1f))
            TableCell(title = t("专注度", "Attention"), value = "${data?.attentionLevel ?: 0}", bgColor = bgCyan, modifier = Modifier.weight(1f))
            TableCell(title = t("放松度", "Meditation"), value = "${data?.meditationDepth ?: 0}", bgColor = bgYellow, modifier = Modifier.weight(1f))
        }

        Spacer(modifier = Modifier.height(6.dp))

        // Row 2: Delta | Theta | Low Alpha
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            TableCell(title = "Delta (δ)", value = "${waves?.delta ?: 0}", bgColor = bgPink, modifier = Modifier.weight(1f))
            TableCell(title = "Theta (θ)", value = "${waves?.theta ?: 0}", bgColor = bgCyan, modifier = Modifier.weight(1f))
            TableCell(title = t("低 Alpha (α1)", "Low Alpha (α1)"), value = "${waves?.lowAlpha ?: 0}", bgColor = bgYellow, modifier = Modifier.weight(1f))
        }

        Spacer(modifier = Modifier.height(6.dp))

        // Row 3: Low Beta | High Beta | Low Gamma
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            TableCell(title = t("低 Beta (β1)", "Low Beta (β1)"), value = "${waves?.lowBeta ?: 0}", bgColor = bgPink, modifier = Modifier.weight(1f))
            TableCell(title = t("高 Beta (β2)", "High Beta (β2)"), value = "${waves?.highBeta ?: 0}", bgColor = bgCyan, modifier = Modifier.weight(1f))
            TableCell(title = t("低 Gamma (γ1)", "Low Gamma (γ1)"), value = "${waves?.lowGamma ?: 0}", bgColor = bgYellow, modifier = Modifier.weight(1f))
        }

        Spacer(modifier = Modifier.height(6.dp))

        // Row 4: Mid Gamma | Battery | Raw Rate (4x3 symmetric layout)
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            TableCell(title = t("中 Gamma (γ2)", "Mid Gamma (γ2)"), value = "${waves?.middleGamma ?: 0}", bgColor = bgPink, modifier = Modifier.weight(1f))
            TableCell(title = t("电量", "Battery"), value = "${data?.batteryCapacity ?: 0}%", bgColor = bgCyan, modifier = Modifier.weight(1f))
            TableCell(title = t("采样率", "Raw Rate"), value = "512 Hz", bgColor = bgYellow, modifier = Modifier.weight(1f))
        }
    }
}

@Composable
private fun TableCell(
    title: String,
    value: String,
    bgColor: Color,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(4.dp))
            .background(bgColor)
            .padding(horizontal = 6.dp, vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(
            text = title,
            fontSize = 11.sp,
            fontWeight = FontWeight.SemiBold,
            color = Color(0xFF333333),
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Spacer(modifier = Modifier.height(2.dp))
        Text(
            text = value,
            fontSize = 13.sp,
            fontWeight = FontWeight.Bold,
            color = Color.Black,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}
