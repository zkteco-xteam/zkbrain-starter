import Flutter
import UIKit
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif

public class ZkbrainFlutterSdkPlugin: NSObject, FlutterPlugin {
  private var rawBuffer: [Int32] = []
  private let rawLock = NSLock()
  private var rawTimer: DispatchSourceTimer?
  private var collectorTasks: [Task<Void, Never>] = []

  private var stateSink: FlutterEventSink?
  private var brainSink: FlutterEventSink?
  private var rawBatchSink: FlutterEventSink?
  private var memsSink: FlutterEventSink?
  private var otaSink: FlutterEventSink?

  public static func register(with registrar: FlutterPluginRegistrar) {
    let channel = FlutterMethodChannel(name: "com.zkteco.zkbrain/methods", binaryMessenger: registrar.messenger())
    let instance = ZkbrainFlutterSdkPlugin()
    registrar.addMethodCallDelegate(instance, channel: channel)

    FlutterEventChannel(name: "com.zkteco.zkbrain/events/state", binaryMessenger: registrar.messenger())
      .setStreamHandler(BlockStreamHandler { instance.stateSink = $0 })
    FlutterEventChannel(name: "com.zkteco.zkbrain/events/brain", binaryMessenger: registrar.messenger())
      .setStreamHandler(BlockStreamHandler { instance.brainSink = $0 })
    FlutterEventChannel(name: "com.zkteco.zkbrain/events/raw_batch", binaryMessenger: registrar.messenger())
      .setStreamHandler(BlockStreamHandler { instance.rawBatchSink = $0 })
    FlutterEventChannel(name: "com.zkteco.zkbrain/events/mems", binaryMessenger: registrar.messenger())
      .setStreamHandler(BlockStreamHandler { instance.memsSink = $0 })
    FlutterEventChannel(name: "com.zkteco.zkbrain/events/ota", binaryMessenger: registrar.messenger())
      .setStreamHandler(BlockStreamHandler { instance.otaSink = $0 })
  }

