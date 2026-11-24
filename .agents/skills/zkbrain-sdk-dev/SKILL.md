---
name: zkbrain-sdk-dev
description: Official authoritative expert skill for developers and AI assistants (Cursor, Antigravity, Copilot) to develop applications based on the ZKBrain cross-platform BCI SDK (KMP / iOS / Android / Web / MiniProgram). Triggered when users ask how to connect BCI devices, stream EEG, compute attention/meditation, plot real-time waveforms, or record cloud BCI sessions. / 专门指导下游开发者与 AI 助手基于 ZKBrain 跨平台脑机接口 SDK 进行二次开发的官方权威专家技能。
---

# ZKBrain SDK Official Development Expert Skill (zkbrain-sdk-dev)
# ZKBrain SDK 官方二次开发专家技能

[English Skill Guide](SKILL_EN.md) | [中文说明](SKILL.md)

This skill serves as the sole authoritative guide for application development and secondary extensions based on the **ZKBrain Cross-Platform Brain-Computer Interface (BCI) SDK**. Any AI assistant or developer writing BCI business logic must strictly comply with this skill specification to eliminate API hallucinations.
本技能为基于 **ZKBrain 脑机接口跨平台 SDK** 进行应用开发与二次扩展的唯一权威指南。任何 AI 或开发者在编写脑电业务代码时，必须严格遵守本技能规范，杜绝 API 幻觉。

---

## 0. Single Source of Truth: zkbrain as the Sole Benchmark / 核心基准：所有 SDK 必须以 zkbrain 为母本对齐

