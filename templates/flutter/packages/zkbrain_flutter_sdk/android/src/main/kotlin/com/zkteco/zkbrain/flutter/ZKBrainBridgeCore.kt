package com.zkteco.zkbrain.flutter

import android.content.Context
import android.os.Handler
import android.os.Looper
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.api.DeviceRequest
import com.zkteco.zkbrain.config.ZKBrainConfig
import com.zkteco.zkbrain.record.BaselineOptions
import com.zkteco.zkbrain.record.CloudRecordStartParams
import com.zkteco.zkbrain.record.EventOptions
import com.zkteco.zkbrain.record.TaskOptions
import com.zkteco.zkbrain.record.ZKBrainCloudRecordManager
import com.zkteco.zkbrain.record.ZKBrainRecordManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

/**
 * 纯 Android Kotlin SDK 桥接引擎：不依赖 Flutter 编译期类，可以直接经 Android Gradle 独立编译验证，
 * 对上层 [ZkbrainFlutterSdkPlugin] 暴露事件监听器并维护 33ms 批处理环形缓冲。
 */
class ZKBrainBridgeCore(private val appContext: Context) {

    interface BridgeListener {
        fun onStateEvent(event: Map<String, Any?>)
        fun onBrainEvent(event: Map<String, Any?>)
        fun onRawBatchEvent(samples: IntArray)
        fun onMemsEvent(event: Map<String, Any?>)
        fun onOtaEvent(event: Map<String, Any?>)
    }

    private val mainHandler = Handler(Looper.getMainLooper())
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private val rawLock = Any()
    private val rawQueue = ArrayList<Int>(64)

    @Volatile
    private var listener: BridgeListener? = null
    private var collectorJob: Job? = null

    fun setListener(target: BridgeListener?) {
        listener = target
    }

    fun dispose() {
        collectorJob?.cancel()
        collectorJob = null
        listener = null
    }

    fun initSdk(enableDebugLog: Boolean = true) {
        ZKBrainManager.init(
            appContext,
            ZKBrainConfig(
                whiteListPrefixes = listOf(
                    "ZKBrain", "XMind", "XFocus", "XSleep", "BrainLink",
                    "MindWave", "xpain", "MW", "TGAM", "XM", "XF"
                ),
                watchPrefixes = listOf("QT", "XJ", "XL"),
                enableDebugLog = enableDebugLog,
                enableClassicScan = true
            )
        )
        // 必须在 ZKBrainManager.init() 之后重新挂载收集器，确保订阅到真实的 _scanner/_connection/_otaManager Flow（而非 init 前的 _dummy Flow）
        collectorJob?.cancel()
        collectorJob = null
        if (listener != null) {
            startCollectors()
        }
        emitState(mapOf(
            "event" to "connState",
            "state" to ZKBrainManager.connState.value.name,
            "scanState" to ZKBrainManager.scanState.value.name
        ))
    }