  public func handle(_ call: FlutterMethodCall, result: @escaping FlutterResult) {
    let args = call.arguments as? [String: Any] ?? [:]
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    switch call.method {
    case "init":
      let cfg = ZKBrainConfig()
      ZKBrainManager.shared.doInit(sdkConfig: cfg)
      startBatchTimer()
      startCollectors()
      emitState([
        "event": "connState",
        "state": ZKBrainManager.shared.connState.value.name,
        "scanState": ZKBrainManager.shared.scanState.value.name
      ])
      result(true)
    case "startScan":
      let timeout = (args["timeoutMs"] as? NSNumber)?.int64Value ?? 10000
      let continuous = (args["continuous"] as? Bool) ?? false
      ZKBrainManager.shared.startScan(timeoutMillis: timeout, isContinuous: continuous)
      result(nil)
    case "stopScan":
      ZKBrainManager.shared.stopScan(); result(nil)
    case "connect":
      ZKBrainManager.shared.connect(address: (args["address"] as? String) ?? ""); result(nil)
    case "connectBySn":
      ZKBrainManager.shared.connectBySn(sn: (args["sn"] as? String) ?? ""); result(nil)
    case "disconnect":
      if let addr = args["address"] as? String, !addr.isEmpty {
        ZKBrainManager.shared.disconnect(address: addr)
      } else {
        ZKBrainManager.shared.disconnect()
      }
      result(nil)
    case "sendConfigCommand":
      let rawMap = args["config"] as? [String: Any] ?? [:]
      let mapped = rawMap.mapValues { "\($0)" }
      ZKBrainManager.shared.sendConfigCommand(config: mapped)
      result(nil)
    case "writeAscii":
      let addr = (args["address"] as? String) ?? ZKBrainManager.shared.connectedDevice.value?.address ?? ""
      let cmd = ((args["command"] as? String) ?? "").data(using: .utf8) ?? Data()
      let kmpBytes = KotlinByteArray(size: Int32(cmd.count))
      for (i, b) in cmd.enumerated() { kmpBytes.set(index: Int32(i), value: Int8(bitPattern: b)) }
      ZKBrainManager.shared.writeCommand(address: addr, command: kmpBytes)
      result(nil)
    case "queryHardwareErrorStatus":
      ZKBrainManager.shared.queryHardwareErrorStatus(); result(nil)
    case "startScanDfu":
      let timeout = (args["timeoutMs"] as? NSNumber)?.int64Value ?? 15000
      ZKBrainManager.shared.startScanDfu(timeoutMillis: timeout, targetSn: args["targetSn"] as? String, deviceKey: nil)
      result(nil)
    case "stopScanDfu":
      ZKBrainManager.shared.stopScanDfu(); result(nil)
    case "startOtaUpgrade":
      ZKBrainManager.shared.startOtaUpgrade(
        macAddress: (args["address"] as? String) ?? "",
        filePath: (args["filePath"] as? String) ?? "",
        targetSn: args["targetSn"] as? String
      )
      result(nil)
    case "abortOta":
      ZKBrainManager.shared.abortOta(); result(nil)
    case "runSelfCheck":
      let report = ZKBrainManager.shared.runSelfCheck()
      let checks: [[String: Any]] = report.checks.map { ["name": $0.name, "passed": $0.passed, "detail": $0.detail] }
      result([
        "sdkVersion": report.sdkVersion,
        "platform": report.platform,
        "allPassed": report.allPassed,
        "generatedAtSec": report.generatedAtSec,
        "checks": checks
      ])
    case "exportDiagnosticReport":
      result(ZKBrainManager.shared.exportDiagnosticReport())
    case "exportDiagnosticArchive":
      result(ZKBrainManager.shared.exportDiagnosticArchive(outputPath: args["outputPath"] as? String))
    case "cloudConfigClient":
      cloudMgr.configClient(
        baseUrl: (args["baseUrl"] as? String) ?? "https://brainscape.zktecoiot.com",
        clientKey: (args["clientKey"] as? String) ?? "",
        clientSecret: (args["clientSecret"] as? String) ?? "",
        presignedUploadProxyBaseUrl: nil,
        presignedUrlRewriter: nil
      )
      result(nil)
    case "cloudConfigClientWithToken":
      cloudMgr.configClientWithToken(
        baseUrl: (args["baseUrl"] as? String) ?? "https://brainscape.zktecoiot.com",
        token: (args["token"] as? String) ?? "",
        signatureSecret: (args["signatureSecret"] as? String) ?? "",
        expiresInSeconds: (args["expiresInSeconds"] as? NSNumber)?.int32Value ?? 7200,
        tokenProvider: nil,
        presignedUploadProxyBaseUrl: nil,
        presignedUrlRewriter: nil
      )
      result(nil)
    case "cloudSetExternalToken":
      cloudMgr.setExternalToken(
        token: (args["token"] as? String) ?? "",
        signatureSecret: (args["signatureSecret"] as? String) ?? "",
        expiresInSeconds: (args["expiresInSeconds"] as? NSNumber)?.int32Value ?? 7200,
        baseUrl: (args["baseUrl"] as? String) ?? "https://brainscape.zktecoiot.com"
      )
      result(nil)
    case "cloudHasBaseline":
      let userId = (args["userId"] as? String) ?? ""
      runCloudTask(result) { try await self.cloudMgr.hasCloudBaseline(userId: userId, deviceModel: nil, sdkVersion: nil).boolValue }
    case "cloudStartBaseline":
      let userId = (args["userId"] as? String) ?? ""
      let sn = args["sn"] as? String
      runCloudTask(result) {
        let resp = try await self.cloudMgr.startBaselineRecording(
          userId: userId,
          sn: sn,
          deviceModel: nil,
          sdkVersion: self.cloudMgr.resolveSdkVersion(explicitVersion: nil),
          fileName: "baseline_raw.zip",
          qualityConfig: nil,
          requireDeviceConnected: true,
          forceRestart: true
        )
        return resp.sessionId
      }
    case "cloudFinishBaselineAndUpload":
      let pollUntilEnabled = (args["pollUntilEnabled"] as? Bool) ?? false
      runCloudTask(result) {
        let r = try await self.cloudMgr.finishBaselineRecordingAndUpload(
          minUploadBytes: 0,
          pollUntilEnabled: pollUntilEnabled,
          skipQualityCheck: false,
          pollIntervalMs: 2000,
          pollMaxWaitMs: 60000,
          onUploadProgress: nil
        )
        return self.baselineUploadResultToMap(r)
      }
    case "cloudFetchUserBaselines":
      let userId = (args["userId"] as? String) ?? ""
      let limit = (args["limit"] as? NSNumber)?.int32Value ?? 100
      let offset = (args["offset"] as? NSNumber)?.int32Value ?? 0
      runCloudTask(result) {
        let list = try await self.cloudMgr.fetchUserBaselines(userId: userId, limit: limit, offset: offset)
        return list.map { self.userBaselineToMap($0) }
      }
    case "cloudStart":
      let userId = (args["userId"] as? String) ?? "demo_user"
      let scene = (args["scene"] as? String) ?? "focus"
      let taskType = (args["taskType"] as? String) ?? "freestyle"
      let sn = args["sn"] as? String
      let sampleRate = (args["sampleRate"] as? NSNumber)?.int32Value ?? 256
      runCloudTask(result) {
        let params = CloudRecordStartParams(
          userId: userId,
          sn: sn,
          scene: scene,
          taskType: taskType,
          fileName: nil,
          filename: nil,
          sampleRate: sampleRate,
          autoRegisterDevice: false,
          qualityConfig: nil,
          forceRestart: true,
          requireDeviceConnected: true,
          attachedBaseline: nil,
          clearAttachedBaselineAfterFinish: false,
          allowOfflineStart: true,
          deferSessionInit: true,
          uploadBaselineToCloud: false,
          baselineOnly: false,
          deviceModel: nil,
          sdkVersion: self.cloudMgr.resolveSdkVersion(explicitVersion: nil),
          hasCloudBaseline: nil,
          autoCheckCloudBaseline: false,
          minSessionUploadBytes: 307_200
        )
        let resp = try await self.cloudMgr.startRecording(params: params)
        return resp.sessionId
      }
    case "cloudFinishAndUpload":
      let language = (args["language"] as? String) ?? "cn"
      let pollResult = (args["pollResult"] as? Bool) ?? false
      runCloudTask(result) {
        let r = try await self.cloudMgr.finishRecordingAndUpload(
          autoUpload: true,
          startProcess: true,
          pollResult: pollResult,
          language: language,
          pollIntervalMs: 3000,
          pollMaxWaitMs: 120000,
          skipQualityCheck: false,
          onUploadProgress: nil,
          onPollProgress: nil
        )
        return self.cloudResultToMap(r)
      }
    case "cloudCancel":
      runCloudTask(result) {
        try await self.cloudMgr.cancelRecording()
        return nil
      }
    case "cloudMarkEvent":
      let eventName = (args["eventName"] as? String) ?? "event"
      let eventCode = (args["eventCode"] as? NSNumber)?.int32Value ?? 0
      cloudMgr.markEvent(event: EventOptions(eventName: eventName, eventCode: eventCode, extra: nil))
      result(nil)
    case "cloudStartAnalysis":
      let sessionId = (args["sessionId"] as? String) ?? ""
      let language = (args["language"] as? String) ?? "cn"
      runCloudTask(result) {
        let r = try await self.cloudMgr.startCloudSessionAnalysis(sessionId: sessionId, language: language)
        return ["id": r.id, "status": r.status]
      }
    case "cloudFetchSessionHistory":
      let page = (args["page"] as? NSNumber)?.int32Value ?? 1
      let pageSize = (args["pageSize"] as? NSNumber)?.int32Value ?? 20
      runCloudTask(result) {
        let r = try await self.cloudMgr.fetchSessionHistory(
          page: page, pageSize: pageSize, snFilter: nil, status: nil, startTime: nil, endTime: nil, keyword: nil
        )
        return [
          "total": r.total,
          "page": r.page,
          "pageSize": r.pageSize,
          "data": r.data.map { self.sessionDetailToMap($0) }
        ]
      }
    case "cloudFetchUserSessionHistory":
      let userId = (args["userId"] as? String) ?? ""
      let limit = (args["limit"] as? NSNumber)?.int32Value ?? 100
      let offset = (args["offset"] as? NSNumber)?.int32Value ?? 0
      runCloudTask(result) {
        let list = try await self.cloudMgr.fetchUserSessionHistory(userId: userId, limit: limit, offset: offset)
        return list.map { self.sessionDetailToMap($0) }
      }
    case "cloudFetchSessionDetail":
      let sessionId = (args["sessionId"] as? String) ?? ""
      runCloudTask(result) {
        let r = try await self.cloudMgr.fetchSessionDetail(sessionId: sessionId)
        return self.sessionDetailToMap(r)
      }
    case "cloudFetchReportPresign":
      let sessionId = (args["sessionId"] as? String) ?? ""
      runCloudTask(result) {
        let r = try await self.cloudMgr.fetchReportPresign(sessionId: sessionId)
        return self.reportPresignToMap(r)
      }
    case "cloudPollReportPresign":
      let sessionId = (args["sessionId"] as? String) ?? ""
      runCloudTask(result) {
        let r = try await self.cloudMgr.pollReportPresignUntilComplete(
          sessionId: sessionId, intervalMs: 3000, maxWaitMs: 120000, onProgress: nil
        )
        return self.reportPresignToMap(r)
      }
    case "cloudListPending":
      runCloudTask(result) {
        let list = try await self.cloudMgr.listPendingSessions()
        return list.map { self.pendingToMap($0) }
      }
    case "cloudSyncAllPending":
      runCloudTask(result) {
        let synced = try await self.cloudMgr.syncAllPendingSessions(language: "cn", pollResult: false, onItemProgress: nil)
        return synced.count
      }
    case "cloudRetryPending":
      let sessionId = (args["sessionId"] as? String) ?? ""
      runCloudTask(result) {
        let r = try await self.cloudMgr.retryUploadPendingSession(
          sessionId: sessionId, language: "cn", pollResult: true,
          pollIntervalMs: 3000, pollMaxWaitMs: 120000, onUploadProgress: nil, onPollProgress: nil
        )
        return self.cloudResultToMap(r)
      }
    case "cloudDeletePending":
      let sessionId = (args["sessionId"] as? String) ?? ""
      runCloudTask(result) {
        try await self.cloudMgr.deletePendingSession(sessionId: sessionId, deleteLocalFile: true)
        return nil
      }
    case "cloudListPendingBaselines":
      runCloudTask(result) {
        let list = try await self.cloudMgr.listPendingBaselines()
        return list.map { self.pendingBaselineToMap($0) }
      }
    case "cloudSyncAllPendingBaselines":
      runCloudTask(result) {
        let synced = try await self.cloudMgr.syncAllPendingBaselines(pollUntilEnabled: false, onItemProgress: nil)
        return synced.count
      }
    case "cloudRegisterDevice":
      let sn = (args["sn"] as? String) ?? ""
      let name = args["name"] as? String
      let userId = (args["userId"] as? String) ?? ""
      runCloudTask(result) {
        let req = DeviceRequest(
          id: nil, macAddress: nil, name: name, type: nil, firmwareVersion: nil,
          deviceModel: nil, sn: sn, userId: userId, pairTime: nil, upgradeTime: nil, updateTime: nil
        )
        let r = try await self.cloudMgr.registerDevice(device: req)
        return self.deviceResponseToMap(r)
      }
    case "cloudFetchDeviceBySn":
      let sn = (args["sn"] as? String) ?? ""
      runCloudTask(result) {
        let r = try await self.cloudMgr.fetchDeviceBySn(sn: sn)
        return self.deviceResponseToMap(r)
      }
    default:
      result(FlutterMethodNotImplemented)
    }
    #else
    result(FlutterError(code: "IOS_FRAMEWORK_MISSING", message: "Link ZKBrainSDK / zkbrain_parser XCFramework in Xcode", details: nil))
    #endif
  }

