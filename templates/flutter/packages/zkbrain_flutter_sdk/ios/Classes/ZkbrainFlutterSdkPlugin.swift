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
      ZKBrainManager.shared.doInit(sdkConfig: ZKBrainConfig())
      startBatchTimer()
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
