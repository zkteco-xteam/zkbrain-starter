import { AppLang, getDict, getLang, toggleLang } from '../../utils/i18n';

const sdkPkg = require('../../libs/zkbrain-sdk.js');
const ZKBrainCloudRecordManager = sdkPkg.ZKBrainCloudRecordManager;
const ZKBrainManager = sdkPkg.ZKBrainManager;

interface BaselineDisplayItem {
  id: string;
  deviceModel: string;
  sdkVersion: string;
  statusCode: number;
  statusLabel: string;
  statusClass: string;
  fileKey: string;
}

interface HistoryDisplayItem {
  id: string;
  statusCode: number;
  statusLabel: string;
  statusClass: string;
  effectiveLen: number;
  reportDownloadUrl: string;
  hasPdf: boolean;
}

const initialLang: AppLang = getLang();

Page({
  data: {
    lang: initialLang as AppLang,
    i18n: getDict(initialLang),

    // Device & Wizard status
    isDeviceConnected: false,
    connectedDeviceName: '',
    step1Done: false,
    step2Done: false,
    step3Done: false,
    step4Done: false,

    // Step 1
    baseUrl: 'https://brainscape.zktecoiot.com',
    clientId: '',
    clientSecret: '',
    userId: 'user-789',
    tokenPreview: '',
    tokenExpiresIn: 0,

    // Step 2
    isBaselineRec: false,
    baselineElapsedSec: 0,
    baselineRawCount: 0,
    baselineReached: false,
    baselineStatusText: '',
    baselineList: [] as BaselineDisplayItem[],
    hasCloudBaseline: false,

    // Step 3
    isSessionRec: false,
    sessionElapsedSec: 0,
    sessionRawCount: 0,
    sessionReached: false,
    sessionStatusText: '',
    isUploading: false,
    uploadProgress: 0,
    sessionId: '',
    fileSignature: '',

    // Step 4
    reportLang: 'cn',
    pollHint: '',
    detailSummary: '',
    metricsUrl: '',
    reportPdfUrl: '',
    historyKeyword: '',
    historyList: [] as HistoryDisplayItem[],

    // Logs & UI
    isBusy: false,
    logs: ['[Ready] Cloud Record Center initialized.'] as string[],
    logText: '[Ready] Cloud Record Center initialized.',

    // Step Help Modal
    helpModalVisible: false,
    helpModalTitle: '',
    helpModalMethods: '',
    helpModalHttp: '',
  },

  _timerId: null as any,
  _recStartMs: 0,
  _rawSamplesCount: 0,
  _rawListener: null as any,
  _rawBaselinesCache: [] as any[],
  _rawHistoryCache: [] as any[],

  applyLang(lang: AppLang) {
    const dict = getDict(lang);
    this.setData({
      lang,
      i18n: dict,
      baselineList: this.formatBaselineList(this._rawBaselinesCache, lang),
      historyList: this.formatHistoryList(this._rawHistoryCache, lang),
    });
    this.updateRecStatusTexts();
    wx.setNavigationBarTitle({ title: dict.navCloudTitle });
    const app = getApp<{ globalData: { lang?: AppLang } }>();
    if (app && app.globalData) {
      app.globalData.lang = lang;
    }
  },

  toggleLanguage() {
    const next = toggleLang(this.data.lang);
    this.applyLang(next);
  },

  noop() {},

  showStepHelp(e: any) {
    const step = String(e?.currentTarget?.dataset?.step || '1');
    const isEn = this.data.lang === 'en';
    const helpMap: Record<string, { titleZh: string; titleEn: string; methods: string; http: string }> = {
      '1': {
        titleZh: 'Step 1 · 配置与登录鉴权',
        titleEn: 'Step 1 · Config & Auth',
        methods: 'ZKBrainCloudRecordManager.getInstance()\n  .configClient({ baseUrl, clientKey, clientSecret })\n  .login()',
        http: 'POST /api/v1/auth/token',
      },
      '2': {
        titleZh: 'Step 2 · 用户基线标定与查询',
        titleEn: 'Step 2 · User Baseline',
        methods: 'mgr.startBaselineRecording({ userId, sn })\nmgr.finishBaselineRecordingAndUpload({ skipQualityCheck, onUploadProgress })\nmgr.cancelRecording()\nmgr.fetchUserBaselines(userId)',
        http: 'POST /api/v1/baseline/init\nPOST <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}',
      },
      '3': {
        titleZh: 'Step 3 · 采集任务与上传',
        titleEn: 'Step 3 · Capture & Upload',
        methods: 'mgr.startRecording({ userId, sn, autoRegisterDevice, deferSessionInit, requireDeviceConnected })\nmgr.finishRecordingAndUpload({ skipQualityCheck, onUploadProgress })\nmgr.cancelRecording()\nmgr.syncAllPendingSessions()',
        http: 'POST /api/v1/session/init\nPOST <Cloud Storage Upload URL>',
      },
      '4': {
        titleZh: 'Step 4 · 算法分析与历史查询',
        titleEn: 'Step 4 · Analysis & History',
        methods: 'mgr.startCloudSessionAnalysis(sessionId, reportLang)\nmgr.pollReportPresignUntilComplete(sessionId)\nmgr.getApiClient().getSession(sessionId)\nmgr.fetchReportPresign(sessionId)\nmgr.fetchUserSessionHistory(userId, 10)\nmgr.getApiClient().getSessionList(limit, offset)',
        http: 'POST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list',
      },
    };
    const info = helpMap[step] || helpMap['1'];
    this.setData({
      helpModalVisible: true,
      helpModalTitle: isEn ? info.titleEn : info.titleZh,
      helpModalMethods: info.methods,
      helpModalHttp: info.http,
    });
  },

  closeStepHelp() {
    this.setData({ helpModalVisible: false });
  },

  onLoad() {
    this.restoreCloudForm();
    this.applyLang(getLang());
    this.refreshDeviceStatus();
    this.attachRawCounter();
  },

  restoreCloudForm() {
    try {
      const saved = wx.getStorageSync('zk_cloud_form');
      if (saved && typeof saved === 'object') {
        const patch: Record<string, string> = {};
        if (typeof saved.baseUrl === 'string') patch.baseUrl = saved.baseUrl;
        if (typeof saved.clientId === 'string') patch.clientId = saved.clientId;
        if (typeof saved.clientSecret === 'string') patch.clientSecret = saved.clientSecret;
        if (typeof saved.userId === 'string') patch.userId = saved.userId;
        if (Object.keys(patch).length > 0) {
          this.setData(patch);
        }
      }
    } catch (_e) {
      // ignore storage read error
    }
  },

  onShow() {
    this.applyLang(getLang());
    this.refreshDeviceStatus();
  },

  onUnload() {
    this.stopTimer();
    this.detachRawCounter();
  },

  attachRawCounter() {
    try {
      const brainMgr = ZKBrainManager.getInstance();
      if (brainMgr && typeof brainMgr.on === 'function') {
        this._rawListener = (payload: any) => {
          if (!this.data.isBaselineRec && !this.data.isSessionRec) return;
          if (Array.isArray(payload)) {
            this._rawSamplesCount += payload.length;
          } else if (payload && Array.isArray(payload.samples)) {
            this._rawSamplesCount += payload.samples.length;
          } else {
            this._rawSamplesCount += 1;
          }
        };
        brainMgr.on('rawWave', this._rawListener);
      }
    } catch (_e) {
      // ignore if event emitter not exposed
    }
  },

  detachRawCounter() {
    try {
      const brainMgr = ZKBrainManager.getInstance();
      if (this._rawListener && brainMgr && typeof brainMgr.off === 'function') {
        brainMgr.off('rawWave', this._rawListener);
      }
    } catch (_e) {
      // ignore
    }
    this._rawListener = null;
  },

  refreshDeviceStatus() {
    try {
      const dev = ZKBrainManager.getInstance().getConnectedDevice();
      const connected = !!dev;
      this.setData({
        isDeviceConnected: connected,
        connectedDeviceName: dev ? (dev.name || dev.sn || dev.rawSn || 'ZKBrain') : '',
      });
    } catch (_e) {
      this.setData({ isDeviceConnected: false, connectedDeviceName: '' });
    }
  },

  startTimer(isBaseline: boolean) {
    this.stopTimer();
    this._recStartMs = Date.now();
    this._rawSamplesCount = 0;
    this._timerId = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this._recStartMs) / 1000);
      if (isBaseline) {
        this.setData({
          baselineElapsedSec: elapsed,
          baselineRawCount: this._rawSamplesCount,
          baselineReached: elapsed >= 30,
        });
      } else {
        const target = this.data.hasCloudBaseline ? 60 : 90;
        this.setData({
          sessionElapsedSec: elapsed,
          sessionRawCount: this._rawSamplesCount,
          sessionReached: elapsed >= target,
        });
      }
      this.updateRecStatusTexts();
      this.refreshDeviceStatus();
    }, 500);
    this.updateRecStatusTexts();
  },

  stopTimer() {
    if (this._timerId) {
      clearInterval(this._timerId);
      this._timerId = null;
    }
  },

  updateRecStatusTexts() {
    const isEn = this.data.lang === 'en';
    const bElapsed = this.data.baselineElapsedSec;
    const bRemain = Math.max(0, 30 - bElapsed);
    const bText = isEn
      ? `🧘 Elapsed ${bElapsed}s / Remain ${bRemain}s (Target ≥30s) · Raw ${this.data.baselineRawCount} pts`
      : `🧘 已采集 ${bElapsed}s / 倒计时剩余 ${bRemain}s（目标 ≥30s 达标）· Raw 采样 ${this.data.baselineRawCount} pts`;

    const sTarget = this.data.hasCloudBaseline ? 60 : 90;
    const sElapsed = this.data.sessionElapsedSec;
    const sRemain = Math.max(0, sTarget - sElapsed);
    const sText = isEn
      ? `🔴 Elapsed ${sElapsed}s / Remain ${sRemain}s (Target ≥${sTarget}s) · Raw ${this.data.sessionRawCount} pts`
      : `🔴 已采集 ${sElapsed}s / 倒计时剩余 ${sRemain}s（目标 ≥${sTarget}s）· Raw 采样 ${this.data.sessionRawCount} pts`;

    this.setData({ baselineStatusText: bText, sessionStatusText: sText });
  },

  onInput(e: any) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({ [field]: value });
    if (field === 'baseUrl' || field === 'clientId' || field === 'clientSecret' || field === 'userId') {
      try {
        wx.setStorageSync('zk_cloud_form', {
          baseUrl: field === 'baseUrl' ? value : this.data.baseUrl,
          clientId: field === 'clientId' ? value : this.data.clientId,
          clientSecret: field === 'clientSecret' ? value : this.data.clientSecret,
          userId: field === 'userId' ? value : this.data.userId,
        });
      } catch (_e) {
        // ignore storage write error
      }
    }
  },

  onSelectReportLang(e: any) {
    const nextLang = e.currentTarget.dataset.lang === 'en' ? 'en' : 'cn';
    this.setData({ reportLang: nextLang });
  },

  appendLog(msg: string) {
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const next = [`[${ts}] ${msg}`, ...this.data.logs].slice(0, 35);
    this.setData({ logs: next, logText: next.join('\n') });
  },

  handleClearLogs() {
    this.setData({ logs: [], logText: '' });
  },

  copyText(text: string, label: string) {
    if (!text) return;
    wx.setClipboardData({
      data: text,
      success: () => {
        this.appendLog(`📋 Copied ${label}`);
      },
    });
  },

  ensureConfigured() {
    const mgr = ZKBrainCloudRecordManager.getInstance();
    if (!mgr.getApiClient()) {
      mgr.configClient({
        baseUrl: this.data.baseUrl.trim(),
        clientKey: this.data.clientId.trim(),
        clientSecret: this.data.clientSecret.trim(),
      });
    }
    return mgr;
  },

  resolveSn(): string {
    const dev = ZKBrainManager.getInstance().getConnectedDevice();
    return dev?.sn || dev?.rawSn || 'ZK_DEMO_001';
  },

  formatBaselineList(rawList: any[], lang: AppLang): BaselineDisplayItem[] {
    const dict = getDict(lang);
    return (rawList || []).slice(0, 5).map((item: any) => {
      const code = Number(item?.status ?? 0);
      let statusLabel = `${dict.cloudStatusUnbound} (${code})`;
      let statusClass = 'pill-amber';
      if (code === 2) {
        statusLabel = dict.cloudStatusActive;
        statusClass = 'pill-green';
      } else if (code === 1) {
        statusLabel = dict.cloudStatusDisabled;
        statusClass = 'pill-red';
      }
      return {
        id: String(item?.id ?? item?.baseline_id ?? '--'),
        deviceModel: String(item?.deviceModel || item?.device_model || 'XM20'),
        sdkVersion: String(item?.sdkVersion || item?.sdk_version || '-'),
        statusCode: code,
        statusLabel,
        statusClass,
        fileKey: String(item?.fileKey || item?.file_key || ''),
      };
    });
  },

  formatHistoryList(rawList: any[], lang: AppLang): HistoryDisplayItem[] {
    const dict = getDict(lang);
    return (rawList || []).slice(0, 6).map((item: any) => {
      const code = Number(item?.status ?? 0);
      let statusLabel = dict.cloudSessionPending;
      let statusClass = 'pill-slate';
      if (code === 2) {
        statusLabel = dict.cloudSessionDone;
        statusClass = 'pill-green';
      } else if (code === 1) {
        statusLabel = dict.cloudSessionRunning;
        statusClass = 'pill-amber';
      } else if (code === 3) {
        statusLabel = dict.cloudSessionFailed;
        statusClass = 'pill-red';
      }
      const pdfUrl = String(item?.reportDownloadUrl || item?.report_download_url || '');
      return {
        id: String(item?.id || item?.sessionId || item?.session_id || '--'),
        statusCode: code,
        statusLabel,
        statusClass,
        effectiveLen: Number(item?.effectiveLen ?? item?.effective_len ?? 0),
        reportDownloadUrl: pdfUrl,
        hasPdf: code === 2 || pdfUrl.length > 0,
      };
    });
  },

  async handleLogin() {
    this.setData({ isBusy: true });
    try {
      const mgr = ZKBrainCloudRecordManager.getInstance();
      mgr.configClient({
        baseUrl: this.data.baseUrl.trim(),
        clientKey: this.data.clientId.trim(),
        clientSecret: this.data.clientSecret.trim(),
      });
      const token = await mgr.login();
      const rawTok = String(token?.token || token?.apiToken || '');
      const preview = rawTok.length > 20 ? `${rawTok.slice(0, 20)}...` : rawTok;
      this.setData({
        step1Done: true,
        tokenPreview: preview || 'OK',
        tokenExpiresIn: Number(token?.expiresIn || 7200),
      });
      this.appendLog(`✅ [Step 1] Login OK (expiresIn=${token?.expiresIn || 7200}s)`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 1] Login Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  async handleStartBaseline() {
    try {
      const mgr = this.ensureConfigured();
      await mgr.startBaselineRecording({ userId: this.data.userId.trim(), sn: this.resolveSn() });
      this.setData({
        isBaselineRec: true,
        baselineElapsedSec: 0,
        baselineRawCount: 0,
        baselineReached: false,
      });
      this.startTimer(true);
      this.appendLog('🧘 [Step 2] Baseline recording started (>=30s required)...');
    } catch (e: any) {
      this.appendLog(`❌ [Step 2] Start Failed: ${e?.message || e}`);
    }
  },

  async handleStopBaseline() {
    this.setData({ isBusy: true, isUploading: true, uploadProgress: 30 });
    try {
      const mgr = this.ensureConfigured();
      const res = await mgr.finishBaselineRecordingAndUpload({
        skipQualityCheck: false,
        onUploadProgress: (_loaded: number, _total: number, pct: number) => {
          this.setData({ uploadProgress: Math.round((pct <= 1 ? pct * 100 : pct)) });
        },
      });
      this.stopTimer();
      this.setData({
        isBaselineRec: false,
        step2Done: true,
        hasCloudBaseline: true,
        uploadProgress: 100,
      });
      const fk = res?.cloudBaselineResult?.fileKey || res?.fileKey || '--';
      this.appendLog(`✅ [Step 2] Baseline uploaded: fileKey=${fk}`);
      await this.queryBaselinesInternal();
    } catch (e: any) {
      this.stopTimer();
      this.setData({ isBaselineRec: false });
      this.appendLog(`❌ [Step 2] Upload Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false, isUploading: false, uploadProgress: 0 });
    }
  },

  async handleForceStopBaseline() {
    try {
      const mgr = ZKBrainCloudRecordManager.getInstance();
      await mgr.cancelRecording();
    } catch (_e) {
      // ignore
    }
    this.stopTimer();
    this.setData({
      isBaselineRec: false,
      baselineElapsedSec: 0,
      baselineRawCount: 0,
      baselineReached: false,
    });
    this.appendLog('🛑 [Step 2] Baseline recording force-stopped.');
  },

  async queryBaselinesInternal() {
    const mgr = this.ensureConfigured();
    const list = await mgr.fetchUserBaselines(this.data.userId.trim());
    this._rawBaselinesCache = Array.isArray(list) ? list : [];
    const formatted = this.formatBaselineList(this._rawBaselinesCache, this.data.lang);
    const hasActive = formatted.some((b: BaselineDisplayItem) => b.statusCode === 2);
    this.setData({
      baselineList: formatted,
      step2Done: hasActive || this.data.step2Done,
      hasCloudBaseline: hasActive || this.data.hasCloudBaseline,
    });
    this.appendLog(`📋 [Step 2] Baselines count=${formatted.length} (active=${hasActive ? 'yes' : 'no'})`);
  },

  async handleQueryBaselines() {
    this.setData({ isBusy: true });
    try {
      await this.queryBaselinesInternal();
    } catch (e: any) {
      this.appendLog(`❌ [Step 2] Fetch Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  async handleStartCapture() {
    try {
      const mgr = this.ensureConfigured();
      const sn = this.resolveSn();
      await mgr.startRecording({
        userId: this.data.userId.trim(),
        sn,
        autoRegisterDevice: false,
        deferSessionInit: false,
        requireDeviceConnected: true,
      });
      this.setData({
        isSessionRec: true,
        sessionElapsedSec: 0,
        sessionRawCount: 0,
        sessionReached: false,
      });
      this.startTimer(false);
      const target = this.data.hasCloudBaseline ? 60 : 90;
      this.appendLog(`🔴 [Step 3] Recording started (SN=${sn}, >=${target}s)...`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 3] Start Failed: ${e?.message || e}`);
    }
  },

  async handleStopCapture() {
    this.setData({ isBusy: true, isUploading: true, uploadProgress: 25 });
    try {
      const mgr = this.ensureConfigured();
      const res = await mgr.finishRecordingAndUpload({
        autoUpload: true,
        startProcess: false,
        skipQualityCheck: false,
        onUploadProgress: (_loaded: number, _total: number, pct: number) => {
          this.setData({ uploadProgress: Math.round((pct <= 1 ? pct * 100 : pct)) });
        },
      });
      this.stopTimer();
      this.setData({
        isSessionRec: false,
        step3Done: !!res?.uploadSuccess || !res?.isOfflineSession,
        sessionId: res?.sessionId || this.data.sessionId,
        fileSignature: res?.fileSignature || res?.fileKey || '',
        uploadProgress: 100,
      });
      this.appendLog(`✅ [Step 3] Uploaded! sessionId=${res.sessionId}, size=${Math.round((res.fileSizeBytes || 0) / 1024)}KB`);
    } catch (e: any) {
      this.stopTimer();
      this.setData({ isSessionRec: false });
      this.appendLog(`❌ [Step 3] Upload Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false, isUploading: false, uploadProgress: 0 });
    }
  },

  async handleForceStopCapture() {
    try {
      const mgr = ZKBrainCloudRecordManager.getInstance();
      await mgr.cancelRecording();
    } catch (_e) {
      // ignore
    }
    this.stopTimer();
    this.setData({
      isSessionRec: false,
      sessionElapsedSec: 0,
      sessionRawCount: 0,
      sessionReached: false,
    });
    this.appendLog('🛑 [Step 3] Capture force-stopped.');
  },

  async handleSyncPending() {
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const results = await mgr.syncAllPendingSessions();
      const okCount = Array.isArray(results) ? results.filter((r: any) => r?.success).length : 0;
      this.appendLog(`🔄 [Step 3] Synced ${okCount} pending offline session(s).`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 3] Sync Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  handleCopySignature() {
    this.copyText(this.data.fileSignature, 'fileSignature');
  },

  applyDetailResult(detail: any) {
    if (!detail) return;
    const status = Number(detail.status ?? 0);
    const eff = Number(detail.effectiveLen ?? detail.effective_len ?? 0);
    const total = Number(detail.sessionLen ?? detail.session_len ?? 0);
    const metrics = String(detail.metricsDownloadUrl || detail.metrics_download_url || '');
    const pdf = String(detail.reportDownloadUrl || detail.report_download_url || '');
    const summary = this.data.lang === 'en'
      ? `Status: ${status} · Effective ${eff}s / Total ${total}s`
      : `状态: ${status} · 有效时长 ${eff}s / 总长 ${total}s`;
    this.setData({
      detailSummary: summary,
      metricsUrl: metrics || this.data.metricsUrl,
      reportPdfUrl: pdf || this.data.reportPdfUrl,
      step4Done: status === 2 || pdf.length > 0 || this.data.step4Done,
    });
  },

  async handleRunAnalysis() {
    const sid = (this.data.sessionId || '').trim();
    if (!sid) return;
    this.setData({ isBusy: true, pollHint: this.data.lang === 'en' ? 'Triggering...' : '触发分析中...' });
    try {
      const mgr = this.ensureConfigured();
      try {
        await mgr.startCloudSessionAnalysis(sid, this.data.reportLang);
        this.appendLog(`🚀 [Step 4] Analysis triggered (lang=${this.data.reportLang}), polling...`);
      } catch (startErr: any) {
        const msg = String(startErr?.message || startErr || '');
        if (msg.includes('BRSE1002') || msg.includes('already started')) {
          this.appendLog('ℹ️ [Step 4] Session already started (BRSE1002), polling status...');
        } else {
          throw startErr;
        }
      }
      let lastLoggedStatus: number | null = null;
      const report = await mgr.pollReportPresignUntilComplete(sid, {
        intervalMs: 3000,
        maxWaitMs: 120000,
        onProgress: (round: number, status: number) => {
          const hint = this.data.lang === 'en'
            ? `Polling #${round} (status=${status})...`
            : `轮询第 ${round} 轮 (status=${status})...`;
          this.setData({ pollHint: hint });
          if (round === 1 || status !== lastLoggedStatus) {
            lastLoggedStatus = status;
            this.appendLog(`⏳ [Step 4] Poll #${round} -> status=${status}`);
          }
        },
      });
      this.applyDetailResult(report);
      this.appendLog(`🎉 [Step 4] Done! report=${report?.reportDownloadUrl || '--'}`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 4] Analysis Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false, pollHint: '' });
    }
  },

  async handleFetchDetail() {
    const sid = (this.data.sessionId || '').trim();
    if (!sid) return;
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const api = mgr.getApiClient();
      const detail = await api.getSession(sid);
      this.applyDetailResult(detail);
      this.appendLog(`🔎 [Step 4] Detail status=${detail?.status}`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 4] Detail Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  async handleFetchReportPresign() {
    const sid = (this.data.sessionId || '').trim();
    if (!sid) return;
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const presign = await mgr.fetchReportPresign(sid);
      this.applyDetailResult(presign);
      this.appendLog(`🔗 [Step 4] Report presign ready: pdf=${presign?.reportDownloadUrl ? 'yes' : 'no'}`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 4] Report Presign Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  handleCopyMetrics() {
    this.copyText(this.data.metricsUrl, 'Metrics URL');
  },

  handleCopyPdf() {
    this.copyText(this.data.reportPdfUrl, 'PDF URL');
  },

  async handleUserHistory() {
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const list = await mgr.fetchUserSessionHistory(this.data.userId.trim(), 10);
      this._rawHistoryCache = Array.isArray(list) ? list : [];
      this.setData({ historyList: this.formatHistoryList(this._rawHistoryCache, this.data.lang) });
      this.appendLog(`👤 [Step 4] User history sessions=${this._rawHistoryCache.length}`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 4] User History Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  async handlePagedHistory() {
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const api = mgr.getApiClient();
      const kw = (this.data.historyKeyword || '').trim();
      const res = await api.listSessions({
        page: 1,
        pageSize: 10,
        keyword: kw || undefined,
      });
      const rows = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []);
      this._rawHistoryCache = rows;
      this.setData({ historyList: this.formatHistoryList(rows, this.data.lang) });
      this.appendLog(`📜 [Step 4] Paged history total=${res?.total ?? rows.length}, page=${rows.length}`);
    } catch (e: any) {
      this.appendLog(`❌ [Step 4] Paged History Failed: ${e?.message || e}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },

  handleFillSessionId(e: any) {
    const id = e.currentTarget.dataset.id;
    if (id) {
      this.setData({ sessionId: id });
      this.appendLog(`✏️ Filled Step 4 Session ID: ${id}`);
    }
  },

  async handleHistoryViewPdf(e: any) {
    const id = e.currentTarget.dataset.id;
    const directUrl = e.currentTarget.dataset.url;
    if (directUrl) {
      this.setData({ reportPdfUrl: directUrl });
      this.copyText(directUrl, 'PDF URL');
      return;
    }
    if (!id) return;
    this.setData({ isBusy: true });
    try {
      const mgr = this.ensureConfigured();
      const presign = await mgr.fetchReportPresign(id);
      const url = presign?.reportDownloadUrl || presign?.report_download_url || '';
      if (url) {
        this.setData({ reportPdfUrl: url });
        this.copyText(url, 'PDF URL');
      } else {
        this.appendLog(`⚠️ [${id}] No PDF report URL available.`);
      }
    } catch (err: any) {
      this.appendLog(`❌ [PDF] ${err?.message || err}`);
    } finally {
      this.setData({ isBusy: false });
    }
  },
});
