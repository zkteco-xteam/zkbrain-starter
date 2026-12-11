package com.zkteco.zkbrain.nativeapp

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.content.res.ColorStateList
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.OpenableColumns
import android.text.method.ScrollingMovementMethod
import android.view.View
import android.widget.ArrayAdapter
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainConnectionState
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.nativeapp.databinding.ActivityMainBinding
import com.zkteco.zkbrain.nativeapp.databinding.DialogDfuBinding
import com.zkteco.zkbrain.ota.OtaState
import com.zkteco.zkbrain.protocol.XmwProtocol
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import java.io.File

/**
 * ZKBrain 原生 Android 开发者模板 (Kotlin + XML ViewBinding)
 * UI 布局与交互对齐 Compose 模板：BLE 扫描连接、通道设置、协议控制台、4x3 频谱矩阵与 Nordic DFU OTA 弹窗
 */
class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    private val discoveredDevices = mutableListOf<ZKBrainDevice>()
    private lateinit var scanAdapter: ArrayAdapter<String>
    private var scanDialog: AlertDialog? = null

    private val dfuDeviceList = mutableListOf<ZKBrainDevice>()
    private lateinit var dfuAdapter: ArrayAdapter<String>
    private var dfuDialog: AlertDialog? = null
    private var dfuBinding: DialogDfuBinding? = null
    private var selectedDfuDevice: ZKBrainDevice? = null
    private var selectedFirmwarePath: String? = null
    private var selectedFirmwareName: String? = null
    private var lastBatteryLevel: Int = 0
    private var lastGravity: Triple<Float, Float, Float>? = null

    private val terminalLines = ArrayDeque<String>(50)

    private val blePermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { results ->
        if (results.values.all { it }) {
            startScanAndShowDialog()
        } else {
            Toast.makeText(this, t("蓝牙权限被拒绝，无法扫描设备", "Bluetooth permissions denied"), Toast.LENGTH_LONG).show()
        }
    }

    private val firmwarePickerLauncher = registerForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        if (uri != null) {
            copyFirmwareUriToCache(uri)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        ZKBrainManager.init(applicationContext)

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        scanAdapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, mutableListOf())
        dfuAdapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, mutableListOf())
        binding.tvTerminalLog.movementMethod = ScrollingMovementMethod()

        bindClickListeners()
        observeSdkFlows()
        applyLanguage()
    }

    override fun onResume() {
        super.onResume()
        applyLanguage()
    }

    private fun applyLanguage() {
        binding.btnLangToggle.text = NativeI18n.switchLabel
        binding.btnTopScan.text = t("搜索蓝牙", "BLE Scan")
        binding.btnTopDfu.text = t("固件升级", "DFU OTA")
        binding.btnTopCloud.text = t("云录制", "Cloud")
        binding.btnTopCharts.text = t("图表", "Charts")
        binding.tvLicenseBadge.text = t("授权正常", "License: Active")

        binding.tvChannelSettingsTitle.text = t("通道设置", "Channel Settings")
        binding.tvChartSettingsTitle.text = t("图表显示设置", "Chart Display Settings")
        chartToggleBoxes().forEach { (key, cb) ->
            val spec = ChartState.ALL_METRICS.firstOrNull { it.key == key }
            if (spec != null) {
                cb.text = t(spec.zhLabel, spec.enLabel)
            }
        }
        binding.tvNeuroSkyTitle.text = t("NeuroSky / MindWave 20字节控制台", "NeuroSky / MindWave 20-Byte Console")
        binding.tvNeuroSkySubtitle.text = t("适用于 MindWave / MW / TGAM (20 字节 XMW 二进制协议)", "For MindWave / MW / TGAM (20-Byte XMW Binary Protocol)")
        binding.btnIgnite.text = t("点火 (0x15/17)", "Ignite (0x15/17)")
        binding.btnStopStream.text = t("停止 (0x16/18)", "Stop (0x16/18)")
        binding.btnQueryVer.text = t("50Hz (0x1B)", "50Hz (0x1B)")
        binding.btnXmwAlgo.text = t("60Hz (0x1C)", "60Hz (0x1C)")

        binding.tvZktecoTitle.text = t("ZKBrain 自研设备控制台 (ZKTeco)", "ZKBrain Native Device Console (ZKTeco)")
        binding.tvZktecoSubtitle.text = t("适用于中控自研系列 (ASCII 控制协议)", "For ZKTeco Native Series (ASCII Control Protocol)")
        binding.tvEegSwitchLabel.text = t("脑电开关 (eeg_data_on)", "EEG Switch (eeg_data_on)")
        binding.btnEegOn.text = t("开启 (:1)", "On (:1)")
        binding.btnEegOff.text = t("关闭 (:0)", "Off (:0)")
        binding.btnEegQuery.text = t("查询 (:?)", "Query (:?)")

        binding.tvBandSwitchLabel.text = t("频段开关 (eeg_band_on)", "Band Switch (eeg_band_on)")
        binding.btnBandOn.text = t("开启 (:1)", "On (:1)")
        binding.btnBandOff.text = t("关闭 (:0)", "Off (:0)")
        binding.btnBandQuery.text = t("查询 (:?)", "Query (:?)")

        binding.tvSampleRateLabel.text = t("采样率 (eeg_data_rate)", "Sample Rate (eeg_data_rate)")
        binding.btnRateQuery.text = t("查询", "Query")

        binding.tvMemsSensorLabel.text = t("MEMS 传感器 (mems_on)", "MEMS Sensor (mems_on)")
        binding.btnMemsOn.text = t("开启 MEMS", "MEMS On")
        binding.btnMemsOff.text = t("关闭 MEMS", "MEMS Off")
        binding.btnMemsQuery.text = t("查询 MEMS", "MEMS ?")

        binding.tvMemsTypeLabel.text = t("MEMS 模式 (mems_type)", "MEMS Type (mems_type)")
        binding.btnMemsType0.text = t("模式 0", "Type 0")
        binding.btnMemsType1.text = t("模式 1", "Type 1")
        binding.btnMemsTypeQuery.text = t("查询模式", "Type ?")

        binding.etCustomCmd.hint = t("ASCII 指令 (例如 eeg_data_rate=256)", "ASCII Command (e.g. eeg_data_rate=256)")
        binding.btnSendCmd.text = t("发送", "Send")

        val g = lastGravity
        binding.tvMemsAttitude.text = if (g != null) {
            "${t("MEMS 加速度", "MEMS Acc")}: X=%.2f, Y=%.2f, Z=%.2f".format(g.first, g.second, g.third)
        } else {
            "${t("MEMS 加速度", "MEMS Acc")}: X=0.00, Y=0.00, Z=0.00"
        }

        if (terminalLines.isEmpty()) {
            binding.tvTerminalLog.text = t("[就绪] 等待连接蓝牙脑电设备...", "[Ready] Waiting for BLE device...")
        }

        binding.tvSpectrumTitle.text = t("频谱与脑电矩阵 (4x3)", "Spectrum & EEG Matrix (4x3)")
        binding.tvLabelAttention.text = t("专注度", "Attention")
        binding.tvLabelMeditation.text = t("放松度", "Meditation")
        binding.tvLabelSignal.text = t("信号质量", "Signal")
        binding.tvLabelRaw.text = t("电量/Raw", "Raw")

        updateConnectionUi(ZKBrainManager.connState.value, ZKBrainManager.connectedDevice.value)
        if (lastBatteryLevel in 1..100) {
            binding.tvBatteryBadge.text = "${t("电量", "Battery")}: ${lastBatteryLevel}%"
        }
        dfuBinding?.let { applyDfuDialogLanguage(it) }
    }

    private fun applyDfuDialogLanguage(b: DialogDfuBinding) {
        b.btnScanDfu.text = t("扫描 DFU", "Scan DFU")
        b.btnPickFirmware.text = t("选择固件", "Pick Firmware")
        b.btnStartDfu.text = t("开始升级", "Start OTA")
        b.btnAbortDfu.text = t("中止", "Abort")
        val fwDisplay = selectedFirmwareName ?: t("未选择文件 (.zip / .bin)", "No file selected (.zip / .bin)")
        b.tvFirmwareFile.text = "${t("固件", "Firmware")}: $fwDisplay"
        b.tvSelectedDfuDevice.text = if (selectedDfuDevice != null) {
            "${t("目标 DFU 设备", "Target DFU Device")}: ${selectedDfuDevice?.name} (${selectedDfuDevice?.address})"
        } else {
            "${t("目标 DFU 设备", "Target DFU Device")}: ${t("未选择", "None")}"
        }
        val p = ZKBrainManager.otaProgress.value
        b.tvDfuStatus.text = formatOtaStatus(p.state, p.percent, p.speed, p.error, p.message)
    }

    private fun formatOtaStatus(state: OtaState, percent: Int, speed: Float, error: String?, message: String): String =
        when (state) {
            OtaState.IDLE -> t("DFU: 空闲就绪", "DFU: Idle & Ready")
            OtaState.STARTING -> t("DFU: 正在进入引导模式...", "DFU: Entering bootloader...")
            OtaState.UPLOADING -> t(
                "DFU: 正在上传 ${percent}% (${String.format("%.1f", speed)} KB/s)",
                "DFU: Uploading ${percent}% (${String.format("%.1f", speed)} KB/s)"
            )
            OtaState.COMPLETED -> t("DFU: 固件升级完成！", "DFU: Upgrade Completed!")
            OtaState.ERROR -> t("DFU 错误: ${error ?: message}", "DFU Error: ${error ?: message}")
            else -> "DFU: ${state.name} (${percent}%)"
        }

    private fun bindClickListeners() {
        binding.btnLangToggle.setOnClickListener {
            NativeI18n.toggle()
            applyLanguage()
        }
        binding.btnTopScan.setOnClickListener { checkAndRequestBlePermissionsThenScan() }
        binding.btnTopDfu.setOnClickListener { showDfuDialog() }
        binding.btnTopCloud.setOnClickListener {
            startActivity(Intent(this, CloudRecordActivity::class.java))
        }
        binding.btnTopCharts.setOnClickListener {
            startActivity(Intent(this, ChartsActivity::class.java))
        }

        chartToggleBoxes().forEach { (key, cb) ->
            cb.isChecked = ChartState.toggles[key] ?: true
            cb.setOnCheckedChangeListener { _, isChecked ->
                ChartState.toggles[key] = isChecked
            }
        }

        binding.btnConnAction.setOnClickListener {
            val state = ZKBrainManager.connState.value
            if (state == ZKBrainConnectionState.READY || state == ZKBrainConnectionState.CONNECTED) {
                ZKBrainManager.disconnect()
            } else {
                checkAndRequestBlePermissionsThenScan()
            }
        }

        // NeuroSky / MindWave 20B 独立指令组 (必须通过 XmwProtocol.buildCommand 构造标准 20 字节帧)
        binding.btnIgnite.setOnClickListener {
            val dev = ZKBrainManager.connectedDevice.value ?: return@setOnClickListener toastNeedConnect()
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON))
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_ON))
            appendTerminal("[NeuroSky >>] Ignite 20B (0x15 + 0x17)")
        }
        binding.btnStopStream.setOnClickListener {
            val dev = ZKBrainManager.connectedDevice.value ?: return@setOnClickListener toastNeedConnect()
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_OFF))
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_OFF))
            appendTerminal("[NeuroSky >>] Stop 20B (0x16 + 0x18)")
        }
        binding.btnQueryVer.setOnClickListener {
            val dev = ZKBrainManager.connectedDevice.value ?: return@setOnClickListener toastNeedConnect()
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_50HZ))
            appendTerminal("[NeuroSky >>] 50Hz Notch 20B (0x1B)")
        }
        binding.btnXmwAlgo.setOnClickListener {
            val dev = ZKBrainManager.connectedDevice.value ?: return@setOnClickListener toastNeedConnect()
            ZKBrainManager.writeCommand(dev.address, XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_60HZ))
            appendTerminal("[NeuroSky >>] 60Hz Notch 20B (0x1C)")
        }

        // ZKTeco 自研 ASCII 独立指令组 (1:1 对齐 shared1 DeviceScreen)
        binding.btnNativeVer.setOnClickListener { sendZktecoConfig("version", "?") }
        binding.btnNativeEer.setOnClickListener { sendZktecoConfig("eer", "?") }

        binding.btnEegOn.setOnClickListener { sendZktecoConfig("eeg_data_on", "1") }
        binding.btnEegOff.setOnClickListener { sendZktecoConfig("eeg_data_on", "0") }
        binding.btnEegQuery.setOnClickListener { sendZktecoConfig("eeg_data_on", "?") }

        binding.btnBandOn.setOnClickListener { sendZktecoConfig("eeg_band_on", "1") }
        binding.btnBandOff.setOnClickListener { sendZktecoConfig("eeg_band_on", "0") }
        binding.btnBandQuery.setOnClickListener { sendZktecoConfig("eeg_band_on", "?") }

        binding.btnRate128.setOnClickListener { sendZktecoConfig("eeg_data_rate", "128") }
        binding.btnRate256.setOnClickListener { sendZktecoConfig("eeg_data_rate", "256") }
        binding.btnRate512.setOnClickListener { sendZktecoConfig("eeg_data_rate", "512") }
        binding.btnRateQuery.setOnClickListener { sendZktecoConfig("eeg_data_rate", "?") }

        binding.btnMemsOn.setOnClickListener { sendZktecoConfig("mems_on", "1") }
        binding.btnMemsOff.setOnClickListener { sendZktecoConfig("mems_on", "0") }
        binding.btnMemsQuery.setOnClickListener { sendZktecoConfig("mems_on", "?") }

        binding.btnMemsType0.setOnClickListener { sendZktecoConfig("mems_type", "0") }
        binding.btnMemsType1.setOnClickListener { sendZktecoConfig("mems_type", "1") }
        binding.btnMemsTypeQuery.setOnClickListener { sendZktecoConfig("mems_type", "?") }

        binding.btnSendCmd.setOnClickListener {
            val raw = binding.etCustomCmd.text?.toString()?.trim().orEmpty()
            if (raw.isEmpty()) return@setOnClickListener
            when {
                raw.contains(":") -> {
                    val parts = raw.split(":", limit = 2)
                    sendZktecoConfig(parts[0].trim(), parts[1].trim())
                }
                raw.contains("=") -> {
                    val parts = raw.split("=", limit = 2)
                    sendZktecoConfig(parts[0].trim(), parts[1].trim())
                }
                else -> {
                    val dev = ZKBrainManager.connectedDevice.value ?: return@setOnClickListener toastNeedConnect()
                    ZKBrainManager.writeCommand(dev.address, raw.toByteArray())
                    appendTerminal("[ZKTeco ASCII >>] $raw")
                }
            }
            binding.etCustomCmd.setText("")
        }
    }

    private fun observeSdkFlows() {
        lifecycleScope.launch {
            ZKBrainManager.connState.collectLatest { state -> updateConnectionUi(state, ZKBrainManager.connectedDevice.value) }
        }
        lifecycleScope.launch {
            ZKBrainManager.connectedDevice.collectLatest { dev -> updateConnectionUi(ZKBrainManager.connState.value, dev) }
        }
        lifecycleScope.launch {
            ZKBrainManager.scannedDevices.collectLatest { devices ->
                discoveredDevices.clear()
                discoveredDevices.addAll(devices)
                scanAdapter.clear()
                scanAdapter.addAll(devices.map { d ->
                    val sn = d.rawSn.ifBlank { d.sn }.ifBlank { "No SN" }
                    "${d.name.ifBlank { "Unknown" }} (${d.address})\nSN: $sn | RSSI: ${d.rssi}"
                })
                scanAdapter.notifyDataSetChanged()
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.brainData.collectLatest { eeg ->
                ChartState.pushEeg(eeg)
                renderSpectrum(eeg)
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.rawdata.collect { raw ->
                ChartState.pushRaw(raw)
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.gravityData.collectLatest { g ->
                lastGravity = Triple(g.x, g.y, g.z)
                binding.tvMemsAttitude.text = "${t("MEMS 加速度", "MEMS Acc")}: X=%.2f, Y=%.2f, Z=%.2f".format(g.x, g.y, g.z)
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.commandResponse.collectLatest { resp -> appendTerminal("[RX <<] $resp") }
        }
        lifecycleScope.launch {
            ZKBrainManager.dfuDevices.collectLatest { list ->
                dfuDeviceList.clear()
                dfuDeviceList.addAll(list)
                dfuAdapter.clear()
                dfuAdapter.addAll(list.map { d ->
                    "${d.name.ifBlank { "DFU Target" }} (${d.address}) | RSSI: ${d.rssi}"
                })
                dfuAdapter.notifyDataSetChanged()
            }
        }
        lifecycleScope.launch {
            ZKBrainManager.otaProgress.collectLatest { p ->
                val b = dfuBinding ?: return@collectLatest
                b.progressDfu.progress = p.percent.coerceIn(0, 100)
                b.tvDfuStatus.text = formatOtaStatus(p.state, p.percent, p.speed, p.error, p.message)
            }
        }
    }

    private fun updateConnectionUi(state: ZKBrainConnectionState, dev: ZKBrainDevice?) {
        val isReadyOrConn = state == ZKBrainConnectionState.READY || state == ZKBrainConnectionState.CONNECTED
        val (bgHex, strokeHex, dotHex, textHex, label) = when (state) {
            ZKBrainConnectionState.READY -> listOf("#F1F8E9", "#C8E6C9", "#4CAF50", "#2E7D32", t("已连接 (就绪)", "Connected (Ready)"))
            ZKBrainConnectionState.CONNECTING -> listOf("#FFF8E1", "#FFE082", "#FF9800", "#E65100", t("正在连接...", "Connecting..."))
            ZKBrainConnectionState.DISCOVERING_SERVICES -> listOf("#FFF8E1", "#FFE082", "#FF9800", "#E65100", t("发现服务中...", "Discovering Services..."))
            ZKBrainConnectionState.CONNECTED -> listOf("#FFF8E1", "#FFE082", "#FF9800", "#E65100", t("物理已连接", "Physically Connected"))
            ZKBrainConnectionState.DISCONNECTED -> listOf("#F5F5F5", "#E0E0E0", "#9E9E9E", "#616161", t("未连接", "Disconnected"))
            else -> listOf("#FFEBEE", "#FFCDD2", "#F44336", "#C62828", t("状态异常 (${state.name})", "Abnormal (${state.name})"))
        }
        binding.cardConnection.setCardBackgroundColor(Color.parseColor(bgHex))
        binding.cardConnection.strokeColor = Color.parseColor(strokeHex)
        binding.viewStatusDot.backgroundTintList = ColorStateList.valueOf(Color.parseColor(dotHex))
        binding.tvConnState.setTextColor(Color.parseColor(textHex))
        binding.tvConnState.text = label

        if (isReadyOrConn) {
            binding.btnConnAction.text = t("断开连接", "Disconnect")
            binding.btnConnAction.backgroundTintList = ColorStateList.valueOf(Color.parseColor("#D32F2F"))
        } else {
            binding.btnConnAction.text = t("扫描连接", "Scan & Connect")
            binding.btnConnAction.backgroundTintList = ColorStateList.valueOf(Color.parseColor("#1E88E5"))
        }

        if (isReadyOrConn && dev != null) {
            binding.layoutDeviceInfo.visibility = View.VISIBLE
            binding.tvDeviceName.text = dev.name.ifBlank { "ZKBrain" }
            val sn = dev.rawSn.ifBlank { dev.sn }.ifBlank { "--" }
            val fw = dev.deviceVersion.ifBlank { "--" }
            binding.tvDeviceDetails.text = "SN: $sn | MAC: ${dev.address} | ${t("固件", "FW")}: $fw"
        } else {
            binding.layoutDeviceInfo.visibility = View.GONE
            lastBatteryLevel = 0
            binding.tvBatteryBadge.text = "${t("电量", "Battery")}: --"
        }
    }

    private fun renderSpectrum(eeg: MultiBrainEeg) {
        if (eeg.batteryCapacity in 1..100) {
            lastBatteryLevel = eeg.batteryCapacity
            binding.tvBatteryBadge.text = "${t("电量", "Battery")}: ${eeg.batteryCapacity}%"
        }
        val waves = eeg.brainWaves
        binding.tvAttention.text = eeg.attentionLevel.toString()
        binding.tvMeditation.text = eeg.meditationDepth.toString()
        binding.tvSignal.text = eeg.signal.toString()
        binding.tvRaw.text = if (eeg.batteryCapacity > 0) "${eeg.batteryCapacity}%" else "--"
        binding.tvDelta.text = (waves?.delta ?: 0).toString()
        binding.tvTheta.text = (waves?.theta ?: 0).toString()
        binding.tvLowAlpha.text = (waves?.lowAlpha ?: 0).toString()
        binding.tvHighAlpha.text = (waves?.highAlpha ?: 0).toString()
        binding.tvLowBeta.text = (waves?.lowBeta ?: 0).toString()
        binding.tvHighBeta.text = (waves?.highBeta ?: 0).toString()
        binding.tvLowGamma.text = (waves?.lowGamma ?: 0).toString()
        binding.tvMidGamma.text = (waves?.middleGamma ?: 0).toString()
    }

    private fun appendTerminal(msg: String) {
        if (terminalLines.size >= 50) terminalLines.removeLast()
        terminalLines.addFirst(msg)
        binding.tvTerminalLog.text = terminalLines.joinToString("\n")
    }

    private fun getRequiredBlePermissions(): Array<String> =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            arrayOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
        } else {
            arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION)
        }

    private fun checkAndRequestBlePermissionsThenScan() {
        val missing = getRequiredBlePermissions().filter {
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (missing.isEmpty()) {
            startScanAndShowDialog()
        } else {
            blePermissionLauncher.launch(missing.toTypedArray())
        }
    }

    private fun startScanAndShowDialog() {
        ZKBrainManager.startScan(timeoutMillis = 10000L)
        if (scanDialog?.isShowing == true) return
        scanDialog = AlertDialog.Builder(this)
            .setTitle(t("附近脑电设备", "Nearby BCI Devices"))
            .setAdapter(scanAdapter) { _, which ->
                if (which in discoveredDevices.indices) {
                    val dev = discoveredDevices[which]
                    ZKBrainManager.stopScan()
                    ZKBrainManager.connect(dev)
                    appendTerminal("[BLE] Connecting to ${dev.name} (${dev.address})...")
                }
            }
            .setNegativeButton(t("取消", "Cancel")) { d, _ ->
                ZKBrainManager.stopScan()
                d.dismiss()
            }
            .create()
        scanDialog?.show()
    }

    private fun showDfuDialog() {
        val b = DialogDfuBinding.inflate(layoutInflater)
        dfuBinding = b
        applyDfuDialogLanguage(b)
        b.lvDfuDevices.adapter = dfuAdapter
        b.lvDfuDevices.setOnItemClickListener { _, _, position, _ ->
            if (position in dfuDeviceList.indices) {
                selectedDfuDevice = dfuDeviceList[position]
                b.tvSelectedDfuDevice.text = "${t("目标 DFU 设备", "Target DFU Device")}: ${selectedDfuDevice?.name} (${selectedDfuDevice?.address})"
            }
        }
        b.btnScanDfu.setOnClickListener {
            val missing = getRequiredBlePermissions().filter {
                ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
            }
            if (missing.isNotEmpty()) {
                blePermissionLauncher.launch(missing.toTypedArray())
                Toast.makeText(this, t("请先授予蓝牙权限", "Please grant Bluetooth permissions first"), Toast.LENGTH_SHORT).show()
                return@setOnClickListener
            }
            val targetSn = ZKBrainManager.connectedDevice.value?.rawSn?.takeIf { it.isNotBlank() }
            ZKBrainManager.startScanDfu(timeoutMillis = 15000L, targetSn = targetSn)
            appendTerminal("[DFU] Scanning DFU targets...")
        }
        b.btnPickFirmware.setOnClickListener {
            firmwarePickerLauncher.launch(arrayOf("application/zip", "application/octet-stream", "*/*"))
        }
        b.btnStartDfu.setOnClickListener {
            val target = selectedDfuDevice
            val fwPath = selectedFirmwarePath
            if (target == null) {
                Toast.makeText(this, t("请先选择目标 DFU 设备", "Please select a target DFU device"), Toast.LENGTH_SHORT).show()
            } else if (fwPath.isNullOrBlank()) {
                Toast.makeText(this, t("请先选择固件文件 (.zip / .bin)", "Please select a firmware file (.zip / .bin)"), Toast.LENGTH_SHORT).show()
            } else {
                ZKBrainManager.stopScanDfu()
                ZKBrainManager.startOtaUpgrade(
                    macAddress = target.address,
                    filePath = fwPath,
                    targetSn = target.targetOtaSn.takeIf { it.isNotBlank() }
                )
                appendTerminal("[DFU] Starting OTA -> ${target.address}, file=${selectedFirmwareName ?: ""}")
            }
        }
        b.btnAbortDfu.setOnClickListener {
            ZKBrainManager.abortOta()
            appendTerminal("[DFU] Aborted")
        }

        dfuDialog = AlertDialog.Builder(this)
            .setTitle(t("Nordic 安全 DFU 固件升级", "Nordic Secure DFU OTA"))
            .setView(b.root)
            .setNegativeButton(t("关闭", "Close")) { d, _ ->
                ZKBrainManager.stopScanDfu()
                d.dismiss()
            }
            .setOnDismissListener {
                ZKBrainManager.stopScanDfu()
                dfuBinding = null
            }
            .create()
        dfuDialog?.show()
    }

    private fun copyFirmwareUriToCache(uri: Uri) {
        try {
            var displayName = "firmware.zip"
            contentResolver.query(uri, null, null, null, null)?.use { cursor ->
                val idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                if (cursor.moveToFirst() && idx >= 0) {
                    displayName = cursor.getString(idx) ?: displayName
                }
            }
            val destFile = File(cacheDir, "dfu_$displayName")
            contentResolver.openInputStream(uri)?.use { input ->
                destFile.outputStream().use { output -> input.copyTo(output) }
            }
            selectedFirmwarePath = destFile.absolutePath
            selectedFirmwareName = displayName
            dfuBinding?.tvFirmwareFile?.text = "${t("固件", "Firmware")}: $displayName"
        } catch (e: Exception) {
            Toast.makeText(this, t("读取固件失败: ${e.message}", "Failed to read firmware: ${e.message}"), Toast.LENGTH_SHORT).show()
        }
    }

    private fun sendZktecoConfig(key: String, value: String) {
        ZKBrainManager.sendConfigCommand(mapOf(key to value))
        appendTerminal("[ZKTeco KV >>] $key:$value")
    }

    private fun chartToggleBoxes() = listOf(
        "Raw EEG" to binding.cbChartRaw,
        "Signal Quality" to binding.cbChartSignal,
        "Attention" to binding.cbChartAttention,
        "Meditation" to binding.cbChartMeditation,
        "Delta" to binding.cbChartDelta,
        "Theta" to binding.cbChartTheta,
        "Low Alpha" to binding.cbChartLowAlpha,
        "High Alpha" to binding.cbChartHighAlpha,
        "Low Beta" to binding.cbChartLowBeta,
        "High Beta" to binding.cbChartHighBeta,
        "Low Gamma" to binding.cbChartLowGamma,
        "Middle Gamma" to binding.cbChartMidGamma
    )

    private fun toastNeedConnect() {
        Toast.makeText(this, t("请先连接脑电设备", "Please connect a BCI device first"), Toast.LENGTH_SHORT).show()
    }

    override fun onDestroy() {
        super.onDestroy()
        ZKBrainManager.stopScan()
        ZKBrainManager.stopScanDfu()
        ZKBrainManager.disconnect()
    }
}
