import SwiftUI
import CoreBluetooth
import UniformTypeIdentifiers
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif

// MARK: - MultiBrainEeg Extension & Field Mapping Contract (F11)
#if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
extension MultiBrainEeg {
    var attention: Int32 { Int32(attentionLevel) }
    var meditation: Int32 { Int32(meditationDepth) }
    var poorSignal: Int32 { Int32(signal) }
    var delta: Int32 { Int32(brainWaves.delta) }
    var theta: Int32 { Int32(brainWaves.theta) }
    var lowAlpha: Int32 { Int32(brainWaves.lowAlpha) }
    var highAlpha: Int32 { Int32(brainWaves.highAlpha) }
    var lowBeta: Int32 { Int32(brainWaves.lowBeta) }
    var highBeta: Int32 { Int32(brainWaves.highBeta) }
    var lowGamma: Int32 { Int32(brainWaves.lowGamma) }
    var midGamma: Int32 { Int32(brainWaves.middleGamma) }
}
#endif

/// 1:1 DeviceScreen & DeviceShowTable Clone - iOS SwiftUI Edition
/// Technical Support: ZKTeco Brain-Computer Interface Division

@MainActor
class BrainMonitorViewModel: ObservableObject {
    @Published var connectionStatus: String = "DISCONNECTED"
    @Published var connectedName: String = "Disconnected Device"
    @Published var connectedMac: String = "00:00:00:00:00:00"
    @Published var connectedModel: String = "--"
    @Published var connectedSn: String = "--"
    @Published var batteryLevel: Int = 0
    enum ActiveSheet: String, Identifiable {
        case scan, dfu, cloud, charts
        var id: String { rawValue }
    }

    @Published var showBluetoothPermissionAlert: Bool = false
    @Published var activeSheet: ActiveSheet? = nil
    @Published var isScanning: Bool = false
    private var hasStartedListening: Bool = false

    // 12 cognitive & hardware metrics
    @Published var attention: Int32 = 0
    @Published var meditation: Int32 = 0
    @Published var signalQuality: Int32 = 200
    @Published var rawEeg: Int32 = 0
    @Published var delta: Int32 = 0
    @Published var theta: Int32 = 0
    @Published var lowAlpha: Int32 = 0
    @Published var highAlpha: Int32 = 0
    @Published var lowBeta: Int32 = 0
    @Published var highBeta: Int32 = 0
    @Published var lowGamma: Int32 = 0
    @Published var midGamma: Int32 = 0

    // Rolling chart history buffers
    @Published var rawEegHistory: [Double] = []
    @Published var metricHistory: [String: [Double]] = [:]

    private func pushMetricHistory(_ key: String, _ value: Double) {
        var arr = metricHistory[key] ?? []
        if arr.count >= 60 {
            arr.removeFirst(arr.count - 59)
        }
        arr.append(value)
        metricHistory[key] = arr
    }

    // MEMS motion posture
    @Published var memsRoll: Double = 0.0
    @Published var memsPitch: Double = 0.0
    @Published var memsYaw: Double = 0.0
    @Published var memsQ0: Double = 1.0
    @Published var memsQ1: Double = 0.0
    @Published var memsQ2: Double = 0.0
    @Published var memsQ3: Double = 0.0

    // Channel & Chart Display Toggles
    @Published var isFp1Visible: Bool = true
    @Published var isFp2Visible: Bool = false
    @Published var chartToggles: [String: Bool] = [
        "Raw EEG": true,
        "Signal Quality": true,
        "Attention": true,
        "Meditation": true,
        "Delta": true,
        "Theta": true,
        "Low Alpha": true,
        "High Alpha": true,
        "Low Beta": true,
        "High Beta": true,
        "Low Gamma": true,
        "Middle Gamma": true
    ]

    @Published var scannedDevices: [ZKBrainDevice] = []
    @Published var dfuDevices: [ZKBrainDevice] = []
    @Published var connectedDeviceObj: ZKBrainDevice? = nil
    @Published var selectedDfuDevice: ZKBrainDevice? = nil
    @Published var selectedFirmwarePath: String? = nil
    @Published var selectedFirmwareName: String = "No firmware selected (.zip / .bin)"
    @Published var otaStateName: String = "IDLE"
    @Published var otaPercent: Int = 0
    @Published var otaSpeed: Float = 0
    @Published var otaMessage: String = "Ready for DFU firmware upgrade"
    @Published var commandInput: String = ""
    @Published var commandLogs: String = "[System] ZKBrain iOS SwiftUI console initialized successfully.\n"

    func addLog(_ text: String) {
        var lines = commandLogs.components(separatedBy: "\n")
        if lines.count > 120 {
            lines = Array(lines.suffix(120))
        }
        commandLogs = lines.joined(separator: "\n") + (commandLogs.hasSuffix("\n") || commandLogs.isEmpty ? "" : "\n") + "\(text)\n"
    }

    func sendConfig(key: String, value: String) {
        addLog("[TX >>] \(key):\(value)")
        ZKBrainManager.shared.sendConfigCommand(config: [key: value])
    }