  #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
  private var cloudMgr: ZKBrainCloudRecordManager {
    guard let mgr = ZKBrainCloudRecordManager.companion.value(forKey: "shared") as? ZKBrainCloudRecordManager else {
      fatalError("Failed to resolve ZKBrainCloudRecordManager.shared")
    }
    return mgr
  }

  private func runCloudTask(_ result: @escaping FlutterResult, _ work: @escaping () async throws -> Any?) {
    Task {
      do {
        let value = try await work()
        DispatchQueue.main.async { result(value) }
      } catch {
        DispatchQueue.main.async {
          result(FlutterError(code: "CLOUD_ERR", message: error.localizedDescription, details: nil))
        }
      }
    }
  }

  private func cloudResultToMap(_ r: CloudRecordExecutionResult) -> [String: Any?] {
    [
      "sessionId": r.sessionId,
      "userId": r.userId,
      "sn": r.sn,
      "encryptedFilePath": r.encryptedFilePath,
      "fileSizeBytes": r.fileSizeBytes,
      "uploadSuccess": r.uploadSuccess,
      "sessionStarted": r.sessionStarted,
      "hasBaseline": r.hasBaseline,
      "isBaselineReused": r.isBaselineReused,
      "baselineDurationSeconds": r.baselineDurationSeconds,
      "isOfflineSession": r.isOfflineSession
    ]
  }

