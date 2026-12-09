package com.zkteco.zkbrain.rn

import android.content.Context
import android.os.Handler
import android.os.Looper
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.config.ZKBrainConfig
import com.zkteco.zkbrain.ota.OtaProgress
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
 * 纯 Android Kotlin 原生核心适配器（不耦合 RN 编译期类），供 [ZKBrainRnModule] 委托调用并支持独立 Gradle 编译校验。
 */
class ZKBrainRnCore(private val appContext: Context) {

    interface EventSink {
        fun onEvent(name: String, payload: Map<String, Any?>)
    }

    private val mainHandler = Handler(Looper.getMainLooper())
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private val rawLock = Any()
    private val rawQueue = ArrayList<Int>(64)

    @Volatile
    private var sink: EventSink? = null
    private var collectorJob: Job? = null

    fun attachSink(target: EventSink?) {
        sink = target
        if (target != null && collectorJob == null) startCollectors()
    }

    fun dispose() {
        collectorJob?.cancel()
        collectorJob = null
        sink = null
    }

    fun initSdk(enableDebugLog: Boolean = true) {
        ZKBrainManager.init(appContext, ZKBrainConfig(enableDebugLog = enableDebugLog))
        if (sink != null && collectorJob == null) startCollectors()
        emit("zkbrainState", mapOf(
            "event" to "connState",
            "state" to ZKBrainManager.connState.value.name,
            "scanState" to ZKBrainManager.scanState.value.name
        ))
    }

    private fun startCollectors() {
        collectorJob = scope.launch {
            launch {
                ZKBrainManager.connState.collect { st ->
                    emit("zkbrainState", mapOf("event" to "connState", "state" to st.name))
                }
            }
            launch {
                ZKBrainManager.scanState.collect { sc ->
                    emit("zkbrainState", mapOf("event" to "scanState", "state" to sc.name))
                }
            }
            launch {
                ZKBrainManager.scannedDevices.collect { list ->
                    emit("zkbrainState", mapOf("event" to "scannedDevices", "devices" to list.map(::devMap)))
                }
            }
            launch {
                ZKBrainManager.connectedDevice.collect { dev ->
                    emit("zkbrainState", mapOf("event" to "connectedDevice", "device" to dev?.let(::devMap)))
                }
            }
            launch {
                ZKBrainManager.commandResponse.collect { txt ->
                    emit("zkbrainState", mapOf("event" to "commandResponse", "text" to txt))
                }
            }
            launch {
                ZKBrainManager.hardwareError.collect { err ->
                    emit("zkbrainState", mapOf(
                        "event" to "hardwareError",
                        "code" to err.code,
                        "message" to err.message
                    ))
                }
            }
            launch {
                ZKBrainManager.brainData.collect { b ->
                    emit("zkbrainBrain", brainMap(b))
                }
            }
            launch {
                ZKBrainManager.rawdata.collect { s ->
                    synchronized(rawLock) {
                        if (rawQueue.size >= 512) rawQueue.removeAt(0)
                        rawQueue.add(s)
                    }
                }
            }
            launch {
                while (isActive) {
                    delay(33L)
                    val batch = synchronized(rawLock) {
                        if (rawQueue.isEmpty()) null else rawQueue.toList().also { rawQueue.clear() }
                    }
                    if (batch != null) emit("zkbrainRawBatch", mapOf("samples" to batch))
                }
            }
            launch {
                ZKBrainManager.gravityData.collect { g ->
                    emit("zkbrainMems", mapOf("type" to "gravity", "x" to g.x.toDouble(), "y" to g.y.toDouble(), "z" to g.z.toDouble()))
                }
            }
            launch {
                ZKBrainManager.quaternionData.collect { q ->
                    emit("zkbrainMems", mapOf("type" to "quaternion", "q0" to q.q0.toDouble(), "q1" to q.q1.toDouble(), "q2" to q.q2.toDouble(), "q3" to q.q3.toDouble()))
                }
            }
            launch {
                ZKBrainManager.otaProgress.collect { p ->
                    emit("zkbrainOta", otaMap(p))
                }
            }
        }
    }

    private fun emit(name: String, payload: Map<String, Any?>) {
        mainHandler.post { sink?.onEvent(name, payload) }
    }

    private fun devMap(d: ZKBrainDevice): Map<String, Any?> = mapOf(
        "name" to d.name,
        "rssi" to d.rssi,
        "address" to d.address,
        "sn" to d.sn,
        "rawSn" to d.rawSn,
        "otaSn" to d.otaSn,
        "targetOtaSn" to d.targetOtaSn,
        "deviceVersion" to d.deviceVersion,
        "model" to d.model,
        "category" to d.category.name,
        "transportType" to d.transportType.name,
        "manufacturer" to d.manufacturer.name,
        "isNeuroSky" to d.isNeuroSky,
        "hasAudio" to d.hasAudio
    )