    private func makeKotlinByteArray(_ bytes: [UInt8]) -> KotlinByteArray {
        let kBytes = KotlinByteArray(size: Int32(bytes.count))
        for (i, b) in bytes.enumerated() {
            kBytes.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        return kBytes
    }

    private func buildXmw20Frame(opCode: UInt8) -> KotlinByteArray {
        var packet = [UInt8](repeating: 0, count: 20)
        packet[0] = 0x77
        packet[1] = 0x01
        packet[2] = opCode
        let sum = (0x01 + Int(opCode)) & 0xFF
        packet[19] = UInt8(sum ^ 0xFF)
        return makeKotlinByteArray(packet)
    }

    func sendXmwCommand(opCode: UInt8, desc: String) {
        guard let dev = ZKBrainManager.shared.connectedDevice.value,
              connectionStatus == "CONNECTED" || connectionStatus == "READY" else {
            addLog("[TX >> XMW Simulated] \(desc) (0x\(String(format: "%02X", opCode)))")
            return
        }
        addLog("[TX >> XMW] \(desc) (0x\(String(format: "%02X", opCode)))")
        ZKBrainManager.shared.writeCommand(address: dev.address, command: buildXmw20Frame(opCode: opCode))
    }

    func sendCommand(_ cmd: String) {
        let trimmed = cmd.trimmingCharacters(in: .whitespacesAndNewlines)
        if trimmed.isEmpty { return }
        if trimmed.contains(":") {
            let parts = trimmed.split(separator: ":", maxSplits: 1).map(String.init)
            sendConfig(key: parts[0].trimmingCharacters(in: .whitespaces), value: parts.count > 1 ? parts[1].trimmingCharacters(in: .whitespaces) : "")
            return
        }
        addLog("[TX >>] \(trimmed)")
        guard let dev = ZKBrainManager.shared.connectedDevice.value,
              connectionStatus == "CONNECTED" || connectionStatus == "READY" else { return }
        let bytes = Array("\(trimmed)\n".utf8)
        let kBytes = KotlinByteArray(size: Int32(bytes.count))
        for (i, b) in bytes.enumerated() {
            kBytes.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        ZKBrainManager.shared.writeCommand(address: dev.address, command: kBytes)
    }

    func sendIgnitionBytes() {
        guard let dev = ZKBrainManager.shared.connectedDevice.value,
              connectionStatus == "CONNECTED" || connectionStatus == "READY" else {
            addLog("[TX >> XMW Simulated] Standard 20-byte ignition: 0x15 (Raw) + 0x17 (Band)")
            return
        }
        addLog("[TX >> XMW] Standard 20-byte ignition sent: 0x15 (Raw) + 0x17 (Band)")
        let address = dev.address
        ZKBrainManager.shared.writeCommand(address: address, command: buildXmw20Frame(opCode: 0x15))
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.12) {
            ZKBrainManager.shared.writeCommand(address: address, command: self.buildXmw20Frame(opCode: 0x17))
        }
    }

    func sendStopBytes() {
        guard let dev = ZKBrainManager.shared.connectedDevice.value,
              connectionStatus == "CONNECTED" || connectionStatus == "READY" else {
            addLog("[TX >> XMW Simulated] Standard 20-byte stop: 0x16 (Raw Off) + 0x18 (Band Off)")
            return
        }
        addLog("[TX >> XMW] Standard 20-byte stop sent: 0x16 (Raw Off) + 0x18 (Band Off)")
        let address = dev.address
        ZKBrainManager.shared.writeCommand(address: address, command: buildXmw20Frame(opCode: 0x16))
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.12) {
            ZKBrainManager.shared.writeCommand(address: address, command: self.buildXmw20Frame(opCode: 0x18))
        }
    }

    func toggleScan() {
        let auth = CBManager.authorization
        if auth == .denied || auth == .restricted {
            showBluetoothPermissionAlert = true
            addLog("[Permission] iOS Bluetooth permission denied. Please enable in Settings.")
            return
        }
        activeSheet = .scan
        isScanning = true
        ZKBrainManager.shared.startScan(timeoutMillis: 10000, isContinuous: false)
    }

    func connectDevice(_ device: ZKBrainDevice) {
        ZKBrainManager.shared.stopScan()
        isScanning = false
        activeSheet = nil
        ZKBrainManager.shared.connect(device: device)
        connectedName = device.name.isEmpty ? "ZKBrain Device" : device.name
        connectedMac = device.address
        connectedModel = device.model.isEmpty ? "ZKBrain" : device.model
        connectedSn = device.sn.isEmpty ? "--" : device.sn
        connectionStatus = "CONNECTING"
        addLog("[BLE] Connecting to device: \(connectedName) (\(connectedMac), Model: \(connectedModel))")
    }

    func disconnect() {
        ZKBrainManager.shared.disconnect()
        connectionStatus = "DISCONNECTED"
        addLog("[BLE] Device disconnected by user.")
    }

    func startDfuScan() {
        let auth = CBManager.authorization
        if auth == .denied || auth == .restricted {
            showBluetoothPermissionAlert = true
            addLog("[Permission] iOS Bluetooth permission denied.")
            return
        }
        let targetSn = connectedDeviceObj?.targetOtaSn
        let cleanSn = (targetSn?.isEmpty == false) ? targetSn : nil
        ZKBrainManager.shared.startScanDfu(timeoutMillis: 15000, targetSn: cleanSn, deviceKey: nil)
        otaMessage = "Scanning for DFU bootloader devices..."
        addLog("[DFU] Scanning DFU devices (targetSn=\(cleanSn ?? "ANY"))")
        activeSheet = .dfu
    }

    func stopDfuScan() {
        ZKBrainManager.shared.stopScanDfu()
    }

    func handleSelectedFirmwareUrl(_ url: URL) {
        let granted = url.startAccessingSecurityScopedResource()
        defer {
            if granted { url.stopAccessingSecurityScopedResource() }
        }
        do {
            let fileName = url.lastPathComponent
            let destUrl = FileManager.default.temporaryDirectory.appendingPathComponent(fileName)
            if FileManager.default.fileExists(atPath: destUrl.path) {
                try FileManager.default.removeItem(at: destUrl)
            }
            try FileManager.default.copyItem(at: url, to: destUrl)
            let attrs = try FileManager.default.attributesOfItem(atPath: destUrl.path)
            let sizeKB = ((attrs[.size] as? NSNumber)?.intValue ?? 0) / 1024
            selectedFirmwarePath = destUrl.path
            selectedFirmwareName = "\(fileName) (\(sizeKB) KB)"
            addLog("[DFU] Firmware ready: \(fileName)")
        } catch {
            otaMessage = "Failed to load firmware: \(error.localizedDescription)"
            addLog("[DFU] Firmware load error: \(error.localizedDescription)")
        }
    }