  private func pendingToMap(_ p: PendingCloudSession) -> [String: Any?] {
    [
      "sessionId": p.sessionId,
      "userId": p.userId,
      "sn": p.sn,
      "scene": p.scene,
      "taskType": p.taskType,
      "sampleRate": p.sampleRate,
      "fileSizeBytes": p.fileSizeBytes,
      "createdAt": p.createdAt,
      "retryCount": p.retryCount,
      "lastError": p.lastError
    ]
  }

  private func pendingBaselineToMap(_ p: PendingCloudBaseline) -> [String: Any?] {
    [
      "baselineId": p.baselineId,
      "userId": p.userId,
      "deviceModel": p.deviceModel,
      "sdkVersion": p.sdkVersion,
      "fileName": p.fileName,
      "minUploadBytes": p.minUploadBytes,
      "createdAt": p.createdAt,
      "retryCount": p.retryCount,
      "lastError": p.lastError
    ]
  }

  private func userBaselineToMap(_ b: UserBaselineResponseData) -> [String: Any?] {
    [
      "id": b.id,
      "userId": b.userId,
      "deviceModel": b.deviceModel,
      "createdAt": b.createdAt,
      "updatedAt": b.updatedAt,
      "fileKey": b.fileKey,
      "sdkVersion": b.sdkVersion,
      "status": b.status
    ]
  }

