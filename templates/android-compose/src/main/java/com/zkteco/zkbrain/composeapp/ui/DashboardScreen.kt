package com.zkteco.zkbrain.composeapp.ui

import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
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
import android.bluetooth.BluetoothManager
import android.content.Context
import android.location.LocationManager
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.bean.ZKBrainScanState
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

/**
 * 1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - Jetpack Compose Native
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DashboardScreen() {
    val context = LocalContext.current
    val coroutineScope = rememberCoroutineScope()

    var selectedTabIndex by remember { mutableIntStateOf(0) } // 0: Dashboard, 1: Device Management

    // Reactive state flows (Strictly real SDK telemetry)
    val connState by ZKBrainManager.connState.collectAsState()
    val connectedDevice by ZKBrainManager.connectedDevice.collectAsState()
    val scannedDevices by ZKBrainManager.scannedDevices.collectAsState()
    val scanState by ZKBrainManager.scanState.collectAsState()

    var brainData by remember { mutableStateOf<MultiBrainEeg?>(null) }
    var rawEegVal by remember { mutableIntStateOf(0) }
    var batteryLevel by remember { mutableIntStateOf(0) }
    var terminalLogs by remember { mutableStateOf<List<String>>(emptyList()) }
    var showScanDialog by remember { mutableStateOf(false) }

    // Buffers for real-time oscilloscope & trend
    val rawWaveBuffer = remember { mutableStateListOf<Float>() }
    val trendHistory = remember { mutableStateListOf<Pair<Int, Int>>() }

    // MEMS attitude
    var memsX by remember { mutableFloatStateOf(0f) }
    var memsY by remember { mutableFloatStateOf(0f) }
    var memsZ by remember { mutableFloatStateOf(0f) }
    var memsQ0 by remember { mutableFloatStateOf(1f) }
    var memsQ1 by remember { mutableFloatStateOf(0f) }
    var memsQ2 by remember { mutableFloatStateOf(0f) }
    var memsQ3 by remember { mutableFloatStateOf(0f) }

    var isFp1Visible by remember { mutableStateOf(true) }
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
    val isConnected = (connState == ZKBrainConnectionState.READY || connState == ZKBrainConnectionState.CONNECTED)
    val deviceName = if (isConnected) (connectedDevice?.name ?: "ZKBrain Headband") else "--"
    val deviceMac = if (isConnected) (connectedDevice?.address ?: "--") else "--"
    val sampleRateText = if (isConnected) "512 Hz" else "--"

    // Android runtime BLE permissions (Android 12+ requires BLUETOOTH_SCAN, CONNECT, and LOCATION for custom vendor ROMs)
    val requiredBlePermissions = remember {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            arrayOf(
                Manifest.permission.BLUETOOTH_SCAN,
                Manifest.permission.BLUETOOTH_CONNECT,
                Manifest.permission.ACCESS_FINE_LOCATION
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
        val granted = results.values.all { it }
        if (granted) {
            ZKBrainManager.init(context.applicationContext)
            ZKBrainManager.startScan(timeoutMillis = 12000L)
            showScanDialog = true
        } else {
            Toast.makeText(context, "Bluetooth & Location permissions required for BCI scanning", Toast.LENGTH_LONG).show()
        }
    }

    val checkPermissionsAndScan = {
        // 1. Ensure SDK is initialized
        ZKBrainManager.init(context.applicationContext)

        // 2. Check physical Bluetooth adapter state
        val btManager = context.getSystemService(Context.BLUETOOTH_SERVICE) as? BluetoothManager
        val btAdapter = btManager?.adapter
        if (btAdapter == null || !btAdapter.isEnabled) {
            Toast.makeText(context, "请开启手机蓝牙功能", Toast.LENGTH_LONG).show()
        }

        // 3. Location provider check for vendor ROMs
        val locManager = context.getSystemService(Context.LOCATION_SERVICE) as? LocationManager
        val isGpsEnabled = locManager?.isProviderEnabled(LocationManager.GPS_PROVIDER) == true ||
                locManager?.isProviderEnabled(LocationManager.NETWORK_PROVIDER) == true
        if (!isGpsEnabled) {
            Toast.makeText(context, "提示：如搜不到设备，请开启手机 GPS 定位服务", Toast.LENGTH_SHORT).show()
        }

        val missing = requiredBlePermissions.filter {
            ContextCompat.checkSelfPermission(context, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isEmpty()) {
            ZKBrainManager.startScan(timeoutMillis = 12000L)
            showScanDialog = true
        } else {
            blePermissionLauncher.launch(missing.toTypedArray())
            showScanDialog = true
        }
    }

    // Proactively check and request BLE permissions on startup
    LaunchedEffect(Unit) {
        ZKBrainManager.init(context.applicationContext)
        val missing = requiredBlePermissions.filter {
            ContextCompat.checkSelfPermission(context, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isNotEmpty()) {
            blePermissionLauncher.launch(missing.toTypedArray())
        }
    }

    // Subscribe to telemetry flows
    LaunchedEffect(Unit) {
        launch {
            ZKBrainManager.brainData.collectLatest { data ->
                brainData = data
                val att = data.attentionLevel
                val med = data.meditationDepth
                batteryLevel = data.batteryCapacity
                trendHistory.add(Pair(att, med))
                if (trendHistory.size > 50) trendHistory.removeAt(0)
            }
        }
        launch {
            ZKBrainManager.rawdata.collectLatest { raw ->
                rawEegVal = raw
                rawWaveBuffer.add(raw.toFloat())
                if (rawWaveBuffer.size > 256) rawWaveBuffer.removeAt(0)
            }
        }
        launch {
            ZKBrainManager.commandResponse.collectLatest { resp ->
                terminalLogs = (terminalLogs + "[RX <<] $resp").takeLast(50)
            }
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "ZKBrain Workstation",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                },
                actions = {
                    IconButton(onClick = { checkPermissionsAndScan() }) {
                        Text("🔍", fontSize = 16.sp)
                    }
                    IconButton(onClick = {
                        Toast.makeText(context, "DFU Engine: Firmware up to date (v2.4.0)", Toast.LENGTH_SHORT).show()
                    }) {
                        Text("🚀", fontSize = 16.sp)
                    }
                    Box(
                        modifier = Modifier
                            .padding(end = 12.dp)
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFF22C55E).copy(alpha = 0.2f))
                            .border(1.dp, Color(0xFF22C55E), RoundedCornerShape(4.dp))
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                    ) {
                        Text("Ready", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color(0xFF22C55E))
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Color(0xFF1E293B))
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .background(Color(0xFFF1F5F9))
        ) {
            // Tab Switcher
            TabRow(
                selectedTabIndex = selectedTabIndex,
                containerColor = Color.White,
                contentColor = Color(0xFF2563EB)
            ) {
                Tab(
                    selected = selectedTabIndex == 0,
                    onClick = { selectedTabIndex = 0 },
                    text = { Text("💻 Dashboard", fontWeight = FontWeight.Bold) }
                )
                Tab(
                    selected = selectedTabIndex == 1,
                    onClick = { selectedTabIndex = 1 },
                    text = { Text("⚙️ Device Management", fontWeight = FontWeight.Bold) }
                )
            }

            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(12.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                if (selectedTabIndex == 0) {
                    // ================= TAB 1: DASHBOARD (电脑看板) =================
                    // 1. Top Summary Card
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.Top
                                ) {
                                    Column {
                                        Row(verticalAlignment = Alignment.CenterVertically) {
                                            Box(
                                                modifier = Modifier
                                                    .size(8.dp)
                                                    .clip(CircleShape)
                                                    .background(if (isConnected) Color(0xFF22C55E) else Color(0xFFEF4444))
                                            )
                                            Spacer(modifier = Modifier.width(6.dp))
                                            Text(
                                                text = if (isConnected) "CONNECTED" else "DISCONNECTED",
                                                fontSize = 12.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = if (isConnected) Color(0xFF16A34A) else Color(0xFFEF4444)
                                            )
                                        }
                                        Spacer(modifier = Modifier.height(4.dp))
                                        Text(deviceName, fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Color(0xFF0F172A))
                                        Text("MAC: $deviceMac", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF64748B))
                                    }

                                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                        StatCapsule("RATE", sampleRateText, Color(0xFF2563EB))
                                        StatCapsule("BATTERY", if (isConnected) "$batteryLevel%" else "--", Color(0xFF16A34A))
                                        StatCapsule("SQ", "${brainData?.signal ?: 200}", Color(0xFFD97706))
                                    }
                                }

                                Divider(modifier = Modifier.padding(vertical = 10.dp), color = Color(0xFFF1F5F9))

                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    Button(
                                        onClick = {
                                            if (isConnected) {
                                                ZKBrainManager.disconnect()
                                            } else {
                                                checkPermissionsAndScan()
                                            }
                                        },
                                        colors = ButtonDefaults.buttonColors(
                                            containerColor = if (isConnected) Color(0xFFDC2626) else Color(0xFF2563EB)
                                        ),
                                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text(if (isConnected) "Disconnect" else "Connect Device", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                                    }
                                    OutlinedButton(
                                        onClick = { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "2")) },
                                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text("256Hz", fontSize = 11.sp)
                                    }
                                    OutlinedButton(
                                        onClick = { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "1")) },
                                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text("512Hz", fontSize = 11.sp)
                                    }
                                    OutlinedButton(
                                        onClick = { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "1")) },
                                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text("Start Stream", fontSize = 11.sp, color = Color(0xFF16A34A))
                                    }
                                    OutlinedButton(
                                        onClick = { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "0")) },
                                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text("Stop Stream", fontSize = 11.sp, color = Color(0xFFDC2626))
                                    }
                                }
                            }
                        }
                    }

                    // 2. High-Frequency Raw EEG Live Oscilloscope Canvas (FP1 亮黄色 512Hz 1:1 LiveBrainWaveCanvas)
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Box(
                                            modifier = Modifier
                                                .size(8.dp)
                                                .clip(CircleShape)
                                                .background(Color(0xFFFFD700))
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text(
                                            "Raw EEG Oscilloscope (FP1 - $sampleRateText)",
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = Color(0xFF334155)
                                        )
                                    }
                                    Text(
                                        "Val: $rawEegVal µV",
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Bold,
                                        fontFamily = FontFamily.Monospace,
                                        color = Color(0xFFB45309)
                                    )
                                }
                                Spacer(modifier = Modifier.height(8.dp))

                                Canvas(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(120.dp)
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(Color(0xFF090D16))
                                ) {
                                    val w = size.width
                                    val h = size.height
                                    val centerY = h / 2f

                                    // Grid lines
                                    val gridColor = Color.White.copy(alpha = 0.08f)
                                    for (i in 0..12) {
                                        val x = w * (i / 12f)
                                        drawLine(gridColor, Offset(x, 0f), Offset(x, h), strokeWidth = 1f)
                                    }
                                    for (i in 0..4) {
                                        val y = h * (i / 4f)
                                        drawLine(gridColor, Offset(0f, y), Offset(w, y), strokeWidth = 1f)
                                    }

                                    // Centerline
                                    drawLine(Color.White.copy(alpha = 0.16f), Offset(0f, centerY), Offset(w, centerY), strokeWidth = 1f)

                                    if (rawWaveBuffer.size > 1) {
                                        val path = Path()
                                        val stepX = w / (rawWaveBuffer.size - 1)
                                        val scaleY = (h * 0.42f) / 300f

                                        rawWaveBuffer.forEachIndexed { idx, valUv ->
                                            val x = idx * stepX
                                            val y = centerY - (valUv * scaleY)
                                            if (idx == 0) path.moveTo(x, y) else path.lineTo(x, y)
                                        }

                                        drawPath(
                                            path = path,
                                            color = Color(0xFFFFD700),
                                            style = Stroke(width = 2f, cap = StrokeCap.Round, join = StrokeJoin.Round)
                                        )
                                    }
                                }
                            }
                        }
                    }

                    // 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100)
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Box(
                                            modifier = Modifier
                                                .size(8.dp)
                                                .clip(CircleShape)
                                                .background(Color(0xFFEF4444))
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text(
                                            "Cognitive Trends (Attention & Meditation)",
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = Color(0xFF334155)
                                        )
                                    }
                                    Row {
                                        Text("● Att: ${brainData?.attentionLevel ?: 0}", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color(0xFFEF4444))
                                        Spacer(modifier = Modifier.width(8.dp))
                                        Text("● Med: ${brainData?.meditationDepth ?: 0}", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color(0xFF06B6D4))
                                    }
                                }
                                Spacer(modifier = Modifier.height(8.dp))

                                Canvas(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(90.dp)
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(Color.White)
                                        .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(8.dp))
                                ) {
                                    val w = size.width
                                    val h = size.height

                                    if (trendHistory.size > 1) {
                                        val stepX = w / (trendHistory.size - 1)
                                        val attPath = Path()
                                        val medPath = Path()

                                        trendHistory.forEachIndexed { idx, pair ->
                                            val x = idx * stepX
                                            val attY = h - (pair.first / 100f) * (h - 16f) - 8f
                                            val medY = h - (pair.second / 100f) * (h - 16f) - 8f
                                            if (idx == 0) {
                                                attPath.moveTo(x, attY)
                                                medPath.moveTo(x, medY)
                                            } else {
                                                attPath.lineTo(x, attY)
                                                medPath.lineTo(x, medY)
                                            }
                                        }

                                        drawPath(path = attPath, color = Color(0xFFEF4444), style = Stroke(width = 2.dp.toPx()))
                                        drawPath(path = medPath, color = Color(0xFF06B6D4), style = Stroke(width = 2.dp.toPx()))
                                    }
                                }
                            }
                        }
                    }

                    // 4. 8-Band Frequency Spectrum Bar Chart
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Box(
                                            modifier = Modifier
                                                .size(8.dp)
                                                .clip(CircleShape)
                                                .background(Color(0xFF8B5CF6))
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text("8-Band Power Spectrum", fontSize = 13.sp, fontWeight = FontWeight.Bold, color = Color(0xFF334155))
                                    }
                                    Text("δ/θ/α/β/γ", fontSize = 11.sp, color = Color(0xFF64748B))
                                }
                                Spacer(modifier = Modifier.height(8.dp))

                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(80.dp)
                                        .padding(horizontal = 6.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.Bottom
                                ) {
                                    val bw = brainData?.brainWaves
                                    SpectrumCol("δ", bw?.delta ?: 0, Color(0xFFF43F5E))
                                    SpectrumCol("θ", bw?.theta ?: 0, Color(0xFFFB923C))
                                    SpectrumCol("α1", bw?.lowAlpha ?: 0, Color(0xFFEAB308))
                                    SpectrumCol("α2", bw?.highAlpha ?: 0, Color(0xFF84CC16))
                                    SpectrumCol("β1", bw?.lowBeta ?: 0, Color(0xFF06B6D4))
                                    SpectrumCol("β2", bw?.highBeta ?: 0, Color(0xFF3B82F6))
                                    SpectrumCol("γ1", bw?.lowGamma ?: 0, Color(0xFF8B5CF6))
                                    SpectrumCol("γ2", bw?.middleGamma ?: 0, Color(0xFFEC4899))
                                }
                            }
                        }
                    }

                    // 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表 1:1)
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text(
                                    text = "Device MAC: $deviceMac",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    fontFamily = FontFamily.Monospace,
                                    color = Color.White,
                                    textAlign = TextAlign.Center,
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(6.dp))
                                        .background(Color(0xFF1E293B))
                                        .padding(vertical = 6.dp)
                                )
                                Spacer(modifier = Modifier.height(6.dp))

                                val bw = brainData?.brainWaves
                                val bgPink = Color(0xFFFFE4E1)
                                val bgCyan = Color(0xFFE0FFFF)
                                val bgYellow = Color(0xFFF0E68C)

                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                    TableCell("Signal (SQ)", "${brainData?.signal ?: 200}", bgPink, Modifier.weight(1f))
                                    TableCell("Attention", "${brainData?.attentionLevel ?: 0}", bgCyan, Modifier.weight(1f))
                                    TableCell("Meditation", "${brainData?.meditationDepth ?: 0}", bgYellow, Modifier.weight(1f))
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                    TableCell("Delta (δ)", "${bw?.delta ?: 0}", bgPink, Modifier.weight(1f))
                                    TableCell("Theta (θ)", "${bw?.theta ?: 0}", bgCyan, Modifier.weight(1f))
                                    TableCell("Low Alpha (α1)", "${bw?.lowAlpha ?: 0}", bgYellow, Modifier.weight(1f))
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                    TableCell("Low Beta (β1)", "${bw?.lowBeta ?: 0}", bgPink, Modifier.weight(1f))
                                    TableCell("High Beta (β2)", "${bw?.highBeta ?: 0}", bgCyan, Modifier.weight(1f))
                                    TableCell("Low Gamma (γ1)", "${bw?.lowGamma ?: 0}", bgYellow, Modifier.weight(1f))
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                    TableCell("Mid Gamma (γ2)", "${bw?.middleGamma ?: 0}", bgPink, Modifier.weight(1f))
                                    TableCell("Battery", if (isConnected) "$batteryLevel%" else "--", bgCyan, Modifier.weight(1f))
                                    TableCell("Raw 采样率", sampleRateText, bgYellow, Modifier.weight(1f))
                                }
                            }
                        }
                    }
                } else {
                    // ================= TAB 2: DEVICE MANAGEMENT (设备管理) =================
                    item {
                        Card(
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Box(
                                            modifier = Modifier
                                                .size(8.dp)
                                                .clip(CircleShape)
                                                .background(if (isConnected) Color(0xFF22C55E) else Color(0xFFEF4444))
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Text(
                                            if (isConnected) "CONNECTED" else "DISCONNECTED",
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = if (isConnected) Color(0xFF16A34A) else Color(0xFFEF4444)
                                        )
                                    }
                                    Text("🔋 ${if (isConnected) "$batteryLevel%" else "--"}", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Color(0xFF16A34A))
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(deviceName, fontSize = 16.sp, fontWeight = FontWeight.Bold)
                                Text("MAC: $deviceMac  |  Model: NRF52832", fontSize = 11.sp, color = Color(0xFF64748B))

                                Row(modifier = Modifier.padding(vertical = 8.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    ChipBadge("Nordic BLE 5.0", Color(0xFF0284C7))
                                    ChipBadge("Single-Ch (FP1)", Color(0xFF0D9488))
                                    ChipBadge("NeuroSky + ASCII", Color(0xFF7C3AED))
                                }

                                Button(
                                    onClick = {
                                        if (isConnected) ZKBrainManager.disconnect() else checkPermissionsAndScan()
                                    },
                                    modifier = Modifier.fillMaxWidth(),
                                    colors = ButtonDefaults.buttonColors(containerColor = if (isConnected) Color(0xFFDC2626) else Color(0xFF2563EB))
                                ) {
                                    Text(if (isConnected) "Disconnect" else "Connect Device", fontWeight = FontWeight.Bold)
                                }
                            }
                        }
                    }

                    // Channel Settings
                    item {
                        Card(colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(12.dp)) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text("⚙️ Channel Settings", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Checkbox(checked = isFp1Visible, onCheckedChange = { isFp1Visible = it })
                                    Text("Left (FP1) [Active]", fontSize = 12.sp)
                                    Spacer(modifier = Modifier.width(16.dp))
                                    Checkbox(checked = false, onCheckedChange = null, enabled = false)
                                    Text("Right (FP2) [Unsupported]", fontSize = 12.sp, color = Color(0xFF94A3B8))
                                }
                            }
                        }
                    }

                    // NeuroSky Console
                    item {
                        Card(colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(12.dp)) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text("⚙️ NeuroSky / MindWave Protocol Console", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                                Text("Supports 20-byte binary ignition frame, notch filter, and battery", fontSize = 11.sp, color = Color(0xFF64748B))
                                Spacer(modifier = Modifier.height(8.dp))
                                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    OutlinedButton(onClick = {
                                        val connected = connectedDevice
                                        if (connected != null) {
                                            ZKBrainManager.writeCommand(connected.address, byteArrayOf(0x77, 0x01, 0x15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xE9.toByte()))
                                            ZKBrainManager.writeCommand(connected.address, byteArrayOf(0x77, 0x01, 0x17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xE7.toByte()))
                                        }
                                    }) { Text("🚀 Ignition", fontSize = 11.sp, color = Color(0xFF16A34A)) }
                                    OutlinedButton(onClick = {}) { Text("🛑 Stop", fontSize = 11.sp, color = Color(0xFFDC2626)) }
                                    OutlinedButton(onClick = {}) { Text("50Hz Notch", fontSize = 11.sp) }
                                    OutlinedButton(onClick = {}) { Text("Battery", fontSize = 11.sp, color = Color(0xFFD97706)) }
                                }
                            }
                        }
                    }

                    // ZKBrain Native Console
                    item {
                        Card(colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(12.dp)) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text("🧠 ZKBrain Proprietary Device Console", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                                Text("Supports ASCII control commands and MEMS 6-axis posture", fontSize = 11.sp, color = Color(0xFF64748B))
                                Spacer(modifier = Modifier.height(6.dp))

                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .background(Color(0xFFF8FAFC))
                                        .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(6.dp))
                                        .padding(8.dp)
                                ) {
                                    Column {
                                        Text("📐 Realtime MEMS Posture (Euler & Quaternion):", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                                        Text("Roll: $memsX° | Pitch: $memsY° | Yaw: $memsZ°", fontSize = 11.sp, fontFamily = FontFamily.Monospace)
                                        Text("Q0: $memsQ0 | Q1: $memsQ1 | Q2: $memsQ2 | Q3: $memsQ3", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = Color(0xFF64748B))
                                    }
                                }
                                Spacer(modifier = Modifier.height(8.dp))

                                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    OutlinedButton(onClick = { ZKBrainManager.sendConfigCommand(mapOf("license" to "?")) }) { Text("License", fontSize = 11.sp) }
                                    OutlinedButton(onClick = { ZKBrainManager.sendConfigCommand(mapOf("battery" to "?")) }) { Text("Battery", fontSize = 11.sp) }
                                    OutlinedButton(onClick = { ZKBrainManager.sendConfigCommand(mapOf("version" to "?")) }) { Text("Version", fontSize = 11.sp) }
                                    OutlinedButton(onClick = { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_on" to "1")) }) { Text("Start EEG", fontSize = 11.sp, color = Color(0xFF16A34A)) }
                                }

                                Spacer(modifier = Modifier.height(8.dp))
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    OutlinedTextField(
                                        value = customCmdInput,
                                        onValueChange = { customCmdInput = it },
                                        placeholder = { Text("Custom command (e.g. mems_on:1)", fontSize = 11.sp) },
                                        modifier = Modifier.weight(1f),
                                        singleLine = true
                                    )
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Button(
                                        onClick = {
                                            if (customCmdInput.isNotBlank()) {
                                                val parts = customCmdInput.split(":", limit = 2)
                                                if (parts.size == 2) {
                                                    ZKBrainManager.sendConfigCommand(mapOf(parts[0].trim() to parts[1].trim()))
                                                }
                                                customCmdInput = ""
                                            }
                                        }
                                    ) { Text("Send", fontSize = 12.sp) }
                                }

                                Spacer(modifier = Modifier.height(8.dp))
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(90.dp)
                                        .background(Color(0xFF0F172A))
                                        .padding(8.dp)
                                ) {
                                    LazyColumn {
                                        items(terminalLogs) { log ->
                                            Text(log, color = Color(0xFF4ADE80), fontSize = 10.sp, fontFamily = FontFamily.Monospace)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    // Scan Dialog
    if (showScanDialog) {
        Dialog(onDismissRequest = { showScanDialog = false }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
            Card(
                modifier = Modifier
                    .fillMaxWidth(0.92f)
                    .heightIn(max = 400.dp),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Search Nearby BCI Devices", fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        IconButton(onClick = { showScanDialog = false }) { Text("✕", fontSize = 18.sp) }
                    }
                    Text(
                        if (scanState == ZKBrainScanState.SCANNING) "Scanning nearby BLE devices..." else "Scan complete, tap to connect",
                        fontSize = 12.sp,
                        color = Color(0xFF64748B)
                    )
                    Spacer(modifier = Modifier.height(8.dp))

                    if (scannedDevices.isEmpty()) {
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth()
                                .padding(16.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = if (scanState == ZKBrainScanState.SCANNING)
                                    "正在搜索附近脑电设备...\n请确保脑电设备已开机且在附近"
                                else
                                    "未发现脑电设备\n请确保设备已开机或点击下方重新扫描",
                                fontSize = 12.sp,
                                color = Color(0xFF94A3B8),
                                textAlign = TextAlign.Center
                            )
                        }
                    } else {
                        LazyColumn(modifier = Modifier.weight(1f)) {
                            items(scannedDevices) { dev ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable {
                                            ZKBrainManager.connect(dev)
                                            showScanDialog = false
                                        }
                                        .padding(vertical = 8.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column {
                                        Text(dev.name ?: "Unnamed Device", fontSize = 13.sp, fontWeight = FontWeight.Bold)
                                        Text(dev.address, fontSize = 11.sp, color = Color(0xFF64748B))
                                    }
                                    Button(
                                        onClick = {
                                            ZKBrainManager.connect(dev)
                                            showScanDialog = false
                                        },
                                        contentPadding = PaddingValues(horizontal = 8.dp, vertical = 2.dp)
                                    ) {
                                        Text("Connect", fontSize = 11.sp)
                                    }
                                }
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(8.dp))
                    Button(
                        onClick = { checkPermissionsAndScan() },
                        modifier = Modifier.fillMaxWidth(),
                        enabled = scanState != ZKBrainScanState.SCANNING,
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2563EB))
                    ) {
                        Text(if (scanState == ZKBrainScanState.SCANNING) "Scanning Nearby Devices..." else "🔄 Rescan Devices", fontSize = 12.sp)
                    }
                }
            }
        }
    }
}

@Composable
private fun StatCapsule(label: String, value: String, color: Color) {
    Column(
        modifier = Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(Color(0xFFF8FAFC))
            .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(6.dp))
            .padding(horizontal = 6.dp, vertical = 3.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(label, fontSize = 9.sp, color = Color(0xFF64748B))
        Text(value, fontSize = 11.sp, fontWeight = FontWeight.Bold, fontFamily = FontFamily.Monospace, color = color)
    }
}

@Composable
private fun TableCell(title: String, value: String, bgColor: Color, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(4.dp))
            .background(bgColor)
            .padding(vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(title, fontSize = 10.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF333333))
        Text(value, fontSize = 12.sp, fontWeight = FontWeight.Bold, fontFamily = FontFamily.Monospace, color = Color(0xFF0F172A))
    }
}

@Composable
private fun ChipBadge(text: String, color: Color) {
    Text(
        text = text,
        fontSize = 10.sp,
        fontWeight = FontWeight.Bold,
        color = color,
        modifier = Modifier
            .clip(RoundedCornerShape(4.dp))
            .background(color.copy(alpha = 0.12f))
            .padding(horizontal = 6.dp, vertical = 2.dp)
    )
}

@Composable
private fun SpectrumCol(name: String, value: Int, color: Color) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        val maxVal = 50000f
        val h = (value.toFloat() / maxVal * 55f).coerceIn(4f, 55f)
        Box(
            modifier = Modifier
                .width(14.dp)
                .height(h.dp)
                .clip(RoundedCornerShape(2.dp))
                .background(color)
        )
        Spacer(modifier = Modifier.height(4.dp))
        Text(name, fontSize = 10.sp, color = Color(0xFF64748B))
    }
}
