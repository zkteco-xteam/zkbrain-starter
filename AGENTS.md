# ZKBrain Starter Kit - AI 开发红线与行为准则 (AGENTS.md)

本文件是 `zkbrain-starter` 模板工程的顶级 AI 指引。当开发者使用 AI 助手（Cursor, Antigravity, Windsurf, Copilot 等）介入开发时，AI 必须严格遵循以下约定：

---

## 1. 核心上下文与契约约束（杜绝幻觉）

0. **所有 SDK 与模板必须以 zkbrain 为唯一母本基准（SSOT）**：
   - 根工程的 `zkbrain/`（KMP 核心 + C++ 双模解析器）是整个脑机接口生态的唯一真理源 (Single Source of Truth)；
   - 所有的分支 SDK（小程序 `zkbrain-miniprogram-sdk`、Web `zkbrain-web-sdk`、Windows `zkbrain-windows-sdk`）以及 15 款脚手架模板，其数据模型、事件时序、点火机制、协议路由与云端三表封包，必须 100% 严格跟随并对齐 `zkbrain`，严禁私自变更或各端割裂。

1. **绝对禁止瞎编脑电 API**：
   - 所有的脑机设备连接、数据消费与控制方法，必须严格参考 `.agents/skills/zkbrain-sdk-dev/references/api-signatures.md`；
   - 任何高频代码必须优先复用 `.agents/skills/zkbrain-sdk-dev/references/recipes.md` 中的 20 行黄金样板。

2. **硬件特性铁律（强制记忆）**：
   - **Standard-EEG 硬件不会主动吐数据**：SDK 会在建连后自动下发 20 字节点火包（`0x15` Raw + `0x17` Band），切勿在业务层重复或误关 Raw 流；
   - **高频原始波防卡顿**：`rawdata` 是 512Hz（每秒 512 次采样），UI 绘制必须使用 Canvas 离屏缓冲或 RingBuffer，严禁在 Compose / React 顶层高频触发全屏 Re-render；
   - **蓝牙断连自愈防抖**：仅在 `disconnectedEvent` 发射时才向用户弹窗报错，建连或重连中状态显示为 `RECONNECTING`，切勿误报断开。

---

## 2. 跨端模块规范

- **Android Compose 模板**：位于 `templates/android-compose/`，基于最新 Jetpack Compose + Material 3 声明式大屏，通过国际 Maven Central 依赖引入；
- **Flutter 模板**：位于 `templates/flutter/`，基于 `flutter_blue_plus` 的 Dart 跨端交互大屏；
- **华为鸿蒙模板**：位于 `templates/harmonyos/`，基于 ArkTS / Stage 模型的鸿蒙原生交互工程；
- **iOS SwiftUI 模板**：位于 `templates/ios-swiftui/`，充分利用 SKIE 提供的 `async/await` 语法糖消费 `ZKBrainManager.shared.brainData`；
- **Web 模板**：位于 `templates/web-ts/`，使用 `@zkteco/zkbrain-web-sdk`；
- **微信小程序模板**：位于 `templates/miniprogram/`，使用 `@zkteco/zkbrain-miniprogram-sdk`；
- **Windows 桌面模板**：位于 `templates/windows-desktop/`，使用 C# / Python 驱动 `zkbrain_sec.dll`。

---

## 3. 全平台模板全量接入商业版 SDK 铁律（强制记忆）

1. **商业版 SDK 强制规范**：
   - 所有 15 款模板必须统一集成各平台官方商业发布版 SDK（编译二进制、AAR、Framework、C 动态库、静态库或 AST 深度混淆 JS Bundle）；
   - 严禁在模板中存放或引入未混淆、暴露内部加解密实现、或包含内部私有密钥的明文源码。
2. **微信小程序端标准产物**：
   - 必须严格集成 `ZKBrain_MiniProgram_SDK_Permanent_Release/lib/zkbrain-sdk.obf.js` 官方商业混淆加固产物（控制流平坦化、字符串多重动态解密、死代码注入），杜绝明文源码交付。
3. **严禁暴露工厂产测特权指令**：
   - 任何客户与下游开发者的演示模板中，严禁出现 `0xF2`（写 SN）、`0xF4`（查 SN）、`0xFC`（嗅探经典 MAC）等硬件产线工装特权指令。一律只保留标准业务功能（开关流、滤波设置、频段显示）。
4. **SDK 核心修改联动模板同步铁律**：
   - 当对主工程任何端侧 SDK 核心（如 `zkbrain/`、`zkbrain-miniprogram-sdk/`、C++ 底层解析器、Windows DLL 等）进行任何修改或升级后，**必须主动判断并同步更新 15 款模板中对应的商业版 SDK 产物与依赖**；
   - 每次同步后执行 `python scripts/verify_templates.py` 确保 15/15 模板全绿，直接由本目录发布至 GitHub `zkteco-xteam/zkbrain-starter`。严禁改了 SDK 却遗漏同步更新模板。

---

## 4. 真实工具链编译质检与 API 语义防呆门禁（杜绝伪全绿与低级 API 拼写错误）

1. **绝对禁止“仅看文件存在”的伪全绿校验**：
   - 严禁仅凭 `os.path.isfile()` 等文件存在性测试宣称脚手架模板“全绿可用”；
   - 对 Android 模板（`android-compose` 与 `android-native`），必须真实执行 `./gradlew compileDebugKotlin --no-daemon` 并要求 `BUILD SUCCESSFUL`；
   - 对前端工程，必须真实执行 AST 语法或 `tsc` 类型审查；对 Python 执行 `py_compile`。

2. **严守 API 签名 SSOT 查表制度（杜绝凭记忆脑补）**：
   - 编写或重构任何模板时，**必须以 `zkbrain/src/commonMain/kotlin/com/zkteco/zkbrain/ZKBrainManager.kt` 源码为唯一法定契约**；
   - 严禁凭多端惯性或记忆拼写字段（例如：原始脑电波 flow 是 `ZKBrainManager.rawdata`，严禁写成 `rawWave`；电池电量从 `brainData.batteryCapacity` 获取，严禁臆造不存在的 `ZKBrainManager.battery` 流；`scanState` 是 `ZKBrainScanState` 枚举，严禁写成 `if (scanState)`）。

3. **质检脚本双重防御执行机制**：
   - `starter-templates/scripts/verify_templates.py` 已集成 **第一层毫秒级违禁 API 语义拦截 + 第二层 Gradle 真实编译执行** 双重门禁；
   - 任何破坏 API 签名、缺少视图绑定或引入编译错误的模板改动，脚本将立即抛出具体的编译器报错行并标记 `[FAIL]` 阻断交付。

