package com.zkteco.zkbrain.rn

import android.content.Context
import android.os.Handler
import android.os.Looper
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.api.DeviceRequest
import com.zkteco.zkbrain.api.DeviceResponseData
import com.zkteco.zkbrain.api.ReportPresignResponseData
import com.zkteco.zkbrain.api.SessionDetailResponseData
import com.zkteco.zkbrain.api.UserBaselineResponseData
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.config.ZKBrainConfig
import com.zkteco.zkbrain.ota.OtaProgress
import com.zkteco.zkbrain.record.BaselineOptions
import com.zkteco.zkbrain.record.CloudBaselineUploadResult
import com.zkteco.zkbrain.record.CloudRecordExecutionResult
import com.zkteco.zkbrain.record.CloudRecordStartParams
import com.zkteco.zkbrain.record.EventOptions
import com.zkteco.zkbrain.record.PendingCloudBaseline
import com.zkteco.zkbrain.record.PendingCloudSession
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

    private fun <T> launchCloud(cb: (Result<T>) -> Unit, block: suspend () -> T) = scope.launch {
        val r = runCatching { block() }
        mainHandler.post { cb(r) }
    }

    private fun cloudResultMap(res: CloudRecordExecutionResult): Map<String, Any?> = mapOf(
        "sessionId" to res.sessionId,
        "userId" to res.userId,
        "sn" to res.sn,
        "encryptedFilePath" to res.encryptedFilePath,
        "fileSizeBytes" to res.fileSizeBytes,
        "uploadSuccess" to res.uploadSuccess,
        "sessionStarted" to res.sessionStarted,
        "hasBaseline" to res.hasBaseline,
        "isBaselineReused" to res.isBaselineReused,
        "baselineDurationSeconds" to res.baselineDurationSeconds,
        "isOfflineSession" to res.isOfflineSession
    )

    private fun pendingMap(p: PendingCloudSession): Map<String, Any?> = mapOf(
        "sessionId" to p.sessionId,
        "userId" to p.userId,
        "sn" to p.sn,
        "scene" to p.scene,
        "taskType" to p.taskType,
        "sampleRate" to p.sampleRate,
        "fileSizeBytes" to p.fileSizeBytes,
        "createdAt" to p.createdAt,
        "retryCount" to p.retryCount,
        "lastError" to p.lastError
    )

    private fun pendingBaselineMap(p: PendingCloudBaseline): Map<String, Any?> = mapOf(
        "baselineId" to p.baselineId,
        "userId" to p.userId,
        "deviceModel" to p.deviceModel,
        "sdkVersion" to p.sdkVersion,
        "fileName" to p.fileName,
        "minUploadBytes" to p.minUploadBytes,
        "createdAt" to p.createdAt,
        "retryCount" to p.retryCount,
        "lastError" to p.lastError
    )

    private fun userBaselineMap(b: UserBaselineResponseData): Map<String, Any?> = mapOf(
        "id" to b.id,
        "userId" to b.userId,
        "deviceModel" to b.deviceModel,
        "createdAt" to b.createdAt,
        "updatedAt" to b.updatedAt,
        "fileKey" to b.fileKey,
        "sdkVersion" to b.sdkVersion,
        "status" to b.status
    )

    private fun baselineUploadMap(r: CloudBaselineUploadResult): Map<String, Any?> = mapOf(
        "userId" to r.userId,
        "fileKey" to r.fileKey,
        "deviceModel" to r.deviceModel,
        "sdkVersion" to r.sdkVersion,
        "acceptedStatus" to r.acceptedStatus,
        "userBaseline" to r.userBaseline?.let(::userBaselineMap)
    )

    private fun sessionDetailMap(s: SessionDetailResponseData): Map<String, Any?> = mapOf(
        "id" to s.id,
        "sessionId" to s.displaySessionId,
        "userId" to s.userId,
        "sn" to s.sn,
        "scene" to s.scene,
        "taskType" to s.taskType,
        "status" to s.status,
        "sessionLen" to s.sessionLen,
        "effectiveLen" to s.effectiveLen,
        "startTime" to s.startTime,
        "endTime" to s.endTime,
        "createTime" to s.createTime,
        "metricsDownloadUrl" to s.metricsDownloadUrl,
        "reportDownloadUrl" to s.reportDownloadUrl,
        "error" to s.error
    )

    private fun reportPresignMap(r: ReportPresignResponseData): Map<String, Any?> = mapOf(
        "sessionId" to r.sessionId,
        "status" to r.status,
        "metricsDownloadUrl" to r.metricsDownloadUrl,
        "reportDownloadUrl" to r.reportDownloadUrl
    )

    private fun deviceResponseMap(d: DeviceResponseData): Map<String, Any?> = mapOf(
        "id" to d.id,
        "sn" to d.sn,
        "name" to d.name,
        "userId" to d.userId,
        "deviceModel" to d.deviceModel,
        "macAddress" to d.macAddress,
        "firmwareVersion" to d.firmwareVersion,
        "type" to d.type,
        "pairTime" to d.pairTime,
        "upgradeTime" to d.upgradeTime,
        "updateTime" to d.updateTime,
        "sdkSecret" to d.sdkSecret,
        "tenantId" to d.tenantId
    )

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

    fun cloudHasBaseline(userId: String, cb: (Result<Boolean>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.hasCloudBaseline(userId)
    }

    fun cloudStartBaseline(userId: String, sn: String?, cb: (Result<String>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.startBaselineRecording(userId = userId, sn = sn).sessionId
    }

    fun cloudFinishBaselineAndUpload(pollUntilEnabled: Boolean = false, cb: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(cb) {
            baselineUploadMap(
                ZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(pollUntilEnabled = pollUntilEnabled)
            )
        }

    fun cloudFetchUserBaselines(userId: String, limit: Int = 100, offset: Int = 0, cb: (Result<List<Map<String, Any?>>>) -> Unit) =
        launchCloud(cb) {
            ZKBrainCloudRecordManager.shared.fetchUserBaselines(userId, limit, offset).map(::userBaselineMap)
        }

    fun cloudStart(userId: String, scene: String, cb: (Result<String>) -> Unit) =
        cloudStart(userId, scene, "freestyle", null, 256, cb)

    fun cloudStart(
        userId: String,
        scene: String,
        taskType: String = "freestyle",
        sn: String? = null,
        sampleRate: Int = 256,
        cb: (Result<String>) -> Unit
    ) = launchCloud(cb) {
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

    fun cloudFinishAndUpload(cb: (Result<Map<String, Any?>>) -> Unit) =
        cloudFinishAndUpload("cn", false, cb)

    fun cloudFinishAndUpload(language: String = "cn", pollResult: Boolean = false, cb: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(cb) {
            cloudResultMap(
                ZKBrainCloudRecordManager.shared.finishRecordingAndUpload(
                    language = language,
                    pollResult = pollResult
                )
            )
        }

    fun cloudCancel(cb: (Result<Unit>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.cancelRecording()
    }

    fun cloudMarkEvent(eventName: String, eventCode: Int) {
        ZKBrainCloudRecordManager.shared.markEvent(EventOptions(eventName = eventName, eventCode = eventCode))
    }

    fun cloudStartAnalysis(sessionId: String, language: String = "cn", cb: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(cb) {
            val r = ZKBrainCloudRecordManager.shared.startCloudSessionAnalysis(sessionId, language)
            mapOf("id" to r.id, "status" to r.status)
        }

    fun cloudFetchSessionHistory(page: Int = 1, pageSize: Int = 20, cb: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(cb) {
            val r = ZKBrainCloudRecordManager.shared.fetchSessionHistory(page = page, pageSize = pageSize)
            mapOf(
                "total" to r.total,
                "page" to r.page,
                "pageSize" to r.pageSize,
                "data" to r.data.map(::sessionDetailMap)
            )
        }

    fun cloudFetchUserSessionHistory(userId: String, limit: Int = 100, offset: Int = 0, cb: (Result<List<Map<String, Any?>>>) -> Unit) =
        launchCloud(cb) {
            ZKBrainCloudRecordManager.shared.fetchUserSessionHistory(userId, limit, offset).map(::sessionDetailMap)
        }

    fun cloudFetchSessionDetail(sessionId: String, cb: (Result<Map<String, Any?>>) -> Unit) = launchCloud(cb) {
        sessionDetailMap(ZKBrainCloudRecordManager.shared.fetchSessionDetail(sessionId))
    }

    fun cloudFetchReportPresign(sessionId: String, cb: (Result<Map<String, Any?>>) -> Unit) = launchCloud(cb) {
        reportPresignMap(ZKBrainCloudRecordManager.shared.fetchReportPresign(sessionId))
    }

    fun cloudPollReportPresign(sessionId: String, cb: (Result<Map<String, Any?>>) -> Unit) = launchCloud(cb) {
        reportPresignMap(ZKBrainCloudRecordManager.shared.pollReportPresignUntilComplete(sessionId))
    }

    fun cloudListPending(cb: (Result<List<Map<String, Any?>>>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.listPendingSessions().map(::pendingMap)
    }

    fun cloudSyncAllPending(cb: (Result<Int>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.syncAllPendingSessions().size
    }

    fun cloudRetryPending(sessionId: String, cb: (Result<Map<String, Any?>>) -> Unit) = launchCloud(cb) {
        cloudResultMap(ZKBrainCloudRecordManager.shared.retryUploadPendingSession(sessionId))
    }

    fun cloudDeletePending(sessionId: String, cb: (Result<Unit>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.deletePendingSession(sessionId)
    }

    fun cloudListPendingBaselines(cb: (Result<List<Map<String, Any?>>>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.listPendingBaselines().map(::pendingBaselineMap)
    }

    fun cloudSyncAllPendingBaselines(cb: (Result<Int>) -> Unit) = launchCloud(cb) {
        ZKBrainCloudRecordManager.shared.syncAllPendingBaselines().size
    }

    fun cloudRegisterDevice(sn: String, name: String?, userId: String, cb: (Result<Map<String, Any?>>) -> Unit) =
        launchCloud(cb) {
            deviceResponseMap(
                ZKBrainCloudRecordManager.shared.registerDevice(DeviceRequest(sn = sn, userId = userId, name = name))
            )
        }

    fun cloudFetchDeviceBySn(sn: String, cb: (Result<Map<String, Any?>>) -> Unit) = launchCloud(cb) {
        deviceResponseMap(ZKBrainCloudRecordManager.shared.fetchDeviceBySn(sn))
    }
}