    private fun brainMap(b: MultiBrainEeg): Map<String, Any?> = mapOf(
        "signal" to b.signal,
        "attentionLevel" to b.attentionLevel,
        "meditationDepth" to b.meditationDepth,
        "batteryCapacity" to b.batteryCapacity,
        "heartRateBPM" to b.heartRateBPM,
        "temperature" to b.temperature.toDouble(),
        "delta" to b.brainWaves.delta,
        "theta" to b.brainWaves.theta,
        "lowAlpha" to b.brainWaves.lowAlpha,
        "highAlpha" to b.brainWaves.highAlpha,
        "lowBeta" to b.brainWaves.lowBeta,
        "highBeta" to b.brainWaves.highBeta,
        "lowGamma" to b.brainWaves.lowGamma,
        "middleGamma" to b.brainWaves.middleGamma
    )

    private fun otaMap(p: OtaProgress): Map<String, Any?> = mapOf(
        "state" to p.state.name,
        "percent" to p.percent,
        "message" to p.message,
        "speed" to p.speed.toDouble(),
        "error" to p.error
    )

    fun startScan(timeoutMs: Long, continuous: Boolean) = ZKBrainManager.startScan(timeoutMs, continuous)
    fun stopScan() = ZKBrainManager.stopScan()
    fun connect(address: String) = ZKBrainManager.connect(address)
    fun disconnect(address: String?) {
        if (address.isNullOrBlank()) ZKBrainManager.disconnect() else ZKBrainManager.disconnect(address)
    }
    fun sendConfigCommand(config: Map<String, String>) = ZKBrainManager.sendConfigCommand(config)
    fun writeAscii(address: String?, command: String) {
        val target = address?.takeIf { it.isNotBlank() } ?: ZKBrainManager.connectedDevice.value?.address ?: return
        ZKBrainManager.writeCommand(target, command.toByteArray(Charsets.UTF_8))
    }
    fun startScanDfu(timeoutMs: Long, targetSn: String?) = ZKBrainManager.startScanDfu(timeoutMs, targetSn)
    fun startOtaUpgrade(address: String, filePath: String, targetSn: String?) = ZKBrainManager.startOtaUpgrade(address, filePath, targetSn)
    fun abortOta() = ZKBrainManager.abortOta()

    fun runSelfCheck(): Map<String, Any?> {
        val r = ZKBrainManager.runSelfCheck()
        return mapOf(
            "sdkVersion" to r.sdkVersion,
            "platform" to r.platform,
            "allPassed" to r.allPassed,
            "checks" to r.checks.map { mapOf("name" to it.name, "passed" to it.passed, "detail" to it.detail) }
        )
    }

    fun exportDiagnosticArchive(outputPath: String?): String? = ZKBrainManager.exportDiagnosticArchive(outputPath)

    fun recordStart(condition: String) {
        ZKBrainRecordManager.shared.startRecording()
        if (condition.isNotBlank()) ZKBrainRecordManager.shared.startBaseline(BaselineOptions(condition))
    }

    fun recordMarkTask(name: String, code: Int) {
        ZKBrainRecordManager.shared.stopBaseline()
        ZKBrainRecordManager.shared.startTask(TaskOptions(name, code))
        ZKBrainRecordManager.shared.markEvent(EventOptions(name, code))
    }

    fun recordFinish(cb: (Result<Map<String, Any?>>) -> Unit) = scope.launch {
        val r = runCatching {
            val rr = ZKBrainRecordManager.shared.finishRecordingWithResult()
            mapOf("zipPath" to rr.zipPath, "sessionId" to rr.sessionId, "durationSeconds" to rr.durationSeconds)
        }
        mainHandler.post { cb(r) }
    }

    fun cloudStart(userId: String, scene: String, cb: (Result<String>) -> Unit) = scope.launch {
        val r = runCatching {
            ZKBrainCloudRecordManager.shared.startRecording(
                CloudRecordStartParams(userId = userId, scene = scene, allowOfflineStart = true)
            ).sessionId
        }
        mainHandler.post { cb(r) }
    }

    fun cloudFinishAndUpload(cb: (Result<Map<String, Any?>>) -> Unit) = scope.launch {
        val r = runCatching {
            val res = ZKBrainCloudRecordManager.shared.finishRecordingAndUpload()
            mapOf("sessionId" to res.sessionId, "uploadSuccess" to res.uploadSuccess, "isOfflineSession" to res.isOfflineSession)
        }
        mainHandler.post { cb(r) }
    }

    fun cloudListPending(cb: (Result<List<Map<String, Any?>>>) -> Unit) = scope.launch {
        val r = runCatching {
            ZKBrainCloudRecordManager.shared.listPendingSessions().map {
                mapOf("sessionId" to it.sessionId, "sn" to it.sn, "retryCount" to it.retryCount)
            }
        }
        mainHandler.post { cb(r) }
    }

    fun cloudSyncAllPending(cb: (Result<Int>) -> Unit) = scope.launch {
        val r = runCatching { ZKBrainCloudRecordManager.shared.syncAllPendingSessions().size }
        mainHandler.post { cb(r) }
    }
}