    func startOtaUpgrade() {
        guard let target = selectedDfuDevice ?? connectedDeviceObj else {
            otaMessage = "Please select a target device first."
            return
        }
        guard let fwPath = selectedFirmwarePath, !fwPath.isEmpty else {
            otaMessage = "Please select a firmware file (.zip / .bin)."
            return
        }
        stopDfuScan()
        let cleanSn = target.targetOtaSn.isEmpty ? nil : target.targetOtaSn
        ZKBrainManager.shared.startOtaUpgrade(macAddress: target.address, filePath: fwPath, targetSn: cleanSn)
        addLog("[DFU] Starting OTA -> \(target.address), file=\(selectedFirmwareName)")
    }

    func abortOta() {
        ZKBrainManager.shared.abortOta()
        addLog("[DFU] OTA aborted by user.")
    }

    func startListeningData() {
        guard !hasStartedListening else { return }
        hasStartedListening = true

        // Initialize ZKBrain iOS SDK (required before scanning, connecting, or collecting flows)
        ZKBrainManager.shared.doInit(sdkConfig: ZKBrainConfig())
        ZKBrainManager.shared.setLogEnabled(enableConsole: true, enableFile: false)

        Task {
            for await eeg in ZKBrainManager.shared.brainData {
                print("[SwiftUI] brainData received: sig=\(eeg.signal) att=\(eeg.attentionLevel) med=\(eeg.meditationDepth) bat=\(eeg.batteryCapacity)")
                #if canImport(ZKBrainSDK) || canImport(zkbrain_parser)
                self.attention = Int32(eeg.attentionLevel)
                self.meditation = Int32(eeg.meditationDepth)
                self.signalQuality = Int32(eeg.signal)
                if eeg.batteryCapacity > 0 {
                    self.batteryLevel = Int(eeg.batteryCapacity)
                }
                self.delta = Int32(eeg.brainWaves.delta)
                self.theta = Int32(eeg.brainWaves.theta)
                self.lowAlpha = Int32(eeg.brainWaves.lowAlpha)
                self.highAlpha = Int32(eeg.brainWaves.highAlpha)
                self.lowBeta = Int32(eeg.brainWaves.lowBeta)
                self.highBeta = Int32(eeg.brainWaves.highBeta)
                self.lowGamma = Int32(eeg.brainWaves.lowGamma)
                self.midGamma = Int32(eeg.brainWaves.middleGamma)
                #else
                self.attention = eeg.attention
                self.meditation = eeg.meditation
                self.signalQuality = eeg.poorSignal
                self.delta = eeg.delta
                self.theta = eeg.theta
                self.lowAlpha = eeg.lowAlpha
                self.highAlpha = eeg.highAlpha
                self.lowBeta = eeg.lowBeta
                self.highBeta = eeg.highBeta
                self.lowGamma = eeg.lowGamma
                self.midGamma = eeg.midGamma
                #endif
                self.addLog("[EEG <<] sig=\(self.signalQuality) att=\(self.attention) med=\(self.meditation) bat=\(self.batteryLevel)% δ=\(self.delta)")
                self.pushMetricHistory("Signal Quality", Double(self.signalQuality))
                self.pushMetricHistory("Attention", Double(self.attention))
                self.pushMetricHistory("Meditation", Double(self.meditation))
                self.pushMetricHistory("Delta", Double(self.delta))
                self.pushMetricHistory("Theta", Double(self.theta))
                self.pushMetricHistory("Low Alpha", Double(self.lowAlpha))
                self.pushMetricHistory("High Alpha", Double(self.highAlpha))
                self.pushMetricHistory("Low Beta", Double(self.lowBeta))
                self.pushMetricHistory("High Beta", Double(self.highBeta))
                self.pushMetricHistory("Low Gamma", Double(self.lowGamma))
                self.pushMetricHistory("Middle Gamma", Double(self.midGamma))
            }
        }

        Task.detached(priority: .utility) { [weak self] in
            var lastRawUiUpdate = Date.distantPast
            var rawBuffer: [Double] = []
            for await raw in ZKBrainManager.shared.rawdata {
                let val = raw.int32Value
                if rawBuffer.count >= 256 {
                    rawBuffer.removeFirst(rawBuffer.count - 255)
                }
                rawBuffer.append(Double(val))
                let now = Date()
                if now.timeIntervalSince(lastRawUiUpdate) >= 0.05 {
                    lastRawUiUpdate = now
                    let snapshot = rawBuffer
                    await MainActor.run {
                        self?.rawEeg = val
                        self?.rawEegHistory = snapshot
                    }
                }
            }
        }

        Task {
            for await g in ZKBrainManager.shared.gravityData {
                self.memsPitch = Double(g.x)
                self.memsRoll = Double(g.y)
                self.memsYaw = Double(g.z)
            }
        }

        Task {
            for await q in ZKBrainManager.shared.quaternionData {
                self.memsQ0 = Double(q.q0)
                self.memsQ1 = Double(q.q1)
                self.memsQ2 = Double(q.q2)
                self.memsQ3 = Double(q.q3)
            }
        }

        Task {
            for await conn in ZKBrainManager.shared.connState {
                self.connectionStatus = conn.name
                self.addLog("[BLE State] \(conn.name)")
            }
        }

        Task {
            for await evt in ZKBrainManager.shared.disconnectedEvent {
                self.addLog("[BLE Disconnected] \(evt.device.name) reason=\(evt.reason.name)")
            }
        }

        Task {
            for await scan in ZKBrainManager.shared.scanState {
                self.isScanning = (scan == .scanning)
            }
        }

        Task {
            for await dev in ZKBrainManager.shared.connectedDevice {
                self.connectedDeviceObj = dev
                if let dev = dev {
                    print("[SwiftUI] connectedDevice updated: name=\(dev.name) model=\(dev.model) sn=\(dev.sn)")
                    self.connectedName = dev.name.isEmpty ? "Paired Device" : dev.name
                    self.connectedMac = dev.address
                    if !dev.model.isEmpty {
                        self.connectedModel = dev.model
                    }
                    if !dev.sn.isEmpty {
                        self.connectedSn = dev.sn
                    }
                } else {
                    self.connectedSn = "--"
                    self.batteryLevel = 0
                }
            }
        }

        Task {
            for await list in ZKBrainManager.shared.scannedDevices {
                self.scannedDevices = list
            }
        }

        Task {
            for await dfuList in ZKBrainManager.shared.dfuDevices {
                self.dfuDevices = dfuList
            }
        }

        Task {
            for await progress in ZKBrainManager.shared.otaProgress {
                self.otaStateName = progress.state.name
                self.otaPercent = Int(progress.percent)
                self.otaSpeed = progress.speed
                if let err = progress.error, !err.isEmpty {
                    self.otaMessage = "Error: \(err)"
                } else if !progress.message.isEmpty {
                    self.otaMessage = progress.message
                } else {
                    self.otaMessage = progress.state.name
                }
            }
        }

        Task {
            for await resp in ZKBrainManager.shared.commandResponse {
                self.addLog("[RX <<] \(resp)")
            }
        }
    }
}

