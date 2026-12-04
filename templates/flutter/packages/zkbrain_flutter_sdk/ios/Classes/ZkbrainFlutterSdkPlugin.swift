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
    default:
      result(FlutterMethodNotImplemented)
    }
    #else
    result(FlutterError(code: "IOS_FRAMEWORK_MISSING", message: "Link ZKBrainSDK / zkbrain_parser XCFramework in Xcode", details: nil))
    #endif
  }

  #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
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
