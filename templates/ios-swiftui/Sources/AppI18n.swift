import SwiftUI

/// 轻量级中英文实时切换状态管理 (SwiftUI ObservableObject Singleton)
final class AppI18n: ObservableObject {
    static let shared = AppI18n()

    @Published var isZh: Bool = false

    private init() {}

    func t(_ zh: String, _ en: String) -> String {
        isZh ? zh : en
    }

    func toggle() {
        isZh.toggle()
    }

    var switchLabel: String {
        isZh ? "EN" : "中文"
    }
}

/// 顶部栏胶囊式语言切换按钮（中文时显示 EN，英文时显示 中文）
struct LangToggleButton: View {
    @ObservedObject private var i18n = AppI18n.shared

    var body: some View {
        Button(action: { i18n.toggle() }) {
            Text(i18n.switchLabel)
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(Color(red: 0.22, green: 0.19, blue: 0.64))
                .padding(.horizontal, 9)
                .padding(.vertical, 4)
                .background(Color(red: 0.93, green: 0.95, blue: 1.0))
                .clipShape(Capsule())
                .overlay(
                    Capsule().stroke(Color(red: 0.31, green: 0.27, blue: 0.90), lineWidth: 1)
                )
        }
    }
}