struct ContentView: View {
    @StateObject private var vm = BrainMonitorViewModel()
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 12) {
                    DeviceStatusCard(vm: vm)
                    ChannelSettingsCard(vm: vm)
                    ChartDisplaySettingsCard(vm: vm)
                    NeuroSkyConsoleCard(vm: vm)
                    ZKBrainConsoleCard(vm: vm)
                    DeviceShowTable(vm: vm)

                    Spacer().frame(height: 20)
                }
                .padding(.horizontal, 12)
                .padding(.top, 8)
            }
            .background(Color(UIColor.systemGroupedBackground))
            .navigationTitle(i18n.t("设备管理", "Device Management"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .navigationBarTrailing) {
                    Button(action: { vm.toggleScan() }) {
                        HStack(spacing: 3) {
                            Image(systemName: "magnifyingglass")
                            Text(i18n.t("搜索", "Search")).font(.caption)
                        }
                    }
                    Button(action: {
                        vm.activeSheet = .dfu
                    }) {
                        HStack(spacing: 3) {
                            Image(systemName: "arrow.triangle.2.circlepath")
                            Text("DFU").font(.caption)
                        }
                    }
                    Button(action: {
                        vm.activeSheet = .cloud
                    }) {
                        HStack(spacing: 3) {
                            Image(systemName: "icloud.and.arrow.up")
                            Text(i18n.t("云录制", "Cloud")).font(.caption)
                        }
                    }
                    Button(action: {
                        vm.activeSheet = .charts
                    }) {
                        HStack(spacing: 3) {
                            Image(systemName: "waveform.path.ecg")
                            Text(i18n.t("图表", "Charts")).font(.caption)
                        }
                    }
                    LangToggleButton()
                }
            }
            .onAppear {
                vm.startListeningData()
            }
            .sheet(item: $vm.activeSheet) { sheet in
                sheetContent(for: sheet)
            }
            .alert(i18n.t("需要蓝牙权限", "Bluetooth Permission Required"), isPresented: $vm.showBluetoothPermissionAlert) {
                Button(i18n.t("前往设置", "Settings")) {
                    if let url = URL(string: UIApplication.openSettingsURLString) {
                        UIApplication.shared.open(url)
                    }
                }
                Button(i18n.t("取消", "Cancel"), role: .cancel) {}
            } message: {
                Text(i18n.t("请在 iOS 系统设置中允许蓝牙权限，以扫描并连接 ZKBrain 脑电设备。", "Please allow Bluetooth access in iOS Settings to scan and connect ZKBrain BCI devices."))
            }
        }
    }

    @ViewBuilder
    private func sheetContent(for sheet: BrainMonitorViewModel.ActiveSheet) -> some View {
        switch sheet {
        case .scan:
            BleScanSheet(vm: vm)
        case .dfu:
            DfuUpgradeSheet(vm: vm)
        case .cloud:
            CloudRecordView(vm: vm)
        case .charts:
            ChartsView(vm: vm)
        }
    }
}

struct DeviceStatusCard: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    var isConnected: Bool {
        vm.connectionStatus == "CONNECTED" || vm.connectionStatus == "READY"
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Circle()
                    .fill(isConnected ? Color.green : (vm.connectionStatus == "CONNECTING" ? Color.orange : Color.red))
                    .frame(width: 10, height: 10)
                Text(isConnected ? i18n.t("已就绪", "READY") : (vm.connectionStatus == "CONNECTING" ? i18n.t("连接中", "CONNECTING") : i18n.t("未连接", "DISCONNECTED")))
                    .font(.subheadline).bold()
                    .foregroundColor(isConnected ? .green : .secondary)

                Spacer()

