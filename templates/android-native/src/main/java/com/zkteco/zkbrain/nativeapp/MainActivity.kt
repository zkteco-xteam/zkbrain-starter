package com.zkteco.zkbrain.nativeapp

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.Typeface
import android.os.Build
import android.os.Bundle
import android.view.Gravity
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
 * 🌟 纯原生 Android 开发者极速样板 (纯 Kotlin + LifecycleScope)
 * 包含：动态蓝牙权限申请、8 频段频谱、专注/放松度、512Hz 原始波与 MEMS/硬件指令下发
 * 以及 1:1 三色 4x3 DeviceShowTable 矩阵看板与安全设备选择弹窗
 * 技术支持：熵基科技脑机事业部 (ZKTeco Brain-Computer Interface Division)
 */
class MainActivity : AppCompatActivity() {

    private val discoveredDevices = mutableListOf<ZKBrainDevice>()
    private lateinit var deviceAdapter: ArrayAdapter<String>
    private var scanDialog: AlertDialog? = null

    // 🌟 运行时动态蓝牙权限申请器 (兼容 Android 12+ 及 Android 6~11)
    private val blePermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { results ->
        val allGranted = results.values.all { it }
        if (allGranted) {
            Toast.makeText(this, "Bluetooth permissions granted, scanning for BCI devices...", Toast.LENGTH_SHORT).show()
            startScanAndShowDialog()
        } else {
            Toast.makeText(this, "Bluetooth permission denied. Please enable in App Settings.", Toast.LENGTH_LONG).show()
        }
    }

