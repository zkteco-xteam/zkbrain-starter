# Changelog / 版本演进日志

All notable changes to **ZKBrain Starter Kit** are documented in this file.

---

## [1.2.1] - 2026-12-09

### Added / 新增特性
- **全 15 端中英文实时切换（中文 / EN）**：为全部 15 款脚手架模板内置零第三方依赖的 `i18n` 模块与顶部语言切换按钮（ESP32 同步支持编译宏 `ZKBRAIN_LANG_EN` 及串口指令 `lang en` / `lang zh`）。
- **8 大平台统一云端体验中心（对齐 `shared1`）**：Android Compose、Android Native、iOS SwiftUI、HarmonyOS、微信小程序、Flutter、React Native、uni-app 统一升级为 4 步向导式云端录制中心（顶部进度条 + 30s 基线倒计时与基线列表 + 60s/90s 任务倒计时与上传进度 + 算法分析与会话历史列表 + 实时日志终端）。
- **HarmonyOS Next 商业字节码 HAR**：独立构建闭源字节码 `zkbrain-harmonyos-sdk-1.2.1.har`（`modules.abc` + `arm64-v8a`/`x86_64` `libzkbrain_sec.so`，零 `.js`/`.ets`/`.cpp` 源码），完整支持 Nordic Secure DFU (`0xFE59`) 与 Brainscape 云端三表录制。
- **Windows `zkbrain_sec.dll` 全黑盒云端封包引擎**：将三表 ZIP 归档、端侧安全加密封包、黑盒解包与 HMAC 请求签名全量下沉至 `zkbrain_sec.dll`（C-ABI），Python 与 C# 模板彻底去除明文加密实现。

### Improved & Fixed / 优化与修复
- **Android 依赖精简**：将杰理 OTA 依赖（`jl_bt_ota`）内置合并至 `zkbrain-android-1.2.1.aar`，移除 5 个跨端模板中的重复 AAR，避免类冲突。
- **Android 网络权限修复**：修复 Android Native / Compose / Flutter 模板 `AndroidManifest.xml` 中 `INTERNET` 权限限制，确保 Android 12+ 云端登录与报告下载开箱即用。
- **HarmonyOS BLE 扫描稳定性**：修复重复扫描定时器竞态、OpenHarmony 空 `deviceName` 广播包 TLV 兜底解析及 DFU/普通扫描回调隔离。
- **全仓库公开安全合规**：清零所有硬编码凭据、本地路径、内部加密注释与源码包，通过 16/16 自动化安全与编译门禁。

---

## [1.2.0] - 2026-12-02

### Added / 新增特性
- 覆盖 15 大主流平台的商业版 SDK 脚手架矩阵与 4x3 三色全波段数据看板（`DeviceShowTable`）。
- 全平台硬件异常诊断协议与自动分流引擎（ZKTeco 自研 ASCII vs NeuroSky 20B XMW 点火）。
- Android / iOS / Web / MiniProgram / Windows 黄金样本协议回放与 Fuzz 门禁校验。