    private fun startCollectors() {
        collectorJob = scope.launch {
            launch {
                ZKBrainManager.connState.collect { st ->
                    emitState(mapOf(
                        "event" to "connState",
                        "state" to st.name,
                        "device" to ZKBrainManager.connectedDevice.value?.let(ZKBrainBridgeSerializer::deviceToMap)
                    ))
                }
            }
            launch {
                ZKBrainManager.scanState.collect { sc ->
                    emitState(mapOf("event" to "scanState", "state" to sc.name))
                }
            }
            launch {
                ZKBrainManager.scannedDevices.collect { list ->
                    emitState(mapOf(
                        "event" to "scannedDevices",
                        "devices" to list.map(ZKBrainBridgeSerializer::deviceToMap)
                    ))
                }
            }
            launch {
                ZKBrainManager.connectedDevice.collect { dev ->
                    emitState(mapOf(
                        "event" to "connectedDevice",
                        "device" to dev?.let(ZKBrainBridgeSerializer::deviceToMap)
                    ))
                }
            }
            launch {
                ZKBrainManager.disconnectedEvent.collect { ev ->
                    emitState(mapOf("event" to "disconnected") + ZKBrainBridgeSerializer.disconnectToMap(ev))
                }
            }
            launch {
                ZKBrainManager.commandResponse.collect { msg ->
                    emitState(mapOf("event" to "commandResponse", "text" to msg))
                }
            }
            launch {
                ZKBrainManager.hardwareError.collect { err ->
                    emitState(mapOf("event" to "hardwareError") + ZKBrainBridgeSerializer.hardwareErrorToMap(err))
                }
            }
            launch {
                ZKBrainManager.brainData.collect { data ->
                    val map = ZKBrainBridgeSerializer.brainDataToMap(data)
                    mainHandler.post { listener?.onBrainEvent(map) }
                }
            }
            launch {
                ZKBrainManager.rawdata.collect { sample ->
                    synchronized(rawLock) {
                        if (rawQueue.size >= 512) rawQueue.removeAt(0)
                        rawQueue.add(sample)
                    }
                }
            }
            launch {
                while (isActive) {
                    delay(33L)
                    val batch: IntArray? = synchronized(rawLock) {
                        if (rawQueue.isEmpty()) null else {
                            val arr = rawQueue.toIntArray()
                            rawQueue.clear()
                            arr
                        }
                    }
                    if (batch != null) {
                        mainHandler.post { listener?.onRawBatchEvent(batch) }
                    }
                }
            }
            launch {
                ZKBrainManager.gravityData.collect { g ->
                    val m = ZKBrainBridgeSerializer.gravityToMap(g)
                    mainHandler.post { listener?.onMemsEvent(m) }
                }
            }
            launch {
                ZKBrainManager.quaternionData.collect { q ->
                    val m = ZKBrainBridgeSerializer.quaternionToMap(q)
                    mainHandler.post { listener?.onMemsEvent(m) }
                }
            }
            launch {
                ZKBrainManager.rrIntervalData.collect { rr ->
                    val m = mapOf("type" to "rrInterval", "values" to rr)
                    mainHandler.post { listener?.onMemsEvent(m) }
                }
            }
            launch {
                ZKBrainManager.otaProgress.collect { p ->
                    val m = ZKBrainBridgeSerializer.otaToMap(p)
                    mainHandler.post { listener?.onOtaEvent(m) }
                }
            }
            launch {
                ZKBrainManager.dfuDevices.collect { dfuList ->
                    emitState(mapOf(
                        "event" to "dfuDevices",
                        "devices" to dfuList.map(ZKBrainBridgeSerializer::deviceToMap)
                    ))
                }
            }
        }
    }

    private fun emitState(payload: Map<String, Any?>) {
        mainHandler.post { listener?.onStateEvent(payload) }
    }

    fun startScan(timeoutMs: Long, continuous: Boolean) = ZKBrainManager.startScan(timeoutMs, continuous)
    fun stopScan() = ZKBrainManager.stopScan()
    fun connect(address: String) = ZKBrainManager.connect(address)
    fun connectBySn(sn: String) = ZKBrainManager.connectBySn(sn)
    fun disconnect(address: String?) {
        if (address.isNullOrBlank()) ZKBrainManager.disconnect() else ZKBrainManager.disconnect(address)
    }

    fun sendConfigCommand(config: Map<String, String>) = ZKBrainManager.sendConfigCommand(config)

    fun writeAsciiOrBytes(address: String?, command: String) {
        val targetAddr = address?.takeIf { it.isNotBlank() } ?: ZKBrainManager.connectedDevice.value?.address ?: return
        ZKBrainManager.writeCommand(targetAddr, command.toByteArray(Charsets.UTF_8))
    }

    fun writeRawBytes(address: String?, bytes: ByteArray) {
        val targetAddr = address?.takeIf { it.isNotBlank() } ?: ZKBrainManager.connectedDevice.value?.address ?: return
        ZKBrainManager.writeCommand(targetAddr, bytes)
    }

    fun queryHardwareErrorStatus() = ZKBrainManager.queryHardwareErrorStatus()
    fun startScanDfu(timeoutMs: Long, targetSn: String?) = ZKBrainManager.startScanDfu(timeoutMs, targetSn)
    fun stopScanDfu() = ZKBrainManager.stopScanDfu()
    fun startOtaUpgrade(mac: String, filePath: String, targetSn: String?) = ZKBrainManager.startOtaUpgrade(mac, filePath, targetSn)
    fun abortOta() = ZKBrainManager.abortOta()

