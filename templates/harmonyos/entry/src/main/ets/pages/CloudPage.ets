import { common } from '@kit.AbilityKit';
import { pasteboard } from '@kit.BasicServicesKit';
import { promptAction, router } from '@kit.ArkUI';
import {
  BrainscapeReportModel,
  BrainscapeSummaryItem,
  ZKBrainManager
} from '@zkteco/zkbrain-sdk';
import { t, toggleAppLang } from '../utils/I18n';

PersistentStorage.persistProp('zk_cloud_base_url', 'https://brainscape.zktecoiot.com');
PersistentStorage.persistProp('zk_cloud_client_id', '');
PersistentStorage.persistProp('zk_cloud_client_secret', '');
PersistentStorage.persistProp('zk_cloud_user_id', 'harmony_user_01');
PersistentStorage.persistProp('zk_cloud_session_id', '');
PersistentStorage.persistProp('zk_cloud_report_lang', 'cn');

@Entry
@Component
struct CloudPage {
  @StorageLink('appLang') lang: string = 'en';

  // Step 1: Auth
  @StorageLink('zk_cloud_base_url') baseUrl: string = 'https://brainscape.zktecoiot.com';
  @StorageLink('zk_cloud_client_id') clientId: string = '';
  @StorageLink('zk_cloud_client_secret') clientSecret: string = '';
  @StorageLink('zk_cloud_user_id') userId: string = 'harmony_user_01';
  @State tokenPreview: string = '';
  @State tokenExpiresIn: number = 0;

  // Wizard completion states
  @State step1Done: boolean = false;
  @State step2Done: boolean = false;
  @State step3Done: boolean = false;
  @State step4Done: boolean = false;
  @State isDeviceConnected: boolean = false;
  @State connectedDeviceName: string = '';

  // Step 2: Baseline
  @State isBaselineRec: boolean = false;
  @State baselineElapsedSec: number = 0;
  @State baselineRawCount: number = 0;
  @State baselineList: BrainscapeSummaryItem[] = [];
  @State hasCloudBaseline: boolean = false;

  // Step 3: Session Capture & Upload
  @State isSessionRec: boolean = false;
  @State sessionElapsedSec: number = 0;
  @State sessionRawCount: number = 0;
  @State uploadProgress: number = 0;
  @State isUploading: boolean = false;
  @StorageLink('zk_cloud_session_id') sessionId: string = '';
  @State fileSignature: string = '';

  // Step 4: Analysis & History
  @StorageLink('zk_cloud_report_lang') reportLang: string = 'cn';
  @State pollStatusText: string = '';
  @State detailStatus: string = '';
  @State detailEffectiveLen: number = 0;
  @State detailSessionLen: number = 0;
  @State metricsUrl: string = '';
  @State reportPdfUrl: string = '';
  @State historyKeyword: string = '';
  @State historyList: BrainscapeSummaryItem[] = [];

  // Shared UI & Logs
  @State isBusy: boolean = false;
  @State helpModalVisible: boolean = false;
  @State helpStepNum: number = 1;
  @State logLines: string[] = ['[Ready] Cloud Record Center initialized.'];

  private timerId: number = -1;
  private recStartWallMs: number = 0;

  aboutToAppear(): void {
    this.refreshDeviceStatus();
  }

  aboutToDisappear(): void {
    this.stopTimer();
  }

  private refreshDeviceStatus(): void {
    const dev = ZKBrainManager.shared.connectedDevice;
    const connected = ZKBrainManager.shared.connState === 'CONNECTED' && dev !== null;
    this.isDeviceConnected = connected;
    this.connectedDeviceName = dev ? (dev.name || dev.sn || 'ZKBrain') : '';
  }