1. **`zkbrain/` is the Universal Benchmark / zkbrain 为全平台唯一权威母本**：
   - The root KMP module [`zkbrain/`](file:///e:/zkt_git_project/blink/project_kpm/zkbrain/) (including C++ core [`zkbrain/src/main/cpp/ZKBrainParserCore.cpp`](file:///e:/zkt_git_project/blink/project_kpm/zkbrain/src/main/cpp/ZKBrainParserCore.cpp)) is the **Single Source of Truth (SSOT)** for all BCI logic, models, protocols, state machines, and algorithms.
   - 根目录 `zkbrain/`（含 C++ 双模解析器与 Kotlin Multiplatform 全栈抽象）是整个脑机接口生态的**唯一权威基准 (SSOT)**。
2. **All SDKs Must Synchronize to zkbrain / 所有端侧 SDK 必须无条件跟随 zkbrain 对齐**：
   - 所有端侧 SDK（小程序 `zkbrain-miniprogram-sdk`、Web `zkbrain-web-sdk`、Windows `zkbrain-windows-sdk`）以及 15 款脚手架模板，其数据模型、事件时序、点火机制、协议路由与云端三表封包，**必须 100% 严格对齐 `zkbrain`**，严禁私自变更。
3. **Template to SDK Mapping / 模板与 SDK 的精准映射矩阵**：
   - `android-compose` & `android-native` ➔ 直接接入 `zkbrain` (AAR/Maven)
   - `ios-swiftui` ➔ 直接接入 `zkbrain` (SPM/Framework)
   - `miniprogram` ➔ 直接接入 `zkbrain-miniprogram-sdk` (商业混淆版 `zkbrain-sdk.obf.js`)
   - `web-ts` & `electron-desktop` ➔ 直接接入 `zkbrain-web-sdk` (`@zkteco/zkbrain-web-sdk`)
   - `windows-desktop` ➔ 直接接入 `zkbrain-windows-sdk` (`zkbrain_sec.dll` + C#/Python)
   - 其它跨端模板（Flutter, Uni-app, RN, HarmonyOS, Unity, ESP32, Python, 树莓派）全量遵循 `zkbrain` 协议标准。

---

## 1. Core Reference Contract Index / 核心参考契约索引

Before writing code, consult the following reference files according to specific requirements:
在编写代码前，请根据具体需求查阅以下参考文件：

- 📑 **API Signatures Contract / 纯接口签名契约**: [`references/api-signatures.md`](references/api-signatures.md)
  Covers all public classes, properties, Flow reactive streams, and parameter specifications in the SDK.
  收录 SDK 对外公开的类、属性、Flow 数据流与参数规范。
- ⚡ **20-Line Golden Recipes / 20 行黄金样板**: [`references/recipes.md`](references/recipes.md)
  Includes minimal closed-loop code for connection, stream listening, Compose waveform plotting, and cloud recording.
  涵盖极简连接、数据流监听、Compose 波形绘制、云端安全录制的最简闭环代码。
- 🛡️ **Gotchas & DO/DON'T Rules / 避坑与 DO/DON'T 铁律**: [`references/gotchas.md`](references/gotchas.md)
  Critical safeguards for NeuroSky hardware ignition packets, reconnection debouncing, thread dispatching, and memory leak prevention.
  重点防范 NeuroSky 硬件点火包、断连自愈防抖、后台线程调度与内存防泄漏。

---

## 2. Core Architecture Overview (30s) / 核心架构认知（30 秒速览）

ZKBrain SDK employs a unified reactive event-stream model (Kotlin Coroutines Flow / Swift AsyncSequence / Web Events):
ZKBrain SDK 采用统一的响应式事件流模型（Kotlin Coroutines Flow / Swift AsyncSequence / Web Events）：

```mermaid
flowchart LR
    HW["BCI Hardware / 脑电设备<br/>(NeuroSky / Proprietary BCI)"] --> BLE["BLE Transport / 底层通信<br/>(Android / iOS / Web / Desktop)"]
    BLE --> Core["ZKBrainManager<br/>(Adaptive Parser & State Machine)"]
    Core --> Flow1["brainData (1Hz)<br/>Attention/Meditation/8-Band"]
    Core --> Flow2["rawdata (512Hz)<br/>Raw Microvolt Sampling"]
    Core --> Flow3["connState<br/>Connection Ready State"]
```

---

## 3. Standard Development Workflow / 标准开发工作流

When fulfilling BCI requirements, follow these delivery steps:
当开发者提出脑机相关需求时，遵循以下步骤交付：

1. **Verify Data Sources / 核对数据源**:
   - **Real-time Raw Waveform / 原始波形绘制**: Consume `ZKBrainManager.rawdata` (512Hz integer microvolt samples / 512Hz 整数采样).
   - **Fatigue / Attention Dashboard / 疲劳与专注度大屏**: Consume `ZKBrainManager.brainData` (1 packet per second `MultiBrainEeg` containing `attention`, `meditation`, `delta`, `theta`, `lowAlpha`, `highAlpha`, etc.).
   - **Connection State / 连接状态**: Observe `ZKBrainManager.connState`. When state reaches `CONNECTED`, the device is fully initialized and ready.
2. **Follow Golden Recipes / 照抄黄金样板**: Always reuse established paradigms from [`references/recipes.md`](references/recipes.md). Do not invent custom connection or retry logic.
3. **Anti-Collapse & Performance Constraints / 遵循防坍塌与性能约束**:
   - When rendering 512Hz raw EEG waves, never trigger high-frequency full Recomposition. Use a RingBuffer with Canvas or off-screen rendering.
   - All runtime log outputs and UI toasts must be in pure English.

---

## 4. Commercial SDK Mandatory Rule & Anti-Leakage Iron Law / 商业版 SDK 强制接入与防泄露铁律

All 15 starter templates must strictly integrate official commercial release SDK artifacts:
所有 15 款脚手架模板必须 100% 接入官方商业版 SDK，严禁协议源码外泄与内部私有密钥暴露：

1. **Commercial Artifact Integration Across Platforms / 全平台商业版产物强制接入**:
   - **WeChat MiniProgram / 微信小程序**: Must strictly use the official AST-obfuscated bundle [`zkbrain-sdk.obf.js`](file:///e:/zkt_git_project/blink/project_kpm/zkbrain-miniprogram-sdk/ZKBrain_MiniProgram_SDK_Permanent_Release/lib/zkbrain-sdk.obf.js) from `zkbrain-miniprogram-sdk/ZKBrain_MiniProgram_SDK_Permanent_Release/`. Unobfuscated source bundles are strictly prohibited.
   - **Android**: Compose / Native templates must consume official release AARs or Maven dependencies.
   - **iOS**: SwiftUI template must consume official commercial SPM / Framework releases.
   - **Desktop / Windows**: Must consume official release P/Invoke dynamic libraries (`zkbrain_sec.dll` / `ThinkGear.dll`).
   - **MCU / IoT**: Must consume official precompiled static libraries (`libZKBrain.a`) and standard headers.
2. **Zero Plaintext Protocol Exposure / 杜绝明文协议与私钥暴露**:
   - Never expose internal digital envelope packaging, private key constants, or detailed cryptographic comments in template deliverables.
   - 严禁在模板交付物中暴露内部数字信封、签名私钥明文或加解密细节注释。
3. **No Factory/Manufacturing Commands in Demos / 严禁在演示模板中暴露工厂特权指令**:
   - Factory calibration and production flashing commands (e.g., `0xF2` Write SN, `0xF4` Query SN, `0xFC` Probe Classic MAC) must never appear in customer-facing starter templates.
4. **SDK Modification Triggers Simultaneous Template Update / SDK 修改必须联动更新模板**:
   - Whenever any core SDK is modified (e.g. `zkbrain/`, `zkbrain-miniprogram-sdk/`, C++ parser, Windows DLL), the engineer or AI Agent **MUST proactively evaluate and update the corresponding commercial SDK release artifacts bundled in `templates/`**.
   - 任何涉及 SDK 核心源码的修改（协议升级、接口变动、Bug 修复），必须主动判断并同步重新编译/混淆商业版产物更新至脚手架模板；每次更新后必须运行 `verify_templates.py` 确保 15/15 模板全部全绿，并自动同步至发布目录 [`D:/Android/sdk_demo/zkbrain-starter`](file:///D:/Android/sdk_demo/zkbrain-starter)。严禁只改 SDK 源码却遗漏更新模板。