  private func baselineUploadResultToMap(_ r: CloudBaselineUploadResult) -> [String: Any?] {
    [
      "userId": r.userId,
      "fileKey": r.fileKey,
      "deviceModel": r.deviceModel,
      "sdkVersion": r.sdkVersion,
      "acceptedStatus": r.acceptedStatus,
      "userBaseline": r.userBaseline.map { userBaselineToMap($0) }
    ]
  }

  private func sessionDetailToMap(_ s: SessionDetailResponseData) -> [String: Any?] {
    [
      "id": s.id,
      "sessionId": s.displaySessionId,
      "userId": s.userId,
      "sn": s.sn,
      "scene": s.scene,
      "taskType": s.taskType,
      "status": s.status,
      "sessionLen": s.sessionLen?.intValue,
      "effectiveLen": s.effectiveLen?.intValue,
      "startTime": s.startTime,
      "endTime": s.endTime,
      "createTime": s.createTime,
      "metricsDownloadUrl": s.metricsDownloadUrl,
      "reportDownloadUrl": s.reportDownloadUrl,
      "error": s.error
    ]
  }

  private func reportPresignToMap(_ r: ReportPresignResponseData) -> [String: Any?] {
    [
      "sessionId": r.sessionId,
      "status": r.status,
      "metricsDownloadUrl": r.metricsDownloadUrl,
      "reportDownloadUrl": r.reportDownloadUrl
    ]
  }

  private func deviceResponseToMap(_ d: DeviceResponseData) -> [String: Any?] {
    [
      "id": d.id,
      "sn": d.sn,
      "name": d.name,
      "userId": d.userId,
      "deviceModel": d.deviceModel,
      "macAddress": d.macAddress,
      "firmwareVersion": d.firmwareVersion,
      "type": d.type?.intValue,
      "pairTime": d.pairTime,
      "upgradeTime": d.upgradeTime,
      "updateTime": d.updateTime,
      "sdkSecret": d.sdkSecret,
      "tenantId": d.tenantId
    ]
  }