    fun runSelfCheck(): Map<String, Any?> = ZKBrainBridgeSerializer.selfCheckToMap(ZKBrainManager.runSelfCheck())
    fun exportDiagnosticReport(): String = ZKBrainManager.exportDiagnosticReport()
    fun exportDiagnosticArchive(outputPath: String?): String? = ZKBrainManager.exportDiagnosticArchive(outputPath)

    // --- 体系 A: ZKBrainRecordManager (个人/企业账号 + REST API 体系) ---
    fun launchLoginAndFetchReports(
        email: String,
        password: String,
        onComplete: (Result<Map<String, Any?>>) -> Unit
    ) {
        scope.launch {
            val res = runCatching {
                val login = ZKBrainRecordManager.shared.loginMobile(email, password)
                val list = ZKBrainRecordManager.shared.fetchCloudReportList(1, 20, null)
                mapOf("ok" to true, "user" to login.toString(), "sessionsCount" to list.data.size)
            }
            mainHandler.post { onComplete(res) }
        }
    }

    fun recordStart(scene: String, condition: String) {
        ZKBrainRecordManager.shared.startRecording()
        if (condition.isNotBlank()) {
            ZKBrainRecordManager.shared.startBaseline(BaselineOptions(condition = condition))
        }
    }

    fun recordMarkTask(taskName: String, taskCode: Int) {
        ZKBrainRecordManager.shared.stopBaseline()
        ZKBrainRecordManager.shared.startTask(TaskOptions(taskName = taskName, taskCode = taskCode))
        ZKBrainRecordManager.shared.markEvent(EventOptions(eventName = taskName, eventCode = taskCode))
    }

    fun recordFinishLocal(onComplete: (Result<Map<String, Any?>>) -> Unit) {
        scope.launch {
            val res = runCatching {
                val rr = ZKBrainRecordManager.shared.finishRecordingWithResult()
                ZKBrainBridgeSerializer.recordResultToMap(rr)
            }
            mainHandler.post { onComplete(res) }
        }
    }

    // --- 体系 B: ZKBrainCloudRecordManager (S3 存储直传与离线队列体系) ---
    private fun <T> launchCloud(onComplete: (Result<T>) -> Unit, block: suspend () -> T) {
        scope.launch {
            val res = runCatching { block() }
            mainHandler.post { onComplete(res) }
        }
    }

    fun cloudConfigClient(baseUrl: String, clientKey: String, clientSecret: String) {
        ZKBrainCloudRecordManager.shared.configClient(
            baseUrl = baseUrl,
            clientKey = clientKey,
            clientSecret = clientSecret
        )
    }

    fun cloudConfigClientWithToken(
        baseUrl: String,
        token: String,
        signatureSecret: String,
        expiresInSeconds: Int = 7200
    ) {
        ZKBrainCloudRecordManager.shared.configClientWithToken(
            baseUrl = baseUrl,
            token = token,
            signatureSecret = signatureSecret,
            expiresInSeconds = expiresInSeconds
        )
    }

    fun cloudSetExternalToken(
        token: String,
        signatureSecret: String,
        expiresInSeconds: Int = 7200,
        baseUrl: String = "https://brainscape.zktecoiot.com"
    ) {
        ZKBrainCloudRecordManager.shared.setExternalToken(
            token = token,
            signatureSecret = signatureSecret,
            expiresInSeconds = expiresInSeconds,
            baseUrl = baseUrl
        )
    }

