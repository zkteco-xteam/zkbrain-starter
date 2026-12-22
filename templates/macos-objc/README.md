# ZKBrain macOS Objective-C Starter Template

基于 **AppKit (Objective-C)** + **macOS 原生 CoreBluetooth** 的官方脚手架 Demo，聚焦蓝牙扫描、连接与脑电实时采集可视化：

1. **设备与指标 (`MacDeviceTabViewController`)**：蓝牙扫描列表（设备名、SN、UUID、RSSI）、手动点选连接、断开、跳转系统蓝牙设置，以及 12 项脑电核心指标看板。
2. **实时波形 (`MacChartsTabViewController`)**：512Hz Raw 原始波形实时滚动曲线（`MacRawWaveformView`）与 8 频段能量柱状图（`MacBandsBarView`）。
3. **诊断与日志 (`MacDiagnosticsTabViewController`)**：一键环境自检（`runSelfCheck`）、诊断报告导出（`exportDiagnosticReport`）、标准配置指令下发与实时日志控制台。

## 1. 前置构建 macOS XCFramework

在项目根目录的 macOS 终端下执行：

```bash
chmod +x build_macos_frameworks.sh
./build_macos_frameworks.sh
```

将生成的 `release_macos_sdk/zkbrain_parser.xcframework` 拷贝至本模板的 `Frameworks/` 目录。

## 2. Xcode 工程接入步骤

1. 在 Xcode 中新建 **macOS -> App** 工程（Language 选择 **Objective-C**）。
2. 将 `Sources/` 下的全部 `.h` / `.m` 文件与 `Info.plist` 拖入工程（替换默认 `AppDelegate` / `main.m`）。
3. 将 `Frameworks/zkbrain_parser.xcframework` 拖入 **Frameworks, Libraries, and Embedded Content**（静态库选择 **Do Not Embed**）。
4. 在 **Signing & Capabilities -> App Sandbox** 中勾选 **Bluetooth**。
5. `Command + R` 运行即可体验完整桌面端脑机应用。
