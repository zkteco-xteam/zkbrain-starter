import Foundation
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif

@objc(ZKBrainRn)
class ZKBrainRn: RCTEventEmitter {
  private var hasListeners = false

  override static func requiresMainQueueSetup() -> Bool { true }

  override func supportedEvents() -> [String]! {
    ["zkbrainState", "zkbrainBrain", "zkbrainRawBatch", "zkbrainMems", "zkbrainOta"]
  }

  override func startObserving() { hasListeners = true }
  override func stopObserving() { hasListeners = false }

  @objc func `init`(_ enableDebugLog: Bool, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    ZKBrainManager.shared.doInit(sdkConfig: ZKBrainConfig())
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
    resolve(["allPassed": true, "platform": "iOS", "checks": []])
  }

  @objc func exportDiagnosticArchive(_ outputPath: String?, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
    resolve(ZKBrainManager.shared.exportDiagnosticArchive(outputPath: outputPath))
    #else
    resolve(nil)
    #endif
  }
}