  private func startCollectors() {
    guard collectorTasks.isEmpty else { return }
    collectorTasks.append(Task { [weak self] in
      for await st in ZKBrainManager.shared.connState {
        let devMap = ZKBrainManager.shared.connectedDevice.value.map { self?.deviceToMap($0) ?? [:] }
        self?.emitState(["event": "connState", "state": st.name, "device": devMap as Any])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await sc in ZKBrainManager.shared.scanState {
        self?.emitState(["event": "scanState", "state": sc.name])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await list in ZKBrainManager.shared.scannedDevices {
        guard let self = self else { continue }
        self.emitState(["event": "scannedDevices", "devices": list.map { self.deviceToMap($0) }])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await dev in ZKBrainManager.shared.connectedDevice {
        let mapped = dev.map { self?.deviceToMap($0) ?? [:] }
        self?.emitState(["event": "connectedDevice", "device": mapped as Any])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await msg in ZKBrainManager.shared.commandResponse {
        self?.emitState(["event": "commandResponse", "text": msg])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await err in ZKBrainManager.shared.hardwareError {
        self?.emitState([
          "event": "hardwareError",
          "type": err.type.name,
          "code": err.code,
          "message": err.message,
          "deviceAddress": err.deviceAddress,
          "rawResponse": err.rawResponse,
          "isRecovered": err.isRecovered,
          "timestampMs": err.timestampMs
        ])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await eeg in ZKBrainManager.shared.brainData {
        guard let self = self else { continue }
        let payload = self.brainToMap(eeg)
        DispatchQueue.main.async { self.brainSink?(payload) }
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await sample in ZKBrainManager.shared.rawdata {
        guard let self = self else { continue }
        self.rawLock.lock()
        if self.rawBuffer.count >= 512 { self.rawBuffer.removeFirst() }
        self.rawBuffer.append(sample.int32Value)
        self.rawLock.unlock()
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await g in ZKBrainManager.shared.gravityData {
        let payload: [String: Any] = ["type": "gravity", "x": Double(g.x), "y": Double(g.y), "z": Double(g.z)]
        DispatchQueue.main.async { self?.memsSink?(payload) }
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await q in ZKBrainManager.shared.quaternionData {
        let payload: [String: Any] = ["type": "quaternion", "q0": Double(q.q0), "q1": Double(q.q1), "q2": Double(q.q2), "q3": Double(q.q3)]
        DispatchQueue.main.async { self?.memsSink?(payload) }
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await p in ZKBrainManager.shared.otaProgress {
        let payload: [String: Any] = [
          "state": p.state.name,
          "percent": p.percent,
          "message": p.message,
          "speed": Double(p.speed),
          "error": p.error as Any
        ]
        DispatchQueue.main.async { self?.otaSink?(payload) }
      }
    })
  }

  private func emitState(_ payload: [String: Any]) {
    DispatchQueue.main.async { [weak self] in
      self?.stateSink?(payload)
    }
  }

  private func deviceToMap(_ d: ZKBrainDevice) -> [String: Any] {
    [
      "name": d.name,
      "rssi": d.rssi,
      "address": d.address,
      "sn": d.sn,
      "rawSn": d.rawSn,
      "otaSn": d.otaSn,
      "targetOtaSn": d.targetOtaSn,
      "deviceVersion": d.deviceVersion,
      "model": d.model,
      "category": d.category.name,
      "transportType": d.transportType.name,
      "manufacturer": d.manufacturer.name,
      "isNeuroSky": d.isNeuroSky,
      "hasAudio": d.hasAudio
    ]
  }

  private func brainToMap(_ b: MultiBrainEeg) -> [String: Any] {
    [
      "signal": b.signal,
      "attentionLevel": b.attentionLevel,
      "meditationDepth": b.meditationDepth,
      "batteryCapacity": b.batteryCapacity,
      "heartRateBPM": b.heartRateBPM,
      "temperature": Double(b.temperature),
      "userPreference": b.userPreference,
      "hardwareVersion": b.hardwareversion,
      "grindIntensity": b.grindIntensity,
      "delta": b.brainWaves.delta,
      "theta": b.brainWaves.theta,
      "lowAlpha": b.brainWaves.lowAlpha,
      "highAlpha": b.brainWaves.highAlpha,
      "lowBeta": b.brainWaves.lowBeta,
      "highBeta": b.brainWaves.highBeta,
      "lowGamma": b.brainWaves.lowGamma,
      "middleGamma": b.brainWaves.middleGamma
    ]
  }
  #endif

  private func startBatchTimer() {
    guard rawTimer == nil else { return }
    let timer = DispatchSource.makeTimerSource(queue: DispatchQueue.global(qos: .userInteractive))
    timer.schedule(deadline: .now() + .milliseconds(33), repeating: .milliseconds(33))
    timer.setEventHandler { [weak self] in
      guard let self = self else { return }
      self.rawLock.lock()
      let batch = self.rawBuffer
      self.rawBuffer.removeAll(keepingCapacity: true)
      self.rawLock.unlock()
      if !batch.isEmpty {
        let data = batch.withUnsafeBufferPointer { Data(buffer: $0) }
        DispatchQueue.main.async {
          self.rawBatchSink?(FlutterStandardTypedData(int32: data))
        }
      }
    }
    timer.resume()
    rawTimer = timer
  }
}

private class BlockStreamHandler: NSObject, FlutterStreamHandler {
  private let setter: (FlutterEventSink?) -> Void
  init(_ setter: @escaping (FlutterEventSink?) -> Void) { self.setter = setter }
  func onListen(withArguments arguments: Any?, eventSink events: @escaping FlutterEventSink) -> FlutterError? {
    setter(events); return nil
  }
  func onCancel(withArguments arguments: Any?) -> FlutterError? {
    setter(nil); return nil
  }
}