    fun cloudHasBaseline(userId: String, onComplete: (Result<Boolean>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.hasCloudBaseline(userId)
    }

    fun cloudStartBaseline(userId: String, sn: String?, onComplete: (Result<String>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.startBaselineRecording(userId = userId, sn = sn).sessionId
    }

    fun cloudFinishBaselineAndUpload(pollUntilEnabled: Boolean = false, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(pollUntilEnabled = pollUntilEnabled)
            ZKBrainBridgeSerializer.baselineUploadResultToMap(r)
        }

    fun cloudFetchUserBaselines(userId: String, limit: Int = 100, offset: Int = 0, onComplete: (Result<List<Map<String, Any?>>>) -> Unit) =
        launchCloud(onComplete) {
            ZKBrainCloudRecordManager.shared.fetchUserBaselines(userId, limit, offset)
                .map(ZKBrainBridgeSerializer::userBaselineToMap)
        }

    @JvmOverloads
    fun cloudStart(
        userId: String,
        scene: String,
        taskType: String,
        sn: String? = null,
        sampleRate: Int = 256,
        onComplete: (Result<String>) -> Unit
    ) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.startRecording(
            CloudRecordStartParams(
                userId = userId,
                sn = sn,
                scene = scene,
                taskType = taskType,
                sampleRate = sampleRate,
                allowOfflineStart = true
            )
        ).sessionId
    }

    @JvmOverloads
    fun cloudFinishAndUpload(
        language: String = "cn",
        pollResult: Boolean = false,
        onComplete: (Result<Map<String, Any?>>) -> Unit
    ) = launchCloud(onComplete) {
        val r = ZKBrainCloudRecordManager.shared.finishRecordingAndUpload(
            language = language,
            pollResult = pollResult
        )
        ZKBrainBridgeSerializer.cloudResultToMap(r)
    }

    fun cloudCancel(onComplete: (Result<Unit>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.cancelRecording()
    }

    fun cloudMarkEvent(eventName: String, eventCode: Int) {
        ZKBrainCloudRecordManager.shared.markEvent(EventOptions(eventName = eventName, eventCode = eventCode))
    }

    fun cloudStartAnalysis(sessionId: String, language: String = "cn", onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.startCloudSessionAnalysis(sessionId, language)
            ZKBrainBridgeSerializer.startSessionToMap(r)
        }

    fun cloudFetchSessionHistory(page: Int = 1, pageSize: Int = 20, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.fetchSessionHistory(page = page, pageSize = pageSize)
            ZKBrainBridgeSerializer.paginatedSessionToMap(r)
        }

    fun cloudFetchUserSessionHistory(userId: String, limit: Int = 100, offset: Int = 0, onComplete: (Result<List<Map<String, Any?>>>) -> Unit) =
        launchCloud(onComplete) {
            ZKBrainCloudRecordManager.shared.fetchUserSessionHistory(userId, limit, offset)
                .map(ZKBrainBridgeSerializer::sessionDetailToMap)
        }

    fun cloudFetchSessionDetail(sessionId: String, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.fetchSessionDetail(sessionId)
            ZKBrainBridgeSerializer.sessionDetailToMap(r)
        }

    fun cloudFetchReportPresign(sessionId: String, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.fetchReportPresign(sessionId)
            ZKBrainBridgeSerializer.reportPresignToMap(r)
        }

    fun cloudPollReportPresign(sessionId: String, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.pollReportPresignUntilComplete(sessionId)
            ZKBrainBridgeSerializer.reportPresignToMap(r)
        }

    fun cloudListPending(onComplete: (Result<List<Map<String, Any?>>>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.listPendingSessions().map(ZKBrainBridgeSerializer::pendingToMap)
    }

    fun cloudSyncAllPending(onComplete: (Result<Int>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.syncAllPendingSessions().size
    }

    fun cloudRetryPending(sessionId: String, onComplete: (Result<Map<String, Any?>>) -> Unit) = launchCloud(onComplete) {
        val r = ZKBrainCloudRecordManager.shared.retryUploadPendingSession(sessionId)
        ZKBrainBridgeSerializer.cloudResultToMap(r)
    }

    fun cloudDeletePending(sessionId: String, onComplete: (Result<Unit>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.deletePendingSession(sessionId)
    }

    fun cloudListPendingBaselines(onComplete: (Result<List<Map<String, Any?>>>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.listPendingBaselines().map(ZKBrainBridgeSerializer::pendingBaselineToMap)
    }

    fun cloudSyncAllPendingBaselines(onComplete: (Result<Int>) -> Unit) = launchCloud(onComplete) {
        ZKBrainCloudRecordManager.shared.syncAllPendingBaselines().size
    }

    fun cloudRegisterDevice(sn: String, name: String?, userId: String, onComplete: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(onComplete) {
            val r = ZKBrainCloudRecordManager.shared.registerDevice(
                DeviceRequest(sn = sn, userId = userId, name = name)
            )
            ZKBrainBridgeSerializer.deviceResponseToMap(r)
        }

    fun cloudFetchDeviceBySn(sn: String, onComplete: (Result<Map<String, Any?>>) -> Unit) = launchCloud(onComplete) {
        val r = ZKBrainCloudRecordManager.shared.fetchDeviceBySn(sn)
        ZKBrainBridgeSerializer.deviceResponseToMap(r)
    }
}