                HStack(spacing: 4) {
                    Text("🔋").font(.caption2)
                    Text("\(vm.batteryLevel)%")
                        .font(.caption2).bold()
                        .foregroundColor(.green)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 3)
                .background(Color.green.opacity(0.15))
                .cornerRadius(10)
            }

            Text(vm.connectedName == "Disconnected Device" ? i18n.t("未连接设备", "Disconnected Device") : vm.connectedName)
                .font(.title3).bold()
                .foregroundColor(.primary)

            Text("MAC: \(vm.connectedMac)  |  \(i18n.t("型号", "Model")): \(vm.connectedModel)  |  SN: \(vm.connectedSn)")
                .font(.caption)
                .foregroundColor(.secondary)

            HStack(spacing: 8) {
                BadgeView(text: i18n.t("ZKBrain 核心", "ZKBrain Core"), color: .blue)
                BadgeView(text: i18n.t("单通道 (FP1)", "Single-Ch (FP1)"), color: .teal)
                BadgeView(text: "ASCII + MEMS", color: .purple)
                BadgeView(text: "\(i18n.t("型号", "Model")): \(vm.connectedModel)", color: .blue)
            }

            Button(action: {
                if isConnected {
                    vm.disconnect()
                } else {
                    vm.toggleScan()
                }
            }) {
                HStack {
                    Spacer()
                    Image(systemName: isConnected ? "link.badge.plus" : "magnifyingglass")
                    Text(isConnected ? i18n.t("断开连接", "Disconnect") : i18n.t("扫描连接", "Scan & Connect"))
                        .font(.subheadline).bold()
                    Spacer()
                }
                .padding(.vertical, 8)
                .background(isConnected ? Color.red : Color.blue)
                .foregroundColor(.white)
                .cornerRadius(8)
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct BadgeView: View {
    let text: String
    let color: Color

    var body: some View {
        Text(text)
            .font(.system(size: 11, weight: .semibold))
            .foregroundColor(color)
            .padding(.horizontal, 6)
            .padding(.vertical, 3)
            .background(color.opacity(0.12))
            .cornerRadius(4)
    }
}

struct ChannelSettingsCard: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 6) {
                Image(systemName: "slider.horizontal.3")
                    .foregroundColor(.secondary)
                Text(i18n.t("通道设置", "Channel Settings"))
                    .font(.subheadline).bold()
            }

            HStack(spacing: 20) {
                Toggle(isOn: $vm.isFp1Visible) {
                    Text(i18n.t("左通道 (FP1)", "Left (FP1)")).font(.caption).bold()
                }
                .toggleStyle(CheckboxToggleStyle())

                Toggle(isOn: $vm.isFp2Visible) {
                    Text(i18n.t("右通道 (FP2) [暂不支持]", "Right (FP2) [Unsupported]")).font(.caption).foregroundColor(.secondary)
                }
                .toggleStyle(CheckboxToggleStyle())
                .disabled(true)
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct CheckboxToggleStyle: ToggleStyle {
    func makeBody(configuration: Configuration) -> some View {
        HStack {
            Image(systemName: configuration.isOn ? "checkmark.square.fill" : "square")
                .foregroundColor(configuration.isOn ? .blue : .gray)
                .onTapGesture { configuration.isOn.toggle() }
            configuration.label
        }
    }
}

struct ChartDisplaySettingsCard: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    let titles = [
        "Raw EEG", "Signal Quality", "Attention", "Meditation",
        "Delta", "Theta", "Low Alpha", "High Alpha",
        "Low Beta", "High Beta", "Low Gamma", "Middle Gamma"
    ]

    private func chartLabel(_ key: String) -> String {
        switch key {
        case "Raw EEG": return i18n.t("原始脑电", "Raw EEG")
        case "Signal Quality": return i18n.t("信号质量", "Signal Quality")
        case "Attention": return i18n.t("专注度", "Attention")
        case "Meditation": return i18n.t("放松度", "Meditation")
        case "Delta": return i18n.t("Delta 波", "Delta")
        case "Theta": return i18n.t("Theta 波", "Theta")
        case "Low Alpha": return i18n.t("低 Alpha", "Low Alpha")
        case "High Alpha": return i18n.t("高 Alpha", "High Alpha")
        case "Low Beta": return i18n.t("低 Beta", "Low Beta")
        case "High Beta": return i18n.t("高 Beta", "High Beta")
        case "Low Gamma": return i18n.t("低 Gamma", "Low Gamma")
        case "Middle Gamma": return i18n.t("中 Gamma", "Middle Gamma")
        default: return key
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 6) {
                Image(systemName: "chart.xyaxis.line")
                    .foregroundColor(.secondary)
                Text(i18n.t("图表显示设置", "Chart Display Settings"))
                    .font(.subheadline).bold()
            }

            LazyVGrid(columns: [GridItem(.adaptive(minimum: 95))], spacing: 6) {
                ForEach(titles, id: \.self) { title in
                    let isChecked = vm.chartToggles[title] ?? true
                    Button(action: {
                        vm.chartToggles[title] = !isChecked
                        vm.addLog("[Chart] Toggle display for \(title): \(!isChecked)")
                    }) {
                        Text(chartLabel(title))
                            .font(.system(size: 11, weight: .medium))
                            .lineLimit(1)
                            .padding(.horizontal, 8)
                            .padding(.vertical, 5)
                            .frame(maxWidth: .infinity)
                            .background(isChecked ? Color.blue : Color(.secondarySystemBackground))
                            .foregroundColor(isChecked ? .white : .primary)
                            .cornerRadius(6)
                    }
                }
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct NeuroSkyConsoleCard: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 6) {
                Text("⚙️")
                Text(i18n.t("NeuroSky / MindWave 协议控制台", "NeuroSky / MindWave Protocol Console"))
                    .font(.subheadline).bold()
            }
            Text(i18n.t("1. 数据流控制 (Raw 与 8 频段能量)", "1. Stream Control (Raw & 8-Band Power)"))
                .font(.caption.bold()).foregroundColor(.secondary)
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 120))], spacing: 6) {
                ActionBtn(label: i18n.t("开启Raw(0x15)", "Start Raw(0x15)"), color: .green) {
                    vm.sendXmwCommand(opCode: 0x15, desc: "Start Raw stream")
                }
                ActionBtn(label: i18n.t("关闭Raw(0x16)", "Stop Raw(0x16)"), color: .red) {
                    vm.sendXmwCommand(opCode: 0x16, desc: "Stop Raw stream")
                }
                ActionBtn(label: i18n.t("开启频段(0x17)", "Start 8-Band(0x17)"), color: .blue) {
                    vm.sendXmwCommand(opCode: 0x17, desc: "Start 8-band stream")
                }
                ActionBtn(label: i18n.t("关闭频段(0x18)", "Stop 8-Band(0x18)"), color: .purple) {
                    vm.sendXmwCommand(opCode: 0x18, desc: "Stop 8-band stream")
                }
            }

            Text(i18n.t("2. 50Hz/60Hz 工频陷波滤波", "2. 50Hz/60Hz Notch Filter"))
                .font(.caption.bold()).foregroundColor(.secondary)
                .padding(.top, 4)
            HStack(spacing: 8) {
                ActionBtn(label: i18n.t("50Hz 陷波 (0x1B)", "50Hz Notch (0x1B)"), color: .teal) {
                    vm.sendXmwCommand(opCode: 0x1B, desc: "Set 50Hz notch filter")
                }
                ActionBtn(label: i18n.t("60Hz 陷波 (0x1C)", "60Hz Notch (0x1C)"), color: .blue) {
                    vm.sendXmwCommand(opCode: 0x1C, desc: "Set 60Hz notch filter")
                }
            }

        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct ZKBrainConsoleCard: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 6) {
                Text("🧠")
                Text(i18n.t("ZKBrain 自研设备控制台", "ZKBrain Proprietary Device Console"))
                    .font(.subheadline).bold()
            }
            Text(i18n.t("支持 ASCII 控制、MEMS 姿态感知、采样率切换与终端监控", "Supports ASCII control, MEMS posture sensing, sample rate switching and terminal monitor"))
                .font(.caption2).foregroundColor(.secondary)

            LazyVGrid(columns: [GridItem(.adaptive(minimum: 105))], spacing: 6) {
                ActionBtn(label: i18n.t("查询版本", "Version"), color: .blue) {
                    vm.sendConfig(key: "version", value: "?")
                }
                ActionBtn(label: i18n.t("开启脑电", "Start EEG"), color: .green) {
                    vm.sendConfig(key: "eeg_data_on", value: "1")
                }
                ActionBtn(label: i18n.t("关闭脑电", "Stop EEG"), color: .red) {
                    vm.sendConfig(key: "eeg_data_on", value: "0")
                }
                ActionBtn(label: i18n.t("开启频段", "Start Band"), color: .green) {
                    vm.sendConfig(key: "eeg_band_on", value: "1")
                }
                ActionBtn(label: i18n.t("关闭频段", "Stop Band"), color: .red) {
                    vm.sendConfig(key: "eeg_band_on", value: "0")
                }
                ActionBtn(label: i18n.t("256Hz 采样", "256Hz Rate"), color: .gray) {
                    vm.sendConfig(key: "eeg_data_rate", value: "2")
                }
                ActionBtn(label: i18n.t("512Hz 采样", "512Hz Rate"), color: .gray) {
                    vm.sendConfig(key: "eeg_data_rate", value: "1")
                }
                ActionBtn(label: i18n.t("开启 MEMS", "Start MEMS"), color: .teal) {
                    vm.sendConfig(key: "mems_on", value: "1")
                }
                ActionBtn(label: i18n.t("关闭 MEMS", "Stop MEMS"), color: .gray) {
                    vm.sendConfig(key: "mems_on", value: "0")
                }
                ActionBtn(label: i18n.t("扫描 DFU", "DFU Scan"), color: .purple) {
                    vm.startDfuScan()
                }
            }

            VStack(alignment: .leading, spacing: 3) {
                Text(i18n.t("📐 实时 MEMS 姿态 (欧拉角与四元数)", "📐 Realtime MEMS Posture (Euler & Quaternion)"))
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(.secondary)
                Text(String(format: "Euler:  Roll: %.1f°   Pitch: %.1f°   Yaw: %.1f°", vm.memsRoll, vm.memsPitch, vm.memsYaw))
                    .font(.system(size: 11, design: .monospaced))
                Text(String(format: "Quat:   Q0: %.3f  Q1: %.3f  Q2: %.3f  Q3: %.3f", vm.memsQ0, vm.memsQ1, vm.memsQ2, vm.memsQ3))
                    .font(.system(size: 11, design: .monospaced))
                    .foregroundColor(.secondary)
            }
            .padding(8)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color(.secondarySystemBackground))
            .cornerRadius(6)

            HStack(spacing: 8) {
                TextField(i18n.t("自定义指令 (如 mems_on:1 或 sample_rate:512)", "Custom command (e.g. mems_on:1 or sample_rate:512)"), text: $vm.commandInput)
                    .textFieldStyle(.roundedBorder)
                    .font(.system(size: 12))

                Button(i18n.t("发送", "Send")) {
                    vm.sendCommand(vm.commandInput)
                }
                .font(.system(size: 11, weight: .bold))
                .padding(.horizontal, 12)
                .padding(.vertical, 7)
                .background(Color.blue)
                .foregroundColor(.white)
                .cornerRadius(6)
            }

            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(i18n.t("终端日志监控:", "Terminal Monitor:"))
                        .font(.caption2).foregroundColor(.gray)
                    Spacer()
                    Button(i18n.t("清空", "Clear")) {
                        vm.commandLogs = ""
                    }
                    .font(.caption2).foregroundColor(.cyan)
                }

                ScrollViewReader { proxy in
                    ScrollView {
                        Text(vm.commandLogs.isEmpty ? i18n.t("等待指令响应...\n", "Waiting for command responses...\n") : vm.commandLogs)
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(.green)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(6)
                            .id("LOG_BOTTOM")
                    }
                    .onChange(of: vm.commandLogs) { _ in
                        withAnimation(.easeOut(duration: 0.15)) {
                            proxy.scrollTo("LOG_BOTTOM", anchor: .bottom)
                        }
                    }
                }
                .frame(height: 95)
                .background(Color.black.opacity(0.9))
                .cornerRadius(6)
            }
            .padding(8)
            .background(Color.black)
            .cornerRadius(8)
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct ActionBtn: View {
    let label: String
    let color: Color
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(label)
                .font(.system(size: 11, weight: .medium))
                .padding(.horizontal, 6)
                .padding(.vertical, 6)
                .frame(maxWidth: .infinity)
                .background(color.opacity(0.12))
                .foregroundColor(color)
                .cornerRadius(6)
                .overlay(RoundedRectangle(cornerRadius: 6).stroke(color.opacity(0.3), lineWidth: 1))
        }
    }
}

