package com.zkteco.zkbrain.nativeapp

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Typeface
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.widget.*
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.bean.ZKBrainDevice
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

/**
 * 1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - Android Native View
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */
class MainActivity : AppCompatActivity() {

    private val discoveredDevices = mutableListOf<ZKBrainDevice>()
    private lateinit var deviceAdapter: ArrayAdapter<String>
    private var scanDialog: AlertDialog? = null

    // 运行时动态蓝牙权限申请器
    private val blePermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { results ->
        val allGranted = results.values.all { it }
        if (allGranted) {
            Toast.makeText(this, "Bluetooth permissions granted, scanning...", Toast.LENGTH_SHORT).show()
            startScanAndShowDialog()
        } else {
            Toast.makeText(this, "Bluetooth permission denied.", Toast.LENGTH_LONG).show()
        }
    }

    private fun getRequiredBlePermissions(): Array<String> {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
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

    private fun checkAndRequestBlePermissionsThenScan() {
        val perms = getRequiredBlePermissions()
        val missing = perms.filter {
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isEmpty()) {
            Toast.makeText(this, "Scanning for nearby BCI devices...", Toast.LENGTH_SHORT).show()
            startScanAndShowDialog()
        } else {
            blePermissionLauncher.launch(missing.toTypedArray())
        }
    }

    private fun startScanAndShowDialog() {
        ZKBrainManager.startScan(timeoutMillis = 10000L)
        showDeviceSelectionDialog()
    }

    private fun showDeviceSelectionDialog() {
        if (scanDialog?.isShowing == true) return

        val builder = AlertDialog.Builder(this)
        builder.setTitle("选择脑电设备 (Nearby BCI Devices)")
        builder.setAdapter(deviceAdapter) { _, which ->
            if (which in discoveredDevices.indices) {
                val selected = discoveredDevices[which]
                ZKBrainManager.stopScan()
                ZKBrainManager.connect(selected)
            }
        }
        builder.setNegativeButton("取消") { dialog, _ ->
            ZKBrainManager.stopScan()
            dialog.dismiss()
        }
        scanDialog = builder.create()
        scanDialog?.show()
    }

    private fun createTableCell(title: String, initialValue: String, bgColor: Int): Pair<LinearLayout, TextView> {
        val cellLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(bgColor)
            setPadding(16, 16, 16, 16)
            gravity = Gravity.CENTER
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                setMargins(4, 4, 4, 4)
            }
        }
        val tvTitle = TextView(this).apply {
            text = title
            textSize = 10f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#333333"))
            gravity = Gravity.CENTER
        }
        val tvValue = TextView(this).apply {
            text = initialValue
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#0F172A"))
            gravity = Gravity.CENTER
        }
        cellLayout.addView(tvTitle)
        cellLayout.addView(tvValue)
        return Pair(cellLayout, tvValue)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // 核心：初始化 ZKBrain SDK 跨平台蓝牙协议解析与扫描引擎
        ZKBrainManager.init(this)

        // Proactively request Bluetooth & Location permissions on launch
        val missingPerms = getRequiredBlePermissions().filter {
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missingPerms.isNotEmpty()) {
            blePermissionLauncher.launch(missingPerms.toTypedArray())
        }

        deviceAdapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, mutableListOf())

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#F1F5F9"))
        }

        // Top Navigation Bar
        val topBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setBackgroundColor(Color.parseColor("#1E293B"))
            setPadding(24, 16, 24, 16)
            gravity = Gravity.CENTER_VERTICAL
        }
        val tvTitle = TextView(this).apply {
            text = "ZKBrain Workstation"
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.WHITE)
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        val btnTopScan = Button(this).apply {
            text = "🔍 Search"
            textSize = 11f
            setTextColor(Color.WHITE)
            setBackgroundColor(Color.parseColor("#2563EB"))
            setOnClickListener { checkAndRequestBlePermissionsThenScan() }
        }
        topBar.addView(tvTitle)
        topBar.addView(btnTopScan)
        root.addView(topBar)

        // Tab Selector Row
        val tabRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setBackgroundColor(Color.WHITE)
            setPadding(16, 12, 16, 12)
        }
        val btnTabDashboard = Button(this).apply {
            text = "💻 Dashboard"
            textSize = 12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#2563EB"))
            setBackgroundColor(Color.parseColor("#E2E8F0"))
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        val btnTabDevice = Button(this).apply {
            text = "⚙️ Device Management"
            textSize = 12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#64748B"))
            setBackgroundColor(Color.WHITE)
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                setMargins(8, 0, 0, 0)
            }
        }
        tabRow.addView(btnTabDashboard)
        tabRow.addView(btnTabDevice)
        root.addView(tabRow)

        val scrollView = ScrollView(this)
        val container = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(24, 16, 24, 24)
        }
        scrollView.addView(container)
        root.addView(scrollView)

        setContentView(root)

        // ================= TAB 1: DASHBOARD (电脑看板) =================
        val dashboardLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }

        // Summary Card
        val summaryCard = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(20, 20, 20, 20)
        }
        val tvStatus = TextView(this).apply {
            text = "DISCONNECTED"
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#EF4444"))
        }
        val tvDeviceName = TextView(this).apply {
            text = "--"
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#0F172A"))
        }
        val tvMac = TextView(this).apply {
            text = "MAC: --"
            textSize = 11f
            setTextColor(Color.parseColor("#64748B"))
        }
        val tvRawRate = TextView(this).apply {
            text = "Rate: --"
            textSize = 11f
            setTextColor(Color.parseColor("#64748B"))
        }
        summaryCard.addView(tvStatus)
        summaryCard.addView(tvDeviceName)
        summaryCard.addView(tvMac)
        summaryCard.addView(tvRawRate)

        val quickBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, 16, 0, 0)
        }
        val btnQuickConnect = Button(this).apply {
            text = "Connect Device"
            textSize = 11f
            setTextColor(Color.WHITE)
            setBackgroundColor(Color.parseColor("#2563EB"))
            setOnClickListener {
                val isConn = ZKBrainManager.connState.value == ZKBrainConnectionState.CONNECTED ||
                             ZKBrainManager.connState.value == ZKBrainConnectionState.READY
                if (isConn) {
                    ZKBrainManager.disconnect()
                } else {
                    checkAndRequestBlePermissionsThenScan()
                }
            }
        }
        val btnQuick256 = Button(this).apply {
            text = "256Hz"
            textSize = 11f
            setOnClickListener { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "2")) }
        }
        val btnQuick512 = Button(this).apply {
            text = "512Hz"
            textSize = 11f
            setOnClickListener { ZKBrainManager.sendConfigCommand(mapOf("eeg_data_rate" to "1")) }
        }
        quickBar.addView(btnQuickConnect)
        quickBar.addView(btnQuick256)
        quickBar.addView(btnQuick512)
        summaryCard.addView(quickBar)
        dashboardLayout.addView(summaryCard)

        // Oscilloscope Card (512Hz Raw EEG 亮黄色 #FFD700)
        val oscCard = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(20, 20, 20, 20)
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                setMargins(0, 16, 0, 16)
            }
        }
        val tvOscTitle = TextView(this).apply {
            text = "Raw EEG Oscilloscope (FP1 - 512 Hz)"
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#334155"))
        }
        val oscView = OscilloscopeView(this).apply {
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 260)
        }
        oscCard.addView(tvOscTitle)
        oscCard.addView(oscView)
        dashboardLayout.addView(oscCard)

        // 4x3 DeviceShowTable 三色矩阵
        val bgPink = Color.parseColor("#FFE4E1")
        val bgCyan = Color.parseColor("#E0FFFF")
        val bgYellow = Color.parseColor("#F0E68C")

        val tableCard = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(16, 16, 16, 16)
        }
        val tvTableMac = TextView(this).apply {
            text = "Device MAC: --"
            textSize = 12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.WHITE)
            setBackgroundColor(Color.parseColor("#1E293B"))
            gravity = Gravity.CENTER
            setPadding(0, 10, 0, 10)
        }
        tableCard.addView(tvTableMac)

        val row1 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; weightSum = 3f }
        val (c00, tvSignal) = createTableCell("Signal (SQ)", "200", bgPink)
        val (c01, tvAttention) = createTableCell("Attention", "0", bgCyan)
        val (c02, tvMeditation) = createTableCell("Meditation", "0", bgYellow)
        row1.addView(c00); row1.addView(c01); row1.addView(c02)
        tableCard.addView(row1)

        val row2 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; weightSum = 3f }
        val (c10, tvDelta) = createTableCell("Delta (δ)", "0", bgPink)
        val (c11, tvTheta) = createTableCell("Theta (θ)", "0", bgCyan)
        val (c12, tvLowAlpha) = createTableCell("Low Alpha (α1)", "0", bgYellow)
        row2.addView(c10); row2.addView(c11); row2.addView(c12)
        tableCard.addView(row2)

        val row3 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; weightSum = 3f }
        val (c20, tvHighAlpha) = createTableCell("High Alpha (α2)", "0", bgPink)
        val (c21, tvLowBeta) = createTableCell("Low Beta (β1)", "0", bgCyan)
        val (c22, tvHighBeta) = createTableCell("High Beta (β2)", "0", bgYellow)
        row3.addView(c20); row3.addView(c21); row3.addView(c22)
        tableCard.addView(row3)

        val row4 = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; weightSum = 3f }
        val (c30, tvLowGamma) = createTableCell("Low Gamma (γ1)", "0", bgPink)
        val (c31, tvMidGamma) = createTableCell("Mid Gamma (γ2)", "0", bgCyan)
        val (c32, tvBattery) = createTableCell("Battery", "--", bgYellow)
        row4.addView(c30); row4.addView(c31); row4.addView(c32)
        tableCard.addView(row4)
        dashboardLayout.addView(tableCard)

        container.addView(dashboardLayout)

        // ================= TAB 2: DEVICE MANAGEMENT (设备管理) =================
        val deviceLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            visibility = View.GONE
        }
        val devStatusCard = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(20, 20, 20, 20)
        }
        val btnIgnition = Button(this).apply {
            text = "🚀 Ignition (0x15/17)"
            setBackgroundColor(Color.parseColor("#16A34A"))
            setTextColor(Color.WHITE)
            setOnClickListener {
                val dev = ZKBrainManager.connectedDevice.value
                if (dev != null) {
                    ZKBrainManager.writeCommand(dev.address, byteArrayOf(0x77, 0x01, 0x15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xE9.toByte()))
                    ZKBrainManager.writeCommand(dev.address, byteArrayOf(0x77, 0x01, 0x17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xE7.toByte()))
                }
            }
        }
        val btnMems = Button(this).apply {
            text = "Start MEMS (mems_on:1)"
            setOnClickListener { ZKBrainManager.sendConfigCommand(mapOf("mems_on" to "1")) }
        }
        devStatusCard.addView(btnIgnition)
        devStatusCard.addView(btnMems)
        deviceLayout.addView(devStatusCard)
        container.addView(deviceLayout)

        // Tab Switching Listener
        btnTabDashboard.setOnClickListener {
            btnTabDashboard.setBackgroundColor(Color.parseColor("#E2E8F0"))
            btnTabDashboard.setTextColor(Color.parseColor("#2563EB"))
            btnTabDevice.setBackgroundColor(Color.WHITE)
            btnTabDevice.setTextColor(Color.parseColor("#64748B"))
            dashboardLayout.visibility = View.VISIBLE
            deviceLayout.visibility = View.GONE
        }
        btnTabDevice.setOnClickListener {
            btnTabDevice.setBackgroundColor(Color.parseColor("#E2E8F0"))
            btnTabDevice.setTextColor(Color.parseColor("#2563EB"))
            btnTabDashboard.setBackgroundColor(Color.WHITE)
            btnTabDashboard.setTextColor(Color.parseColor("#64748B"))
            dashboardLayout.visibility = View.GONE
            deviceLayout.visibility = View.VISIBLE
        }

        // Real Telemetry Listeners
        lifecycleScope.launch {
            ZKBrainManager.connState.collectLatest { state ->
                val connected = state == ZKBrainConnectionState.CONNECTED || state == ZKBrainConnectionState.READY
                tvStatus.text = if (connected) "CONNECTED" else "DISCONNECTED"
                tvStatus.setTextColor(if (connected) Color.parseColor("#16A34A") else Color.parseColor("#EF4444"))
                btnQuickConnect.text = if (connected) "Disconnect" else "Connect Device"
                btnQuickConnect.setBackgroundColor(if (connected) Color.parseColor("#DC2626") else Color.parseColor("#2563EB"))
                if (!connected) {
                    tvDeviceName.text = "--"
                    tvMac.text = "MAC: --"
                    tvTableMac.text = "Device MAC: --"
                    tvBattery.text = "--"
                    tvRawRate.text = "--"
                }
            }
        }

        lifecycleScope.launch {
            ZKBrainManager.connectedDevice.collectLatest { dev ->
                if (dev != null) {
                    tvDeviceName.text = dev.name ?: "ZKBrain Headband"
                    tvMac.text = "MAC: ${dev.address}"
                    tvTableMac.text = "Device MAC: ${dev.address}"
                    tvRawRate.text = "512 Hz"
                }
            }
        }

        lifecycleScope.launch {
            ZKBrainManager.scannedDevices.collectLatest { list ->
                discoveredDevices.clear()
                discoveredDevices.addAll(list)
                deviceAdapter.clear()
                deviceAdapter.addAll(list.map { "${it.name ?: "Unnamed"} [${it.address}]" })
                deviceAdapter.notifyDataSetChanged()
            }
        }

        lifecycleScope.launch {
            ZKBrainManager.brainData.collectLatest { data ->
                tvSignal.text = "${data.signal}"
                tvAttention.text = "${data.attentionLevel}"
                tvMeditation.text = "${data.meditationDepth}"
                tvBattery.text = "${data.batteryCapacity}%"
                val bw = data.brainWaves
                tvDelta.text = "${bw.delta}"
                tvTheta.text = "${bw.theta}"
                tvLowAlpha.text = "${bw.lowAlpha}"
                tvHighAlpha.text = "${bw.highAlpha}"
                tvLowBeta.text = "${bw.lowBeta}"
                tvHighBeta.text = "${bw.highBeta}"
                tvLowGamma.text = "${bw.lowGamma}"
                tvMidGamma.text = "${bw.middleGamma}"
            }
        }

        lifecycleScope.launch {
            ZKBrainManager.rawdata.collectLatest { raw ->
                oscView.pushSample(raw.toFloat())
            }
        }
    }
}

