# ZKBrainCloudRecordManager 全平台云端录制 SDK 接入指南

> **适用版本**：ZKBrain SDK v1.2.1+  
> **适用生态**：Android (Kotlin) · iOS (Swift) · HarmonyOS Next (ArkTS) · Flutter · React Native · uni-app · 微信小程序 · Windows (C# / Python) · Web (TypeScript)

---

## 1. 概述与架构定位

`ZKBrainCloudRecordManager` 是 ZKBrain 脑机接口生态中面向**云端云端安全授权存储直传与认知算法分析全链路**的统一录制管理器。核心提供以下闭环能力：

1. **云端鉴权与客户端配置**：支持生产级代理令牌（`BrainscapeTokenProvider` 动态续期）与联调阶段应用凭证直连；
2. **高频脑电采集与信号质量守卫**：自动订阅脑环 Raw（256Hz/512Hz）与 8 频段能量流，实时计算佩戴接触质量（`signal == 0`）与有效采集时长；
3. **用户基线校准与自适应裁剪**：支持独立 30s 基线采集、超限尾段自动收敛裁剪与云端基线复用（复用基线后单次任务仅需 $\ge 60\text{s}$）；
4. **端侧安全加密封包与直传**：自动构建标准三表结构（`eeg_raw.csv`、`eeg_bands.csv`、`events.csv`）与元数据，完成端侧安全加密封包、数字签名及云端安全存储上传通道直传；
5. **弱网/断网容灾与未决队列自愈**：断网环境下支持离线开录与本地加密持久化；恢复联网后自动转正会话并补传，无需人工干预；
6. **分析触发与报告获取**：内置分析任务启动、状态轮询、历史会话分页查询及分析报告云端安全授权下载链接获取。

> [!IMPORTANT]
> **两大录制体系严格隔离原则**：
> - **体系 A：`ZKBrainRecordManager`**（个人版 / 企业版业务接口体系）：通过业务网关 API 管理账号登录、录制与报告列表；
> - **体系 B：`ZKBrainCloudRecordManager`**（云端安全存储云端安全授权直传与离线自愈体系）：直连云端安全存储通道，内置离线容灾队列与自动转正机制；
> - **严禁混用实例**：同一业务流程中，在哪套体系下调用开录接口，就必须由同一套体系完成停录与上传。

---

## 2. 全链路业务闭环与采集规范

```mermaid
flowchart LR
    A["1. 初始化客户端<br/>configClientWithToken / configClient"] --> B["2. 校准或检测基线<br/>hasCloudBaseline / startBaselineRecording"]
    B --> C["3. 开启会话录制<br/>startRecording"]
    C --> D["4. 停录封包与直传<br/>finishRecordingAndUpload"]
    D --> E["5. 触发分析与轮询报告<br/>startCloudSessionAnalysis → pollReportPresignUntilComplete"]
```

### 2.1 采集质量底线

| 采集模式 | 有效时长门槛（`signal == 0`） | 说明 |
| :--- | :--- | :--- |
| **纯基线校准会话**（`baselineOnly = true`） | 基线有效时长 $\ge 30\text{s}$ | 仅采集静息基线，自动裁剪后提交至云端用户基线库 |
| **复用云端/附加基线会话** | 任务有效时长 $\ge 60\text{s}$ | 已存在云端基线或本地 `attachBaseline` 时，自动缝合基线 |
| **无基线完整采集会话** | 总有效时长 $\ge 90\text{s}$ | 包含 $\ge 30\text{s}$ 基线 + $\ge 60\text{s}$ 任务 |

### 2.2 标准三表封包与时间轴对齐规则

- **`events.csv` 时序锚点**：全包起始容器事件 `recording_start`（code `1`）固定在 `0ms`；基线事件 `resting_start`（code `51`，`0ms`）与 `resting_end`（code `52`，`30000ms`）紧随其后；复用外部基线时，任务事件整体向后平移 `+30000ms`；末尾由 `recording_end`（code `9`）封闭全包。
- **`meta.json` 时长一致**：复用基线时起始时间前移基线时长，保证 `end_time - start_time == duration_seconds == 实际采集秒数`。

---

## 3. 各平台详细接入指南

### 3.1 Android（Kotlin / Jetpack Compose & 原生 View）

Android 端直接集成核心 AAR，通过单例 `ZKBrainCloudRecordManager.shared` 调用完整能力。

#### 第一步：配置鉴权客户端（推荐生产代理令牌模式）

```kotlin
import com.zkteco.zkbrain.api.BrainscapeTokenProvider
import com.zkteco.zkbrain.record.ZKBrainCloudRecordManager

// 方式 A：生产环境代理 Token（客户端不保存 clientSecret）
ZKBrainCloudRecordManager.shared.configClientWithToken(
    baseUrl = "https://brainscape.zktecoiot.com",
    token = accessToken,
    signatureSecret = signatureSecret,
    expiresInSeconds = 7200,
    tokenProvider = BrainscapeTokenProvider {
        // 令牌临近过期时向客户自有业务后端申请新 Token
        myServerApi.refreshBrainscapeToken()
    }
)

// 方式 B：联调 / 私有化部署直连
// ZKBrainCloudRecordManager.shared.configClient(
//     baseUrl = "https://brainscape.zktecoiot.com",
//     clientKey = "<your_client_key>",
//     clientSecret = "<your_client_secret>"
// )
```

#### 第二步：订阅录制状态、质量监控与操作反馈

```kotlin
// 录制状态
ZKBrainCloudRecordManager.shared.isRecordingFlow.collect { isRecording -> }

// 实时佩戴质量与有效时长
val signalFlow = ZKBrainCloudRecordManager.shared.currentSignal            // 0 = 佩戴良好
val effectiveSecFlow = ZKBrainCloudRecordManager.shared.realtimeEffectiveSeconds

// 云端操作统一状态（Loading / Success / Error）
ZKBrainCloudRecordManager.shared.operationStateFlow.collect { state ->
    when (state) {
        is CloudOperationState.Loading -> showProgress(state.message, state.progress)
        is CloudOperationState.Success -> showToast(state.message)
        is CloudOperationState.Error -> showError(state.code, state.message)
        CloudOperationState.Idle -> Unit
    }
}
```

#### 第三步：基线校准与会话录制全流程

```kotlin
import com.zkteco.zkbrain.record.CloudRecordStartParams

// 1. 检查是否已有云端基线
val hasBaseline = ZKBrainCloudRecordManager.shared.hasCloudBaseline(userId = "user_001")

// 2. 若无基线，执行 30s 纯基线采集并上传
if (!hasBaseline) {
    ZKBrainCloudRecordManager.shared.startBaselineRecording(userId = "user_001", sn = deviceSn)
    delay(32_000)
    val blRes = ZKBrainCloudRecordManager.shared.finishBaselineRecordingAndUpload(pollUntilEnabled = true)
}

// 3. 开启训练/评测会话录制
val initInfo = ZKBrainCloudRecordManager.shared.startRecording(
    CloudRecordStartParams(
        userId = "user_001",
        sn = deviceSn,
        scene = "focus",
        taskType = "freestyle",
        sampleRate = 256,
        autoRegisterDevice = true,
        allowOfflineStart = true
    )
)

// 可选：任务打标与主观量表
ZKBrainCloudRecordManager.shared.markEvent(EventOptions(eventName = "stimulus_start", eventCode = 101))

// 4. 结束录制并直传安全存储通道（内置离线容灾）
val result = ZKBrainCloudRecordManager.shared.finishRecordingAndUpload(
    language = "cn",
    pollResult = true
)
if (result.uploadSuccess) {
    val report = ZKBrainCloudRecordManager.shared.fetchReportPresign(result.sessionId)
}
```

#### 第四步：离线未决队列自愈（建议在 App 启动及网络恢复时调用）

```kotlin
ZKBrainCloudRecordManager.shared.syncAllPendingBaselines()
ZKBrainCloudRecordManager.shared.syncAllPendingSessions(language = "cn")
```

---

### 3.2 iOS（Swift / SwiftUI）

iOS 端通过 `zkbrain_parser.xcframework` 引入，直接使用 KMP 导出的 `ZKBrainCloudRecordManager.shared`。

> [!NOTE]
> iOS Swift 调用 Kotlin/Native 导出的 `configClient` 与 `CloudRecordStartParams` 时，需显式传入可空参数（如 `nil`）。

```swift
import zkbrain_parser

let cloudMgr = ZKBrainCloudRecordManager.shared

// 1. 初始化客户端
if cloudMgr.getApiClient() == nil {
    cloudMgr.configClient(
        baseUrl: "https://brainscape.zktecoiot.com",
        clientKey: "<your_client_key>",
        clientSecret: "<your_client_secret>",
        presignedUploadProxyBaseUrl: nil,
        presignedUrlRewriter: nil
    )
}

// 2. 启动纯基线录制（≥30s）
let blSession = try await cloudMgr.startBaselineRecording(
    userId: "user_001",
    sn: deviceSn,
    deviceModel: nil,
    sdkVersion: nil,
    forceRestart: true,
    requireDeviceConnected: true,
    allowOfflineStart: true
)

// 结束并上传基线
let blResult = try await cloudMgr.finishBaselineRecordingAndUpload(
    pollUntilEnabled: true,
    pollIntervalMs: 2000,
    pollMaxWaitMs: 60000,
    onUploadProgress: nil
)

// 3. 启动正式会话录制
let params = CloudRecordStartParams(
    userId: "user_001",
    sn: deviceSn,
    scene: "focus",
    taskType: "freestyle",
    fileName: nil,
    filename: nil,
    sampleRate: 256,
    autoRegisterDevice: true,
    qualityConfig: nil,
    forceRestart: true,
    requireDeviceConnected: true,
    attachedBaseline: nil,
    clearAttachedBaselineAfterFinish: false,
    allowOfflineStart: true,
    deferSessionInit: false,
    uploadBaselineToCloud: false,
    baselineOnly: false,
    deviceModel: nil,
    sdkVersion: ZKBrainDiagnostics.shared.SDK_VERSION,
    hasCloudBaseline: nil,
    autoCheckCloudBaseline: false
)
let initResp = try await cloudMgr.startRecording(params: params)

// 4. 停录并直传分析
let execResult = try await cloudMgr.finishRecordingAndUpload(
    language: "en",
    pollResult: true,
    pollIntervalMs: 3000,
    pollMaxWaitMs: 120000,
    onUploadProgress: nil,
    onPollProgress: nil
)

// 5. 获取历史会话与报告
let history = try await cloudMgr.fetchSessionHistory(page: 1, pageSize: 20, status: nil)
let presign = try await cloudMgr.fetchReportPresign(sessionId: execResult.sessionId)
```

---

### 3.3 HarmonyOS Next（ArkTS）

HarmonyOS 端通过字节码 HAR 暴露 `ZKBrainManager.shared.cloudRecordManager`：

```typescript
import { ZKBrainManager } from '@zkteco/zkbrain';

const cloudMgr = ZKBrainManager.shared.cloudRecordManager;

// 1. 配置客户端（可在页面初始化阶段配置凭证或 Token）
cloudMgr.configClient('https://brainscape.zktecoiot.com', '<client_key>', '<client_secret>');

// 2. 纯基线采集与上传（传入应用沙盒缓存目录 getContext().cacheDir）
const blSessionId = cloudMgr.startBaselineRecording('user_001', deviceSn);
// 采集 ≥ 30s 后完成上传
const blRes = await cloudMgr.finishBaselineRecordingAndUpload(getContext(this).cacheDir, false);

// 3. 标准会话录制与上传（hasCloudBaseline 时 reuseSec 传 30）
const sessionId = cloudMgr.startRecording('user_001', deviceSn, 'focus');
const rawPts = cloudMgr.getRawSampleCount();
// 采集达标后停录直传
const reuseSec = hasCloudBaseline ? 30 : 0;
const uploadRes = await cloudMgr.finishRecordingAndUpload(getContext(this).cacheDir, false, reuseSec);

// 4. 分析触发、报告轮询与离线补传
await cloudMgr.startCloudSessionAnalysis(sessionId, 'cn');
const report = await cloudMgr.pollReportPresignUntilComplete(sessionId);
const syncedCount = await cloudMgr.syncAllPendingSessions();
```

---

### 3.4 Flutter（Dart）

Flutter 插件 `zkbrain_flutter_sdk` 通过原生通道（Android AAR + iOS XCFramework）完整暴露统一云端录制方法：

```dart
import 'package:zkbrain_flutter_sdk/zkbrain_flutter_sdk.dart';

final sdk = ZKBrainSdk.instance;

// 1. 初始化云端客户端（或使用 cloudConfigClientWithToken）
await sdk.cloudConfigClient(
  baseUrl: 'https://brainscape.zktecoiot.com',
  clientKey: '<your_client_key>',
  clientSecret: '<your_client_secret>',
);

// 2. 基线检测与纯基线校准
final hasBaseline = await sdk.cloudHasBaseline('user_001');
if (!hasBaseline) {
  await sdk.cloudStartBaseline(userId: 'user_001', sn: deviceSn);
  // 采集 ≥ 30s 后上传
  await sdk.cloudFinishBaselineAndUpload(pollUntilEnabled: true);
}

// 3. 开启云端录制、打标与停录直传
final sessionId = await sdk.cloudStart(
  userId: 'user_001',
  scene: 'focus',
  taskType: 'freestyle',
  sn: deviceSn,
  sampleRate: 256,
);
await sdk.cloudMarkEvent(eventName: 'stimulus_start', eventCode: 101);
final result = await sdk.cloudFinishAndUpload(language: 'cn', pollResult: true);

// 4. 历史会话、报告轮询与离线未决队列补传
final history = await sdk.cloudFetchSessionHistory(page: 1, pageSize: 20);
final report = await sdk.cloudPollReportPresign(sessionId);
final pendingList = await sdk.cloudListPending();
final syncedCount = await sdk.cloudSyncAllPending();
```

---

### 3.5 React Native（TypeScript）

React Native 模块 `react-native-zkbrain-sdk` 提供与 KMP/Flutter 对齐的完整异步 Promise 接口：

```typescript
import { ZKBrainSdk } from 'react-native-zkbrain-sdk';

// 1. 初始化客户端
await ZKBrainSdk.cloudConfigClient(
  'https://brainscape.zktecoiot.com',
  '<your_client_key>',
  '<your_client_secret>',
);

// 2. 基线检查与校准
const hasBl = await ZKBrainSdk.cloudHasBaseline('user_001');
if (!hasBl) {
  await ZKBrainSdk.cloudStartBaseline('user_001', deviceSn);
  await ZKBrainSdk.cloudFinishBaselineAndUpload(true);
}

// 3. 开启录制、事件打标与停录直传
const sessionId = await ZKBrainSdk.cloudStart('user_001', 'focus', 'freestyle', deviceSn, 256);
await ZKBrainSdk.cloudMarkEvent('stimulus_start', 101);
const result = await ZKBrainSdk.cloudFinishAndUpload('cn', true);

// 4. 报告轮询与离线队列自愈
const report = await ZKBrainSdk.cloudPollReportPresign(sessionId);
const pending = await ZKBrainSdk.cloudListPending();
const syncedCount = await ZKBrainSdk.cloudSyncAllPending();
```

---

### 3.6 uni-app（Vue 3 + TypeScript / UTS）

uni-app 工程通过 UTS 原生插件（App-Android / App-iOS）与小程序端 `zkbrain-mp-sdk.js` 双路完整对齐：

```typescript
import {
  cloudConfigClient,
  cloudHasBaseline,
  cloudStartBaseline,
  cloudFinishBaselineAndUpload,
  startCloudRecord,
  cloudMarkEvent,
  finishCloudRecord,
  cloudPollReportPresign,
  syncAllPendingCloud,
} from '@/uni_modules/zkbrain-sdk';

cloudConfigClient('https://brainscape.zktecoiot.com', '<client_key>', '<client_secret>', () => {});
cloudStartBaseline('user_001', deviceSn, (sid) => {});
cloudFinishBaselineAndUpload(true, (resJson) => {});

startCloudRecord('user_001', (sessionId) => {
  console.log('Cloud session started:', sessionId);
});
cloudMarkEvent('stimulus_start', 101);

finishCloudRecord((resultJson) => {
  const res = JSON.parse(resultJson);
  cloudPollReportPresign(res.sessionId, (reportJson) => console.log(reportJson));
});
syncAllPendingCloud((count) => console.log('Synced:', count));
```

---

### 3.7 微信小程序（TypeScript / JavaScript）

微信小程序端引入商业加固混淆包后，通过单例 `zkBrainCloudRecord`（`ZKBrainCloudRecordManager`）调用：

```typescript
import { zkBrainCloudRecord } from '@zkteco/zkbrain-miniprogram-sdk';

// 1. 配置客户端（生产环境推荐 configClientWithToken）
zkBrainCloudRecord.configClientWithToken(token, signatureSecret, 'https://brainscape.zktecoiot.com', 7200);

// 2. 查询用户基线或执行基线录制
const baselines = await zkBrainCloudRecord.fetchUserBaselines('user_001');
if (baselines.length === 0) {
  await zkBrainCloudRecord.startBaselineRecording({ userId: 'user_001', sn: deviceSn });
  // 采集 ≥ 30s 后结束并上传
  await zkBrainCloudRecord.finishBaselineRecordingAndUpload({ pollUntilEnabled: true });
}

// 3. 开启训练/评测会话录制
const initRes = await zkBrainCloudRecord.startRecording({
  userId: 'user_001',
  sn: deviceSn,
  scene: 'focus',
  taskType: 'freestyle',
  sampleRate: 256,
  autoRegisterDevice: true,
  allowOfflineStart: true,
});

// 4. 停录直传与报告轮询
const execRes = await zkBrainCloudRecord.finishRecordingAndUpload({
  language: 'cn',
  pollResult: true,
});
const report = await zkBrainCloudRecord.fetchReportPresign(execRes.sessionId);

// 5. 离线未决队列补传
await zkBrainCloudRecord.syncAllPendingSessions({ language: 'cn' });
```

---

### 3.8 Windows Desktop（C# / Python + `zkbrain_sec.dll`）

Windows 桌面端由商业闭源动态库 `zkbrain_sec.dll` 承担底层安全封包与签名，业务层提供 C# 与 Python 两套接入示例：

#### C# 接入示例（`ZKBrainCloudRecordManager.cs`）

```csharp
var cloudMgr = new ZKBrainCloudRecordManager();
cloudMgr.InitApiClient("https://brainscape.zktecoiot.com", "<client_key>", "<client_secret>");

// 1. 开始录制
cloudMgr.StartRecord(userId: "user_001", sn: deviceSn, scene: "focus", taskType: "freestyle", sampleRate: 256);

// 2. 在蓝牙数据回调中持续喂入原始波与频段数据
cloudMgr.PushRawWave(rawSample);
cloudMgr.PushBrainData(delta, theta, lowAlpha, highAlpha, lowBeta, highBeta, lowGamma, midGamma, signal, attention, meditation);

// 3. 结束录制并调用 zkbrain_sec.dll 完成安全封包与直传
byte[] sealedBytes = await cloudMgr.FinishRecordAsync(saveFilePath: "session_sealed.bin");
var initResp = await cloudMgr.InitSessionAsync("user_001", "training.zip", deviceSn);
// 解析 presignedUrl 后执行直传与分析启动
await cloudMgr.UploadToPresignedUrlAsync(uploadUrl, fields, sealedBytes, "training.zip");
await cloudMgr.StartSessionAsync(sessionId);
```

#### Python 接入示例（`zkbrain_cloud_record.py`）

- 核心封装类 `NativeCloudBlackbox` 自动加载 `bin/x64/zkbrain_sec.dll`，提供 `zkbrain_cloud_seal_bytes`、`zkbrain_cloud_seal_zip`、`zkbrain_cloud_hmac_sign` 等安全封装接口，外部脚本严禁自行实现加密或硬编码签名私钥（私钥通过环境变量 `ZKBRAIN_SIGNING_KEY_PEM` 注入）。

---

### 3.9 Web（TypeScript / Web Bluetooth）

`@zkteco/zkbrain-web-sdk` 同时提供面向纯本地导出的 `ZKBrainWebRecordManager` 与面向云端全链路的 `ZKBrainCloudRecordManager`（基于浏览器 `fetch` 与 `localStorage` 离线队列）：

```typescript
import { ZKBrainCloudRecordManager } from '@zkteco/zkbrain-web-sdk';

const cloudMgr = ZKBrainCloudRecordManager.getInstance();

// 1. 配置客户端（支持 configClient / configClientWithToken）
cloudMgr.configClient({
  baseUrl: 'https://brainscape.zktecoiot.com',
  clientKey: '<your_client_key>',
  clientSecret: '<your_client_secret>',
});

// 2. 基线检测、校准与会话录制
const hasBl = await cloudMgr.hasCloudBaseline('user_001');
await cloudMgr.startRecording({ userId: 'user_001', sn: deviceSn, scene: 'focus' });

sdk.on('rawWave', (raw) => cloudMgr.pushRawSample(raw));
sdk.on('brainData', (data) => cloudMgr.pushBrainData(data));

// 3. 停录直传与报告轮询（断网自动入 localStorage 队列，支持 syncAllPendingSessions）
const res = await cloudMgr.finishRecordingAndUpload({ language: 'cn', pollResult: true });
const report = await cloudMgr.pollReportPresignUntilComplete(res.sessionId);
```

---

## 4. 全量方法速查表与跨平台支持矩阵

下表以核心 KMP `ZKBrainCloudRecordManager` 为唯一基准，列出全平台公开方法支持情况（Flutter / React Native / uni-app 通过 `cloud*` 桥接方法与原生 1:1 对齐；Windows C#/Python 命名遵循各自语言驼峰/下划线规范）：

> 图例：**✅ 完整支持** · **🔸 部分支持 / 特定形态** · **➖ 暂不适用**

### 4.1 初始化与鉴权配置

| 方法名 | 核心参数与说明 | Android / iOS | Flutter / RN / uni-app | 微信小程序 | Web | Windows (C#/Py) | HarmonyOS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `configClient` / `configClientWithId` | 应用凭证直连配置 | ✅ | ✅ (`cloudConfigClient`) | ✅ | ✅ | ✅ | ✅ |
| `configClientWithToken` | 生产代理令牌 + 自动续期 | ✅ | ✅ (`cloudConfigClientWithToken`) | ✅ | ✅ | ✅ | ✅ |
| `setExternalToken` | 运行期刷新外部令牌 | ✅ | ✅ (`cloudSetExternalToken`) | ✅ | ✅ | ✅ | ➖ |
| `setPresignedUploadProxy` | 云端安全授权上传代理重定向 | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| `setApiClient` / `getApiClient` | 注入或获取底层客户端 | ✅ | ➖ | ✅ | ➖ | ➖ | ➖ |
| `setFileSigningPrivateKey` | 注入文件数字签名私钥 | ✅ | ➖ | ➖ | ➖ | ✅ | ➖ |
| `login` | 主动认证并缓存访问令牌 | ✅ | ➖ | ✅ | ✅ | ✅ | ➖ |

### 4.2 全局状态与质量监控

| 方法 / 属性 | 说明 | Android / iOS | 微信小程序 | HarmonyOS | Windows | Web |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `isRecordingFlow` | 实时录制状态流 | ✅ | ➖ | ➖ | ✅ (`IsRecording`) | ➖ |
| `operationStateFlow` / `onOperationStateChange` | 云端操作统一状态反馈 | ✅ | ✅ | ➖ | ➖ | ➖ |
| `resetOperationState` | 重置操作状态为空闲 | ✅ | ✅ | ➖ | ➖ | ➖ |
| `currentSignal` / `isSignalGood` | 实时佩戴信号质量（`0` 良好） | ✅ | ➖ | ➖ | ➖ | ➖ |
| `configureQualityThresholds` / `validateRecordQuality` | 自定义质量门槛与缓冲区校验 | ✅ | ✅ | ➖ | ➖ | ➖ |
| `getActiveSessionInfo` / `getEventsCount` / `getEventsSnapshot` | 查询活动会话与事件快照 | ✅ | ✅ | ➖ | ✅ | ✅ |

### 4.3 基线校准、复用与查询

| 方法名 | 说明 | Android / iOS | Flutter / RN / uni-app | 微信小程序 | Web | Windows (C#/Py) | HarmonyOS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `hasCloudBaseline` | 查询云端是否已有可用基线 | ✅ | ✅ (`cloudHasBaseline`) | ✅ | ✅ | ✅ | ➖ |
| `clearCloudBaselineCache` | 清除本地云端基线缓存 | ✅ | ➖ | ✅ | ➖ | ➖ | ➖ |
| `startBaselineRecording` | 启动纯基线采集会话 | ✅ | ✅ (`cloudStartBaseline`) | ✅ | ✅ | ✅ | ✅ |
| `finishBaselineRecordingAndUpload` | 结束基线采集并提交云端 | ✅ | ✅ (`cloudFinishBaselineAndUpload`) | ✅ | ✅ | ✅ | ✅ |
| `retryUploadLastBaseline` / `uploadBaselineBundle` | 重试/上传本地基线包 | ✅ | ➖ | ✅ | ➖ | ➖ | ➖ |
| `attachBaseline` / `attachBaselineFromJson` / `detachBaseline` / `getAttachedBaseline` | 附加、查询或解绑复用基线 | ✅ | ➖ | ✅ | ➖ | ✅ | ➖ |
| `fetchUserBaselines` / `fetchBaselineDetail` | 查询用户基线列表与详情 | ✅ | ✅ (`cloudFetchUserBaselines`) | ✅ | ✅ | ✅ | ✅ |

### 4.4 正式会话录制与事件打标

| 方法名 | 说明 | Android / iOS | Flutter / RN / uni-app | 微信小程序 | Web | Windows (C#/Py) | HarmonyOS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `startRecording` | 启动云端会话录制 | ✅ | ✅ (`cloudStart` / `startCloudRecord`) | ✅ | ✅ | ✅ | ✅ |
| `finishRecordingAndUpload` | 停录、加密封包、直传并轮询 | ✅ | ✅ (`cloudFinishAndUpload` / `finishCloudRecord`) | ✅ | ✅ | ✅ | ✅ |
| `cancelRecording` / `resetRecording` | 取消并清理当前录制会话 | ✅ | ✅ (`cloudCancel`) | ✅ | ✅ | ✅ | ✅ |
| `startBaseline` / `stopBaseline` / `startTask` / `stopTask` | 会话内基线与任务区间标记 | ✅ | ➖ | ✅ | ✅ | ✅ | ➖ |
| `markEvent` / `addSelfReport` | 自定义事件打标 / 主观自评 | ✅ | ✅ (`cloudMarkEvent`) | ✅ | ✅ | ✅ | ➖ |
| `startCloudSessionAnalysis` | 手动启动云端算法分析 | ✅ | ✅ (`cloudStartAnalysis`) | ✅ | ✅ | ✅ | ✅ |

### 4.5 离线未决队列自愈（会话 & 基线）

| 方法名 | 说明 | Android / iOS | Flutter / RN / uni-app | 微信小程序 | Web | Windows (C#/Py) | HarmonyOS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `listPendingSessions` | 列出待补传离线会话 | ✅ | ✅ (`cloudListPending`) | ✅ | ✅ | ✅ | ➖ |
| `retryUploadPendingSession` | 重试单条离线会话 | ✅ | ✅ (`cloudRetryPending`) | ✅ | ✅ | ✅ | ➖ |
| `syncAllPendingSessions` | 批量顺序补传全部离线会话 | ✅ | ✅ (`cloudSyncAllPending` / `syncAllPendingCloud`) | ✅ | ✅ | ✅ | ✅ |
| `deletePendingSession` | 删除指定待补传会话 | ✅ | ✅ (`cloudDeletePending`) | ✅ | ✅ | ✅ | ➖ |
| `listPendingBaselines` / `retryUploadPendingBaseline` / `syncAllPendingBaselines` / `deletePendingBaseline` | 纯基线离线队列查询、重试与同步 | ✅ | ✅ (`cloudListPendingBaselines` / `cloudSyncAllPendingBaselines`) | ✅ | ➖ | ➖ | ➖ |

### 4.6 历史会话、分析报告与设备管理

| 方法名 | 说明 | Android / iOS | Flutter / RN / uni-app | 微信小程序 | Web | Windows (C#/Py) | HarmonyOS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `fetchUserSessionHistory` / `fetchSessionHistory` / `fetchCurrentDeviceSessionHistory` | 分页/按用户/按设备查询历史会话 | ✅ | ✅ (`cloudFetchSessionHistory` / `cloudFetchUserSessionHistory`) | ✅ | ✅ | ✅ | ✅ |
| `fetchSessionDetail` | 获取会话分析详情 | ✅ | ✅ (`cloudFetchSessionDetail`) | ✅ | ✅ | ✅ | ✅ |
| `fetchReportPresign` / `pollReportPresignUntilComplete` | 获取或轮询分析报告云端安全授权链接 | ✅ | ✅ (`cloudFetchReportPresign` / `cloudPollReportPresign`) | ✅ | ✅ | ✅ | ✅ |
| `registerDevice` / `fetchDeviceBySn` / `fetchDeviceList` / `fetchDevicesByUserId` / `updateDevice` | 硬件设备登记、查询与更新 | ✅ | ✅ (`cloudRegisterDevice` / `cloudFetchDeviceBySn`) | ✅ | ✅ | ✅ | ➖ |

---

## 5. 常见错误码与排查指南

| 错误码 | 含义 | 处理建议 |
| :--- | :--- | :--- |
| `SDK_CLIENT_NOT_CONFIGURED` | 尚未初始化 API 客户端 | 先调用 `configClient` 或 `configClientWithToken` |
| `SDK_DEVICE_NOT_CONNECTED` | 未检测到已连接的脑电设备 | 引导连接脑环，或按需传 `requireDeviceConnected = false` |
| `SDK_QUALITY_ERROR` / `SDK_QUALITY_VALIDATION_FAILED` | 有效佩戴时长不足或信号接触不良 | 提示用户调整佩戴并继续采集，或调用 `cancelRecording()` 终止 |
| `SDK_S3_UPLOAD_ERROR` | 云端安全存储通道直传失败 | 检查网络后重试；离线队列已自动加密留存，可通过 `syncAllPendingSessions()` 补传 |
| `SDK_ANALYSIS_FAILED` / `SDK_ANALYSIS_TIMEOUT` | 算法分析失败或轮询超时 | 记录 `sessionId`，稍后通过 `fetchSessionDetail` / `fetchReportPresign` 复查 |
| `BRSE0001` ~ `BRSE0005` | 凭证错误或访问令牌过期 | 检查 `clientKey`/`clientSecret` 或确认 `BrainscapeTokenProvider` 正常续期 |
| `BRSE1002` | 当前已处于录制或会话已启动 | 避免重复开录，或开启 `forceRestart = true` |
| `BRSE1009` / `BRSE1010` | 设备 SN 未登记或租户不匹配 | 开启 `autoRegisterDevice = true` 或先调用 `registerDevice` |

---

## 6. 生产上线检查清单

- [ ] **鉴权隔离**：生产环境客户端优先使用 `configClientWithToken` + `BrainscapeTokenProvider` 动态续期，避免在终端明文硬编码 `clientSecret`。
- [ ] **双体系隔离**：确认全链路统一使用 `ZKBrainCloudRecordManager`，未与 `ZKBrainRecordManager` 混用。
- [ ] **断网自愈**：在应用冷启动及网络恢复监听回调中静默执行 `syncAllPendingBaselines()` 与 `syncAllPendingSessions()`。
- [ ] **异常出口**：基线或正式录制未达标时，弹窗提示用户“继续采集”或调用 `cancelRecording()` 清理会话，防止界面滞留录制态。
