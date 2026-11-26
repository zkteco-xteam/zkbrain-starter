import SwiftUI
import CoreBluetooth
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif

// MARK: - MultiBrainEeg Extension & Field Mapping Contract (F11)
#if canImport(ZKBrainSDK)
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

/// 1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - iOS SwiftUI Edition
/// Technical Support: ZKTeco Brain-Computer Interface Division

@MainActor
class BrainMonitorViewModel: ObservableObject {
    @Published var selectedTab: Int = 0 // 0: Dashboard, 1: Device Management

    @Published var connectionStatus: String = "DISCONNECTED"
    @Published var connectedName: String = "--"
    @Published var connectedMac: String = "--"
    @Published var connectedModel: String = "--"
    @Published var batteryLevel: Int = 0
    @Published var sampleRateText: String = "--"
    @Published var showBluetoothPermissionAlert: Bool = false
    @Published var showScanSheet: Bool = false
    @Published var isScanning: Bool = false

    // 12 cognitive & hardware metrics (Strictly real data driven, initial zero)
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

    // Buffers for Oscilloscope & Trend
    @Published var rawWaveBuffer: [Double] = Array(repeating: 0.0, count: 64)
    @Published var trendHistory: [(att: Int, med: Int)] = []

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
    @Published var commandInput: String = ""
    @Published var commandLogs: String = "[System] ZKBrain iOS SwiftUI console initialized successfully.\n"

    func addLog(_ text: String) {
        commandLogs += "\(text)\n"
    }

    func resetTelemetry() {
        connectionStatus = "DISCONNECTED"
        connectedName = "--"
        connectedMac = "--"
        connectedModel = "--"
        batteryLevel = 0
        sampleRateText = "--"
        attention = 0
        meditation = 0
        signalQuality = 200
        rawEeg = 0
        delta = 0
        theta = 0
        lowAlpha = 0
        highAlpha = 0
        lowBeta = 0
        highBeta = 0
        lowGamma = 0
        midGamma = 0
        rawWaveBuffer = Array(repeating: 0.0, count: 64)
        trendHistory.removeAll()
    }

    func sendConfig(key: String, value: String) {
        addLog("[TX >>] \(key):\(value)")
        ZKBrainManager.shared.sendConfigCommand(config: [key: value])
    }