/**
 * 512Hz Raw EEG Live Oscilloscope View (FP1 亮黄色 #FFD700)
 */
class OscilloscopeView(context: Context) : View(context) {
    private val buffer = FloatArray(256)
    private var writeIdx = 0
    private val wavePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.parseColor("#FFD700")
        strokeWidth = 3f
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        strokeJoin = Paint.Join.ROUND
    }
    private val gridPaint = Paint().apply {
        color = Color.parseColor("#22FFFFFF")
        strokeWidth = 1f
    }
    private val centerPaint = Paint().apply {
        color = Color.parseColor("#44FFFFFF")
        strokeWidth = 1.5f
    }
    private val wavePath = Path()

    fun pushSample(valUv: Float) {
        buffer[writeIdx] = valUv
        writeIdx = (writeIdx + 1) % buffer.size
        postInvalidate()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        canvas.drawColor(Color.parseColor("#090D16"))

        val w = width.toFloat()
        val h = height.toFloat()
        val centerY = h / 2f

        // Grid lines
        for (i in 0..12) {
            val x = w * (i / 12f)
            canvas.drawLine(x, 0f, x, h, gridPaint)
        }
        for (i in 0..4) {
            val y = h * (i / 4f)
            canvas.drawLine(0f, y, w, y, gridPaint)
        }

        // Centerline
        canvas.drawLine(0f, centerY, w, centerY, centerPaint)

        wavePath.reset()
        val stepX = w / (buffer.size - 1)
        val scaleY = (h * 0.42f) / 300f

        for (i in buffer.indices) {
            val actualIdx = (writeIdx + i) % buffer.size
            val x = i * stepX
            val y = centerY - (buffer[actualIdx] * scaleY)
            if (i == 0) wavePath.moveTo(x, y) else wavePath.lineTo(x, y)
        }
        canvas.drawPath(wavePath, wavePaint)
    }
}
