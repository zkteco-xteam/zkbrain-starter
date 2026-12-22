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

  @objc func recordStart(_ condition: String, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainRecordManager.shared.startRecording()
    if !condition.isEmpty {
      ZKBrainRecordManager.shared.startBaseline(options: BaselineOptions(condition: condition))
    }
    resolve(nil)
    #else
    reject("IOS_FRAMEWORK_MISSING", "Link zkbrain_parser.xcframework in Podfile", nil)
    #endif
  }

  @objc func recordMarkTask(_ name: String, code: Int) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainRecordManager.shared.stopBaseline()
    ZKBrainRecordManager.shared.startTask(options: TaskOptions(name: name, code: Int32(code)))
    ZKBrainRecordManager.shared.markEvent(options: EventOptions(name: name, code: Int32(code)))
    #endif
  }

  @objc func recordFinish(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    Task {
      do {
        let rr = try await ZKBrainRecordManager.shared.finishRecordingWithResult()
        DispatchQueue.main.async {
          resolve([
            "zipPath": rr.zipPath,
            "sessionId": rr.sessionId,
            "durationSeconds": rr.durationSeconds
          ])
        }
      } catch {
        DispatchQueue.main.async {
          reject("RECORD_ERR", error.localizedDescription, error)
        }
      }
    }
    #else
    reject("IOS_FRAMEWORK_MISSING", "Link zkbrain_parser.xcframework in Podfile", nil)
    #endif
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

  #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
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
