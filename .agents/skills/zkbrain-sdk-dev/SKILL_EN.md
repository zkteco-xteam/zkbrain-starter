---
name: zkbrain-sdk-dev
description: Official authoritative expert skill for developers and AI assistants (Cursor, Antigravity, Copilot) to develop applications based on the ZKBrain cross-platform BCI SDK (KMP / iOS / Android / Web / MiniProgram / ESP32). Triggered when users ask how to connect BCI devices, stream EEG, compute attention/meditation, plot real-time waveforms, or record cloud BCI sessions.
---

# ZKBrain SDK Official Development Expert Skill (zkbrain-sdk-dev)

[English](SKILL_EN.md) | [中文](SKILL.md)

This skill serves as the sole authoritative guide for application development and secondary extensions based on the **ZKBrain Cross-Platform Brain-Computer Interface (BCI) SDK**. Any AI assistant or developer writing BCI business logic must strictly comply with this skill specification to eliminate API hallucinations.

---

## 0. Single Source of Truth: zkbrain as the Sole Benchmark

1. **`zkbrain/` is the Universal Benchmark**:
   - The root KMP module `zkbrain/` (including C++ core `zkbrain/src/main/cpp/ZKBrainParserCore.cpp`) is the **Single Source of Truth (SSOT)** for all BCI logic, models, protocols, state machines, and algorithms.
2. **All SDKs Must Synchronize to zkbrain**:
   - All platform SDKs (`zkbrain-miniprogram-sdk`, `zkbrain-web-sdk`, `zkbrain-windows-sdk`) and all 15 starter templates must strictly follow data structures, event sequencing, ignition mechanisms, protocol routing, and cloud 3-table format defined in `zkbrain`.
3. **Template to SDK Mapping**:
   - `android-compose` & `android-native` ➔ direct `zkbrain` AAR/Maven
   - `ios-swiftui` ➔ direct `zkbrain` SPM/Framework
   - `miniprogram` ➔ direct `zkbrain-miniprogram-sdk` (commercial `zkbrain-sdk.obf.js`)
   - `web-ts` & `electron-desktop` ➔ direct `zkbrain-web-sdk` (`@zkteco/zkbrain-web-sdk`)
   - `windows-desktop` ➔ direct `zkbrain-windows-sdk` (`zkbrain_sec.dll` + C#/Python)
   - Other templates follow the unified `zkbrain` protocol specifications.

---

## 1. Core Reference Contract Index

Before writing code, consult the following reference files according to specific requirements:

- 📑 **API Signatures Contract**: [`references/api-signatures-en.md`](references/api-signatures-en.md) (Bilingual: [`references/api-signatures.md`](references/api-signatures.md))  
  Covers all public classes, properties, Flow reactive streams, and parameter specifications in the SDK.
- ⚡ **20-Line Golden Recipes**: [`references/recipes-en.md`](references/recipes-en.md) (Bilingual: [`references/recipes.md`](references/recipes.md))  
  Includes minimal closed-loop code for connection, stream listening, Compose waveform plotting, and cloud recording.
- 🛡️ **Gotchas & DO/DON'T Rules**: [`references/gotchas-en.md`](references/gotchas-en.md) (Bilingual: [`references/gotchas.md`](references/gotchas.md))  
  Critical safeguards for Standard-EEG hardware ignition packets, reconnection debouncing, thread dispatching, and memory leak prevention.

---

## 2. Core Architecture Overview (30s)

ZKBrain SDK employs a unified reactive event-stream model (Kotlin Coroutines Flow / Swift AsyncSequence / Web Events / Embedded C++ Stream):

```mermaid
flowchart LR
    HW["BCI Hardware<br/>(Standard-EEG / Proprietary BCI)"] --> BLE["BLE Transport<br/>(Android / iOS / Web / Desktop / ESP32)"]
    BLE --> Core["ZKBrainManager<br/>(Adaptive Parser & State Machine)"]
    Core --> Flow1["brainData (1Hz)<br/>Attention/Meditation/8-Band"]
    Core --> Flow2["rawdata (512Hz)<br/>Raw Microvolt Sampling"]
    Core --> Flow3["connState<br/>Connection Ready State"]
```

---

## 3. Standard Development Workflow

When fulfilling BCI requirements, follow these delivery steps:

1. **Verify Data Sources**:
   - **Real-time Raw Waveform**: Consume `ZKBrainManager.rawdata` (512Hz integer microvolt samples).
   - **Fatigue / Attention Dashboard**: Consume `ZKBrainManager.brainData` (1 packet per second `MultiBrainEeg` containing `attention`, `meditation`, `delta`, `theta`, `lowAlpha`, `highAlpha`, etc.).
   - **Connection State**: Observe `ZKBrainManager.connState`. When state reaches `CONNECTED`, the device is fully initialized and ready.
2. **Follow Golden Recipes**: Always reuse established paradigms from [`references/recipes-en.md`](references/recipes-en.md). Do not invent custom connection or retry logic.
3. **Anti-Collapse & Performance Constraints**:
   - When rendering 512Hz raw EEG waves, never trigger high-frequency full Recomposition. Use a RingBuffer with Canvas or off-screen rendering.
   - All runtime log outputs and UI toasts must be in pure English.

---

## 4. Commercial SDK Mandatory Rule & Anti-Leakage Standard

All 15 starter templates must strictly integrate official commercial release SDK artifacts:

1. **Commercial Artifact Integration**:
   - **WeChat MiniProgram**: Must bundle the official AST-obfuscated artifact `zkbrain-sdk.obf.js` from `ZKBrain_MiniProgram_SDK_Permanent_Release`. Unobfuscated source code is strictly prohibited.
   - **Android**: Compose/Native templates must consume official release AARs or Maven packages.
   - **iOS**: SwiftUI template must consume official commercial SPM / Framework releases.
   - **Desktop / Windows**: Must consume official release P/Invoke dynamic libraries (`zkbrain_sec.dll` / `Standard-EEG.dll`).
   - **MCU / IoT**: Must consume official precompiled static libraries (`libZKBrain.a`) and standard headers.
2. **Zero Plaintext Protocol Exposure**:
   - Never expose internal digital envelope packaging, private key constants, or detailed cryptographic comments in template deliverables.
3. **No Factory/Manufacturing Commands in Demos**:
   - Factory calibration and production flashing commands (e.g., `0xF2` Write SN, `0xF4` Query SN, `0xFC` Probe Classic MAC) must never appear in customer-facing starter templates.
4. **SDK Modification Triggers Simultaneous Template Update**:
   - Whenever any core SDK is modified (e.g. `zkbrain/`, `zkbrain-miniprogram-sdk/`, C++ parser, Windows DLL), the engineer or AI Agent **MUST proactively evaluate and update the corresponding commercial SDK release artifacts bundled in `templates/`**.
   - After updating templates, always execute `verify_templates.py` to confirm 15/15 PASS, and publish directly from `starter-templates/` to GitHub `zkteco-xteam/zkbrain-starter`. Never leave template deliverables out of sync with SDK source changes.