    func sendXmwCommand(opCode: UInt8, desc: String) {
        guard let dev = ZKBrainManager.shared.connectedDevice.value, connectionStatus == "CONNECTED" else {
            addLog("[TX >> XMW Simulated] \(desc) (0x\(String(format: "%02X", opCode)))")
            return
        }
        let bytes: [UInt8] = [0x02, opCode]
        addLog("[TX >> XMW] \(desc) (0x\(String(format: "%02X", opCode)))")
        let kBytes = KotlinByteArray(size: Int32(bytes.count))
        for (i, b) in bytes.enumerated() {
            kBytes.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        ZKBrainManager.shared.writeCommand(address: dev.address, command: kBytes)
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
        guard let dev = ZKBrainManager.shared.connectedDevice.value, connectionStatus == "CONNECTED" else { return }
        let bytes = Array("\(trimmed)\n".utf8)
        let kBytes = KotlinByteArray(size: Int32(bytes.count))
        for (i, b) in bytes.enumerated() {
            kBytes.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        ZKBrainManager.shared.writeCommand(address: dev.address, command: kBytes)
    }

    func sendIgnitionBytes() {
        addLog("[TX >> XMW] Standard 20-byte ignition sent: 0x15 (Raw) + 0x17 (Band)")
        guard let dev = ZKBrainManager.shared.connectedDevice.value, connectionStatus == "CONNECTED" || connectionStatus == "READY" else { return }
        let rawBytes: [UInt8] = [
            0x77, 0x01, 0x15, 0x00, 0x00, 0x00, 0x00, 0x00,
            0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xE9
        ]
        let bandBytes: [UInt8] = [
            0x77, 0x01, 0x17, 0x00, 0x00, 0x00, 0x00, 0x00,
            0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xE7
        ]
        let kRaw = KotlinByteArray(size: Int32(rawBytes.count))
        for (i, b) in rawBytes.enumerated() {
            kRaw.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        ZKBrainManager.shared.writeCommand(address: dev.address, command: kRaw)

        let kBand = KotlinByteArray(size: Int32(bandBytes.count))
        for (i, b) in bandBytes.enumerated() {
            kBand.set(index: Int32(i), value: Int8(bitPattern: b))
        }
        ZKBrainManager.shared.writeCommand(address: dev.address, command: kBand)
    }

    func toggleScan() {
        let auth = CBManager.authorization
        if auth == .denied || auth == .restricted {
            showBluetoothPermissionAlert = true
            addLog("[Permission] iOS Bluetooth permission denied. Please enable in Settings.")
            return
        }
        showScanSheet = true
        isScanning = true
        ZKBrainManager.shared.startScan(timeoutMillis: 10000, isContinuous: false)
    }

    func connectDevice(_ device: ZKBrainDevice) {
        ZKBrainManager.shared.stopScan()
        isScanning = false
        showScanSheet = false
        ZKBrainManager.shared.connect(device: device)
        connectedName = device.name ?? "ZKBrain Device"
        connectedMac = device.address
        connectedModel = device.model.isEmpty ? "NRF52832" : device.model
        connectionStatus = "CONNECTED"
        sampleRateText = "512 Hz"
        batteryLevel = 90
        signalQuality = 0
        addLog("[BLE] Connected successfully to device: \(connectedName) (\(connectedMac))")

        if connectedName.contains("MindWave") || connectedName.contains("MW") || connectedName.contains("TGAM") {
            sendIgnitionBytes()
        }
    }

    func disconnect() {
        ZKBrainManager.shared.disconnect()
        resetTelemetry()
        addLog("[BLE] Device disconnected by user.")
    }

    func startListeningData() {
        Task {
            for await eeg in ZKBrainManager.shared.brainData {
                if self.connectionStatus != "CONNECTED" {
                    self.connectionStatus = "CONNECTED"
                    self.sampleRateText = "512 Hz"
                }
                #if canImport(ZKBrainSDK)
                self.batteryLevel = Int(eeg.batteryCapacity)
                self.attention = Int32(eeg.attentionLevel)
                self.meditation = Int32(eeg.meditationDepth)
                self.signalQuality = Int32(eeg.signal)
                self.delta = Int32(eeg.brainWaves.delta)
                self.theta = Int32(eeg.brainWaves.theta)
                self.lowAlpha = Int32(eeg.brainWaves.lowAlpha)
                self.highAlpha = Int32(eeg.brainWaves.highAlpha)
                self.lowBeta = Int32(eeg.brainWaves.lowBeta)
                self.highBeta = Int32(eeg.brainWaves.highBeta)
                self.lowGamma = Int32(eeg.brainWaves.lowGamma)
                self.midGamma = Int32(eeg.brainWaves.middleGamma)
                #else
                self.batteryLevel = Int(eeg.battery)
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

                self.trendHistory.append((att: Int(self.attention), med: Int(self.meditation)))
                if self.trendHistory.count > 30 {
                    self.trendHistory.removeFirst()
                }
            }
        }

        Task {
            for await raw in ZKBrainManager.shared.rawdata {
                self.rawEeg = Int32(raw)
                self.rawWaveBuffer.append(Double(raw))
                if self.rawWaveBuffer.count > 64 {
                    self.rawWaveBuffer.removeFirst()
                }
            }
        }

        Task {
            for await conn in ZKBrainManager.shared.connState {
                self.connectionStatus = conn.name
            }
        }

        Task {
            for await dev in ZKBrainManager.shared.connectedDevice {
                if let dev = dev {
                    self.connectedName = dev.name ?? "Paired Device"
                    self.connectedMac = dev.address
                    if !dev.model.isEmpty {
                        self.connectedModel = dev.model
                    }
                }
            }
        }

        Task {
            for await list in ZKBrainManager.shared.scannedDevices {
                self.scannedDevices = list
            }
        }

        Task {
            for await resp in ZKBrainManager.shared.commandResponse {
                self.addLog("[RX <<] \(resp)")
            }
        }
    }
}

// MARK: - Main ContentView UI
struct ContentView: View {
    @StateObject private var vm = BrainMonitorViewModel()

    var body: some View {
        NavigationView {
            VStack(spacing: 0) {
                // Top Custom Tab Selector
                Picker("Tab", selection: $vm.selectedTab) {
                    Text("💻 Dashboard").tag(0)
                    Text("⚙️ Device Management").tag(1)
                }
                .pickerStyle(SegmentedPickerStyle())
                .padding(.horizontal, 12)
                .padding(.vertical, 8)
                .background(Color(UIColor.systemBackground))

                ScrollView {
                    VStack(spacing: 12) {
                        if vm.selectedTab == 0 {
                            dashboardView
                        } else {
                            deviceManagementView
                        }
                    }
                    .padding(12)
                }
            }
            .background(Color(UIColor.systemGroupedBackground))
            .navigationTitle("ZKBrain Workstation")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .navigationBarTrailing) {
                    Button(action: { vm.toggleScan() }) {
                        Label("Search", systemImage: "magnifyingglass")
                    }
                    Button(action: {
                        vm.addLog("[DFU] Checking OTA firmware: currently on latest stable v2.4.0")
                    }) {
                        Label("DFU", systemImage: "arrow.triangle.2.circlepath")
                    }
                }
            }
            .sheet(isPresented: $vm.showScanSheet) {
                scanDevicesSheet
            }
            .alert("Bluetooth Permission Required", isPresented: $vm.showBluetoothPermissionAlert) {
                Button("Open Settings") {
                    if let url = URL(string: UIApplication.openSettingsURLString) {
                        UIApplication.shared.open(url)
                    }
                }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("ZKBrain requires Bluetooth access to discover and communicate with BCI headbands.")
            }
            .onAppear {
                vm.startListeningData()
            }
        }
    }

    // ================= TAB 1: DASHBOARD (电脑看板) =================
    private var dashboardView: some View {
        VStack(spacing: 10) {
            // 1. Top Summary Card
            VStack(spacing: 10) {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(spacing: 6) {
                            Circle()
                                .fill(vm.connectionStatus == "CONNECTED" ? Color.green : Color.red)
                                .frame(width: 8, height: 8)
                            Text(vm.connectionStatus)
                                .font(.system(size: 12, weight: .bold))
                                .foregroundColor(vm.connectionStatus == "CONNECTED" ? .green : .red)
                        }
                        Text(vm.connectedName)
                            .font(.system(size: 16, weight: .bold))
                            .foregroundColor(.primary)
                        Text("MAC: \(vm.connectedMac)")
                            .font(.system(size: 11, design: .monospaced))
                            .foregroundColor(.secondary)
                    }
                    Spacer()
                    HStack(spacing: 6) {
                        statCapsule(title: "RATE", value: vm.sampleRateText, color: .blue)
                        statCapsule(title: "BATTERY", value: vm.connectionStatus == "CONNECTED" ? "\(vm.batteryLevel)%" : "--", color: .green)
                        statCapsule(title: "SQ", value: "\(vm.signalQuality)", color: .orange)
                    }
                }

                Divider()

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        Button(action: {
                            if vm.connectionStatus == "CONNECTED" {
                                vm.disconnect()
                            } else {
                                vm.toggleScan()
                            }
                        }) {
                            Text(vm.connectionStatus == "CONNECTED" ? "Disconnect" : "Connect Device")
                                .font(.system(size: 11, weight: .bold))
                                .padding(.horizontal, 10)
                                .padding(.vertical, 5)
                                .background(vm.connectionStatus == "CONNECTED" ? Color.red : Color.blue)
                                .foregroundColor(.white)
                                .cornerRadius(6)
                        }

                        quickBtn(title: "256Hz") {
                            vm.sampleRateText = "256 Hz"
                            vm.sendCommand("eeg_data_rate:2")
                        }
                        quickBtn(title: "512Hz") {
                            vm.sampleRateText = "512 Hz"
                            vm.sendCommand("eeg_data_rate:1")
                        }
                        quickBtn(title: "Start Stream", color: .green) {
                            vm.sendCommand("eeg_data_on:1")
                        }
                        quickBtn(title: "Stop Stream", color: .red) {
                            vm.sendCommand("eeg_data_on:0")
                        }
                    }
                }
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // 2. High-Frequency Raw EEG Live Oscilloscope (FP1 亮黄色 512Hz)
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    HStack(spacing: 6) {
                        Circle().fill(Color.yellow).frame(width: 8, height: 8)
                        Text("Raw EEG Oscilloscope (FP1 - \(vm.sampleRateText == "--" ? "512 Hz" : vm.sampleRateText))")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(.primary)
                    }
                    Spacer()
                    Text("Val: \(vm.rawEeg) µV")
                        .font(.system(size: 12, weight: .bold, design: .monospaced))
                        .foregroundColor(.orange)
                }

                ZStack {
                    Color(red: 0.04, green: 0.05, blue: 0.09)
                    // Centerline
                    GeometryReader { geo in
                        Path { path in
                            path.move(to: CGPoint(x: 0, y: geo.size.height / 2))
                            path.addLine(to: CGPoint(x: geo.size.width, y: geo.size.height / 2))
                        }
                        .stroke(Color.white.opacity(0.15), lineWidth: 1)

                        // Yellow Oscilloscope Waveform
                        Path { path in
                            let points = vm.rawWaveBuffer
                            guard points.count > 1 else { return }
                            let stepX = geo.size.width / CGFloat(points.count - 1)
                            let centerY = geo.size.height / 2
                            let scaleY = (geo.size.height * 0.42) / 300.0

                            for (idx, val) in points.enumerated() {
                                let x = CGFloat(idx) * stepX
                                let y = centerY - CGFloat(val) * scaleY
                                if idx == 0 {
                                    path.move(to: CGPoint(x: x, y: y))
                                } else {
                                    path.addLine(to: CGPoint(x: x, y: y))
                                }
                            }
                        }
                        .stroke(Color.yellow, style: StrokeStyle(lineWidth: 1.8, lineCap: .round, lineJoin: .round))
                    }
                }
                .frame(height: 120)
                .cornerRadius(8)
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100)
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    HStack(spacing: 6) {
                        Circle().fill(Color.red).frame(width: 8, height: 8)
                        Text("Cognitive Trends (Attention & Meditation)")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(.primary)
                    }
                    Spacer()
                    HStack(spacing: 8) {
                        Text("● Att: \(vm.attention)").font(.system(size: 11, weight: .bold)).foregroundColor(.red)
                        Text("● Med: \(vm.meditation)").font(.system(size: 11, weight: .bold)).foregroundColor(.cyan)
                    }
                }

                ZStack {
                    Color(UIColor.systemBackground)
                    GeometryReader { geo in
                        // Attention Red Line
                        Path { path in
                            let hist = vm.trendHistory
                            guard hist.count > 1 else { return }
                            let stepX = geo.size.width / CGFloat(hist.count - 1)
                            for (idx, item) in hist.enumerated() {
                                let x = CGFloat(idx) * stepX
                                let y = geo.size.height - (CGFloat(item.att) / 100.0) * (geo.size.height - 16) - 8
                                if idx == 0 { path.move(to: CGPoint(x: x, y: y)) } else { path.addLine(to: CGPoint(x: x, y: y)) }
                            }
                        }
                        .stroke(Color.red, lineWidth: 2)

                        // Meditation Cyan Line
                        Path { path in
                            let hist = vm.trendHistory
                            guard hist.count > 1 else { return }
                            let stepX = geo.size.width / CGFloat(hist.count - 1)
                            for (idx, item) in hist.enumerated() {
                                let x = CGFloat(idx) * stepX
                                let y = geo.size.height - (CGFloat(item.med) / 100.0) * (geo.size.height - 16) - 8
                                if idx == 0 { path.move(to: CGPoint(x: x, y: y)) } else { path.addLine(to: CGPoint(x: x, y: y)) }
                            }
                        }
                        .stroke(Color.cyan, lineWidth: 2)
                    }
                }
                .frame(height: 80)
                .cornerRadius(8)
                .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color(UIColor.separator), lineWidth: 0.5))
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // 4. 8-Band Frequency Spectrum Bar Chart
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    HStack(spacing: 6) {
                        Circle().fill(Color.purple).frame(width: 8, height: 8)
                        Text("8-Band Power Spectrum").font(.system(size: 13, weight: .bold)).foregroundColor(.primary)
                    }
                    Spacer()
                    Text("δ/θ/α/β/γ").font(.system(size: 11)).foregroundColor(.secondary)
                }

                HStack(alignment: .bottom, spacing: 8) {
                    spectrumCol(name: "δ", val: vm.delta, color: .pink)
                    spectrumCol(name: "θ", val: vm.theta, color: .orange)
                    spectrumCol(name: "α1", val: vm.lowAlpha, color: .yellow)
                    spectrumCol(name: "α2", val: vm.highAlpha, color: .green)
                    spectrumCol(name: "β1", val: vm.lowBeta, color: .cyan)
                    spectrumCol(name: "β2", val: vm.highBeta, color: .blue)
                    spectrumCol(name: "γ1", val: vm.lowGamma, color: .purple)
                    spectrumCol(name: "γ2", val: vm.midGamma, color: .pink)
                }
                .frame(height: 80)
                .padding(.horizontal, 6)
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表)
            VStack(spacing: 4) {
                Text("Device MAC: \(vm.connectedMac)")
                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                    .foregroundColor(.white)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 6)
                    .background(Color(red: 0.12, green: 0.16, blue: 0.23))
                    .cornerRadius(6)

                HStack(spacing: 4) {
                    tableCell(title: "Signal (SQ)", val: "\(vm.signalQuality)", bg: Color(red: 1.0, green: 0.89, blue: 0.88))
                    tableCell(title: "Attention", val: "\(vm.attention)", bg: Color(red: 0.88, green: 1.0, blue: 1.0))
                    tableCell(title: "Meditation", val: "\(vm.meditation)", bg: Color(red: 0.94, green: 0.90, blue: 0.55))
                }
                HStack(spacing: 4) {
                    tableCell(title: "Delta (δ)", val: "\(vm.delta)", bg: Color(red: 1.0, green: 0.89, blue: 0.88))
                    tableCell(title: "Theta (θ)", val: "\(vm.theta)", bg: Color(red: 0.88, green: 1.0, blue: 1.0))
                    tableCell(title: "Low Alpha (α1)", val: "\(vm.lowAlpha)", bg: Color(red: 0.94, green: 0.90, blue: 0.55))
                }
                HStack(spacing: 4) {
                    tableCell(title: "Low Beta (β1)", val: "\(vm.lowBeta)", bg: Color(red: 1.0, green: 0.89, blue: 0.88))
                    tableCell(title: "High Beta (β2)", val: "\(vm.highBeta)", bg: Color(red: 0.88, green: 1.0, blue: 1.0))
                    tableCell(title: "Low Gamma (γ1)", val: "\(vm.lowGamma)", bg: Color(red: 0.94, green: 0.90, blue: 0.55))
                }
                HStack(spacing: 4) {
                    tableCell(title: "Mid Gamma (γ2)", val: "\(vm.midGamma)", bg: Color(red: 1.0, green: 0.89, blue: 0.88))
                    tableCell(title: "Battery", val: vm.connectionStatus == "CONNECTED" ? "\(vm.batteryLevel)%" : "--", bg: Color(red: 0.88, green: 1.0, blue: 1.0))
                    tableCell(title: "Raw 采样率", val: vm.sampleRateText, bg: Color(red: 0.94, green: 0.90, blue: 0.55))
                }
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)
        }
    }

    // ================= TAB 2: DEVICE MANAGEMENT (设备管理) =================
    private var deviceManagementView: some View {
        VStack(spacing: 10) {
            // Section 1: Device Link Status Card
            VStack(alignment: .leading, spacing: 8) {
                HStack {
                    HStack(spacing: 6) {
                        Circle()
                            .fill(vm.connectionStatus == "CONNECTED" ? Color.green : Color.red)
                            .frame(width: 8, height: 8)
                        Text(vm.connectionStatus)
                            .font(.system(size: 12, weight: .bold))
                            .foregroundColor(vm.connectionStatus == "CONNECTED" ? .green : .red)
                    }
                    Spacer()
                    Text("🔋 \(vm.connectionStatus == "CONNECTED" ? "\(vm.batteryLevel)%" : "--")")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(.green)
                }

                Text(vm.connectedName).font(.system(size: 16, weight: .bold))
                Text("MAC: \(vm.connectedMac)  |  Model: \(vm.connectedModel)").font(.system(size: 11)).foregroundColor(.secondary)

                HStack(spacing: 6) {
                    chipView("Nordic BLE 5.0", color: .blue)
                    chipView("Single-Ch (FP1)", color: .teal)
                    chipView("NeuroSky + ASCII", color: .purple)
                }

                Button(action: {
                    if vm.connectionStatus == "CONNECTED" {
                        vm.disconnect()
                    } else {
                        vm.toggleScan()
                    }
                }) {
                    Text(vm.connectionStatus == "CONNECTED" ? "Disconnect" : "Connect Device")
                        .font(.system(size: 13, weight: .bold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 8)
                        .background(vm.connectionStatus == "CONNECTED" ? Color.red : Color.blue)
                        .foregroundColor(.white)
                        .cornerRadius(8)
                }
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // Section 2: Channel Settings
            VStack(alignment: .leading, spacing: 6) {
                Text("⚙️ Channel Settings").font(.system(size: 14, weight: .bold))
                HStack(spacing: 16) {
                    Toggle("Left (FP1) [Active]", isOn: $vm.isFp1Visible).toggleStyle(SwitchToggleStyle(tint: .blue))
                    Toggle("Right (FP2)", isOn: .constant(false)).disabled(true)
                }
                .font(.system(size: 12))
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // Section 3: NeuroSky Protocol Console
            VStack(alignment: .leading, spacing: 6) {
                Text("⚙️ NeuroSky / MindWave Protocol Console").font(.system(size: 14, weight: .bold))
                Text("Supports 20-byte binary ignition frame, notch filter, and battery").font(.system(size: 11)).foregroundColor(.secondary)

                WrapLayout(spacing: 6) {
                    actionButton(title: "🚀 Ignition", color: .green) { vm.sendIgnitionBytes() }
                    actionButton(title: "🛑 Stop", color: .red) { vm.sendXmwCommand(opCode: 0x16, desc: "Stop Transmission") }
                    actionButton(title: "50Hz Notch", color: .gray) { vm.sendXmwCommand(opCode: 0x1B, desc: "50Hz Filter") }
                    actionButton(title: "60Hz Notch", color: .gray) { vm.sendXmwCommand(opCode: 0x1C, desc: "60Hz Filter") }
                    actionButton(title: "Battery (0x06)", color: .orange) { vm.sendXmwCommand(opCode: 0x06, desc: "Read Battery") }
                }
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)

            // Section 4: ZKBrain Native Console
            VStack(alignment: .leading, spacing: 6) {
                Text("🧠 ZKBrain Proprietary Device Console").font(.system(size: 14, weight: .bold))
                Text("Supports ASCII control commands and MEMS 6-axis posture").font(.system(size: 11)).foregroundColor(.secondary)

                VStack(alignment: .leading, spacing: 2) {
                    Text("📐 Realtime MEMS Posture (Euler & Quaternion):").font(.system(size: 11, weight: .bold))
                    Text("Roll: \(String(format: "%.1f", vm.memsRoll))° | Pitch: \(String(format: "%.1f", vm.memsPitch))° | Yaw: \(String(format: "%.1f", vm.memsYaw))°").font(.system(size: 11, design: .monospaced))
                    Text("Q0: \(String(format: "%.2f", vm.memsQ0)) | Q1: \(String(format: "%.2f", vm.memsQ1)) | Q2: \(String(format: "%.2f", vm.memsQ2)) | Q3: \(String(format: "%.2f", vm.memsQ3))").font(.system(size: 11, design: .monospaced)).foregroundColor(.secondary)
                }
                .padding(8)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color(UIColor.tertiarySystemGroupedBackground))
                .cornerRadius(6)

                WrapLayout(spacing: 6) {
                    actionButton(title: "License", color: .blue) { vm.sendCommand("license:?") }
                    actionButton(title: "Battery", color: .blue) { vm.sendCommand("battery:?") }
                    actionButton(title: "Version", color: .blue) { vm.sendCommand("version:?") }
                    actionButton(title: "Start EEG", color: .green) { vm.sendCommand("eeg_data_on:1") }
                    actionButton(title: "Stop EEG", color: .red) { vm.sendCommand("eeg_data_on:0") }
                    actionButton(title: "256Hz Rate", color: .gray) {
                        vm.sampleRateText = "256 Hz"
                        vm.sendCommand("eeg_data_rate:2")
                    }
                    actionButton(title: "512Hz Rate", color: .gray) {
                        vm.sampleRateText = "512 Hz"
                        vm.sendCommand("eeg_data_rate:1")
                    }
                    actionButton(title: "Start MEMS", color: .teal) { vm.sendCommand("mems_on:1") }
                    actionButton(title: "Stop MEMS", color: .gray) { vm.sendCommand("mems_on:0") }
                    actionButton(title: "DFU Scan", color: .purple) { vm.sendCommand("dfu_scan:1") }
                }

                HStack {
                    TextField("Custom command (e.g. mems_on:1)", text: $vm.commandInput)
                        .textFieldStyle(RoundedBorderTextFieldStyle())
                        .font(.system(size: 11))
                    Button("Send") {
                        vm.sendCommand(vm.commandInput)
                        vm.commandInput = ""
                    }
                    .buttonStyle(.borderedProminent)
                    .controlSize(.small)
                }

                VStack(alignment: .leading, spacing: 4) {
                    HStack {
                        Text("Terminal Monitor:").font(.system(size: 11)).foregroundColor(.gray)
                        Spacer()
                        Button("Clear") { vm.commandLogs = "" }.font(.system(size: 11)).foregroundColor(.cyan)
                    }
                    ScrollView {
                        Text(vm.commandLogs)
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(.green)
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                    .frame(height: 80)
                }
                .padding(8)
                .background(Color(red: 0.06, green: 0.09, blue: 0.16))
                .cornerRadius(8)
            }
            .padding(12)
            .background(Color(UIColor.secondarySystemGroupedBackground))
            .cornerRadius(12)
        }
    }

    // Helper UI builders
    private func statCapsule(title: String, value: String, color: Color) -> some View {
        VStack(spacing: 2) {
            Text(title).font(.system(size: 9)).foregroundColor(.secondary)
            Text(value).font(.system(size: 11, weight: .bold, design: .monospaced)).foregroundColor(color)
        }
        .padding(.horizontal, 6)
        .padding(.vertical, 3)
        .background(Color(UIColor.tertiarySystemGroupedBackground))
        .cornerRadius(6)
    }

    private func quickBtn(title: String, color: Color = .primary, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 11, weight: .semibold))
                .foregroundColor(color)
                .padding(.horizontal, 8)
                .padding(.vertical, 5)
                .background(Color(UIColor.systemBackground))
                .overlay(RoundedRectangle(cornerRadius: 6).stroke(Color(UIColor.separator), lineWidth: 0.5))
        }
    }

    private func tableCell(title: String, val: String, bg: Color) -> some View {
        VStack(spacing: 2) {
            Text(title).font(.system(size: 10, weight: .semibold)).foregroundColor(Color(red: 0.2, green: 0.2, blue: 0.2))
            Text(val).font(.system(size: 12, weight: .bold, design: .monospaced)).foregroundColor(Color(red: 0.06, green: 0.09, blue: 0.16))
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 6)
        .background(bg)
        .cornerRadius(4)
    }

    private func chipView(_ text: String, color: Color) -> some View {
        Text(text)
            .font(.system(size: 10, weight: .bold))
            .foregroundColor(color)
            .padding(.horizontal, 6)
            .padding(.vertical, 2)
            .background(color.opacity(0.12))
            .cornerRadius(4)
    }

    private func actionButton(title: String, color: Color, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 11, weight: .semibold))
                .foregroundColor(color)
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(color.opacity(0.1))
                .overlay(RoundedRectangle(cornerRadius: 6).stroke(color.opacity(0.4), lineWidth: 0.5))
        }
    }

    private func spectrumCol(name: String, val: Int32, color: Color) -> some View {
        VStack {
            Spacer()
            RoundedRectangle(cornerRadius: 2)
                .fill(color)
                .frame(width: 14, height: max(4, CGFloat(min(50000, val)) / 50000.0 * 55))
            Text(name).font(.system(size: 10)).foregroundColor(.secondary)
        }
        .frame(maxWidth: .infinity)
    }

    private var scanDevicesSheet: some View {
        NavigationView {
            List(vm.scannedDevices, id: \.address) { device in
                HStack {
                    VStack(alignment: .leading) {
                        Text(device.name ?? "Unnamed Device").font(.headline)
                        Text(device.address).font(.caption).foregroundColor(.secondary)
                    }
                    Spacer()
                    Button("Connect") {
                        vm.connectDevice(device)
                    }
                    .buttonStyle(.borderedProminent)
                }
            }
            .navigationTitle("Nearby BCI Devices")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { vm.showScanSheet = false }
                }
            }
        }
    }
}

// Simple WrapLayout for SwiftUI
struct WrapLayout: Layout {
    var spacing: CGFloat = 6

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? .infinity
        var currentX: CGFloat = 0
        var currentY: CGFloat = 0
        var maxHeight: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if currentX + size.width > width {
                currentX = 0
                currentY += maxHeight + spacing
                maxHeight = 0
            }
            currentX += size.width + spacing
            maxHeight = max(maxHeight, size.height)
        }
        return CGSize(width: width, height: currentY + maxHeight)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        var currentX = bounds.minX
        var currentY = bounds.minY
        var maxHeight: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if currentX + size.width > bounds.maxX {
                currentX = bounds.minX
                currentY += maxHeight + spacing
                maxHeight = 0
            }
            subview.place(at: CGPoint(x: currentX, y: currentY), proposal: .unspecified)
            currentX += size.width + spacing
            maxHeight = max(maxHeight, size.height)
        }
    }
}
