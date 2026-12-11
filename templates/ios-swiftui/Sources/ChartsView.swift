import SwiftUI

private struct ChartMetricSpec: Identifiable {
    let key: String
    let zhLabel: String
    let enLabel: String
    let color: Color
    let unit: String
    let fixedRange: (Double, Double)?

    var id: String { key }
}

private let allChartMetrics: [ChartMetricSpec] = [
    ChartMetricSpec(key: "Raw EEG", zhLabel: "原始脑电", enLabel: "Raw EEG", color: Color(red: 0.15, green: 0.39, blue: 0.92), unit: "µV", fixedRange: nil),
    ChartMetricSpec(key: "Signal Quality", zhLabel: "信号质量", enLabel: "Signal Quality", color: Color(red: 0.86, green: 0.15, blue: 0.15), unit: "SQ", fixedRange: (0, 200)),
    ChartMetricSpec(key: "Attention", zhLabel: "专注度", enLabel: "Attention", color: Color(red: 0.03, green: 0.57, blue: 0.70), unit: "", fixedRange: (0, 100)),
    ChartMetricSpec(key: "Meditation", zhLabel: "放松度", enLabel: "Meditation", color: Color(red: 0.02, green: 0.59, blue: 0.41), unit: "", fixedRange: (0, 100)),
    ChartMetricSpec(key: "Delta", zhLabel: "Delta 波 (δ)", enLabel: "Delta (δ)", color: Color(red: 0.49, green: 0.23, blue: 0.93), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "Theta", zhLabel: "Theta 波 (θ)", enLabel: "Theta (θ)", color: Color(red: 0.58, green: 0.20, blue: 0.92), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "Low Alpha", zhLabel: "低 Alpha (α1)", enLabel: "Low Alpha (α1)", color: Color(red: 0.85, green: 0.47, blue: 0.02), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "High Alpha", zhLabel: "高 Alpha (α2)", enLabel: "High Alpha (α2)", color: Color(red: 0.92, green: 0.35, blue: 0.05), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "Low Beta", zhLabel: "低 Beta (β1)", enLabel: "Low Beta (β1)", color: Color(red: 0.01, green: 0.52, blue: 0.78), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "High Beta", zhLabel: "高 Beta (β2)", enLabel: "High Beta (β2)", color: Color(red: 0.31, green: 0.27, blue: 0.90), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "Low Gamma", zhLabel: "低 Gamma (γ1)", enLabel: "Low Gamma (γ1)", color: Color(red: 0.09, green: 0.64, blue: 0.29), unit: "", fixedRange: nil),
    ChartMetricSpec(key: "Middle Gamma", zhLabel: "中 Gamma (γ2)", enLabel: "Middle Gamma (γ2)", color: Color(red: 0.05, green: 0.58, blue: 0.53), unit: "", fixedRange: nil)
]

struct ChartsView: View {
    @ObservedObject var vm: BrainMonitorViewModel
    @ObservedObject private var i18n = AppI18n.shared
    @Environment(\.presentationMode) private var presentationMode

    private var enabledMetrics: [ChartMetricSpec] {
        allChartMetrics.filter { vm.chartToggles[$0.key] == true }
    }

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 12) {
                    if enabledMetrics.isEmpty {
                        VStack(spacing: 8) {
                            Text(i18n.t("未勾选任何图表指标", "No Chart Metrics Enabled"))
                                .font(.headline)
                                .foregroundColor(.primary)
                            Text(i18n.t(
                                "请返回设备管理页面并在“图表显示设置”中勾选需要展示的波形。",
                                "Return to Device Management and check metrics under Chart Display Settings."
                            ))
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(24)
                        .background(Color(UIColor.systemBackground))
                        .cornerRadius(12)
                        .overlay(
                            RoundedRectangle(cornerRadius: 12)
                                .stroke(Color(UIColor.systemGray4), lineWidth: 1)
                        )
                    } else {
                        Text(i18n.t(
                            "已同步显示 \(enabledMetrics.count)/12 项指标",
                            "Showing \(enabledMetrics.count)/12 enabled metrics"
                        ))
                        .font(.caption)
                        .foregroundColor(.secondary)
                        .frame(maxWidth: .infinity, alignment: .leading)

                        ForEach(enabledMetrics) { spec in
                            let points: [Double] = spec.key == "Raw EEG"
                                ? vm.rawEegHistory
                                : (vm.metricHistory[spec.key] ?? [])
                            MetricLineChartCard(spec: spec, points: points, i18n: i18n)
                        }
                    }
                }
                .padding(14)
            }
            .background(Color(UIColor.systemGroupedBackground))
            .navigationTitle(i18n.t("实时脑电图表", "Live EEG Charts"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button(i18n.t("关闭", "Close")) {
                        presentationMode.wrappedValue.dismiss()
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    LangToggleButton()
                }
            }
        }
    }
}

private struct MetricLineChartCard: View {
    let spec: ChartMetricSpec
    let points: [Double]
    @ObservedObject var i18n: AppI18n

