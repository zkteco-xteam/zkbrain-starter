package com.zkteco.zkbrain.flutter

import com.zkteco.zkbrain.bean.Gravity
import com.zkteco.zkbrain.bean.MultiBrainEeg
import com.zkteco.zkbrain.bean.Quaternion
import com.zkteco.zkbrain.bean.ZKBrainDevice
import com.zkteco.zkbrain.bean.ZKBrainDisconnectEvent
import com.zkteco.zkbrain.bean.ZKBrainHardwareErrorEvent
import com.zkteco.zkbrain.bean.ZKBrainSelfCheckReport
import com.zkteco.zkbrain.ota.OtaProgress
import com.zkteco.zkbrain.record.CloudRecordExecutionResult
import com.zkteco.zkbrain.record.PendingCloudSession
import com.zkteco.zkbrain.record.RecordResult

/**
 * 跨平台对象到标准 Map DTO 的序列化器（MethodChannel / EventChannel 通用）。
 */
internal object ZKBrainBridgeSerializer {

    fun deviceToMap(d: ZKBrainDevice): Map<String, Any?> = mapOf(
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

    fun brainDataToMap(b: MultiBrainEeg): Map<String, Any?> = mapOf(
        "signal" to b.signal,
        "attentionLevel" to b.attentionLevel,
        "meditationDepth" to b.meditationDepth,
        "batteryCapacity" to b.batteryCapacity,
        "heartRateBPM" to b.heartRateBPM,
        "temperature" to b.temperature.toDouble(),
        "userPreference" to b.userPreference,
        "hardwareVersion" to b.hardwareversion,
        "grindIntensity" to b.grindIntensity,
        "delta" to b.brainWaves.delta,
        "theta" to b.brainWaves.theta,
        "lowAlpha" to b.brainWaves.lowAlpha,
        "highAlpha" to b.brainWaves.highAlpha,
        "lowBeta" to b.brainWaves.lowBeta,
        "highBeta" to b.brainWaves.highBeta,
        "lowGamma" to b.brainWaves.lowGamma,
        "middleGamma" to b.brainWaves.middleGamma
    )

    fun gravityToMap(g: Gravity): Map<String, Any?> = mapOf(
        "type" to "gravity",
        "x" to g.x.toDouble(),
        "y" to g.y.toDouble(),
        "z" to g.z.toDouble()
    )

    fun quaternionToMap(q: Quaternion): Map<String, Any?> = mapOf(
        "type" to "quaternion",
        "q0" to q.q0.toDouble(),
        "q1" to q.q1.toDouble(),
        "q2" to q.q2.toDouble(),
        "q3" to q.q3.toDouble()
    )

    fun otaToMap(p: OtaProgress): Map<String, Any?> = mapOf(
        "state" to p.state.name,
        "percent" to p.percent,
        "message" to p.message,
        "speed" to p.speed.toDouble(),
        "error" to p.error
    )

    fun disconnectToMap(e: ZKBrainDisconnectEvent): Map<String, Any?> = mapOf(
        "reason" to e.reason.name,
        "device" to deviceToMap(e.device)
    )

    fun hardwareErrorToMap(e: ZKBrainHardwareErrorEvent): Map<String, Any?> = mapOf(
        "type" to e.type.name,
        "code" to e.code,
        "message" to e.message,
        "deviceAddress" to e.deviceAddress,
        "rawResponse" to e.rawResponse,
        "isRecovered" to e.isRecovered,
        "timestampMs" to e.timestampMs
    )

    fun selfCheckToMap(r: ZKBrainSelfCheckReport): Map<String, Any?> = mapOf(
        "sdkVersion" to r.sdkVersion,
        "platform" to r.platform,
        "allPassed" to r.allPassed,
        "generatedAtSec" to r.generatedAtSec,
        "checks" to r.checks.map {
            mapOf("name" to it.name, "passed" to it.passed, "detail" to it.detail)
        }
    )

    fun recordResultToMap(r: RecordResult): Map<String, Any?> = mapOf(
        "zipPath" to r.zipPath,
        "sessionId" to r.sessionId,
        "packageDigest" to r.packageDigest,
        "durationSeconds" to r.durationSeconds,
        "sizeBytes" to r.sizeBytes,
        "isEncrypted" to r.isEncrypted
    )

    fun cloudResultToMap(r: CloudRecordExecutionResult): Map<String, Any?> = mapOf(
        "sessionId" to r.sessionId,
        "userId" to r.userId,
        "sn" to r.sn,
        "encryptedFilePath" to r.encryptedFilePath,
        "fileSizeBytes" to r.fileSizeBytes,
        "uploadSuccess" to r.uploadSuccess,
        "sessionStarted" to r.sessionStarted,
        "hasBaseline" to r.hasBaseline,
        "isBaselineReused" to r.isBaselineReused,
        "baselineDurationSeconds" to r.baselineDurationSeconds,
        "isOfflineSession" to r.isOfflineSession
    )

    fun pendingToMap(p: PendingCloudSession): Map<String, Any?> = mapOf(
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
}
