package com.zkteco.zkbrain.rn

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.facebook.react.uimanager.ViewManager

class ZKBrainRnModule(private val reactCtx: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactCtx), ZKBrainRnCore.EventSink {

    private val core = ZKBrainRnCore(reactCtx.applicationContext)

    override fun getName(): String = "ZKBrainRn"

    override fun initialize() {
        super.initialize()
        core.attachSink(this)
    }

    override fun invalidate() {
        core.dispose()
        super.invalidate()
    }

    override fun onEvent(name: String, payload: Map<String, Any?>) {
        if (!reactCtx.hasActiveReactInstance()) return
        reactCtx.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(name, toWritableMap(payload))
    }

    @ReactMethod fun addListener(eventName: String) {}
    @ReactMethod fun removeListeners(count: Int) {}

    @ReactMethod
    fun init(enableDebugLog: Boolean, promise: Promise) {
        core.initSdk(enableDebugLog)
        promise.resolve(true)
    }

    @ReactMethod fun startScan(timeoutMs: Double, continuous: Boolean) = core.startScan(timeoutMs.toLong(), continuous)
    @ReactMethod fun stopScan() = core.stopScan()
    @ReactMethod fun connect(address: String) = core.connect(address)
    @ReactMethod fun disconnect(address: String?) = core.disconnect(address)

    @ReactMethod
    fun sendConfigCommand(config: ReadableMap) {
        val map = config.toHashMap().mapValues { it.value?.toString() ?: "" }
        core.sendConfigCommand(map)
    }

    @ReactMethod fun writeAscii(address: String?, command: String) = core.writeAscii(address, command)
    @ReactMethod fun startScanDfu(timeoutMs: Double, targetSn: String?) = core.startScanDfu(timeoutMs.toLong(), targetSn)
    @ReactMethod fun startOtaUpgrade(address: String, filePath: String, targetSn: String?) = core.startOtaUpgrade(address, filePath, targetSn)
    @ReactMethod fun abortOta() = core.abortOta()

    @ReactMethod
    fun runSelfCheck(promise: Promise) {
        promise.resolve(toWritableMap(core.runSelfCheck()))
    }

    @ReactMethod
    fun exportDiagnosticArchive(outputPath: String?, promise: Promise) {
        promise.resolve(core.exportDiagnosticArchive(outputPath))
    }

    @ReactMethod
    fun recordStart(condition: String, promise: Promise) {
        core.recordStart(condition)
        promise.resolve(null)
    }

    @ReactMethod
    fun recordMarkTask(name: String, code: Int) = core.recordMarkTask(name, code)