struct DeviceShowTable: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    let pinkBg = Color(red: 1.0, green: 0.894, blue: 0.882)    // #FFE4E1
    let cyanBg = Color(red: 0.878, green: 1.0, blue: 1.0)       // #E0FFFF
    let yellowBg = Color(red: 0.941, green: 0.902, blue: 0.549) // #F0E68C

    var body: some View {
        VStack(spacing: 8) {
            Text("\(i18n.t("设备 MAC", "Device MAC")): \(vm.connectedMac)")
                .font(.system(size: 12, weight: .bold, design: .monospaced))
                .foregroundColor(.white)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 6)
                .background(Color(red: 0.12, green: 0.16, blue: 0.23))
                .cornerRadius(6)

            VStack(spacing: 1) {
                // Row 1: Signal (SQ) [Pink] | Attention [Cyan] | Meditation [Yellow]
                HStack(spacing: 1) {
                    TableCell(label: i18n.t("信号质量 (SQ)", "Signal (SQ)"), value: "\(vm.signalQuality)", bg: pinkBg)
                    TableCell(label: i18n.t("专注度", "Attention"), value: "\(vm.attention)", bg: cyanBg)
                    TableCell(label: i18n.t("放松度", "Meditation"), value: "\(vm.meditation)", bg: yellowBg)
                }
                // Row 2: Delta (δ) [Pink] | Theta (θ) [Cyan] | Low Alpha (α1) [Yellow]
                HStack(spacing: 1) {
                    TableCell(label: "Delta (δ)", value: "\(vm.delta)", bg: pinkBg)
                    TableCell(label: "Theta (θ)", value: "\(vm.theta)", bg: cyanBg)
                    TableCell(label: i18n.t("低 Alpha (α1)", "Low Alpha (α1)"), value: "\(vm.lowAlpha)", bg: yellowBg)
                }
                // Row 3: Low Beta (β1) [Pink] | High Beta (β2) [Cyan] | Low Gamma (γ1) [Yellow]
                HStack(spacing: 1) {
                    TableCell(label: i18n.t("低 Beta (β1)", "Low Beta (β1)"), value: "\(vm.lowBeta)", bg: pinkBg)
                    TableCell(label: i18n.t("高 Beta (β2)", "High Beta (β2)"), value: "\(vm.highBeta)", bg: cyanBg)
                    TableCell(label: i18n.t("低 Gamma (γ1)", "Low Gamma (γ1)"), value: "\(vm.lowGamma)", bg: yellowBg)
                }
                // Row 4: Mid Gamma (γ2) [Pink] | Battery [Cyan] | Raw Rate [Yellow]
                HStack(spacing: 1) {
                    TableCell(label: i18n.t("中 Gamma (γ2)", "Mid Gamma (γ2)"), value: "\(vm.midGamma)", bg: pinkBg)
                    TableCell(label: i18n.t("电量", "Battery"), value: "\(vm.batteryLevel)%", bg: cyanBg)
                    TableCell(label: i18n.t("采样率", "Raw Rate"), value: "512 Hz", bg: yellowBg)
                }
            }
            .border(Color.gray.opacity(0.3), width: 1)
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.04), radius: 3, x: 0, y: 1)
    }
}

