package com.zkteco.zkbrain.flutter

import io.flutter.embedding.engine.plugins.FlutterPlugin
import io.flutter.plugin.common.EventChannel
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel

/**
 * ZKBrain Flutter 官方插件 Android 入口。
 */
class ZkbrainFlutterSdkPlugin : FlutterPlugin, MethodChannel.MethodCallHandler, ZKBrainBridgeCore.BridgeListener {

    private lateinit var methodChannel: MethodChannel
    private lateinit var core: ZKBrainBridgeCore

    private var stateSink: EventChannel.EventSink? = null
    private var brainSink: EventChannel.EventSink? = null
    private var rawBatchSink: EventChannel.EventSink? = null
    private var memsSink: EventChannel.EventSink? = null
    private var otaSink: EventChannel.EventSink? = null

    override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        core = ZKBrainBridgeCore(binding.applicationContext)
        core.setListener(this)

        methodChannel = MethodChannel(binding.binaryMessenger, "com.zkteco.zkbrain/methods")
        methodChannel.setMethodCallHandler(this)

        bindStream(binding, "com.zkteco.zkbrain/events/state") { stateSink = it }
        bindStream(binding, "com.zkteco.zkbrain/events/brain") { brainSink = it }
        bindStream(binding, "com.zkteco.zkbrain/events/raw_batch") { rawBatchSink = it }
        bindStream(binding, "com.zkteco.zkbrain/events/mems") { memsSink = it }
        bindStream(binding, "com.zkteco.zkbrain/events/ota") { otaSink = it }
    }

    private fun bindStream(
        binding: FlutterPlugin.FlutterPluginBinding,
        channelName: String,
        assign: (EventChannel.EventSink?) -> Unit
    ) {
        EventChannel(binding.binaryMessenger, channelName).setStreamHandler(object : EventChannel.StreamHandler {
            override fun onListen(arguments: Any?, events: EventChannel.EventSink?) = assign(events)
            override fun onCancel(arguments: Any?) = assign(null)
        })
    }

    override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        methodChannel.setMethodCallHandler(null)
        core.dispose()
    }

    override fun onStateEvent(event: Map<String, Any?>) { stateSink?.success(event) }
    override fun onBrainEvent(event: Map<String, Any?>) { brainSink?.success(event) }
    override fun onRawBatchEvent(samples: IntArray) { rawBatchSink?.success(samples) }
    override fun onMemsEvent(event: Map<String, Any?>) { memsSink?.success(event) }
    override fun onOtaEvent(event: Map<String, Any?>) { otaSink?.success(event) }

    @Suppress("UNCHECKED_CAST")
    override fun onMethodCall(call: MethodCall, result: MethodChannel.Result) {
        when (call.method) {
            "init" -> {
                core.initSdk(call.argument<Boolean>("enableDebugLog") ?: true)
                result.success(true)
            }
            "startScan" -> {
                val timeoutMs = (call.argument<Number>("timeoutMs") ?: 10000).toLong()
                val continuous = call.argument<Boolean>("continuous") ?: false
                core.startScan(timeoutMs, continuous)
                result.success(null)
            }
            "stopScan" -> { core.stopScan(); result.success(null) }
            "connect" -> { core.connect(call.argument<String>("address") ?: ""); result.success(null) }
            "connectBySn" -> { core.connectBySn(call.argument<String>("sn") ?: ""); result.success(null) }
            "disconnect" -> { core.disconnect(call.argument<String>("address")); result.success(null) }
            "sendConfigCommand" -> {
                val map = (call.argument<Map<String, Any?>>("config") ?: emptyMap()).mapValues { it.value?.toString() ?: "" }
                core.sendConfigCommand(map)
                result.success(null)
            }
            "writeAscii" -> {
                core.writeAsciiOrBytes(call.argument<String>("address"), call.argument<String>("command") ?: "")
                result.success(null)
            }
            "writeBytes" -> {
                val raw = call.argument<ByteArray>("bytes")
                    ?: (call.argument<List<Int>>("bytes")?.map { it.toByte() }?.toByteArray() ?: ByteArray(0))
                core.writeRawBytes(call.argument<String>("address"), raw)
                result.success(null)
            }
            "queryHardwareErrorStatus" -> { core.queryHardwareErrorStatus(); result.success(null) }
            "startScanDfu" -> {
                core.startScanDfu((call.argument<Number>("timeoutMs") ?: 15000).toLong(), call.argument("targetSn"))
                result.success(null)
            }
            "stopScanDfu" -> { core.stopScanDfu(); result.success(null) }
            "startOtaUpgrade" -> {
                core.startOtaUpgrade(
                    call.argument<String>("address") ?: "",
                    call.argument<String>("filePath") ?: "",
                    call.argument<String>("targetSn")
                )
                result.success(null)
            }
            "abortOta" -> { core.abortOta(); result.success(null) }
            "runSelfCheck" -> result.success(core.runSelfCheck())
            "exportDiagnosticReport" -> result.success(core.exportDiagnosticReport())
            "exportDiagnosticArchive" -> result.success(core.exportDiagnosticArchive(call.argument("outputPath")))
            "recordLoginAndList" -> {
                core.launchLoginAndFetchReports(
                    call.argument<String>("email") ?: "",
                    call.argument<String>("password") ?: ""
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("RECORD_API_ERR", it.message, null) } }
            }
            "recordStart" -> {
                core.recordStart(call.argument<String>("scene") ?: "focus", call.argument<String>("condition") ?: "eyes_open")
                result.success(null)
            }
            "recordMarkTask" -> {
                core.recordMarkTask(call.argument<String>("taskName") ?: "task", call.argument<Int>("taskCode") ?: 61)
                result.success(null)
            }
            "recordFinish" -> {
                core.recordFinishLocal { r -> r.onSuccess { result.success(it) }.onFailure { result.error("RECORD_ERR", it.message, null) } }
            }
            "cloudConfigClient" -> {
                core.cloudConfigClient(
                    call.argument<String>("baseUrl") ?: "https://brainscape.zktecoiot.com",
                    call.argument<String>("clientKey") ?: "",
                    call.argument<String>("clientSecret") ?: ""
                )
                result.success(null)
            }
            "cloudConfigClientWithToken" -> {
                core.cloudConfigClientWithToken(
                    call.argument<String>("baseUrl") ?: "https://brainscape.zktecoiot.com",
                    call.argument<String>("token") ?: "",
                    call.argument<String>("signatureSecret") ?: "",
                    (call.argument<Number>("expiresInSeconds") ?: 7200).toInt()
                )
                result.success(null)
            }
            "cloudSetExternalToken" -> {
                core.cloudSetExternalToken(
                    call.argument<String>("token") ?: "",
                    call.argument<String>("signatureSecret") ?: "",
                    (call.argument<Number>("expiresInSeconds") ?: 7200).toInt(),
                    call.argument<String>("baseUrl") ?: "https://brainscape.zktecoiot.com"
                )
                result.success(null)
            }
            "cloudHasBaseline" -> {
                core.cloudHasBaseline(call.argument<String>("userId") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudStartBaseline" -> {
                core.cloudStartBaseline(
                    call.argument<String>("userId") ?: "",
                    call.argument<String>("sn")
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFinishBaselineAndUpload" -> {
                core.cloudFinishBaselineAndUpload(call.argument<Boolean>("pollUntilEnabled") ?: false) { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudFetchUserBaselines" -> {
                core.cloudFetchUserBaselines(
                    call.argument<String>("userId") ?: "",
                    (call.argument<Number>("limit") ?: 100).toInt(),
                    (call.argument<Number>("offset") ?: 0).toInt()
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudStart" -> {
                core.cloudStart(
                    call.argument<String>("userId") ?: "demo_user",
                    call.argument<String>("scene") ?: "focus",
                    call.argument<String>("taskType") ?: "freestyle",
                    call.argument<String>("sn"),
                    (call.argument<Number>("sampleRate") ?: 256).toInt()
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFinishAndUpload" -> {
                core.cloudFinishAndUpload(
                    call.argument<String>("language") ?: "cn",
                    call.argument<Boolean>("pollResult") ?: false
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudCancel" -> {
                core.cloudCancel { r ->
                    r.onSuccess { result.success(null) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudMarkEvent" -> {
                core.cloudMarkEvent(
                    call.argument<String>("eventName") ?: "event",
                    (call.argument<Number>("eventCode") ?: 0).toInt()
                )
                result.success(null)
            }
            "cloudStartAnalysis" -> {
                core.cloudStartAnalysis(
                    call.argument<String>("sessionId") ?: "",
                    call.argument<String>("language") ?: "cn"
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFetchSessionHistory" -> {
                core.cloudFetchSessionHistory(
                    (call.argument<Number>("page") ?: 1).toInt(),
                    (call.argument<Number>("pageSize") ?: 20).toInt()
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFetchUserSessionHistory" -> {
                core.cloudFetchUserSessionHistory(
                    call.argument<String>("userId") ?: "",
                    (call.argument<Number>("limit") ?: 100).toInt(),
                    (call.argument<Number>("offset") ?: 0).toInt()
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFetchSessionDetail" -> {
                core.cloudFetchSessionDetail(call.argument<String>("sessionId") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudFetchReportPresign" -> {
                core.cloudFetchReportPresign(call.argument<String>("sessionId") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudPollReportPresign" -> {
                core.cloudPollReportPresign(call.argument<String>("sessionId") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudListPending" -> {
                core.cloudListPending { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudSyncAllPending" -> {
                core.cloudSyncAllPending { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudRetryPending" -> {
                core.cloudRetryPending(call.argument<String>("sessionId") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudDeletePending" -> {
                core.cloudDeletePending(call.argument<String>("sessionId") ?: "") { r ->
                    r.onSuccess { result.success(null) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            "cloudListPendingBaselines" -> {
                core.cloudListPendingBaselines { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudSyncAllPendingBaselines" -> {
                core.cloudSyncAllPendingBaselines { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudRegisterDevice" -> {
                core.cloudRegisterDevice(
                    call.argument<String>("sn") ?: "",
                    call.argument<String>("name"),
                    call.argument<String>("userId") ?: ""
                ) { r -> r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) } }
            }
            "cloudFetchDeviceBySn" -> {
                core.cloudFetchDeviceBySn(call.argument<String>("sn") ?: "") { r ->
                    r.onSuccess { result.success(it) }.onFailure { result.error("CLOUD_ERR", it.message, null) }
                }
            }
            else -> result.notImplemented()
        }
    }
}