    @ReactMethod
    fun recordFinish(promise: Promise) =
        core.recordFinish { r -> r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("RECORD_ERR", it) } }

    @ReactMethod
    fun cloudConfigClient(baseUrl: String, clientKey: String, clientSecret: String) =
        core.cloudConfigClient(baseUrl, clientKey, clientSecret)

    @ReactMethod
    fun cloudConfigClientWithToken(baseUrl: String, token: String, signatureSecret: String, expiresInSeconds: Double) =
        core.cloudConfigClientWithToken(baseUrl, token, signatureSecret, expiresInSeconds.toInt())

    @ReactMethod
    fun cloudSetExternalToken(token: String, signatureSecret: String, expiresInSeconds: Double, baseUrl: String) =
        core.cloudSetExternalToken(token, signatureSecret, expiresInSeconds.toInt(), baseUrl)

    @ReactMethod
    fun cloudHasBaseline(userId: String, promise: Promise) =
        core.cloudHasBaseline(userId) { r -> r.onSuccess { promise.resolve(it) }.onFailure { promise.reject("CLOUD_ERR", it) } }

    @ReactMethod
    fun cloudStartBaseline(userId: String, sn: String?, promise: Promise) =
        core.cloudStartBaseline(userId, sn) { r -> r.onSuccess { promise.resolve(it) }.onFailure { promise.reject("CLOUD_ERR", it) } }

    @ReactMethod
    fun cloudFinishBaselineAndUpload(pollUntilEnabled: Boolean, promise: Promise) =
        core.cloudFinishBaselineAndUpload(pollUntilEnabled) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchUserBaselines(userId: String, limit: Double, offset: Double, promise: Promise) =
        core.cloudFetchUserBaselines(userId, limit.toInt(), offset.toInt()) { r ->
            r.onSuccess { promise.resolve(toWritableArray(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudStart(userId: String, scene: String, taskType: String, sn: String?, sampleRate: Double, promise: Promise) =
        core.cloudStart(userId, scene, taskType, sn, sampleRate.toInt()) { r ->
            r.onSuccess { promise.resolve(it) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFinishAndUpload(language: String, pollResult: Boolean, promise: Promise) =
        core.cloudFinishAndUpload(language, pollResult) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudCancel(promise: Promise) =
        core.cloudCancel { r -> r.onSuccess { promise.resolve(null) }.onFailure { promise.reject("CLOUD_ERR", it) } }

    @ReactMethod
    fun cloudMarkEvent(eventName: String, eventCode: Int) =
        core.cloudMarkEvent(eventName, eventCode)

    @ReactMethod
    fun cloudStartAnalysis(sessionId: String, language: String, promise: Promise) =
        core.cloudStartAnalysis(sessionId, language) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchSessionHistory(page: Double, pageSize: Double, promise: Promise) =
        core.cloudFetchSessionHistory(page.toInt(), pageSize.toInt()) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchUserSessionHistory(userId: String, limit: Double, offset: Double, promise: Promise) =
        core.cloudFetchUserSessionHistory(userId, limit.toInt(), offset.toInt()) { r ->
            r.onSuccess { promise.resolve(toWritableArray(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchSessionDetail(sessionId: String, promise: Promise) =
        core.cloudFetchSessionDetail(sessionId) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchReportPresign(sessionId: String, promise: Promise) =
        core.cloudFetchReportPresign(sessionId) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudPollReportPresign(sessionId: String, promise: Promise) =
        core.cloudPollReportPresign(sessionId) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudListPending(promise: Promise) =
        core.cloudListPending { r -> r.onSuccess { promise.resolve(toWritableArray(it)) }.onFailure { promise.reject("CLOUD_ERR", it) } }

    @ReactMethod
    fun cloudSyncAllPending(promise: Promise) =
        core.cloudSyncAllPending { r -> r.onSuccess { promise.resolve(it) }.onFailure { promise.reject("CLOUD_ERR", it) } }

    @ReactMethod
    fun cloudRetryPending(sessionId: String, promise: Promise) =
        core.cloudRetryPending(sessionId) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudDeletePending(sessionId: String, promise: Promise) =
        core.cloudDeletePending(sessionId) { r ->
            r.onSuccess { promise.resolve(null) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudListPendingBaselines(promise: Promise) =
        core.cloudListPendingBaselines { r ->
            r.onSuccess { promise.resolve(toWritableArray(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudSyncAllPendingBaselines(promise: Promise) =
        core.cloudSyncAllPendingBaselines { r ->
            r.onSuccess { promise.resolve(it) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudRegisterDevice(sn: String, name: String?, userId: String, promise: Promise) =
        core.cloudRegisterDevice(sn, name, userId) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    @ReactMethod
    fun cloudFetchDeviceBySn(sn: String, promise: Promise) =
        core.cloudFetchDeviceBySn(sn) { r ->
            r.onSuccess { promise.resolve(toWritableMap(it)) }.onFailure { promise.reject("CLOUD_ERR", it) }
        }

    private fun toWritableMap(map: Map<String, Any?>): WritableMap = Arguments.createMap().apply {
        for ((k, v) in map) {
            when (v) {
                null -> putNull(k)
                is Boolean -> putBoolean(k, v)
                is Int -> putInt(k, v)
                is Long -> putDouble(k, v.toDouble())
                is Double -> putDouble(k, v)
                is String -> putString(k, v)
                is Map<*, *> -> putMap(k, toWritableMap(v.entries.associate { it.key.toString() to it.value }))
                is List<*> -> putArray(k, toWritableArray(v))
                else -> putString(k, v.toString())
            }
        }
    }

    private fun toWritableArray(list: List<*>): WritableArray = Arguments.createArray().apply {
        for (v in list) {
            when (v) {
                null -> pushNull()
                is Boolean -> pushBoolean(v)
                is Int -> pushInt(v)
                is Long -> pushDouble(v.toDouble())
                is Double -> pushDouble(v)
                is String -> pushString(v)
                is Map<*, *> -> pushMap(toWritableMap(v.entries.associate { it.key.toString() to it.value }))
                is List<*> -> pushArray(toWritableArray(v))
                else -> pushString(v.toString())
            }
        }
    }
}

class ZKBrainRnPackage : ReactPackage {
    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> =
        listOf(ZKBrainRnModule(reactContext))

    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> =
        emptyList()
}