  private startTimer(isBaseline: boolean): void {
    this.stopTimer();
    this.recStartWallMs = Date.now();
    this.timerId = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.recStartWallMs) / 1000);
      const rawPts = ZKBrainManager.shared.cloudRecordManager.getRawSampleCount();
      if (isBaseline) {
        this.baselineElapsedSec = elapsed;
        this.baselineRawCount = rawPts;
      } else {
        this.sessionElapsedSec = elapsed;
        this.sessionRawCount = rawPts;
      }
      this.refreshDeviceStatus();
    }, 500);
  }

  private stopTimer(): void {
    if (this.timerId !== -1) {
      clearInterval(this.timerId);
      this.timerId = -1;
    }
  }

  private appendLog(msg: string): void {
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const next: string[] = [`[${ts}] ${msg}`];
    for (let i = 0; i < this.logLines.length && i < 34; i++) {
      next.push(this.logLines[i]);
    }
    this.logLines = next;
  }

  private clearLogs(): void {
    this.logLines = [];
  }

  private copyToClipboard(text: string, label: string): void {
    if (text.length === 0) return;
    try {
      const data = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, text);
      pasteboard.getSystemPasteboard().setDataSync(data);
      promptAction.showToast({ message: t(this.lang, `已复制 ${label}`, `Copied ${label}`) });
      this.appendLog(`📋 Copied ${label}`);
    } catch (e) {
      this.appendLog(`⚠️ Copy failed: ${e}`);
    }
  }

  private getCacheDir(): string {
    try {
      const ctx = getContext(this) as common.UIAbilityContext;
      return ctx.cacheDir;
    } catch {
      return '/data/storage/el2/base/cache';
    }
  }

  private resolveSn(): string {
    const dev = ZKBrainManager.shared.connectedDevice;
    return (dev && dev.sn.length > 0) ? dev.sn : 'ZK_DEMO_001';
  }

  private ensureConfigured(): void {
    const mgr = ZKBrainManager.shared.cloudRecordManager;
    if (!mgr.getApiClient()) {
      mgr.configClient(this.baseUrl.trim(), this.clientId.trim(), this.clientSecret.trim());
    }
  }

  private async handleLogin(): Promise<void> {
    this.isBusy = true;
    try {
      const mgr = ZKBrainManager.shared.cloudRecordManager;
      mgr.configClient(this.baseUrl.trim(), this.clientId.trim(), this.clientSecret.trim());
      const token = await mgr.login();
      this.tokenPreview = token.accessToken.length > 20 ? `${token.accessToken.substring(0, 20)}...` : token.accessToken;
      this.tokenExpiresIn = token.expiresIn;
      this.step1Done = true;
      this.appendLog(`✅ [Step 1] Login OK (expiresIn=${token.expiresIn}s)`);
    } catch (e) {
      this.appendLog(`❌ [Step 1] Login Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private handleStartBaseline(): void {
    try {
      this.ensureConfigured();
      const sn = this.resolveSn();
      const sid = ZKBrainManager.shared.cloudRecordManager.startBaselineRecording(this.userId.trim(), sn);
      this.isBaselineRec = true;
      this.baselineElapsedSec = 0;
      this.baselineRawCount = 0;
      this.sessionId = sid;
      this.startTimer(true);
      this.appendLog(`🧘 [Step 2] Baseline recording started (${sn}, >=30s required)...`);
    } catch (e) {
      this.appendLog(`❌ [Step 2] Start Failed: ${e}`);
    }
  }

  private async handleStopBaseline(): Promise<void> {
    this.isBusy = true;
    this.isUploading = true;
    this.uploadProgress = 35;
    try {
      this.ensureConfigured();
      const res = await ZKBrainManager.shared.cloudRecordManager.finishBaselineRecordingAndUpload(this.getCacheDir(), false);
      this.stopTimer();
      this.isBaselineRec = false;
      this.uploadProgress = 100;
      this.step2Done = true;
      this.hasCloudBaseline = true;
      this.appendLog(`✅ [Step 2] Baseline uploaded: fileKey=${res.fileKey || '--'} (${Math.round(res.fileSizeBytes / 1024)}KB)`);
      await this.handleQueryBaselinesInternal();
    } catch (e) {
      this.stopTimer();
      this.isBaselineRec = false;
      this.appendLog(`❌ [Step 2] Upload Failed: ${e}`);
    } finally {
      this.isBusy = false;
      this.isUploading = false;
      this.uploadProgress = 0;
    }
  }

  private handleForceStopBaseline(): void {
    ZKBrainManager.shared.cloudRecordManager.cancelRecording();
    this.stopTimer();
    this.isBaselineRec = false;
    this.baselineElapsedSec = 0;
    this.baselineRawCount = 0;
    this.appendLog('🛑 [Step 2] Baseline recording force-stopped & cleared.');
  }

  private async handleQueryBaselinesInternal(): Promise<void> {
    this.ensureConfigured();
    const list = await ZKBrainManager.shared.cloudRecordManager.fetchUserBaselines(this.userId.trim());
    this.baselineList = list;
    let hasActive = false;
    for (let i = 0; i < list.length; i++) {
      if (list[i].statusCode === 2) {
        hasActive = true;
        break;
      }
    }
    if (hasActive) {
      this.step2Done = true;
      this.hasCloudBaseline = true;
    }
    this.appendLog(`📋 [Step 2] Baselines count=${list.length} (active=${hasActive ? 'yes' : 'no'})`);
  }

  private async handleQueryBaselines(): Promise<void> {
    this.isBusy = true;
    try {
      await this.handleQueryBaselinesInternal();
    } catch (e) {
      this.appendLog(`❌ [Step 2] Fetch Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private handleStartCapture(): void {
    try {
      this.ensureConfigured();
      const sn = this.resolveSn();
      const sid = ZKBrainManager.shared.cloudRecordManager.startRecording(this.userId.trim(), sn, 'focus');
      this.isSessionRec = true;
      this.sessionElapsedSec = 0;
      this.sessionRawCount = 0;
      this.sessionId = sid;
      this.startTimer(false);
      const target = this.hasCloudBaseline ? 60 : 90;
      this.appendLog(`🔴 [Step 3] EEG Capture started (SN=${sn}, >=${target}s required)...`);
    } catch (e) {
      this.appendLog(`❌ [Step 3] Start Failed: ${e}`);
    }
  }

  private async handleStopCapture(): Promise<void> {
    this.isBusy = true;
    this.isUploading = true;
    this.uploadProgress = 30;
    try {
      this.ensureConfigured();
      const reuseSec = this.hasCloudBaseline ? 30 : 0;
      this.uploadProgress = 65;
      const res = await ZKBrainManager.shared.cloudRecordManager.finishRecordingAndUpload(this.getCacheDir(), false, reuseSec);
      this.stopTimer();
      this.isSessionRec = false;
      this.uploadProgress = 100;
      this.sessionId = res.sessionId;
      this.fileSignature = res.fileSignature || res.fileKey || '';
      if (res.uploaded) {
        this.step3Done = true;
        this.appendLog(`✅ [Step 3] Uploaded! sessionId=${res.sessionId}, size=${Math.round(res.fileSizeBytes / 1024)}KB`);
      } else {
        this.appendLog(`⚠️ [Step 3] Offline queued: ${res.sessionId} (${Math.round(res.fileSizeBytes / 1024)}KB)`);
      }
    } catch (e) {
      this.stopTimer();
      this.isSessionRec = false;
      this.appendLog(`❌ [Step 3] Upload Failed: ${e}`);
    } finally {
      this.isBusy = false;
      this.isUploading = false;
      this.uploadProgress = 0;
    }
  }

  private handleForceStopCapture(): void {
    ZKBrainManager.shared.cloudRecordManager.cancelRecording();
    this.stopTimer();
    this.isSessionRec = false;
    this.sessionElapsedSec = 0;
    this.sessionRawCount = 0;
    this.appendLog('🛑 [Step 3] Capture force-stopped & cleared.');
  }

  private async handleSyncPending(): Promise<void> {
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const count = await ZKBrainManager.shared.cloudRecordManager.syncAllPendingSessions();
      this.appendLog(`🔄 [Step 3] Synced ${count} pending offline session(s).`);
    } catch (e) {
      this.appendLog(`❌ [Step 3] Sync Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private applyReportModel(report: BrainscapeReportModel): void {
    this.detailStatus = report.status || `${report.statusCode}`;
    this.detailEffectiveLen = report.effectiveLen;
    this.detailSessionLen = report.sessionLen;
    if (report.metricsDownloadUrl.length > 0) {
      this.metricsUrl = report.metricsDownloadUrl;
    }
    if (report.reportDownloadUrl.length > 0) {
      this.reportPdfUrl = report.reportDownloadUrl;
    }
    if (report.statusCode === 2 || report.reportDownloadUrl.length > 0) {
      this.step4Done = true;
    }
  }

  private async handleRunAnalysis(): Promise<void> {
    const sid = this.sessionId.trim();
    if (sid.length === 0) return;
    this.isBusy = true;
    this.pollStatusText = t(this.lang, '触发分析中...', 'Triggering analysis...');
    try {
      this.ensureConfigured();
      await ZKBrainManager.shared.cloudRecordManager.startCloudSessionAnalysis(sid, this.reportLang);
      this.appendLog(`🚀 [Step 4] Analysis triggered (lang=${this.reportLang}), polling...`);
      this.pollStatusText = t(this.lang, '云端分析中，自动轮询...', 'Analyzing, polling...');
      const report = await ZKBrainManager.shared.cloudRecordManager.pollReportPresignUntilComplete(sid);
      this.applyReportModel(report);
      this.pollStatusText = '';
      this.appendLog(`🎉 [Step 4] Done! status=${report.status} effective=${report.effectiveLen}s`);
    } catch (e) {
      this.pollStatusText = '';
      this.appendLog(`❌ [Step 4] Analysis Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private async handleFetchDetail(): Promise<void> {
    const sid = this.sessionId.trim();
    if (sid.length === 0) return;
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const detail = await ZKBrainManager.shared.cloudRecordManager.fetchSessionDetail(sid);
      this.applyReportModel(detail);
      this.appendLog(`🔎 [Step 4] Detail status=${detail.status} effective=${detail.effectiveLen}s`);
    } catch (e) {
      this.appendLog(`❌ [Step 4] Detail Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private async handleFetchPresign(): Promise<void> {
    const sid = this.sessionId.trim();
    if (sid.length === 0) return;
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const presign = await ZKBrainManager.shared.cloudRecordManager.fetchReportPresign(sid);
      this.applyReportModel(presign);
      this.appendLog(`🔗 [Step 4] Report presign ready: pdf=${presign.reportDownloadUrl ? 'yes' : 'no'}`);
    } catch (e) {
      this.appendLog(`❌ [Step 4] Report Presign Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private async handleUserHistory(): Promise<void> {
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const list = await ZKBrainManager.shared.cloudRecordManager.fetchUserSessionHistory(this.userId.trim(), 10);
      this.historyList = list;
      this.appendLog(`👤 [Step 4] User history sessions=${list.length}`);
    } catch (e) {
      this.appendLog(`❌ [Step 4] User History Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private async handlePagedHistory(): Promise<void> {
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const pageRes = await ZKBrainManager.shared.cloudRecordManager.fetchSessionHistory(1, 10, this.historyKeyword.trim());
      this.historyList = pageRes.data;
      this.appendLog(`📜 [Step 4] Paged history total=${pageRes.total}, page=${pageRes.data.length}`);
    } catch (e) {
      this.appendLog(`❌ [Step 4] Paged History Failed: ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private async handleViewHistoryPdf(item: BrainscapeSummaryItem): Promise<void> {
    if (item.reportDownloadUrl.length > 0) {
      this.reportPdfUrl = item.reportDownloadUrl;
      this.copyToClipboard(item.reportDownloadUrl, 'PDF URL');
      return;
    }
    this.isBusy = true;
    try {
      this.ensureConfigured();
      const presign = await ZKBrainManager.shared.cloudRecordManager.fetchReportPresign(item.id);
      if (presign.reportDownloadUrl.length > 0) {
        this.reportPdfUrl = presign.reportDownloadUrl;
        this.copyToClipboard(presign.reportDownloadUrl, 'PDF URL');
      } else {
        this.appendLog(`⚠️ [${item.id}] No PDF report URL available yet.`);
      }
    } catch (e) {
      this.appendLog(`❌ [PDF] ${e}`);
    } finally {
      this.isBusy = false;
    }
  }

  private baselineStatusLabel(code: number): string {
    if (code === 2) return t(this.lang, '启用 (2)', 'Active (2)');
    if (code === 1) return t(this.lang, '禁用 (1)', 'Disabled (1)');
    return t(this.lang, `未绑定 (${code})`, `Unbound (${code})`);
  }

  private sessionStatusLabel(code: number): string {
    if (code === 2) return t(this.lang, '已完成', 'Completed');
    if (code === 1) return t(this.lang, '分析中', 'Processing');
    if (code === 3) return t(this.lang, '失败', 'Failed');
    return t(this.lang, '未开始', 'Pending');
  }

  @Builder
  private WizardPill(label: string, done: boolean) {
    Text(done ? `✓ ${label}` : label)
      .fontSize(10)
      .fontWeight(FontWeight.Bold)
      .fontColor(done ? '#FFFFFF' : '#475569')
      .backgroundColor(done ? '#16A34A' : '#FFFFFF')
      .border({ width: 1, color: done ? '#16A34A' : '#CBD5E1' })
      .borderRadius(8)
      .padding({ left: 6, right: 6, top: 5, bottom: 5 })
      .textAlign(TextAlign.Center)
      .maxLines(1)
      .textOverflow({ overflow: TextOverflow.Ellipsis })
      .layoutWeight(1)
  }

  @Builder
  private StepHeader(stepNum: number, title: string, apiTag: string, done: boolean) {
    Row({ space: 10 }) {
      Text(done ? '✓' : `${stepNum}`)
        .width(26)
        .height(26)
        .textAlign(TextAlign.Center)
        .fontSize(12)
        .fontWeight(FontWeight.Bold)
        .fontColor('#FFFFFF')
        .backgroundColor(done ? '#16A34A' : '#2563EB')
        .borderRadius(13)

      Column({ space: 2 }) {
        Text(title)
          .fontSize(14)
          .fontWeight(FontWeight.Bold)
          .fontColor('#0F172A')
        Text(apiTag)
          .fontSize(10)
          .fontFamily('monospace')
          .fontColor('#3B82F6')
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)

      Text('?')
        .width(22)
        .height(22)
        .textAlign(TextAlign.Center)
        .fontSize(12)
        .fontWeight(FontWeight.Bold)
        .fontColor('#2563EB')
        .backgroundColor('#EFF6FF')
        .border({ width: 1, color: '#93C5FD' })
        .borderRadius(11)
        .onClick(() => {
          this.helpStepNum = stepNum;
          this.helpModalVisible = true;
        })

      Text(done ? t(this.lang, '已完成', 'Done') : t(this.lang, '待执行', 'Pending'))
        .fontSize(10)
        .fontWeight(FontWeight.Bold)
        .fontColor(done ? '#15803D' : '#64748B')
        .backgroundColor(done ? '#DCFCE7' : '#F1F5F9')
        .borderRadius(6)
        .padding({ left: 7, right: 7, top: 3, bottom: 3 })
    }
    .width('100%')
    .alignItems(VerticalAlign.Center)
  }

  private getHelpTitle(): string {
    if (this.helpStepNum === 1) return t(this.lang, 'Step 1 · 配置与登录鉴权', 'Step 1 · Config & Auth');
    if (this.helpStepNum === 2) return t(this.lang, 'Step 2 · 用户基线标定与查询', 'Step 2 · User Baseline');
    if (this.helpStepNum === 3) return t(this.lang, 'Step 3 · 采集任务与上传', 'Step 3 · Capture & Upload');
    return t(this.lang, 'Step 4 · 算法分析与历史查询', 'Step 4 · Analysis & History');
  }

  private getHelpMethods(): string {
    if (this.helpStepNum === 1) {
      return 'ZKBrainManager.shared.cloudRecordManager\n  .configClient(baseUrl, clientKey, clientSecret)\n  .login()';
    }
    if (this.helpStepNum === 2) {
      return 'cloudRecordManager.startBaselineRecording(userId, sn)\ncloudRecordManager.finishBaselineRecordingAndUpload(cacheDir, false)\ncloudRecordManager.cancelRecording()\ncloudRecordManager.fetchUserBaselines(userId)';
    }
    if (this.helpStepNum === 3) {
      return 'cloudRecordManager.startRecording(userId, sn, ...)\ncloudRecordManager.finishRecordingAndUpload(cacheDir, false)\ncloudRecordManager.cancelRecording()\ncloudRecordManager.syncAllPendingSessions()';
    }
    return 'cloudRecordManager.startCloudSessionAnalysis(sessionId, reportLang)\ncloudRecordManager.pollReportPresignUntilComplete(sessionId)\ncloudRecordManager.fetchSessionDetail(sessionId)\ncloudRecordManager.fetchReportPresign(sessionId)\ncloudRecordManager.fetchUserSessionHistory(userId)\ncloudRecordManager.fetchSessionHistory(...)';
  }

  private getHelpHttp(): string {
    if (this.helpStepNum === 1) return 'POST /api/v1/auth/token';
    if (this.helpStepNum === 2) return 'POST /api/v1/baseline/init\nPUT <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}';
    if (this.helpStepNum === 3) return 'POST /api/v1/session/init\nPUT <Cloud Storage Upload URL>';
    return 'POST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list';
  }

  build() {
    Stack() {
    Column() {
      // Top Navigation Bar
      Row() {
        Text(t(this.lang, '< 返回', '< Back'))
          .fontSize(14)
          .fontColor('#38BDF8')
          .padding({ right: 12, top: 4, bottom: 4 })
          .onClick(() => router.back())
        Text(t(this.lang, '云端采集与分析', 'Cloud Capture & Analysis'))
          .fontSize(16)
          .fontWeight(FontWeight.Bold)
          .fontColor('#FFFFFF')
        Blank()
        Text(this.lang === 'zh' ? 'EN' : '中文')
          .fontSize(11)
          .fontWeight(FontWeight.Bold)
          .fontColor('#E2E8F0')
          .backgroundColor('#1E293B')
          .border({ width: 1, color: '#475569' })
          .borderRadius(14)
          .padding({ left: 10, right: 10, top: 4, bottom: 4 })
          .onClick(() => {
            this.lang = toggleAppLang(this.lang);
          })
      }
      .width('100%')
      .height(52)
      .padding({ left: 16, right: 16 })
      .backgroundColor('#0F172A')

      Scroll() {
        Column({ space: 12 }) {
          // 1. 顶部 4 步进度向导横幅
          Column({ space: 8 }) {
            Row() {
              Text(t(this.lang, 'Brainscape 标准接入向导', 'Brainscape Cloud Wizard'))
                .fontSize(14)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1E3A8A')
              Blank()
              Text(
                this.isDeviceConnected
                  ? t(this.lang, `脑环已连: ${this.connectedDeviceName}`, `Connected: ${this.connectedDeviceName}`)
                  : t(this.lang, '未连脑环', 'No Device')
              )
                .fontSize(10)
                .fontWeight(FontWeight.Bold)
                .fontColor(this.isDeviceConnected ? '#15803D' : '#64748B')
                .backgroundColor(this.isDeviceConnected ? '#DCFCE7' : '#F1F5F9')
                .borderRadius(12)
                .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            }.width('100%')

            Row({ space: 6 }) {
              this.WizardPill(t(this.lang, '1. 登录鉴权', '1. Auth'), this.step1Done)
              this.WizardPill(t(this.lang, '2. 用户基线', '2. Baseline'), this.step2Done)
              this.WizardPill(t(this.lang, '3. 采集上传', '3. Upload'), this.step3Done)
              this.WizardPill(t(this.lang, '4. 分析报告', '4. Report'), this.step4Done)
            }.width('100%')
          }
          .width('100%')
          .padding(12)
          .backgroundColor('#EFF6FF')
          .border({ width: 1, color: '#BFDBFE' })
          .borderRadius(12)

          // Step 1: 登录鉴权
          Column({ space: 8 }) {
            this.StepHeader(1, t(this.lang, '开发者登录与签名凭证', 'Developer Auth & Token'), 'POST /api/v1/auth/token', this.step1Done)
            TextInput({ text: this.baseUrl, placeholder: t(this.lang, '服务地址 (Base URL)', 'Base URL') })
              .height(38).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
              .onChange((v: string) => { this.baseUrl = v; })
            Row({ space: 8 }) {
              TextInput({ text: this.clientId, placeholder: 'X-Client-Id' })
                .layoutWeight(1).height(38).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
                .onChange((v: string) => { this.clientId = v; })
              TextInput({ text: this.clientSecret, placeholder: 'X-Client-Secret' })
                .type(InputType.Password).layoutWeight(1).height(38).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
                .onChange((v: string) => { this.clientSecret = v; })
            }.width('100%')
            TextInput({ text: this.userId, placeholder: t(this.lang, '用户 ID (User ID)', 'User ID') })
              .height(38).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
              .onChange((v: string) => { this.userId = v; })
            Button(t(this.lang, '🔑 登录并获取 API Token', '🔑 Login & Get API Token'))
              .width('100%').height(38).fontSize(13).fontWeight(FontWeight.Bold)
              .backgroundColor('#2563EB').fontColor('#FFFFFF').borderRadius(8)
              .enabled(!this.isBusy)
              .onClick(() => { this.handleLogin(); })

            if (this.tokenPreview.length > 0) {
              Text(`Token: ${this.tokenPreview} (${this.tokenExpiresIn}s)`)
                .width('100%').fontSize(11).fontFamily('monospace').fontColor('#166534')
                .backgroundColor('#F0FDF4').borderRadius(8).padding(8)
            }
          }
          .width('100%').padding(14).backgroundColor('#FFFFFF')
          .border({ width: 1, color: this.step1Done ? '#86EFAC' : '#E2E8F0' }).borderRadius(12)

          // Step 2: 用户基线（含 30s 倒计时 + 基线列表）
          Column({ space: 8 }) {
            this.StepHeader(2, t(this.lang, '采集与上传用户基线', 'User Resting Baseline'), 'POST /baseline/init -> PUT -> POST /baseline', this.step2Done)

            if (this.isBaselineRec) {
              Text(
                t(
                  this.lang,
                  `🧘 已采集 ${this.baselineElapsedSec}s / 倒计时剩余 ${Math.max(0, 30 - this.baselineElapsedSec)}s（目标 ≥30s 达标）· Raw 采样 ${this.baselineRawCount} pts`,
                  `🧘 Elapsed ${this.baselineElapsedSec}s / Remain ${Math.max(0, 30 - this.baselineElapsedSec)}s (Target ≥30s) · Raw ${this.baselineRawCount} pts`
                )
              )
                .width('100%').fontSize(12).fontWeight(FontWeight.Bold)
                .fontColor(this.baselineElapsedSec >= 30 ? '#15803D' : '#B91C1C')
                .backgroundColor(this.baselineElapsedSec >= 30 ? '#ECFDF5' : '#FEF2F2')
                .border({ width: 1, color: this.baselineElapsedSec >= 30 ? '#86EFAC' : '#FECACA' })
                .borderRadius(8).padding(10)
            }

            Row({ space: 8 }) {
              Button(t(this.lang, '🔴 开始基线采集', '🔴 Start Baseline'))
                .layoutWeight(1).height(36).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#0D9488').fontColor('#FFFFFF').borderRadius(8)
                .enabled(!this.isBusy && !this.isBaselineRec && !this.isSessionRec)
                .onClick(() => this.handleStartBaseline())
              Button(t(this.lang, '⏹️ 停止并上传基线', '⏹️ Stop & Upload'))
                .layoutWeight(1).height(36).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#16A34A').fontColor('#FFFFFF').borderRadius(8)
                .enabled(!this.isBusy && this.isBaselineRec)
                .onClick(() => { this.handleStopBaseline(); })
            }.width('100%')

            if (this.isBaselineRec) {
              Button(t(this.lang, '🛑 强制终止基线采集', '🛑 Force Stop Baseline'))
                .width('100%').height(34).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#FEF2F2').fontColor('#DC2626')
                .border({ width: 1, color: '#DC2626' }).borderRadius(8)
                .enabled(!this.isBusy)
                .onClick(() => this.handleForceStopBaseline())
            }

            Button(t(this.lang, '🔄 查询用户基线', '🔄 Query User Baselines'))
              .width('100%').height(36).fontSize(12).fontWeight(FontWeight.Medium)
              .backgroundColor('#F8FAFC').fontColor('#334155')
              .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
              .enabled(!this.isBusy)
              .onClick(() => { this.handleQueryBaselines(); })

            if (this.baselineList.length > 0) {
              Column({ space: 6 }) {
                ForEach(this.baselineList.slice(0, 5), (item: BrainscapeSummaryItem) => {
                  Column({ space: 4 }) {
                    Row() {
                      Text(`ID: ${item.id} · ${item.deviceModel || 'XM20'} (${item.sdkVersion || '-'})`)
                        .fontSize(12).fontWeight(FontWeight.Bold).fontColor('#0F172A')
                        .maxLines(1).textOverflow({ overflow: TextOverflow.Ellipsis }).layoutWeight(1)
                      Text(this.baselineStatusLabel(item.statusCode))
                        .fontSize(10).fontWeight(FontWeight.Bold)
                        .fontColor(item.statusCode === 2 ? '#15803D' : (item.statusCode === 1 ? '#DC2626' : '#B45309'))
                        .backgroundColor(item.statusCode === 2 ? '#DCFCE7' : (item.statusCode === 1 ? '#FEE2E2' : '#FEF3C7'))
                        .borderRadius(4).padding({ left: 6, right: 6, top: 2, bottom: 2 })
                    }.width('100%')
                    if (item.fileKey.length > 0) {
                      Text(`fileKey: ${item.fileKey}`)
                        .width('100%').fontSize(10).fontFamily('monospace').fontColor('#475569')
                        .maxLines(1).textOverflow({ overflow: TextOverflow.Ellipsis })
                    }
                  }
                  .width('100%').padding(8).backgroundColor('#F8FAFC')
                  .border({ width: 1, color: '#E2E8F0' }).borderRadius(8)
                }, (item: BrainscapeSummaryItem, idx: number) => `${item.id}_${idx}`)
              }.width('100%')
            }
          }
          .width('100%').padding(14).backgroundColor('#FFFFFF')
          .border({ width: 1, color: this.step2Done ? '#86EFAC' : '#E2E8F0' }).borderRadius(12)

          // Step 3: 采集任务与上传（含 60s/90s 倒计时 + 上传进度条）
          Column({ space: 8 }) {
            this.StepHeader(3, t(this.lang, '采集任务与云端上传', 'EEG Capture & Upload'), 'POST /session/init -> PUT Upload', this.step3Done)

            Text(
              this.hasCloudBaseline
                ? t(this.lang, '✅ 云端已有用户基线，本次任务有效时长 ≥60s 即可（自动复用基线）', '✅ Cloud baseline active — ≥60s task capture required')
                : t(this.lang, 'ℹ️ 尚未检测到云端基线，建议完成 Step 2 或采集总时长 ≥90s', 'ℹ️ No cloud baseline detected — ≥90s capture recommended')
            )
              .width('100%').fontSize(11)
              .fontColor(this.hasCloudBaseline ? '#047857' : '#475569')
              .backgroundColor(this.hasCloudBaseline ? '#ECFDF5' : '#F1F5F9')
              .borderRadius(8).padding(8)

            if (this.isSessionRec) {
              Text(
                t(
                  this.lang,
                  `🔴 已采集 ${this.sessionElapsedSec}s / 倒计时剩余 ${Math.max(0, (this.hasCloudBaseline ? 60 : 90) - this.sessionElapsedSec)}s（目标 ≥${this.hasCloudBaseline ? 60 : 90}s）· Raw 采样 ${this.sessionRawCount} pts`,
                  `🔴 Elapsed ${this.sessionElapsedSec}s / Remain ${Math.max(0, (this.hasCloudBaseline ? 60 : 90) - this.sessionElapsedSec)}s (Target ≥${this.hasCloudBaseline ? 60 : 90}s) · Raw ${this.sessionRawCount} pts`
                )
              )
                .width('100%').fontSize(12).fontWeight(FontWeight.Bold)
                .fontColor(this.sessionElapsedSec >= (this.hasCloudBaseline ? 60 : 90) ? '#15803D' : '#B91C1C')
                .backgroundColor(this.sessionElapsedSec >= (this.hasCloudBaseline ? 60 : 90) ? '#ECFDF5' : '#FEF2F2')
                .border({ width: 1, color: this.sessionElapsedSec >= (this.hasCloudBaseline ? 60 : 90) ? '#86EFAC' : '#FECACA' })
                .borderRadius(8).padding(10)
            }

            Row({ space: 8 }) {
              Button(t(this.lang, '🔴 开始采集', '🔴 Start Capture'))
                .layoutWeight(1).height(36).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#DC2626').fontColor('#FFFFFF').borderRadius(8)
                .enabled(!this.isBusy && !this.isSessionRec && !this.isBaselineRec)
                .onClick(() => this.handleStartCapture())
              Button(t(this.lang, '⏹️ 停止并上传', '⏹️ Stop & Upload'))
                .layoutWeight(1).height(36).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#16A34A').fontColor('#FFFFFF').borderRadius(8)
                .enabled(!this.isBusy && this.isSessionRec)
                .onClick(() => { this.handleStopCapture(); })
            }.width('100%')

            if (this.isSessionRec) {
              Button(t(this.lang, '🛑 强制终止任务采集', '🛑 Force Stop Capture'))
                .width('100%').height(34).fontSize(12).fontWeight(FontWeight.Bold)
                .backgroundColor('#FEF2F2').fontColor('#DC2626')
                .border({ width: 1, color: '#DC2626' }).borderRadius(8)
                .enabled(!this.isBusy)
                .onClick(() => this.handleForceStopCapture())
            }

            if (this.isUploading) {
              Column({ space: 4 }) {
                Text(t(this.lang, `上传进度: ${this.uploadProgress}%`, `Upload Progress: ${this.uploadProgress}%`))
                  .fontSize(11).fontColor('#2563EB').width('100%')
                Progress({ value: this.uploadProgress, total: 100, type: ProgressType.Linear })
                  .width('100%').color('#2563EB')
              }.width('100%')
            }

            if (this.sessionId.length > 0) {
              Column({ space: 2 }) {
                Text(`Session ID: ${this.sessionId}`)
                  .width('100%').fontSize(12).fontWeight(FontWeight.Bold).fontColor('#166534')
                if (this.fileSignature.length > 0) {
                  Text(`fileSignature: ${this.fileSignature}`)
                    .width('100%').fontSize(10).fontFamily('monospace').fontColor('#475569')
                    .maxLines(1).textOverflow({ overflow: TextOverflow.Ellipsis })
                }
              }
              .width('100%').padding(8).backgroundColor('#F0FDF4')
              .border({ width: 1, color: '#86EFAC' }).borderRadius(8)
            }

            Button(t(this.lang, '🔄 同步离线待传队列', '🔄 Sync Pending Offline Queue'))
              .width('100%').height(34).fontSize(12)
              .backgroundColor('#F8FAFC').fontColor('#334155')
              .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
              .enabled(!this.isBusy)
              .onClick(() => { this.handleSyncPending(); })
          }
          .width('100%').padding(14).backgroundColor('#FFFFFF')
          .border({ width: 1, color: this.step3Done ? '#86EFAC' : '#E2E8F0' }).borderRadius(12)

          // Step 4: 算法分析与历史列表
          Column({ space: 8 }) {
            this.StepHeader(4, t(this.lang, '算法分析与历史列表', 'Analysis & Session History'), 'POST /session/{id} -> GET /report-presign', this.step4Done)

            Row({ space: 6 }) {
              TextInput({ text: this.sessionId, placeholder: t(this.lang, '目标 Session ID', 'Target Session ID') })
                .layoutWeight(1).height(38).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
                .onChange((v: string) => { this.sessionId = v; })
              Text('cn')
                .fontSize(12).fontWeight(FontWeight.Bold)
                .fontColor(this.reportLang === 'cn' ? '#FFFFFF' : '#475569')
                .backgroundColor(this.reportLang === 'cn' ? '#2563EB' : '#F1F5F9')
                .borderRadius(8).padding({ left: 10, right: 10, top: 8, bottom: 8 })
                .onClick(() => { this.reportLang = 'cn'; })
              Text('en')
                .fontSize(12).fontWeight(FontWeight.Bold)
                .fontColor(this.reportLang === 'en' ? '#FFFFFF' : '#475569')
                .backgroundColor(this.reportLang === 'en' ? '#2563EB' : '#F1F5F9')
                .borderRadius(8).padding({ left: 10, right: 10, top: 8, bottom: 8 })
                .onClick(() => { this.reportLang = 'en'; })
            }.width('100%')

            Button(
              this.pollStatusText.length > 0
                ? `⏳ ${this.pollStatusText}`
                : t(this.lang, '🚀 开始分析并轮询报告', '🚀 Start Analysis & Poll Report')
            )
              .width('100%').height(38).fontSize(13).fontWeight(FontWeight.Bold)
              .backgroundColor('#7C3AED').fontColor('#FFFFFF').borderRadius(8)
              .enabled(!this.isBusy && this.sessionId.trim().length > 0)
              .onClick(() => { this.handleRunAnalysis(); })

            Row({ space: 8 }) {
              Button(t(this.lang, '🔎 查详情', '🔎 Fetch Detail'))
                .layoutWeight(1).height(34).fontSize(12)
                .backgroundColor('#F8FAFC').fontColor('#334155')
                .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
                .enabled(!this.isBusy && this.sessionId.trim().length > 0)
                .onClick(() => { this.handleFetchDetail(); })
              Button(t(this.lang, '🔗 获取报告链接', '🔗 Report Presign'))
                .layoutWeight(1).height(34).fontSize(12)
                .backgroundColor('#F8FAFC').fontColor('#334155')
                .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
                .enabled(!this.isBusy && this.sessionId.trim().length > 0)
                .onClick(() => { this.handleFetchPresign(); })
            }.width('100%')

            if (this.detailStatus.length > 0 || this.metricsUrl.length > 0 || this.reportPdfUrl.length > 0) {
              Column({ space: 6 }) {
                if (this.detailStatus.length > 0) {
                  Text(t(this.lang, `状态: ${this.detailStatus} · 有效时长 ${this.detailEffectiveLen}s / 总长 ${this.detailSessionLen}s`, `Status: ${this.detailStatus} · Effective ${this.detailEffectiveLen}s / Total ${this.detailSessionLen}s`))
                    .width('100%').fontSize(11).fontColor('#334155')
                }
                Row({ space: 8 }) {
                  if (this.metricsUrl.length > 0) {
                    Button(t(this.lang, '📊 复制 Metrics 链接', '📊 Copy Metrics URL'))
                      .layoutWeight(1).height(32).fontSize(11)
                      .backgroundColor('#EFF6FF').fontColor('#1D4ED8').borderRadius(6)
                      .onClick(() => this.copyToClipboard(this.metricsUrl, 'Metrics URL'))
                  }
                  if (this.reportPdfUrl.length > 0) {
                    Button(t(this.lang, '📄 复制 PDF 报告链接', '📄 Copy PDF URL'))
                      .layoutWeight(1).height(32).fontSize(11)
                      .backgroundColor('#059669').fontColor('#FFFFFF').borderRadius(6)
                      .onClick(() => this.copyToClipboard(this.reportPdfUrl, 'PDF URL'))
                  }
                }.width('100%')
              }
              .width('100%').padding(8).backgroundColor('#F8FAFC')
              .border({ width: 1, color: '#E2E8F0' }).borderRadius(8)
            }

            Divider().color('#E2E8F0')
            Text(t(this.lang, '会话历史列表', 'Session History'))
              .width('100%').fontSize(12).fontWeight(FontWeight.Bold).fontColor('#334155')
            TextInput({ text: this.historyKeyword, placeholder: t(this.lang, '关键词 / SN 筛选', 'Keyword / SN filter') })
              .height(36).fontSize(12).backgroundColor('#F1F5F9').borderRadius(8)
              .onChange((v: string) => { this.historyKeyword = v; })
            Row({ space: 8 }) {
              Button(t(this.lang, '👤 用户历史列表', '👤 User History'))
                .layoutWeight(1).height(34).fontSize(12)
                .backgroundColor('#F8FAFC').fontColor('#334155')
                .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
                .enabled(!this.isBusy)
                .onClick(() => { this.handleUserHistory(); })
              Button(t(this.lang, '📜 分页列表', '📜 Paged List'))
                .layoutWeight(1).height(34).fontSize(12)
                .backgroundColor('#F8FAFC').fontColor('#334155')
                .border({ width: 1, color: '#CBD5E1' }).borderRadius(8)
                .enabled(!this.isBusy)
                .onClick(() => { this.handlePagedHistory(); })
            }.width('100%')

            if (this.historyList.length > 0) {
              Column({ space: 6 }) {
                ForEach(this.historyList.slice(0, 6), (s: BrainscapeSummaryItem) => {
                  Row({ space: 6 }) {
                    Column({ space: 2 }) {
                      Text(s.id)
                        .fontSize(11).fontWeight(FontWeight.Bold).fontFamily('monospace').fontColor('#0F172A')
                        .maxLines(1).textOverflow({ overflow: TextOverflow.Ellipsis })
                      Text(t(this.lang, `状态: ${this.sessionStatusLabel(s.statusCode)} · 有效 ${s.effectiveLen}s`, `Status: ${this.sessionStatusLabel(s.statusCode)} · Effective ${s.effectiveLen}s`))
                        .fontSize(10).fontColor('#64748B')
                    }
                    .alignItems(HorizontalAlign.Start)
                    .layoutWeight(1)

                    Text(t(this.lang, '填入 Step 4', 'Use'))
                      .fontSize(10).fontWeight(FontWeight.Bold).fontColor('#2563EB')
                      .backgroundColor('#EFF6FF').borderRadius(6).padding({ left: 8, right: 8, top: 4, bottom: 4 })
                      .onClick(() => { this.sessionId = s.id; })

                    if (s.statusCode === 2 || s.reportDownloadUrl.length > 0) {
                      Text(t(this.lang, '📄 查看 PDF', '📄 PDF'))
                        .fontSize(10).fontWeight(FontWeight.Bold).fontColor('#059669')
                        .backgroundColor('#ECFDF5').borderRadius(6).padding({ left: 8, right: 8, top: 4, bottom: 4 })
                        .onClick(() => { this.handleViewHistoryPdf(s); })
                    }
                  }
                  .width('100%').padding(8).backgroundColor('#F8FAFC')
                  .border({ width: 1, color: '#E2E8F0' }).borderRadius(8)
                }, (s: BrainscapeSummaryItem, idx: number) => `${s.id}_${idx}`)
              }.width('100%')
            }
          }
          .width('100%').padding(14).backgroundColor('#FFFFFF')
          .border({ width: 1, color: this.step4Done ? '#86EFAC' : '#E2E8F0' }).borderRadius(12)

          // 5. 底部实时 API 日志终端（带清空按钮）
          Column({ space: 6 }) {
            Row() {
              Text(t(this.lang, `API 联调日志 (${this.logLines.length})`, `API Terminal Log (${this.logLines.length})`))
                .fontSize(12).fontWeight(FontWeight.Bold).fontColor('#38BDF8')
              Blank()
              Text(t(this.lang, '清空', 'Clear'))
                .fontSize(11).fontColor('#94A3B8')
                .padding({ left: 8, right: 4, top: 2, bottom: 2 })
                .onClick(() => this.clearLogs())
            }.width('100%')

            Text(this.logLines.length > 0 ? this.logLines.join('\n') : t(this.lang, '等待操作...', 'Waiting for actions...'))
              .fontSize(11)
              .fontFamily('monospace')
              .fontColor('#A5D6A7')
              .width('100%')
          }
          .width('100%')
          .constraintSize({ minHeight: 110 })
          .padding(12)
          .backgroundColor('#0F172A')
          .borderRadius(10)
        }
        .padding(14)
      }
      .layoutWeight(1)
      .backgroundColor('#F8FAFC')
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F8FAFC')

    if (this.helpModalVisible) {
      Column() {
        Column({ space: 10 }) {
          Row() {
            Text(this.getHelpTitle())
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor('#0F172A')
            Blank()
            Text('✕')
              .fontSize(15)
              .fontColor('#64748B')
              .padding({ left: 8, right: 4 })
              .onClick(() => { this.helpModalVisible = false; })
          }.width('100%')

          Text(t(this.lang, '调用 SDK 方法', 'SDK Methods'))
            .fontSize(12).fontWeight(FontWeight.Bold).fontColor('#334155').width('100%')
          Text(this.getHelpMethods())
            .fontSize(10).fontFamily('monospace').fontColor('#E2E8F0')
            .width('100%').padding(10).backgroundColor('#0F172A').borderRadius(8)

          Text(t(this.lang, '调用 HTTP 接口', 'HTTP Endpoints'))
            .fontSize(12).fontWeight(FontWeight.Bold).fontColor('#334155').width('100%')
          Text(this.getHelpHttp())
            .fontSize(10).fontFamily('monospace').fontColor('#86EFAC')
            .width('100%').padding(10).backgroundColor('#0F172A').borderRadius(8)

          Button(t(this.lang, '知道了', 'Got it'))
            .width('100%').height(38).fontSize(13).backgroundColor('#2563EB')
            .onClick(() => { this.helpModalVisible = false; })
        }
        .width('88%')
        .padding(16)
        .backgroundColor('#FFFFFF')
        .borderRadius(12)
      }
      .width('100%')
      .height('100%')
      .backgroundColor('#880F172A')
      .justifyContent(FlexAlign.Center)
      .onClick(() => { this.helpModalVisible = false; })
    }
    }
    .width('100%')
    .height('100%')
  }
}
