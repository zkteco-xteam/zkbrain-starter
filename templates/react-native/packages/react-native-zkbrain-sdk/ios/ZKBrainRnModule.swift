import Foundation
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif

@objc(ZKBrainRn)
class ZKBrainRn: RCTEventEmitter {
  private var hasListeners = false
  private var rawBuffer: [Int32] = []
  private let rawLock = NSLock()
  private var rawTimer: DispatchSourceTimer?
  private var collectorTasks: [Task<Void, Never>] = []

  override static func requiresMainQueueSetup() -> Bool { true }

  override func supportedEvents() -> [String]! {
    ["zkbrainState", "zkbrainBrain", "zkbrainRawBatch", "zkbrainMems", "zkbrainOta"]
  }

  override func startObserving() { hasListeners = true }
  override func stopObserving() { hasListeners = false }

  @objc func `init`(_ enableDebugLog: Bool, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.doInit(sdkConfig: ZKBrainConfig())
    startBatchTimer()
    startCollectors()
    emitEvent("zkbrainState", body: [
      "event": "connState",
      "state": ZKBrainManager.shared.connState.value.name,
      "scanState": ZKBrainManager.shared.scanState.value.name
    ])
    resolve(true)
    #else
    reject("IOS_FRAMEWORK_MISSING", "Link ZKBrainSDK XCFramework in Podfile", nil)
    #endif
  }