struct TableCell: View {
    let label: String
    let value: String
    let bg: Color

    var body: some View {
        VStack(spacing: 2) {
            Text(label)
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(Color(red: 0.2, green: 0.25, blue: 0.33))
            Text(value)
                .font(.system(size: 12, weight: .bold, design: .monospaced))
                .foregroundColor(.black)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 8)
        .background(bg)
    }
}

struct BleScanSheet: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        NavigationView {
            VStack(alignment: .leading, spacing: 10) {
                Text(vm.isScanning ? i18n.t("正在扫描附近的蓝牙脑电设备...", "Scanning for nearby BLE BCI devices...") : i18n.t("扫描已完成", "Scan completed"))
                    .font(.caption).foregroundColor(.secondary)

                if vm.scannedDevices.isEmpty {
                    Spacer()
                    VStack(spacing: 8) {
                        Image(systemName: "antenna.radiowaves.left.and.right")
                            .font(.largeTitle).foregroundColor(.gray)
                        Text(i18n.t("未发现脑电设备，请确认设备已开机。", "No BCI devices found. Please ensure device is powered on."))
                            .font(.caption).foregroundColor(.gray)
                    }
                    .frame(maxWidth: .infinity)
                    Spacer()
                } else {
                    List(vm.scannedDevices, id: \.address) { dev in
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(dev.name.isEmpty ? i18n.t("未知设备", "Unknown Device") : dev.name)
                                    .font(.subheadline).bold()
                                Text("\(dev.address)" + (dev.model.isEmpty ? "" : "  |  \(i18n.t("型号", "Model")): \(dev.model)") + "  |  RSSI: \(dev.rssi) dBm")
                                    .font(.caption2).foregroundColor(.secondary)
                            }
                            Spacer()
                            Button(i18n.t("连接", "Connect")) {
                                vm.connectDevice(dev)
                            }
                            .font(.caption.weight(.bold))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 4)
                            .background(Color.green)
                            .foregroundColor(.white)
                            .cornerRadius(6)
                        }
                    }
                }
            }
            .padding()
            .navigationTitle(i18n.t("搜索脑电设备", "Search BCI Devices"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button(i18n.t("取消", "Cancel")) {
                        vm.activeSheet = nil
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button(vm.isScanning ? i18n.t("扫描中", "Scanning") : i18n.t("重新扫描", "Rescan")) {
                        vm.toggleScan()
                    }
                }
            }
        }
    }
}

