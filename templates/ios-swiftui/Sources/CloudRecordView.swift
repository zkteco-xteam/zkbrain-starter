import SwiftUI
#if canImport(ZKBrainSDK)
import ZKBrainSDK
#elseif canImport(zkbrain_parser)
import zkbrain_parser
#endif
#if canImport(zkrecord)
import zkrecord
#endif

/**
 * Independent Brainscape Cloud Recording & Analysis Page (SwiftUI)
 * Aligned with shared1 4-Step Wizard:
 * 1. Auth -> 2. User Baseline (30s countdown + list) -> 3. Capture & Upload (60s/90s countdown + progress) -> 4. Analysis & History
 */
struct CloudRecordView: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared

    private var cloudMgr: ZKBrainCloudRecordManager {
        guard let mgr = ZKBrainCloudRecordManager.companion.value(forKey: "shared") as? ZKBrainCloudRecordManager else {
            fatalError("Failed to resolve ZKBrainCloudRecordManager.shared")
        }
        return mgr
    }
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL

    // Step 1: Auth
    @AppStorage("zk_cloud_base_url") private var baseUrl: String = "https://brainscape.zktecoiot.com"
    @AppStorage("zk_cloud_client_id") private var clientId: String = ""
    @AppStorage("zk_cloud_client_secret") private var clientSecret: String = ""
    @AppStorage("zk_cloud_user_id") private var userId: String = "user-789"
    @State private var showSecret: Bool = false
    @State private var tokenInfo: TokenResponseData? = nil

    // Step 2: Baseline
    @State private var step2Done: Bool = false
    @State private var isBaselineRec: Bool = false
    @State private var baselineStartDate: Date? = nil
    @State private var baselineElapsedSec: Int = 0
    @State private var baselineRawCount: Int = 0
    @State private var baselineUploadPct: Double = 0.0
    @State private var baselineList: [UserBaselineResponseData] = []

    // Step 3: Capture & Upload
    @State private var step3Done: Bool = false
    @State private var isSessionRec: Bool = false
    @State private var sessionStartDate: Date? = nil
    @State private var sessionElapsedSec: Int = 0
    @State private var sessionRawCount: Int = 0
    @State private var uploadPct: Double = 0.0
    @AppStorage("zk_cloud_session_id") private var sessionId: String = ""
    @State private var fileSignature: String = ""

    // Step 4: Analysis & History
    @State private var step4Done: Bool = false
    @AppStorage("zk_cloud_report_lang") private var reportLang: String = "cn"
    @State private var pollHint: String = ""
    @State private var detailResult: SessionDetailResponseData? = nil
    @State private var reportPresign: ReportPresignResponseData? = nil
    @State private var historyList: [SessionDetailResponseData] = []

    @State private var isBusy: Bool = false
    @State private var helpStep: Int? = nil
    @State private var rawCounterTask: Task<Void, Never>? = nil
    @State private var logs: [String] = []

    private let ticker = Timer.publish(every: 0.5, on: .main, in: .common).autoconnect()

    private var isConnected: Bool {
        vm.connectionStatus == "CONNECTED" || vm.connectionStatus == "READY"
    }

    private var effectiveSn: String {
        let sn = vm.connectedSn.trimmingCharacters(in: .whitespacesAndNewlines)
        return (sn.isEmpty || sn == "--") ? "ZK_DEMO_001" : sn
    }

    private var effectiveModel: String {
        let m = vm.connectedModel.trimmingCharacters(in: .whitespacesAndNewlines)
        return (m.isEmpty || m == "--") ? "XM20" : m
    }

    private var taskTargetSec: Int {
        step2Done ? 60 : 90
    }

    private func appendLog(_ msg: String) {
        let fmt = DateFormatter()
        fmt.dateFormat = "HH:mm:ss"
        let line = "[\(fmt.string(from: Date()))] \(msg)"
        logs.append(line)
        if logs.count > 60 { logs.removeFirst() }
    }

    private func ensureConfigured() {
        let mgr = cloudMgr
        if mgr.getApiClient() == nil {
            mgr.configClient(
                clientKey: clientId.trimmingCharacters(in: .whitespaces),
                clientSecret: clientSecret.trimmingCharacters(in: .whitespaces),
                baseUrl: baseUrl.trimmingCharacters(in: .whitespaces)
            )
        }
    }

    private func syncDeviceToCloudRecord() {
        let dev = ZKBrainManager.shared.connectedDevice.value
        let state = ZKBrainManager.shared.connState.value
        let connected = dev != null && (state == .ready || state == .connected)
        cloudMgr.setDeviceInfo(
            deviceInfo: CloudRecordDeviceInfo(
                sn: dev?.sn ?? "",
                mac: dev?.address ?? "unknown",
                model: dev?.model ?? "XM20",
                firmwareVersion: dev?.deviceVersion ?? "unknown",
                deviceName: dev?.name ?? "",
                isConnected: connected
            )
        )
    }

    private func startRawCounter(forBaseline: Bool) {
        rawCounterTask?.cancel()
        rawCounterTask = Task {
            for await _ in ZKBrainManager.shared.rawdata {
                if Task.isCancelled { break }
                await MainActor.run {
                    if forBaseline {
                        baselineRawCount += 1
                    } else {
                        sessionRawCount += 1
                    }
                }
            }
        }
    }

    private func stopRawCounter() {
        rawCounterTask?.cancel()
        rawCounterTask = nil
    }

    private func openOrCopy(_ urlString: String, tag: String) {
        if let url = URL(string: urlString) {
            openURL(url)
            appendLog("🔗 \(i18n.t("已打开", "Opened")) \(tag)")
        } else {
            UIPasteboard.general.string = urlString
            appendLog("📋 \(i18n.t("已复制链接", "Copied URL")): \(tag)")
        }
    }

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 12) {
                    wizardProgressBanner
                    step1AuthCard
                    step2BaselineCard
                    step3CaptureCard
                    step4AnalysisHistoryCard
                    apiLogTerminalCard
                }
                .padding(12)
            }
            .background(Color(UIColor.systemGroupedBackground))
            .navigationTitle(i18n.t("☁️ Brainscape 云录制中心", "☁️ Brainscape Cloud Center"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .navigationBarTrailing) {
                    LangToggleButton()
                    Button(i18n.t("返回", "Back")) {
                        stopRawCounter()
                        if cloudMgr.isRecording {
                            Task { try? await cloudMgr.cancelRecording() }
                        }
                        dismiss()
                    }
                    .foregroundColor(.red)
                }
            }
            .onReceive(ticker) { _ in
                if isBaselineRec, let start = baselineStartDate {
                    baselineElapsedSec = max(0, Int(Date().timeIntervalSince(start)))
                }
                if isSessionRec, let start = sessionStartDate {
                    sessionElapsedSec = max(0, Int(Date().timeIntervalSince(start)))
                }
            }
            .task {
                syncDeviceToCloudRecord()
                await withTaskGroup(of: Void.self) { group in
                    group.addTask {
                        for await eeg in ZKBrainManager.shared.brainData {
                            if Task.isCancelled { break }
                            cloudMgr.pushBrainData(eeg: eeg)
                        }
                    }
                    group.addTask {
                        for await raw in ZKBrainManager.shared.rawdata {
                            if Task.isCancelled { break }
                            cloudMgr.pushRawSample(rawValue: raw.int32Value)
                        }
                    }
                    group.addTask {
                        for await _ in ZKBrainManager.shared.connState {
                            if Task.isCancelled { break }
                            await MainActor.run { syncDeviceToCloudRecord() }
                        }
                    }
                }
            }
            .onDisappear {
                stopRawCounter()
                if cloudMgr.isRecording {
                    Task { try? await cloudMgr.cancelRecording() }
                }
            }
            .alert(
                stepHelpTitle(helpStep ?? 1),
                isPresented: Binding(
                    get: { helpStep != nil },
                    set: { if !$0 { helpStep = nil } }
                )
            ) {
                Button(i18n.t("知道了", "Got it"), role: .cancel) { helpStep = nil }
            } message: {
                Text(stepHelpMessage(helpStep ?? 1))
            }
        }
    }

    private func stepHelpTitle(_ step: Int) -> String {
        switch step {
        case 1: return i18n.t("Step 1 · 配置与登录鉴权", "Step 1 · Config & Auth")
        case 2: return i18n.t("Step 2 · 用户基线标定与查询", "Step 2 · User Baseline")
        case 3: return i18n.t("Step 3 · 采集任务与上传", "Step 3 · Capture & Upload")
        default: return i18n.t("Step 4 · 算法分析与历史查询", "Step 4 · Analysis & History")
        }
    }

    private func stepHelpMessage(_ step: Int) -> String {
        let mLabel = i18n.t("【调用 SDK 方法】", "[SDK Methods]")
        let hLabel = i18n.t("【调用 HTTP 接口】", "[HTTP Endpoints]")
        switch step {
        case 1:
            return """
            \(mLabel)
            cloudMgr.configClient(...)
            cloudMgr.login()

            \(hLabel)
            POST /api/v1/auth/token
            """
        case 2:
            return """
            \(mLabel)
            cloudMgr.startBaselineRecording(...)
            cloudMgr.finishBaselineRecordingAndUpload(...)
            cloudMgr.cancelRecording()
            cloudMgr.fetchUserBaselines(...)

            \(hLabel)
            POST /api/v1/baseline/init
            POST <Cloud Storage Upload URL>
            POST /api/v1/baseline
            GET /api/v1/baseline/user/{userId}
            """
        case 3:
            return """
            \(mLabel)
            cloudMgr.startRecording(...)
            cloudMgr.finishRecordingAndUpload(...)
            cloudMgr.cancelRecording()
            cloudMgr.syncAllPendingSessions()

            \(hLabel)
            POST /api/v1/session/init
            POST <Cloud Storage Upload URL>
            """
        default:
            return """
            \(mLabel)
            cloudMgr.startCloudSessionAnalysis(...)
            cloudMgr.pollReportPresignUntilComplete(...)
            cloudMgr.getApiClient()?.getSession(...)
            cloudMgr.fetchReportPresign(...)
            cloudMgr.fetchUserSessionHistory(...)
            cloudMgr.fetchSessionHistory(...)

            \(hLabel)
            POST /api/v1/session/{sessionId}
            GET /api/v1/session/{sessionId}
            GET /api/v1/session/{sessionId}/report-presign
            GET /api/v1/session/user/{userId}
            GET /api/v1/session/list
            """
        }
    }

    // MARK: - 1. Top 4-Step Wizard Progress Banner
    private var wizardProgressBanner: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text(i18n.t("Brainscape 云端接入向导", "Brainscape Cloud Wizard"))
                    .font(.subheadline).bold()
                    .foregroundColor(Color(red: 0.12, green: 0.23, blue: 0.54))
                Spacer()
                Text(
                    isConnected
                        ? i18n.t("脑环已连: \(vm.connectedName)", "Connected: \(vm.connectedName)")
                        : i18n.t("未连脑环", "Disconnected")
                )
                .font(.system(size: 10, weight: .semibold))
                .foregroundColor(isConnected ? Color(red: 0.08, green: 0.50, blue: 0.24) : .secondary)
                .padding(.horizontal, 8)
                .padding(.vertical, 3)
                .background(isConnected ? Color.green.opacity(0.15) : Color.gray.opacity(0.12))
                .cornerRadius(10)
            }

            HStack(spacing: 6) {
                stepPill(i18n.t("1. 登录鉴权", "1. Auth"), done: tokenInfo != nil)
                stepPill(i18n.t("2. 用户基线", "2. Baseline"), done: step2Done)
                stepPill(i18n.t("3. 采集上传", "3. Capture"), done: step3Done)
                stepPill(i18n.t("4. 分析报告", "4. Report"), done: step4Done)
            }
        }
        .padding(12)
        .background(Color(red: 0.94, green: 0.96, blue: 1.0))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(Color(red: 0.75, green: 0.86, blue: 1.0), lineWidth: 1)
        )
    }

    private func stepPill(_ label: String, done: Bool) -> some View {
        Text(done ? "✓ \(label)" : label)
            .font(.system(size: 10, weight: .bold))
            .lineLimit(1)
            .minimumScaleFactor(0.8)
            .frame(maxWidth: .infinity)
            .padding(.horizontal, 4)
            .padding(.vertical, 5)
            .background(done ? Color(red: 0.09, green: 0.64, blue: 0.29) : Color.white)
            .foregroundColor(done ? .white : Color(red: 0.28, green: 0.33, blue: 0.41))
            .cornerRadius(8)
            .overlay(
                RoundedRectangle(cornerRadius: 8)
                    .stroke(done ? Color(red: 0.09, green: 0.64, blue: 0.29) : Color.gray.opacity(0.35), lineWidth: 1)
            )
    }

    private func stepHeader(number: Int, title: String, apiTag: String, done: Bool) -> some View {
        HStack(spacing: 8) {
            Text(done ? "✓" : "\(number)")
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(.white)
                .frame(width: 24, height: 24)
                .background(done ? Color.green : Color.blue)
                .clipShape(Circle())

            VStack(alignment: .leading, spacing: 1) {
                Text(title)
                    .font(.subheadline).bold()
                    .foregroundColor(.primary)
                Text(apiTag)
                    .font(.system(size: 10, design: .monospaced))
                    .foregroundColor(.blue)
                    .lineLimit(1)
            }
            Spacer()
            Button {
                helpStep = number
            } label: {
                Text("?")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(.blue)
                    .frame(width: 22, height: 22)
                    .background(Color.blue.opacity(0.1))
                    .clipShape(Circle())
                    .overlay(Circle().stroke(Color.blue.opacity(0.35), lineWidth: 1))
            }
            Text(done ? i18n.t("已完成", "Done") : i18n.t("待执行", "Pending"))
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(done ? Color(red: 0.08, green: 0.50, blue: 0.24) : .secondary)
                .padding(.horizontal, 7)
                .padding(.vertical, 3)
                .background(done ? Color.green.opacity(0.15) : Color.gray.opacity(0.12))
                .cornerRadius(6)
        }
    }

    // MARK: - 2. Step 1 Auth Card
    private var step1AuthCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            stepHeader(
                number: 1,
                title: i18n.t("开发者登录与鉴权", "Developer Auth & Token"),
                apiTag: "POST /api/v1/auth/token",
                done: tokenInfo != nil
            )

            TextField(i18n.t("服务地址 (Base URL)", "Base URL"), text: $baseUrl)
                .textFieldStyle(.roundedBorder)
                .autocapitalization(.none)
                .font(.system(size: 12))

            TextField("X-Client-Id", text: $clientId)
                .textFieldStyle(.roundedBorder)
                .autocapitalization(.none)
                .font(.system(size: 12))

            HStack(spacing: 6) {
                if showSecret {
                    TextField("X-Client-Secret", text: $clientSecret)
                        .textFieldStyle(.roundedBorder)
                        .autocapitalization(.none)
                        .font(.system(size: 12))
                } else {
                    SecureField("X-Client-Secret", text: $clientSecret)
                        .textFieldStyle(.roundedBorder)
                        .font(.system(size: 12))
                }
                Button(showSecret ? i18n.t("隐藏", "Hide") : i18n.t("显示", "Show")) {
                    showSecret.toggle()
                }
                .font(.caption)
            }

            TextField(i18n.t("用户 ID (基线与会话共用)", "User ID (Shared)"), text: $userId)
                .textFieldStyle(.roundedBorder)
                .autocapitalization(.none)
                .font(.system(size: 12))

            Button(action: {
                Task {
                    isBusy = true
                    defer { isBusy = false }
                    do {
                        let mgr = cloudMgr
                        mgr.configClient(
                            clientKey: clientId.trimmingCharacters(in: .whitespaces),
                            clientSecret: clientSecret.trimmingCharacters(in: .whitespaces),
                            baseUrl: baseUrl.trimmingCharacters(in: .whitespaces)
                        )
                        let token = try await mgr.login()
                        tokenInfo = token
                        appendLog("✅ [Step 1] \(i18n.t("登录成功", "Login OK")) (expiresIn=\(token.actualExpiresIn)s)")
                    } catch {
                        appendLog("❌ [Step 1] \(i18n.t("登录失败", "Login Failed")): \(error.localizedDescription)")
                    }
                }
            }) {
                Text(isBusy ? i18n.t("⏳ 正在换取凭证...", "⏳ Authenticating...") : i18n.t("🔑 登录并获取 API Token", "🔑 Login & Get API Token"))
                    .font(.subheadline).bold()
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .disabled(isBusy || baseUrl.isEmpty || clientId.isEmpty || clientSecret.isEmpty)

            if let info = tokenInfo {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Token: \(String(info.actualToken.prefix(24)))... (\(i18n.t("有效期", "TTL")) \(info.actualExpiresIn)s)")
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(Color(red: 0.08, green: 0.40, blue: 0.20))
                    Text("SignatureSecret: \(String(info.signatureSecret.prefix(16)))...")
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(.secondary)
                }
                .padding(8)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color.green.opacity(0.08))
                .cornerRadius(8)
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(tokenInfo != nil ? Color.green.opacity(0.5) : Color.gray.opacity(0.2), lineWidth: 1)
        )
    }

    // MARK: - 3. Step 2 Baseline Card (30s Countdown + Baseline List)
    private var step2BaselineCard: some View {
        let remaining = max(0, 30 - baselineElapsedSec)
        let reached = baselineElapsedSec >= 30

        return VStack(alignment: .leading, spacing: 10) {
            stepHeader(
                number: 2,
                title: i18n.t("采集与上传用户基线", "User Baseline Calibration"),
                apiTag: "POST /baseline/init ➔ Upload ➔ POST /baseline",
                done: step2Done
            )

            if isBaselineRec {
                Text(
                    reached
                        ? i18n.t(
                            "✅ 基线已达标! 已采集 \(baselineElapsedSec)s / 倒计时剩余 0s · Raw 采样 \(baselineRawCount) pts（可停止并上传）",
                            "✅ Target reached! Recorded \(baselineElapsedSec)s / Remaining 0s · Raw \(baselineRawCount) pts (Ready to upload)"
                        )
                        : i18n.t(
                            "🧘 基线采集中: 已采集 \(baselineElapsedSec)s / 倒计时剩余 \(remaining)s（目标 ≥30s 达标）· Raw 采样 \(baselineRawCount) pts",
                            "🧘 Capturing baseline: Recorded \(baselineElapsedSec)s / Remaining \(remaining)s (Target ≥30s) · Raw \(baselineRawCount) pts"
                        )
                )
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(reached ? Color(red: 0.08, green: 0.50, blue: 0.24) : Color(red: 0.72, green: 0.11, blue: 0.11))
                .padding(9)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(reached ? Color.green.opacity(0.10) : Color.red.opacity(0.08))
                .cornerRadius(8)
            } else if !isConnected {
                Text(i18n.t("🎧 请先在主页连接脑电设备后开始基线采集（闭眼静息 ≥30s）。", "🎧 Connect an EEG device first before baseline capture (≥30s eyes-closed)."))
                    .font(.system(size: 11))
                    .foregroundColor(.secondary)
                    .padding(8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(Color(.secondarySystemBackground))
                    .cornerRadius(8)
            }

            HStack(spacing: 6) {
                Button(action: {
                    Task {
                        do {
                            ensureConfigured()
                            baselineElapsedSec = 0
                            baselineRawCount = 0
                            baselineUploadPct = 0.0
                            _ = try await cloudMgr.startBaselineRecording(
                                userId: userId.trimmingCharacters(in: .whitespaces),
                                sn: effectiveSn
                            )
                            baselineStartDate = Date()
                            isBaselineRec = true
                            startRawCounter(forBaseline: true)
                            appendLog("🧘 [Step 2] \(i18n.t("开始基线采集 (目标 ≥30s)...", "Baseline recording started (Target ≥30s)..."))")
                        } catch {
                            appendLog("❌ [Step 2] \(i18n.t("开启基线失败", "Start Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("🔴 开始基线采集", "🔴 Start Baseline"))
                        .font(.system(size: 11, weight: .bold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)
                .tint(.teal)
                .disabled(!isConnected || isBusy || isBaselineRec || isSessionRec || userId.isEmpty)

                Button(action: {
                    Task {
                        isBusy = true
                        baselineUploadPct = 0.0
                        defer { isBusy = false }
                        do {
                            let res = try await cloudMgr.finishBaselineRecordingAndUpload(
                                pollUntilEnabled: false,
                                skipQualityCheck: false,
                                onUploadProgress: { _, _, pct in
                                    Task { @MainActor in
                                        baselineUploadPct = Double(pct.floatValue)
                                    }
                                }
                            )
                            stopRawCounter()
                            isBaselineRec = false
                            baselineStartDate = nil
                            step2Done = true
                            appendLog("✅ [Step 2] \(i18n.t("基线上传成功", "Baseline uploaded")): fileKey=\(res.fileKey)")
                            baselineList = try await cloudMgr.fetchUserBaselines(
                                userId: userId.trimmingCharacters(in: .whitespaces), limit: 20, offset: 0
                            )
                        } catch {
                            if !cloudMgr.isRecording {
                                stopRawCounter()
                                isBaselineRec = false
                                baselineStartDate = nil
                            }
                            appendLog("❌ [Step 2] \(i18n.t("基线上传失败", "Upload Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("⏹️ 停止并上传基线", "⏹️ Stop & Upload"))
                        .font(.system(size: 11, weight: .bold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)
                .tint(.green)
                .disabled(isBusy || !isBaselineRec)

                if isBaselineRec {
                    Button(action: {
                        Task {
                            do {
                                try await cloudMgr.cancelRecording()
                                stopRawCounter()
                                isBaselineRec = false
                                baselineStartDate = nil
                                appendLog("🛑 [Step 2] \(i18n.t("已强制终止基线采集", "Baseline capture force-stopped"))")
                            } catch {
                                appendLog("❌ [Step 2] \(error.localizedDescription)")
                            }
                        }
                    }) {
                        Text(i18n.t("🛑 终止", "🛑 Stop"))
                            .font(.system(size: 11, weight: .bold))
                    }
                    .buttonStyle(.bordered)
                    .tint(.red)
                    .disabled(isBusy)
                }
            }

            if isBusy && baselineUploadPct > 0.0 && baselineUploadPct < 1.0 {
                ProgressView(value: baselineUploadPct)
            }

            Button(action: {
                Task {
                    isBusy = true
                    defer { isBusy = false }
                    do {
                        ensureConfigured()
                        let list = try await cloudMgr.fetchUserBaselines(
                            userId: userId.trimmingCharacters(in: .whitespaces), limit: 20, offset: 0
                        )
                        baselineList = list
                        if list.contains(where: { $0.status == 2 }) { step2Done = true }
                        appendLog("📋 [Step 2] \(i18n.t("查询用户基线", "User baselines")): \(list.count)")
                    } catch {
                        appendLog("❌ [Step 2] \(i18n.t("查询失败", "Fetch Failed")): \(error.localizedDescription)")
                    }
                }
            }) {
                Text(i18n.t("🔄 查询用户基线", "🔄 Query User Baselines"))
                    .font(.system(size: 12, weight: .semibold))
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.bordered)
            .disabled(isBusy || userId.isEmpty)

            if !baselineList.isEmpty {
                VStack(spacing: 6) {
                    ForEach(Array(baselineList.prefix(5).enumerated()), id: \.offset) { _, item in
                        baselineRow(item)
                    }
                }
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(step2Done ? Color.green.opacity(0.5) : Color.gray.opacity(0.2), lineWidth: 1)
        )
    }

    private func baselineRow(_ item: UserBaselineResponseData) -> some View {
        let statusInfo: (String, Color) = {
            switch item.status {
            case 2: return (i18n.t("启用 (2)", "Enabled (2)"), .green)
            case 1: return (i18n.t("禁用 (1)", "Disabled (1)"), .red)
            default: return (i18n.t("未绑定 (\(item.status))", "Unbound (\(item.status))"), .orange)
            }
        }()

        return VStack(alignment: .leading, spacing: 3) {
            HStack {
                Text("ID: \(item.id) · \(item.deviceModel ?? "XM20") (\(item.sdkVersion ?? "-"))")
                    .font(.system(size: 12, weight: .bold))
                    .lineLimit(1)
                Spacer()
                Text(statusInfo.0)
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(statusInfo.1)
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2)
                    .background(statusInfo.1.opacity(0.14))
                    .cornerRadius(4)
            }
            if let fk = item.fileKey, !fk.isEmpty {
                Text("fileKey: \(fk)")
                    .font(.system(size: 10, design: .monospaced))
                    .foregroundColor(.secondary)
                    .lineLimit(1)
            }
        }
        .padding(8)
        .background(Color(.secondarySystemBackground))
        .cornerRadius(8)
    }

    // MARK: - 4. Step 3 Capture & Upload Card (60s/90s Countdown + Progress + Echo)
    private var step3CaptureCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            stepHeader(
                number: 3,
                title: i18n.t("采集任务与云端上传", "EEG Capture & Cloud Upload"),
                apiTag: "fileSignature ➔ POST /session/init ➔ Upload",
                done: step3Done
            )
            step3BaselineHintBar
            if isSessionRec {
                step3CountdownBanner
            }
            step3ActionButtons
            step3UploadProgressAndResult
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(step3Done ? Color.green.opacity(0.5) : Color.gray.opacity(0.2), lineWidth: 1)
        )
    }

    @ViewBuilder
    private var step3BaselineHintBar: some View {
        let hintText = step2Done
            ? i18n.t(
                "✅ 云端已有用户基线，本次任务免重复采基线（目标 ≥60s 达标）",
                "✅ Cloud baseline detected: skip baseline capture (Task target ≥60s)"
            )
            : i18n.t(
                "ℹ️ 暂未检测到启用基线，完整采集建议 ≥90s 达标（含 30s 基线 + 60s 任务）",
                "ℹ️ No active baseline detected: full capture target ≥90s (30s baseline + 60s task)"
            )
        Text(hintText)
            .font(.system(size: 11, weight: .medium))
            .foregroundColor(step2Done ? Color(red: 0.02, green: 0.47, blue: 0.34) : Color(red: 0.71, green: 0.33, blue: 0.04))
            .padding(8)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(step2Done ? Color.green.opacity(0.10) : Color.orange.opacity(0.10))
            .cornerRadius(8)
    }

    @ViewBuilder
    private var step3CountdownBanner: some View {
        let remaining = max(0, taskTargetSec - sessionElapsedSec)
        let reached = sessionElapsedSec >= taskTargetSec
        let bannerText = reached
            ? i18n.t(
                "✅ 采集已达标! 已采集 \(sessionElapsedSec)s / 倒计时剩余 0s · Raw 采样 \(sessionRawCount) pts（可停止并上传）",
                "✅ Target reached! Recorded \(sessionElapsedSec)s / Remaining 0s · Raw \(sessionRawCount) pts (Ready to upload)"
            )
            : i18n.t(
                "🔴 正在采集脑电数据: 已采集 \(sessionElapsedSec)s / 倒计时剩余 \(remaining)s（目标 ≥\(taskTargetSec)s）· Raw 采样 \(sessionRawCount) pts",
                "🔴 Capturing EEG: Recorded \(sessionElapsedSec)s / Remaining \(remaining)s (Target ≥\(taskTargetSec)s) · Raw \(sessionRawCount) pts"
            )
        Text(bannerText)
            .font(.system(size: 11, weight: .bold))
            .foregroundColor(reached ? Color(red: 0.08, green: 0.50, blue: 0.24) : Color(red: 0.72, green: 0.11, blue: 0.11))
            .padding(9)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(reached ? Color.green.opacity(0.10) : Color.red.opacity(0.08))
            .cornerRadius(8)
    }

    private var step3ActionButtons: some View {
        HStack(spacing: 6) {
            Button(action: startSessionCapture) {
                Text(i18n.t("🔴 开始脑环采集", "🔴 Start Capture"))
                    .font(.system(size: 11, weight: .bold))
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(.red)
            .disabled(!isConnected || isBusy || isSessionRec || isBaselineRec || userId.isEmpty)

            Button(action: stopAndUploadSessionCapture) {
                Text(i18n.t("⏹️ 停止并上传", "⏹️ Stop & Upload"))
                    .font(.system(size: 11, weight: .bold))
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(.green)
            .disabled(isBusy || !isSessionRec)

            if isSessionRec {
                Button(action: cancelSessionCapture) {
                    Text(i18n.t("🛑 终止", "🛑 Stop"))
                        .font(.system(size: 11, weight: .bold))
                }
                .buttonStyle(.bordered)
                .tint(.red)
                .disabled(isBusy)
            }
        }
    }

    @ViewBuilder
    private var step3UploadProgressAndResult: some View {
        if isBusy && uploadPct > 0.0 && uploadPct < 1.0 {
            VStack(alignment: .leading, spacing: 2) {
                ProgressView(value: uploadPct)
                Text("\(i18n.t("上传进度", "Upload Progress")): \(Int(uploadPct * 100))%")
                    .font(.system(size: 10))
                    .foregroundColor(.secondary)
            }
        }

        if !sessionId.isEmpty {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Session ID: \(sessionId)")
                        .font(.system(size: 12, weight: .bold))
                        .foregroundColor(Color(red: 0.08, green: 0.40, blue: 0.20))
                    if !fileSignature.isEmpty {
                        Text("fileSignature: \(fileSignature)")
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(.secondary)
                            .lineLimit(1)
                    }
                }
                Spacer()
                if !fileSignature.isEmpty {
                    Button(i18n.t("复制签名", "Copy Sig")) {
                        UIPasteboard.general.string = fileSignature
                        appendLog("📋 \(i18n.t("已复制 fileSignature", "Copied fileSignature"))")
                    }
                    .font(.caption)
                }
            }
            .padding(9)
            .background(Color.green.opacity(0.08))
            .cornerRadius(8)
        }
    }

    private func startSessionCapture() {
        Task {
            do {
                ensureConfigured()
                sessionElapsedSec = 0
                sessionRawCount = 0
                uploadPct = 0.0
                let params = CloudRecordStartParams(
                    userId: userId.trimmingCharacters(in: .whitespaces),
                    sn: effectiveSn,
                    scene: "focus",
                    taskType: "freestyle",
                    fileName: nil,
                    filename: nil,
                    sampleRate: 256,
                    autoRegisterDevice: false,
                    qualityConfig: nil,
                    forceRestart: true,
                    requireDeviceConnected: true,
                    attachedBaseline: nil,
                    clearAttachedBaselineAfterFinish: false,
                    allowOfflineStart: false,
                    deferSessionInit: true,
                    uploadBaselineToCloud: false,
                    baselineOnly: false,
                    deviceModel: effectiveModel,
                    sdkVersion: "1.2.1",
                    hasCloudBaseline: nil,
                    autoCheckCloudBaseline: true,
                    minSessionUploadBytes: 307_200
                )
                _ = try await cloudMgr.startRecording(params: params)
                sessionStartDate = Date()
                isSessionRec = true
                startRawCounter(forBaseline: false)
                appendLog("🔴 [Step 3] \(i18n.t("开始脑环采集", "Capture started")) (SN=\(effectiveSn), target=\(taskTargetSec)s)...")
            } catch {
                appendLog("❌ [Step 3] \(i18n.t("开启采集失败", "Start Failed")): \(error.localizedDescription)")
            }
        }
    }

    private func stopAndUploadSessionCapture() {
        Task {
            isBusy = true
            uploadPct = 0.0
            defer { isBusy = false }
            do {
                let res = try await cloudMgr.finishRecordingAndUpload(
                    autoUpload: true,
                    startProcess: false,
                    pollResult: false,
                    skipQualityCheck: false,
                    onUploadProgress: { _, _, pct in
                        Task { @MainActor in
                            uploadPct = Double(pct.floatValue)
                        }
                    }
                )
                stopRawCounter()
                isSessionRec = false
                sessionStartDate = nil
                sessionId = res.sessionId
                fileSignature = res.fileSignature
                step3Done = true
                appendLog("✅ [Step 3] \(i18n.t("封包并上传完成", "Uploaded"))! sessionId=\(res.sessionId), \(res.fileSizeBytes / 1024)KB")
            } catch {
                if !cloudMgr.isRecording {
                    stopRawCounter()
                    isSessionRec = false
                    sessionStartDate = nil
                }
                appendLog("❌ [Step 3] \(i18n.t("上传失败", "Upload Failed")): \(error.localizedDescription)")
            }
        }
    }

    private func cancelSessionCapture() {
        Task {
            do {
                try await cloudMgr.cancelRecording()
                stopRawCounter()
                isSessionRec = false
                sessionStartDate = nil
                appendLog("🛑 [Step 3] \(i18n.t("已强制终止任务采集", "Capture force-stopped"))")
            } catch {
                appendLog("❌ [Step 3] \(error.localizedDescription)")
            }
        }
    }

    // MARK: - 5. Step 4 Analysis & Session History Card
    private var step4AnalysisHistoryCard: some View {
        let metricsUrl = reportPresign?.metricsDownloadUrl ?? detailResult?.metricsDownloadUrl
        let pdfUrl = reportPresign?.reportDownloadUrl ?? detailResult?.reportDownloadUrl

        return VStack(alignment: .leading, spacing: 10) {
            stepHeader(
                number: 4,
                title: i18n.t("算法分析与历史报告", "Analysis & Session History"),
                apiTag: "POST /session/{id} ➔ GET /session/{id} & /report-presign",
                done: step4Done
            )

            HStack(spacing: 6) {
                TextField(i18n.t("目标 Session ID", "Target Session ID"), text: $sessionId)
                    .textFieldStyle(.roundedBorder)
                    .autocapitalization(.none)
                    .font(.system(size: 12))

                Picker("", selection: $reportLang) {
                    Text("cn").tag("cn")
                    Text("en").tag("en")
                }
                .pickerStyle(.segmented)
                .frame(width: 90)
            }

            Button(action: {
                guard !sessionId.isEmpty else { return }
                Task {
                    isBusy = true
                    pollHint = i18n.t("正在触发处理...", "Triggering analysis...")
                    defer { isBusy = false }
                    do {
                        ensureConfigured()
                        let sid = sessionId.trimmingCharacters(in: .whitespaces)
                        _ = try await cloudMgr.startCloudSessionAnalysis(sessionId: sid, language: reportLang)
                        appendLog("🚀 [Step 4] POST /session/\(sid) (lang=\(reportLang))")
                        let presign = try await cloudMgr.pollReportPresignUntilComplete(
                            sessionId: sid,
                            intervalMs: 3000,
                            maxWaitMs: 120000,
                            onProgress: { round, st in
                                Task { @MainActor in
                                    pollHint = i18n.t("第 \(round) 次轮询 · status=\(st)", "Poll #\(round) · status=\(st)")
                                }
                            }
                        )
                        reportPresign = presign
                        detailResult = try? await cloudMgr.fetchSessionDetail(sessionId: sid)
                        step4Done = true
                        pollHint = ""
                        appendLog("🎉 [Step 4] \(i18n.t("分析完成", "Analysis Done"))! report=\(presign.reportDownloadUrl ?? "--")")
                    } catch {
                        pollHint = ""
                        appendLog("❌ [Step 4] \(i18n.t("分析失败", "Analysis Failed")): \(error.localizedDescription)")
                    }
                }
            }) {
                Text(
                    isBusy && !pollHint.isEmpty
                        ? "⏳ \(pollHint)"
                        : i18n.t("🚀 开始分析并轮询", "🚀 Run Analysis & Poll")
                )
                .font(.subheadline).bold()
                .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(.purple)
            .disabled(isBusy || sessionId.isEmpty)

            HStack(spacing: 8) {
                Button(action: {
                    Task {
                        isBusy = true
                        defer { isBusy = false }
                        do {
                            ensureConfigured()
                            let sid = sessionId.trimmingCharacters(in: .whitespaces)
                            let detail = try await cloudMgr.fetchSessionDetail(sessionId: sid)
                            detailResult = detail
                            if detail.status == 2 { step4Done = true }
                            appendLog("🔎 [Step 4] \(i18n.t("查详情", "Detail")): status=\(detail.status), eff=\(detail.effectiveLen?.intValue ?? 0)s")
                        } catch {
                            appendLog("❌ [Step 4] \(i18n.t("查详情失败", "Detail Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("🔎 查详情", "🔎 Detail"))
                        .font(.system(size: 11, weight: .semibold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .disabled(isBusy || sessionId.isEmpty)

                Button(action: {
                    Task {
                        isBusy = true
                        defer { isBusy = false }
                        do {
                            ensureConfigured()
                            let sid = sessionId.trimmingCharacters(in: .whitespaces)
                            let presign = try await cloudMgr.fetchReportPresign(sessionId: sid)
                            reportPresign = presign
                            if presign.status == 2 { step4Done = true }
                            appendLog("🔗 [Step 4] \(i18n.t("获取报告预签名", "Report Presign")): status=\(presign.status)")
                        } catch {
                            appendLog("❌ [Step 4] \(i18n.t("预签名失败", "Presign Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("🔗 获取报告预签名", "🔗 Report Presign"))
                        .font(.system(size: 11, weight: .semibold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .disabled(isBusy || sessionId.isEmpty)
            }

            if (metricsUrl != nil && !(metricsUrl?.isEmpty ?? true)) || (pdfUrl != nil && !(pdfUrl?.isEmpty ?? true)) {
                HStack(spacing: 8) {
                    if let mUrl = metricsUrl, !mUrl.isEmpty {
                        Button(action: { openOrCopy(mUrl, tag: "Metrics JSON") }) {
                            Text(i18n.t("📊 Metrics JSON", "📊 Metrics JSON"))
                                .font(.system(size: 11, weight: .semibold))
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(.bordered)
                    }
                    if let pUrl = pdfUrl, !pUrl.isEmpty {
                        Button(action: { openOrCopy(pUrl, tag: "PDF Report") }) {
                            Text(i18n.t("📄 查看 PDF 报告", "📄 View PDF Report"))
                                .font(.system(size: 11, weight: .bold))
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(.borderedProminent)
                        .tint(.green)
                    }
                }
            }

            Divider()

            Text(i18n.t("会话历史列表", "Session History List"))
                .font(.caption).bold()
                .foregroundColor(.secondary)

            HStack(spacing: 8) {
                Button(action: {
                    Task {
                        isBusy = true
                        defer { isBusy = false }
                        do {
                            ensureConfigured()
                            let list = try await cloudMgr.fetchUserSessionHistory(
                                userId: userId.trimmingCharacters(in: .whitespaces), limit: 10, offset: 0
                            )
                            historyList = list
                            appendLog("👤 [Step 4] \(i18n.t("用户历史列表", "User History")): \(list.count)")
                        } catch {
                            appendLog("❌ [Step 4] \(i18n.t("用户历史失败", "User History Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("👤 用户历史列表", "👤 User History"))
                        .font(.system(size: 11, weight: .semibold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .disabled(isBusy || userId.isEmpty)

                Button(action: {
                    Task {
                        isBusy = true
                        defer { isBusy = false }
                        do {
                            ensureConfigured()
                            let pageRes = try await cloudMgr.fetchSessionHistory(
                                page: 1, pageSize: 10, keyword: nil
                            )
                            historyList = pageRes.data
                            appendLog("📜 [Step 4] \(i18n.t("分页列表", "Paged List")): total=\(pageRes.total), page=\(pageRes.data.count)")
                        } catch {
                            appendLog("❌ [Step 4] \(i18n.t("分页列表失败", "Paged List Failed")): \(error.localizedDescription)")
                        }
                    }
                }) {
                    Text(i18n.t("📜 分页列表", "📜 Paged List"))
                        .font(.system(size: 11, weight: .semibold))
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .disabled(isBusy)
            }

            if !historyList.isEmpty {
                VStack(spacing: 6) {
                    ForEach(Array(historyList.prefix(8).enumerated()), id: \.offset) { _, s in
                        historyRow(s)
                    }
                }
            }
        }
        .padding(14)
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(step4Done ? Color.green.opacity(0.5) : Color.gray.opacity(0.2), lineWidth: 1)
        )
    }

    private func historyRow(_ item: SessionDetailResponseData) -> some View {
        let statusInfo: (String, Color) = {
            switch item.status {
            case 2: return (i18n.t("已完成", "Done"), .green)
            case 1: return (i18n.t("分析中", "Running"), .blue)
            case 3: return (i18n.t("失败", "Failed"), .red)
            default: return (i18n.t("未开始", "Pending"), .gray)
            }
        }()

        return HStack(spacing: 6) {
            VStack(alignment: .leading, spacing: 2) {
                Text(item.displaySessionId)
                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                    .lineLimit(1)
                HStack(spacing: 6) {
                    Text(statusInfo.0)
                        .font(.system(size: 9, weight: .bold))
                        .foregroundColor(statusInfo.1)
                        .padding(.horizontal, 5)
                        .padding(.vertical, 1)
                        .background(statusInfo.1.opacity(0.14))
                        .cornerRadius(4)
                    Text("\(i18n.t("有效", "Eff")) \(item.effectiveLen?.intValue ?? 0)s")
                        .font(.system(size: 10))
                        .foregroundColor(.secondary)
                }
            }
            Spacer()
            Button(i18n.t("填入 Step 4", "Step 4")) {
                sessionId = item.displaySessionId
                appendLog("📝 \(i18n.t("已填入 Step 4", "Filled Step 4")): \(item.displaySessionId)")
            }
            .font(.system(size: 10, weight: .semibold))

            if item.status == 2 || !(item.reportDownloadUrl?.isEmpty ?? true) {
                Button(i18n.t("📄 查看 PDF", "📄 PDF")) {
                    if let direct = item.reportDownloadUrl, !direct.isEmpty {
                        openOrCopy(direct, tag: "PDF (\(item.displaySessionId))")
                    } else {
                        Task {
                            isBusy = true
                            defer { isBusy = false }
                            do {
                                ensureConfigured()
                                let presign = try await cloudMgr.fetchReportPresign(sessionId: item.displaySessionId)
                                if let url = presign.reportDownloadUrl, !url.isEmpty {
                                    openOrCopy(url, tag: "PDF (\(item.displaySessionId))")
                                } else {
                                    appendLog("⚠️ [\(item.displaySessionId)] \(i18n.t("暂无可用 PDF 链接", "No PDF URL available"))")
                                }
                            } catch {
                                appendLog("❌ [PDF] \(error.localizedDescription)")
                            }
                        }
                    }
                }
                .font(.system(size: 10, weight: .semibold))
                .foregroundColor(.green)
                .disabled(isBusy)
            }
        }
        .padding(8)
        .background(Color(.secondarySystemBackground))
        .cornerRadius(8)
    }

    // MARK: - 6. Realtime API Log Terminal
    private var apiLogTerminalCard: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text("\(i18n.t("实时 API 日志终端", "Realtime API Log Terminal")) (\(logs.count))")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(Color(red: 0.22, green: 0.74, blue: 0.97))
                Spacer()
                Button(i18n.t("清空", "Clear")) {
                    logs.removeAll()
                }
                .font(.system(size: 11))
                .foregroundColor(Color(red: 0.58, green: 0.64, blue: 0.72))
            }

            if logs.isEmpty {
                Text(i18n.t("[就绪] 等待操作...", "[Ready] Waiting for action..."))
                    .font(.system(size: 11, design: .monospaced))
                    .foregroundColor(.gray)
            } else {
                VStack(alignment: .leading, spacing: 3) {
                    ForEach(Array(logs.suffix(18).enumerated()), id: \.offset) { _, line in
                        Text(line)
                            .font(.system(size: 11, design: .monospaced))
                            .foregroundColor(
                                line.contains("❌") ? Color(red: 0.99, green: 0.65, blue: 0.65)
                                : (line.contains("✅") || line.contains("🎉")) ? Color(red: 0.53, green: 0.94, blue: 0.67)
                                : (line.contains("⚠️") || line.contains("🛑")) ? Color(red: 0.99, green: 0.90, blue: 0.54)
                                : Color(red: 0.89, green: 0.91, blue: 0.94)
                            )
                    }
                }
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(red: 0.06, green: 0.09, blue: 0.16))
        .cornerRadius(12)
    }
}