  @objc func startScan(_ timeoutMs: Double, continuous: Bool) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.startScan(timeoutMillis: Int64(timeoutMs), isContinuous: continuous)
    #endif
  }

  @objc func stopScan() {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.stopScan()
    #endif
  }

  @objc func connect(_ address: String) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.connect(address: address)
    #endif
  }

  @objc func connectBySn(_ sn: String) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.connectBySn(sn: sn)
    #endif
  }

  @objc func disconnect(_ address: String?) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    if let addr = address, !addr.isEmpty {
      ZKBrainManager.shared.disconnect(address: addr)
    } else {
      ZKBrainManager.shared.disconnect()
    }
    #endif
  }

  @objc func sendConfigCommand(_ config: NSDictionary) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    var dict: [String: String] = [:]
    for (k, v) in config { dict["\(k)"] = "\(v)" }
    ZKBrainManager.shared.sendConfigCommand(config: dict)
    #endif
  }

  @objc func writeAscii(_ address: String?, command: String) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    let addr = address ?? ZKBrainManager.shared.connectedDevice.value?.address ?? ""
    let data = command.data(using: .utf8) ?? Data()
    let arr = KotlinByteArray(size: Int32(data.count))
    for (i, b) in data.enumerated() { arr.set(index: Int32(i), value: Int8(bitPattern: b)) }
    ZKBrainManager.shared.writeCommand(address: addr, command: arr)
    #endif
  }

  @objc func queryHardwareErrorStatus() {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.queryHardwareErrorStatus()
    #endif
  }

  @objc func startScanDfu(_ timeoutMs: Double, targetSn: String?) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.startScanDfu(timeoutMillis: Int64(timeoutMs), targetSn: targetSn, deviceKey: nil)
    #endif
  }

  @objc func startOtaUpgrade(_ address: String, filePath: String, targetSn: String?) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.startOtaUpgrade(macAddress: address, filePath: filePath, targetSn: targetSn)
    #endif
  }

  @objc func abortOta() {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.abortOta()
    #endif
  }

  @objc func runSelfCheck(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    let r = ZKBrainManager.shared.runSelfCheck()
    let checks = r.checks.map { ["name": $0.name, "passed": $0.passed, "detail": $0.detail] }
    resolve(["sdkVersion": r.sdkVersion, "platform": r.platform, "allPassed": r.allPassed, "checks": checks])
    #else
    resolve(["allPassed": true, "platform": "iOS", "checks": []])
    #endif
  }

  @objc func exportDiagnosticArchive(_ outputPath: String?, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    resolve(ZKBrainManager.shared.exportDiagnosticArchive(outputPath: outputPath))
    #else
    resolve(nil)
    #endif
  }

  @objc func cloudConfigClient(_ baseUrl: String, clientKey: String, clientSecret: String) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    cloudMgr.configClient(
      baseUrl: baseUrl,
      clientKey: clientKey,
      clientSecret: clientSecret,
      presignedUploadProxyBaseUrl: nil,
      presignedUrlRewriter: nil
    )
    #endif
  }

  @objc func cloudConfigClientWithToken(_ baseUrl: String, token: String, signatureSecret: String, expiresInSeconds: Double) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    cloudMgr.configClientWithToken(
      baseUrl: baseUrl,
      token: token,
      signatureSecret: signatureSecret,
      expiresInSeconds: Int32(expiresInSeconds),
      tokenProvider: nil,
      presignedUploadProxyBaseUrl: nil,
      presignedUrlRewriter: nil
    )
    #endif
  }

  @objc func cloudSetExternalToken(_ token: String, signatureSecret: String, expiresInSeconds: Double, baseUrl: String) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    cloudMgr.setExternalToken(
      token: token,
      signatureSecret: signatureSecret,
      expiresInSeconds: Int32(expiresInSeconds),
      baseUrl: baseUrl
    )
    #endif
  }

  @objc func cloudHasBaseline(_ userId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      return try await self.cloudMgr.hasCloudBaseline(userId: userId, deviceModel: nil, sdkVersion: nil).boolValue
      #else
      return false
      #endif
    }
  }

  @objc func cloudStartBaseline(_ userId: String, sn: String?, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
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
      #else
      return ""
      #endif
    }
  }

  @objc func cloudFinishBaselineAndUpload(_ pollUntilEnabled: Bool, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.finishBaselineRecordingAndUpload(
        minUploadBytes: 0,
        pollUntilEnabled: pollUntilEnabled,
        skipQualityCheck: false,
        pollIntervalMs: 2000,
        pollMaxWaitMs: 60000,
        onUploadProgress: nil
      )
      return self.baselineUploadResultToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudFetchUserBaselines(_ userId: String, limit: Double, offset: Double, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let list = try await self.cloudMgr.fetchUserBaselines(userId: userId, limit: Int32(limit), offset: Int32(offset))
      return list.map { self.userBaselineToMap($0) }
      #else
      return []
      #endif
    }
  }

  @objc func cloudStart(_ userId: String, scene: String, taskType: String, sn: String?, sampleRate: Double, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let params = CloudRecordStartParams(
        userId: userId,
        sn: sn,
        scene: scene,
        taskType: taskType,
        fileName: nil,
        filename: nil,
        sampleRate: Int32(sampleRate),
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
      #else
      return ""
      #endif
    }
  }

  @objc func cloudFinishAndUpload(_ language: String, pollResult: Bool, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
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
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudCancel(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      try await self.cloudMgr.cancelRecording()
      #endif
      return nil
    }
  }

  @objc func cloudMarkEvent(_ eventName: String, eventCode: Double) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    cloudMgr.markEvent(event: EventOptions(eventName: eventName, eventCode: Int32(eventCode), extra: nil))
    #endif
  }

  @objc func cloudStartAnalysis(_ sessionId: String, language: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.startCloudSessionAnalysis(sessionId: sessionId, language: language)
      return ["id": r.id, "status": r.status]
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudFetchSessionHistory(_ page: Double, pageSize: Double, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.fetchSessionHistory(
        page: Int32(page), pageSize: Int32(pageSize), snFilter: nil, status: nil, startTime: nil, endTime: nil, keyword: nil
      )
      return [
        "total": r.total,
        "page": r.page,
        "pageSize": r.pageSize,
        "data": r.data.map { self.sessionDetailToMap($0) }
      ]
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudFetchUserSessionHistory(_ userId: String, limit: Double, offset: Double, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let list = try await self.cloudMgr.fetchUserSessionHistory(userId: userId, limit: Int32(limit), offset: Int32(offset))
      return list.map { self.sessionDetailToMap($0) }
      #else
      return []
      #endif
    }
  }

  @objc func cloudFetchSessionDetail(_ sessionId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.fetchSessionDetail(sessionId: sessionId)
      return self.sessionDetailToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudFetchReportPresign(_ sessionId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.fetchReportPresign(sessionId: sessionId)
      return self.reportPresignToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudPollReportPresign(_ sessionId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.pollReportPresignUntilComplete(
        sessionId: sessionId, intervalMs: 3000, maxWaitMs: 120000, onProgress: nil
      )
      return self.reportPresignToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudListPending(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let list = try await self.cloudMgr.listPendingSessions()
      return list.map { self.pendingToMap($0) }
      #else
      return []
      #endif
    }
  }

  @objc func cloudSyncAllPending(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let synced = try await self.cloudMgr.syncAllPendingSessions(language: "cn", pollResult: false, onItemProgress: nil)
      return synced.count
      #else
      return 0
      #endif
    }
  }

  @objc func cloudRetryPending(_ sessionId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.retryUploadPendingSession(
        sessionId: sessionId, language: "cn", pollResult: true,
        pollIntervalMs: 3000, pollMaxWaitMs: 120000, onUploadProgress: nil, onPollProgress: nil
      )
      return self.cloudResultToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudDeletePending(_ sessionId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      try await self.cloudMgr.deletePendingSession(sessionId: sessionId, deleteLocalFile: true)
      #endif
      return nil
    }
  }

  @objc func cloudListPendingBaselines(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let list = try await self.cloudMgr.listPendingBaselines()
      return list.map { self.pendingBaselineToMap($0) }
      #else
      return []
      #endif
    }
  }

  @objc func cloudSyncAllPendingBaselines(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let synced = try await self.cloudMgr.syncAllPendingBaselines(pollUntilEnabled: false, onItemProgress: nil)
      return synced.count
      #else
      return 0
      #endif
    }
  }

  @objc func cloudRegisterDevice(_ sn: String, name: String?, userId: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let req = DeviceRequest(
        id: nil, macAddress: nil, name: name, type: nil, firmwareVersion: nil,
        deviceModel: nil, sn: sn, userId: userId, pairTime: nil, upgradeTime: nil, updateTime: nil
      )
      let r = try await self.cloudMgr.registerDevice(device: req)
      return self.deviceResponseToMap(r)
      #else
      return [:]
      #endif
    }
  }

  @objc func cloudFetchDeviceBySn(_ sn: String, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    runCloudPromise(resolve, reject) {
      #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
      let r = try await self.cloudMgr.fetchDeviceBySn(sn: sn)
      return self.deviceResponseToMap(r)
      #else
      return [:]
      #endif
    }
  }

  private func runCloudPromise(_ resolve: @escaping RCTPromiseResolveBlock, _ reject: @escaping RCTPromiseRejectBlock, _ work: @escaping () async throws -> Any?) {
    Task {
      do {
        let value = try await work()
        DispatchQueue.main.async { resolve(value) }
      } catch {
        DispatchQueue.main.async { reject("CLOUD_ERR", error.localizedDescription, error) }
      }
    }
  }

  #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
  private var cloudMgr: ZKBrainCloudRecordManager {
    guard let mgr = ZKBrainCloudRecordManager.companion.value(forKey: "shared") as? ZKBrainCloudRecordManager else {
      fatalError("Failed to resolve ZKBrainCloudRecordManager.shared")
    }
    return mgr
  }

  private func cloudResultToMap(_ r: CloudRecordExecutionResult) -> [String: Any] {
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

  private func pendingToMap(_ p: PendingCloudSession) -> [String: Any] {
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
      "lastError": p.lastError as Any
    ]
  }

  private func pendingBaselineToMap(_ p: PendingCloudBaseline) -> [String: Any] {
    [
      "baselineId": p.baselineId,
      "userId": p.userId,
      "deviceModel": p.deviceModel,
      "sdkVersion": p.sdkVersion,
      "fileName": p.fileName,
      "minUploadBytes": p.minUploadBytes,
      "createdAt": p.createdAt,
      "retryCount": p.retryCount,
      "lastError": p.lastError as Any
    ]
  }

  private func userBaselineToMap(_ b: UserBaselineResponseData) -> [String: Any] {
    [
      "id": b.id,
      "userId": b.userId,
      "deviceModel": b.deviceModel as Any,
      "createdAt": b.createdAt as Any,
      "updatedAt": b.updatedAt as Any,
      "fileKey": b.fileKey as Any,
      "sdkVersion": b.sdkVersion as Any,
      "status": b.status
    ]
  }

  private func baselineUploadResultToMap(_ r: CloudBaselineUploadResult) -> [String: Any] {
    [
      "userId": r.userId,
      "fileKey": r.fileKey,
      "deviceModel": r.deviceModel,
      "sdkVersion": r.sdkVersion,
      "acceptedStatus": r.acceptedStatus,
      "userBaseline": r.userBaseline.map { userBaselineToMap($0) } as Any
    ]
  }

  private func sessionDetailToMap(_ s: SessionDetailResponseData) -> [String: Any] {
    [
      "id": s.id,
      "sessionId": s.displaySessionId,
      "userId": s.userId as Any,
      "sn": s.sn as Any,
      "scene": s.scene as Any,
      "taskType": s.taskType as Any,
      "status": s.status,
      "sessionLen": s.sessionLen?.intValue as Any,
      "effectiveLen": s.effectiveLen?.intValue as Any,
      "startTime": s.startTime as Any,
      "endTime": s.endTime as Any,
      "createTime": s.createTime as Any,
      "metricsDownloadUrl": s.metricsDownloadUrl as Any,
      "reportDownloadUrl": s.reportDownloadUrl as Any,
      "error": s.error as Any
    ]
  }

  private func reportPresignToMap(_ r: ReportPresignResponseData) -> [String: Any] {
    [
      "sessionId": r.sessionId,
      "status": r.status,
      "metricsDownloadUrl": r.metricsDownloadUrl as Any,
      "reportDownloadUrl": r.reportDownloadUrl as Any
    ]
  }

  private func deviceResponseToMap(_ d: DeviceResponseData) -> [String: Any] {
    [
      "id": d.id,
      "sn": d.sn as Any,
      "name": d.name as Any,
      "userId": d.userId as Any,
      "deviceModel": d.deviceModel as Any,
      "macAddress": d.macAddress as Any,
      "firmwareVersion": d.firmwareVersion as Any,
      "type": d.type?.intValue as Any,
      "pairTime": d.pairTime as Any,
      "upgradeTime": d.upgradeTime as Any,
      "updateTime": d.updateTime as Any,
      "sdkSecret": d.sdkSecret as Any,
      "tenantId": d.tenantId as Any
    ]
  }

  private func startCollectors() {
    guard collectorTasks.isEmpty else { return }
    collectorTasks.append(Task { [weak self] in
      for await st in ZKBrainManager.shared.connState {
        self?.emitEvent("zkbrainState", body: ["event": "connState", "state": st.name])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await sc in ZKBrainManager.shared.scanState {
        self?.emitEvent("zkbrainState", body: ["event": "scanState", "state": sc.name])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await list in ZKBrainManager.shared.scannedDevices {
        guard let self = self else { continue }
        self.emitEvent("zkbrainState", body: ["event": "scannedDevices", "devices": list.map { self.devMap($0) }])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await dev in ZKBrainManager.shared.connectedDevice {
        let mapped = dev.map { self?.devMap($0) ?? [:] }
        self?.emitEvent("zkbrainState", body: ["event": "connectedDevice", "device": mapped as Any])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await txt in ZKBrainManager.shared.commandResponse {
        self?.emitEvent("zkbrainState", body: ["event": "commandResponse", "text": txt])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await err in ZKBrainManager.shared.hardwareError {
        self?.emitEvent("zkbrainState", body: ["event": "hardwareError", "code": err.code, "message": err.message])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await b in ZKBrainManager.shared.brainData {
        guard let self = self else { continue }
        self.emitEvent("zkbrainBrain", body: self.brainMap(b))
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
        self?.emitEvent("zkbrainMems", body: ["type": "gravity", "x": Double(g.x), "y": Double(g.y), "z": Double(g.z)])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await q in ZKBrainManager.shared.quaternionData {
        self?.emitEvent("zkbrainMems", body: ["type": "quaternion", "q0": Double(q.q0), "q1": Double(q.q1), "q2": Double(q.q2), "q3": Double(q.q3)])
      }
    })
    collectorTasks.append(Task { [weak self] in
      for await p in ZKBrainManager.shared.otaProgress {
        self?.emitEvent("zkbrainOta", body: [
          "state": p.state.name,
          "percent": p.percent,
          "message": p.message,
          "speed": Double(p.speed),
          "error": p.error as Any
        ])
      }
    })
  }

  private func emitEvent(_ name: String, body: [String: Any]) {
    guard hasListeners else { return }
    DispatchQueue.main.async { [weak self] in
      guard let self = self, self.hasListeners else { return }
      self.sendEvent(withName: name, body: body)
    }
  }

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
        self.emitEvent("zkbrainRawBatch", body: ["samples": batch.map { Int($0) }])
      }
    }
    timer.resume()
    rawTimer = timer
  }

  private func devMap(_ d: ZKBrainDevice) -> [String: Any] {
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

  private func brainMap(_ b: MultiBrainEeg) -> [String: Any] {
    [
      "signal": b.signal,
      "attentionLevel": b.attentionLevel,
      "meditationDepth": b.meditationDepth,
      "batteryCapacity": b.batteryCapacity,
      "heartRateBPM": b.heartRateBPM,
      "temperature": Double(b.temperature),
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
}