    private var range: (Double, Double) {
        if let fixed = spec.fixedRange {
            let dMin = points.min() ?? fixed.0
            let dMax = points.max() ?? fixed.1
            return (min(fixed.0, dMin), max(fixed.1, dMax))
        }
        guard let lo = points.min(), let hi = points.max() else {
            return (-100, 100)
        }
        if hi - lo < 1e-3 {
            let pad = max(10.0, abs(lo) * 0.2)
            return (lo - pad, hi + pad)
        }
        let pad = (hi - lo) * 0.1
        return (lo - pad, hi + pad)
    }

    private var latestText: String {
        guard let last = points.last else { return "--" }
        let num = last.truncatingRemainder(dividingBy: 1) == 0
            ? String(Int(last))
            : String(format: "%.1f", last)
        return spec.unit.isEmpty ? num : "\(num) \(spec.unit)"
    }

    var body: some View {
        let (minVal, maxVal) = range
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Circle()
                    .fill(spec.color)
                    .frame(width: 9, height: 9)
                Text(i18n.t(spec.zhLabel, spec.enLabel))
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(.primary)
                Spacer()
                Text("\(points.count) pts")
                    .font(.system(size: 11))
                    .foregroundColor(.secondary)
                Text(latestText)
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(spec.color)
            }

            ZStack {
                RoundedRectangle(cornerRadius: 8)
                    .fill(Color(UIColor.secondarySystemBackground))
                RoundedRectangle(cornerRadius: 8)
                    .stroke(Color(UIColor.systemGray5), lineWidth: 1)

                LineChartPathView(points: points, minVal: minVal, maxVal: maxVal, color: spec.color)
                    .padding(.horizontal, 6)
                    .padding(.vertical, 8)

                if points.isEmpty {
                    Text(i18n.t("等待数据...", "Waiting for data..."))
                        .font(.caption2)
                        .foregroundColor(.secondary)
                }
            }
            .frame(height: 110)

            HStack {
                Text("Min: \(formatCompact(minVal))")
                    .font(.system(size: 10))
                    .foregroundColor(.secondary)
                Spacer()
                Text("Max: \(formatCompact(maxVal))")
                    .font(.system(size: 10))
                    .foregroundColor(.secondary)
            }
        }
        .padding(12)
        .background(Color(UIColor.systemBackground))
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(Color(UIColor.systemGray5), lineWidth: 1)
        )
    }

    private func formatCompact(_ v: Double) -> String {
        let absV = abs(v)
        if absV >= 1_000_000 { return String(format: "%.1fM", v / 1_000_000) }
        if absV >= 1_000 { return String(format: "%.1fK", v / 1_000) }
        if v.truncatingRemainder(dividingBy: 1) == 0 { return String(Int(v)) }
        return String(format: "%.1f", v)
    }
}

private struct LineChartPathView: View {
    let points: [Double]
    let minVal: Double
    let maxVal: Double
    let color: Color

    var body: some View {
        GeometryReader { geo in
            let w = geo.size.width
            let h = geo.size.height
            let span = max(1e-3, maxVal - minVal)

            ZStack {
                // Horizontal grid lines
                Path { grid in
                    for i in 0...2 {
                        let y = h * CGFloat(i) / 2.0
                        grid.move(to: CGPoint(x: 0, y: y))
                        grid.addLine(to: CGPoint(x: w, y: y))
                    }
                }
                .stroke(Color(UIColor.systemGray4).opacity(0.6), lineWidth: 0.8)

                if points.count >= 2 && w > 0 && h > 0 {
                    let stepX = w / CGFloat(points.count - 1)

                    // Gradient area fill
                    Path { fill in
                        for (idx, value) in points.enumerated() {
                            let x = CGFloat(idx) * stepX
                            let normY = CGFloat(min(1.0, max(0.0, (value - minVal) / span)))
                            let y = h - (normY * h)
                            if idx == 0 {
                                fill.move(to: CGPoint(x: x, y: h))
                                fill.addLine(to: CGPoint(x: x, y: y))
                            } else {
                                fill.addLine(to: CGPoint(x: x, y: y))
                            }
                        }
                        fill.addLine(to: CGPoint(x: w, y: h))
                        fill.closeSubpath()
                    }
                    .fill(
                        LinearGradient(
                            gradient: Gradient(colors: [color.opacity(0.24), color.opacity(0.02)]),
                            startPoint: .top,
                            endPoint: .bottom
                        )
                    )

                    // Stroke line
                    Path { line in
                        for (idx, value) in points.enumerated() {
                            let x = CGFloat(idx) * stepX
                            let normY = CGFloat(min(1.0, max(0.0, (value - minVal) / span)))
                            let y = h - (normY * h)
                            if idx == 0 {
                                line.move(to: CGPoint(x: x, y: y))
                            } else {
                                line.addLine(to: CGPoint(x: x, y: y))
                            }
                        }
                    }
                    .stroke(color, style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                } else if points.count == 1 && w > 0 && h > 0 {
                    let normY = CGFloat(min(1.0, max(0.0, (points[0] - minVal) / span)))
                    let y = h - (normY * h)
                    Circle()
                        .fill(color)
                        .frame(width: 6, height: 6)
                        .position(x: w / 2, y: y)
                }
            }
        }
    }
}