struct DfuUpgradeSheet: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared
    @State private var showFileImporter = false

    private var activeTarget: ZKBrainDevice? {
        vm.selectedDfuDevice ?? vm.connectedDeviceObj
    }

    private var isOtaBusy: Bool {
        vm.otaStateName == "PREPARING" ||
        vm.otaStateName == "CONNECTING" ||
        vm.otaStateName == "STARTING" ||
        vm.otaStateName == "UPLOADING"
    }

    var body: some View {
        NavigationView {
            VStack(alignment: .leading, spacing: 12) {
                // 1. Firmware selection
                HStack {
                    Text(vm.selectedFirmwarePath == nil ? i18n.t("未选择固件 (.zip / .bin)", "No firmware selected (.zip / .bin)") : vm.selectedFirmwareName)
                        .font(.caption)
                        .foregroundColor(.primary)
                        .lineLimit(1)
                    Spacer()
                    Button(i18n.t("选择固件 (.zip/.bin)", "Select .zip/.bin")) {
                        showFileImporter = true
                    }
                    .font(.caption.weight(.bold))
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(Color.blue.opacity(0.15))
                    .foregroundColor(.blue)
                    .cornerRadius(6)
                    .disabled(isOtaBusy)
                }
                .padding(10)
                .background(Color(.secondarySystemBackground))
                .cornerRadius(8)

                // 2. Active target info
                Text("\(i18n.t("目标设备", "Target")): \(activeTarget.map { "\($0.name.isEmpty ? i18n.t("设备", "Device") : $0.name) (SN: \($0.targetOtaSn.isEmpty ? "--" : $0.targetOtaSn))" } ?? i18n.t("未选择", "None selected"))")
                    .font(.caption.weight(.semibold))
                    .foregroundColor(.secondary)

                // 3. DFU devices list
                List {
                    if let connected = vm.connectedDeviceObj,
                       !vm.dfuDevices.contains(where: { $0.address == connected.address }) {
                        Button(action: { vm.selectedDfuDevice = connected }) {
                            HStack {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text("\(connected.name.isEmpty ? i18n.t("已连接设备", "Connected Device") : connected.name) (\(i18n.t("已连接", "Connected")))")
                                        .font(.subheadline.weight(.bold))
                                        .foregroundColor(.primary)
                                    Text("OTA SN: \(connected.targetOtaSn.isEmpty ? "--" : connected.targetOtaSn)")
                                        .font(.caption2)
                                        .foregroundColor(.secondary)
                                }
                                Spacer()
                                Text(activeTarget?.address == connected.address ? i18n.t("已选", "Selected") : i18n.t("选择", "Select"))
                                    .font(.caption.weight(.bold))
                                    .foregroundColor(.blue)
                            }
                        }
                        .disabled(isOtaBusy)
                    }

                    if vm.dfuDevices.isEmpty && vm.connectedDeviceObj == nil {
                        Text(i18n.t("未发现 DFU 设备，请点击「扫描 DFU」搜索。", "No DFU devices found. Tap 'Scan DFU' to search."))
                            .font(.caption)
                            .foregroundColor(.secondary)
                    } else {
                        ForEach(vm.dfuDevices, id: \.address) { dev in
                            Button(action: { vm.selectedDfuDevice = dev }) {
                                HStack {
                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(dev.name.isEmpty ? i18n.t("DFU 设备", "DFU Device") : dev.name)
                                            .font(.subheadline.weight(.bold))
                                            .foregroundColor(.primary)
                                        Text("SN: \(dev.targetOtaSn.isEmpty ? "--" : dev.targetOtaSn) | RSSI: \(dev.rssi) dBm")
                                            .font(.caption2)
                                            .foregroundColor(.secondary)
                                    }
                                    Spacer()
                                    Text(activeTarget?.address == dev.address ? i18n.t("已选", "Selected") : i18n.t("选择", "Select"))
                                        .font(.caption.weight(.bold))
                                        .foregroundColor(.blue)
                                }
                            }
                            .disabled(isOtaBusy)
                        }
                    }
                }
                .listStyle(.plain)

                // 4. OTA Progress
                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Text("[\(vm.otaStateName)] \(vm.otaPercent)%")
                            .font(.caption.weight(.bold))
                        Spacer()
                        if vm.otaSpeed > 0 {
                            Text(String(format: "%.1f KB/s", vm.otaSpeed))
                                .font(.caption2)
                                .foregroundColor(.secondary)
                        }
                    }
                    ProgressView(value: Double(min(max(vm.otaPercent, 0), 100)), total: 100.0)
                    Text(vm.otaMessage == "Ready for DFU firmware upgrade" ? i18n.t("已就绪，可开始 DFU 固件升级", "Ready for DFU firmware upgrade") : vm.otaMessage)
                        .font(.caption2)
                        .foregroundColor(.secondary)
                }
                .padding(10)
                .background(Color(.secondarySystemBackground))
                .cornerRadius(8)

                // 5. Actions
                HStack {
                    if isOtaBusy {
                        Button(i18n.t("中止升级", "Abort OTA")) {
                            vm.abortOta()
                        }
                        .font(.subheadline.weight(.bold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .background(Color.red.opacity(0.15))
                        .foregroundColor(.red)
                        .cornerRadius(8)
                    } else {
                        Button(i18n.t("扫描 DFU", "Scan DFU")) {
                            vm.startDfuScan()
                        }
                        .font(.subheadline.weight(.bold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .background(Color.blue.opacity(0.15))
                        .foregroundColor(.blue)
                        .cornerRadius(8)

                        Button(i18n.t("开始升级", "Start OTA")) {
                            vm.startOtaUpgrade()
                        }
                        .font(.subheadline.weight(.bold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .background(Color.orange)
                        .foregroundColor(.white)
                        .cornerRadius(8)
                    }
                }
            }
            .padding()
            .navigationTitle(i18n.t("DFU 固件升级", "DFU Firmware Upgrade"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button(i18n.t("关闭", "Close")) {
                        if !isOtaBusy {
                            vm.stopDfuScan()
                            vm.activeSheet = nil
                        }
                    }
                }
            }
            .fileImporter(
                isPresented: $showFileImporter,
                allowedContentTypes: [.zip, .data, .item],
                allowsMultipleSelection: false
            ) { result in
                switch result {
                case .success(let urls):
                    if let url = urls.first {
                        vm.handleSelectedFirmwareUrl(url)
                    }
                case .failure(let error):
                    vm.otaMessage = "File picker error: \(error.localizedDescription)"
                }
            }
        }
    }
}