    private fun getRequiredBlePermissions(): Array<String> {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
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
            textSize = 11f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#333333"))
            gravity = Gravity.CENTER
        }
        val tvValue = TextView(this).apply {
            text = initialValue
            textSize = 14f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.parseColor("#111111"))
            gravity = Gravity.CENTER
        }
        cellLayout.addView(tvTitle)
        cellLayout.addView(tvValue)
        return Pair(cellLayout, tvValue)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        deviceAdapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, mutableListOf())

        val scrollView = ScrollView(this)
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(32, 32, 32, 32)
        }
        scrollView.addView(layout)

        // 1. 状态与连接卡片
        val tvStatus = TextView(this).apply {
            text = "链路状态: 未连接"
            textSize = 17f
        }
        val btnScan = Button(this).apply {
            text = "⚡ 扫描并选择脑电设备"
        }

        // 2. 🌟 1:1 三色 4x3 DeviceShowTable 矩阵 (粉色/青色/黄色 对齐 Compose 规范)
        val bgPink = Color.parseColor("#FFE4E1")    // #FFE4E1 (Pink)
        val bgCyan = Color.parseColor("#E0FFFF")    // #E0FFFF (Cyan)
        val bgYellow = Color.parseColor("#F0E68C")  // #F0E68C (Yellow)

        val tableContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(16, 16, 16, 16)
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply {
                setMargins(0, 16, 0, 16)
            }
        }

        val tvDeviceMac = TextView(this).apply {
            text = "Device MAC: --:--:--:--:--:--  |  SN: --"
            textSize = 14f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.BLACK)
            gravity = Gravity.CENTER
            setPadding(0, 8, 0, 12)
        }
        tableContainer.addView(tvDeviceMac)

        // Row 1: Signal (SQ) [Pink] | Attention [Cyan] | Meditation [Yellow]
        val row1 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            weightSum = 3f
        }
        val (c00, tvCellSignal) = createTableCell("Signal (SQ)", "200", bgPink)
        val (c01, tvCellAttention) = createTableCell("Attention", "0", bgCyan)
        val (c02, tvCellMeditation) = createTableCell("Meditation", "0", bgYellow)
        row1.addView(c00)
        row1.addView(c01)
        row1.addView(c02)
        tableContainer.addView(row1)

        // Row 2: Delta (δ) [Pink] | Theta (θ) [Cyan] | Low Alpha (α1) [Yellow]
        val row2 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            weightSum = 3f
        }
        val (c10, tvCellDelta) = createTableCell("Delta (δ)", "0", bgPink)
        val (c11, tvCellTheta) = createTableCell("Theta (θ)", "0", bgCyan)
        val (c12, tvCellLowAlpha) = createTableCell("Low Alpha (α1)", "0", bgYellow)
        row2.addView(c10)
        row2.addView(c11)
        row2.addView(c12)
        tableContainer.addView(row2)

        // Row 3: Low Beta (β1) [Pink] | High Beta (β2) [Cyan] | Low Gamma (γ1) [Yellow]
        val row3 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            weightSum = 3f
        }
        val (c20, tvCellLowBeta) = createTableCell("Low Beta (β1)", "0", bgPink)
        val (c21, tvCellHighBeta) = createTableCell("High Beta (β2)", "0", bgCyan)
        val (c22, tvCellLowGamma) = createTableCell("Low Gamma (γ1)", "0", bgYellow)
        row3.addView(c20)
        row3.addView(c21)
        row3.addView(c22)
        tableContainer.addView(row3)

        // Row 4: Mid Gamma (γ2) [Pink] | Battery [Cyan] | Raw Rate [Yellow]
        val row4 = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            weightSum = 3f
        }
        val (c30, tvCellMidGamma) = createTableCell("Mid Gamma (γ2)", "0", bgPink)
        val (c31, tvCellBattery) = createTableCell("Battery", "0%", bgCyan)
        val (c32, tvCellRawRate) = createTableCell("Raw Rate", "512 Hz", bgYellow)
        row4.addView(c30)
        row4.addView(c31)
        row4.addView(c32)
        tableContainer.addView(row4)

        // 3. 专注与放松核心进度条与图表展示
        val tvAttention = TextView(this).apply { text = "实时专注度 (Attention): 0 / 100" }
        val pbAttention = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply { max = 100 }
        val tvMeditation = TextView(this).apply { text = "实时放松度 (Meditation): 0 / 100" }
        val pbMeditation = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply { max = 100 }

        // 4. 脑波 8 频段绝对功率
        val tvBandsTitle = TextView(this).apply {
            text = "\n📊 脑波 8 频段能量分布 (EEG Power Spectrum):"
            textSize = 15f
        }
        val tvBands = TextView(this).apply {
            text = "Delta: 0 | Theta: 0 | LowAlpha: 0 | HighAlpha: 0\nLowBeta: 0 | HighBeta: 0 | LowGamma: 0 | MidGamma: 0"
            textSize = 13f
        }

        // 5. 🌟 MEMS 传感器与硬件指令交互区 (命令发送模板)
        val tvCmdTitle = TextView(this).apply {
            text = "\n🛠️ MEMS 传感器与硬件指令交互控制台:"
            textSize = 15f
        }
        val btnMemsStream = Button(this).apply {
            text = "📡 开启 MEMS 惯导/姿态流 (mems_on:1)"
        }
        val btnIgnite = Button(this).apply {
            text = "🔥 下发标准 20 字节点火包 (0x15 Raw + 0x17 Band)"
        }
        val etCustomCmd = EditText(this).apply {
            hint = "输入自定义键值对或 ASCII 指令 (如 eeg_data_rate:512)"
        }
        val btnSendCustom = Button(this).apply {
            text = "📤 发送自定义指令"
        }
        val tvCmdLog = TextView(this).apply {
            text = "指令回包监控: 暂无数据"
            textSize = 12f
        }

        // 组装视图
        layout.addView(tvStatus)
        layout.addView(btnScan)
        layout.addView(tableContainer)
        layout.addView(tvAttention)
        layout.addView(pbAttention)
        layout.addView(tvMeditation)
        layout.addView(pbMeditation)
        layout.addView(tvBandsTitle)
        layout.addView(tvBands)
        layout.addView(tvCmdTitle)
        layout.addView(btnMemsStream)
        layout.addView(btnIgnite)
        layout.addView(etCustomCmd)
        layout.addView(btnSendCustom)
        layout.addView(tvCmdLog)
        setContentView(scrollView)

        // ==========================================
        // 业务逻辑与协程处理
        // ==========================================

        // 1. 扫描与连接交互 (用户通过弹窗列表自主确认设备，杜绝盲连反模式)
        btnScan.setOnClickListener {
            checkAndRequestBlePermissionsThenScan()
        }

        // 监听扫描设备流，实时更新选择列表弹窗
        lifecycleScope.launch {
            ZKBrainManager.scannedDevices.collectLatest { devices ->
                discoveredDevices.clear()
                discoveredDevices.addAll(devices)
                deviceAdapter.clear()
                for (dev in devices) {
                    val modelStr = if (dev.displayModel.isNotEmpty()) " (Model: ${dev.displayModel})" else ""
                    val snStr = if (dev.sn.isNotEmpty()) "  SN:${dev.sn}" else ""
                    deviceAdapter.add("${dev.name.ifEmpty { "Unknown" }} [${dev.address}]$modelStr\nRSSI: ${dev.rssi} dBm$snStr")
                }
                deviceAdapter.notifyDataSetChanged()
            }
        }

        // 2. 连接状态机监听 (移除 CONNECTED 阶段的伪点火，对齐 READY 规范)
        lifecycleScope.launch {
            ZKBrainManager.connState.collectLatest { state ->
                val dev = ZKBrainManager.connectedDevice.value
                val modelStr = if (dev != null && dev.displayModel.isNotEmpty()) " | Model: ${dev.displayModel}" else ""
                tvStatus.text = "链路状态: ${state.name} ${dev?.name ?: ""}$modelStr"

                if (state == ZKBrainConnectionState.READY) {
                    tvCmdLog.append("\n[GATT] 脑电数据通信通道已就绪 (READY)。SDK底层已自动执行点火与配置。")
                }
            }
        }

        // 3. 监听已连接设备更新 MAC 与 SN 地址
        lifecycleScope.launch {
            ZKBrainManager.connectedDevice.collectLatest { dev ->
                val addr = dev?.address ?: "--:--:--:--:--:--"
                val sn = dev?.sn?.ifEmpty { "--" } ?: "--"
                tvDeviceMac.text = "MAC: $addr  |  SN: $sn"
            }
        }

        // 4. 监听 1Hz 专注度、放松度与 8 频段数据，驱动 1:1 三色 4x3 DeviceShowTable 刷新
        lifecycleScope.launch {
            ZKBrainManager.brainData.collectLatest { eeg ->
                tvAttention.text = "实时专注度 (Attention): ${eeg.attentionLevel} / 100"
                pbAttention.progress = eeg.attentionLevel

                tvMeditation.text = "实时放松度 (Meditation): ${eeg.meditationDepth} / 100"
                pbMeditation.progress = eeg.meditationDepth

                val bw = eeg.brainWaves
                tvBands.text = "Delta: ${bw.delta} | Theta: ${bw.theta} | LowAlpha: ${bw.lowAlpha} | HighAlpha: ${bw.highAlpha}\n" +
                        "LowBeta: ${bw.lowBeta} | HighBeta: ${bw.highBeta} | LowGamma: ${bw.lowGamma} | MidGamma: ${bw.middleGamma}"

                // 4x3 矩阵指标刷新
                tvCellSignal.text = "${eeg.signal}"
                tvCellAttention.text = "${eeg.attentionLevel}"
                tvCellMeditation.text = "${eeg.meditationDepth}"

                tvCellDelta.text = "${bw.delta}"
                tvCellTheta.text = "${bw.theta}"
                tvCellLowAlpha.text = "${bw.lowAlpha}"

                tvCellLowBeta.text = "${bw.lowBeta}"
                tvCellHighBeta.text = "${bw.highBeta}"
                tvCellLowGamma.text = "${bw.lowGamma}"

                tvCellMidGamma.text = "${bw.middleGamma}"
                tvCellBattery.text = "${eeg.batteryCapacity}%"
                tvCellRawRate.text = "512 Hz"
            }
        }

        // 5. 🌟 硬件指令下发逻辑 / Hardware command dispatching
        fun sendDeviceCommand(bytes: ByteArray, desc: String) {
            val dev = ZKBrainManager.connectedDevice.value
            if (dev == null) {
                Toast.makeText(this, "Device not connected. Please connect first.", Toast.LENGTH_SHORT).show()
                return
            }
            ZKBrainManager.writeCommand(dev.address, bytes)
            Toast.makeText(this, "Command dispatched: $desc", Toast.LENGTH_SHORT).show()
            tvCmdLog.text = "[TX >>] $desc\n${tvCmdLog.text}"
        }

        fun sendConfig(key: String, value: String) {
            // sendConfigCommand with 2s deduplication
            ZKBrainManager.sendConfigCommand(mapOf(key to value))
            Toast.makeText(this, "Config sent: $key:$value", Toast.LENGTH_SHORT).show()
            tvCmdLog.text = "[TX >> sendConfig] $key:$value\n${tvCmdLog.text}"
        }

        btnMemsStream.setOnClickListener {
            // 1. ZKTeco 开启 MEMS 惯导流 (mems_on:1)
            sendConfig("mems_on", "1")
        }

        btnIgnite.setOnClickListener {
            // 2. Sky (NeuroSky) 标准 20 字节点火包 (0x15 Raw + 0x17 Band)，确保在 READY 阶段使用标准 20 字节规范
            val state = ZKBrainManager.connState.value
            if (state != ZKBrainConnectionState.READY) {
                Toast.makeText(this, "设备未就绪 (当前状态: ${state.name})，请在 READY 状态后下发点火", Toast.LENGTH_SHORT).show()
                return@setOnClickListener
            }
            val rawIgnition = byteArrayOf(
                0x77.toByte(), 0x01.toByte(), 0x15.toByte(), 0x00, 0x00, 0x00, 0x00, 0x00,
                0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xe9.toByte()
            )
            val bandIgnition = byteArrayOf(
                0x77.toByte(), 0x01.toByte(), 0x17.toByte(), 0x00, 0x00, 0x00, 0x00, 0x00,
                0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xe7.toByte()
            )
            sendDeviceCommand(rawIgnition, "标准 20 字节点火包 1/2 (0x15 Raw On)")
            sendDeviceCommand(bandIgnition, "标准 20 字节点火包 2/2 (0x17 Band On)")
        }

        btnSendCustom.setOnClickListener {
            val input = etCustomCmd.text.toString().trim()
            if (input.isNotEmpty()) {
                if (input.contains(":")) {
                    val parts = input.split(":", limit = 2)
                    sendConfig(parts[0].trim(), parts[1].trim())
                } else {
                    sendDeviceCommand("$input\n".toByteArray(Charsets.UTF_8), input)
                }
            }
        }

        // 6. 监听设备指令回包与响应
        lifecycleScope.launch {
            ZKBrainManager.commandResponse.collectLatest { resp ->
                tvCmdLog.text = "[RX << 硬件回包] $resp\n${tvCmdLog.text}"
            }
        }
    }
}

// 🌟 便捷兼容扩展：支持开发者使用简写 .attention / .meditation 及安全访问展示型号
val MultiBrainEeg.attention: Int get() = attentionLevel
val MultiBrainEeg.meditation: Int get() = meditationDepth
val ZKBrainDevice.displayModel: String get() = deviceVersion.ifEmpty { "NRF52832" }
