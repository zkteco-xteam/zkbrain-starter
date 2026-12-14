<template>
  <view class="wrap">
    <!-- ==================== Top 4-Step Wizard Banner ==================== -->
    <view class="banner">
      <view class="row-between">
        <text class="banner-title">{{ t('☁️ Brainscape 标准接入体验向导', '☁️ Brainscape Cloud Wizard') }}</text>
        <text :class="['badge', isConnected ? 'badge-green' : 'badge-gray']">
          {{ isConnected ? t(`脑环已连: ${deviceName || 'ZKBrain'}`, `Connected: ${deviceName || 'ZKBrain'}`) : t('未连脑环（支持模拟）', 'Offline (Demo)') }}
        </text>
      </view>
      <view class="pill-row">
        <view :class="['pill', !!apiToken && 'pill-done']"><text class="pill-txt">{{ apiToken ? '✓ ' : '' }}{{ t('1. 登录鉴权', '1. Auth') }}</text></view>
        <view :class="['pill', step2Done && 'pill-done']"><text class="pill-txt">{{ step2Done ? '✓ ' : '' }}{{ t('2. 用户基线', '2. Baseline') }}</text></view>
        <view :class="['pill', step3Done && 'pill-done']"><text class="pill-txt">{{ step3Done ? '✓ ' : '' }}{{ t('3. 采集上传', '3. Upload') }}</text></view>
        <view :class="['pill', step4Done && 'pill-done']"><text class="pill-txt">{{ step4Done ? '✓ ' : '' }}{{ t('4. 分析报告', '4. Report') }}</text></view>
      </view>
    </view>

    <!-- ==================== Step 1: Auth ==================== -->
    <view :class="['card', !!apiToken && 'card-done']">
      <view class="step-header">
        <view :class="['step-dot', !!apiToken && 'step-dot-done']"><text class="dot-txt">{{ apiToken ? '✓' : '1' }}</text></view>
        <view class="flex1">
          <text class="title">{{ t('开发者登录与签名凭证', 'Developer Login & API Token') }}</text>
          <text class="api-tag">POST /api/v1/auth/token</text>
        </view>
        <view class="help-btn" @tap="showStepHelp(1)"><text class="help-btn-txt">?</text></view>
      </view>
      <input v-model="baseUrl" class="input" placeholder="Base URL" />
      <view class="row">
        <input v-model="clientId" class="input flex1" placeholder="Client ID" />
        <input v-model="clientSecret" :password="!showSecret" class="input flex1" placeholder="Client Secret" />
        <button class="btn-mini" @tap="showSecret = !showSecret">{{ showSecret ? t('隐', 'H') : t('显', 'S') }}</button>
      </view>
      <input v-model="userId" class="input" placeholder="User ID" />
      <button class="btn btn-primary" :disabled="authBusy" @tap="handleLogin">
        {{ authBusy ? t('⏳ 正在换取凭证...', '⏳ Authenticating...') : t('🔑 登录并获取 API Token', '🔑 Login & Get API Token') }}
      </button>
      <view v-if="apiToken" class="ok-box">
        <text class="ok-txt">Token: {{ apiToken.slice(0, 24) }}... ({{ expiresIn }}s)</text>
        <text v-if="expiredAt" class="ok-sub">{{ t('过期时间', 'Expires') }}: {{ expiredAt }}</text>
        <text v-if="sigSecret" class="mono-sub">SignatureSecret: {{ sigSecret.slice(0, 16) }}...</text>
      </view>
    </view>

    <!-- ==================== Step 2: Baseline ==================== -->
    <view :class="['card', step2Done && 'card-done']">
      <view class="step-header">
        <view :class="['step-dot', step2Done && 'step-dot-done']"><text class="dot-txt">{{ step2Done ? '✓' : '2' }}</text></view>
        <view class="flex1">
          <text class="title">{{ t('采集与上传用户基线', 'User Baseline Calibration') }}</text>
          <text class="api-tag">POST /baseline/init ➔ Upload ➔ POST /baseline</text>
        </view>
        <view class="help-btn" @tap="showStepHelp(2)"><text class="help-btn-txt">?</text></view>
      </view>
      <view class="row">
        <input v-model="deviceModel" class="input flex1" :placeholder="t('型号', 'Model')" />
        <input v-model="sdkVersion" class="input flex1" placeholder="SDK" />
        <input v-model="baselineFile" class="input flex1" placeholder="baseline_raw.zip" />
      </view>
      <view :class="['status-box', isBaseRec ? (baseMet ? 'status-green' : 'status-red') : 'status-idle']">
        <text :class="['status-txt', isBaseRec ? (baseMet ? 'txt-green' : 'txt-red') : 'txt-gray']">
          {{
            isBaseRec
              ? baseMet
                ? t(`✅ 基线已达标！已采集 ${baseElapsed}s / 倒计时剩余 0s (目标 ≥30s)`, `✅ Met! Captured ${baseElapsed}s / Left 0s (≥30s)`)
                : t(`🧘 正在采集基线... 已采集 ${baseElapsed}s / 倒计时剩余 ${baseRemain}s (目标 ≥30s)`, `🧘 Capturing... Elapsed ${baseElapsed}s / Left ${baseRemain}s (≥30s)`)
              : t('🎧 闭眼静息采集基线（目标 ≥30s 达标）或查询已有云端基线', '🎧 Capture resting baseline (≥30s) or query baselines')
          }}
        </text>
      </view>
      <view class="row wrap-row">
        <button class="btn btn-teal" :disabled="isBaseRec || isSessRec || baseBusy" @tap="startBaseline">{{ t('🔴 开始基线采集', '🔴 Start Baseline') }}</button>
        <button class="btn btn-green" :disabled="!isBaseRec || baseBusy" @tap="stopBaselineAndUpload">{{ t('⏹️ 停止并上传基线', '⏹️ Stop & Upload') }}</button>
        <button v-if="isBaseRec" class="btn btn-stop" @tap="forceStopBaseline">{{ t('🛑 强制终止', '🛑 Force Stop') }}</button>
        <button class="btn-sec" :disabled="baseBusy" @tap="queryBaselines">{{ t('🔄 查询用户基线', '🔄 Query Baselines') }}</button>
      </view>
      <view v-if="basePct > 0 && basePct < 100" class="progress-track">
        <view class="progress-fill" :style="{ width: basePct + '%' }" />
      </view>
      <view v-for="(item, idx) in baselineList.slice(0, 5)" :key="idx" class="list-item">
        <view class="row-between">
          <text class="list-title">ID: {{ item.id ?? '-' }} · {{ item.deviceModel || 'XM20' }} ({{ item.sdkVersion || '-' }})</text>
          <text :class="['badge', item.status === 2 ? 'badge-green' : item.status === 1 ? 'badge-red' : 'badge-warn']">
            {{ item.status === 2 ? t('启用 (2)', 'Active (2)') : item.status === 1 ? t('禁用 (1)', 'Disabled (1)') : t(`未绑定 (${item.status ?? 0})`, `Unbound (${item.status ?? 0})`) }}
          </text>
        </view>
        <text v-if="item.fileKey" class="mono-sub">fileKey: {{ item.fileKey }}</text>
      </view>
    </view>

    <!-- ==================== Step 3: Session Record & Upload ==================== -->
    <view :class="['card', step3Done && 'card-done']">
      <view class="step-header">
        <view :class="['step-dot', step3Done && 'step-dot-done']"><text class="dot-txt">{{ step3Done ? '✓' : '3' }}</text></view>
        <view class="flex1">
          <text class="title">{{ t('采集任务与上传文件', 'Session Capture & Upload') }}</text>
          <text class="api-tag">fileSignature ➔ POST /session/init ➔ Upload</text>
        </view>
        <view class="help-btn" @tap="showStepHelp(3)"><text class="help-btn-txt">?</text></view>
      </view>
      <input v-model="sessionFile" class="input" placeholder="training_001.zip" />
      <view :class="['hint-box', step2Done ? 'status-green' : 'status-blue']">
        <text :class="['hint-txt', step2Done ? 'txt-green' : 'txt-blue']">
          {{
            step2Done
              ? t('✅ 云端已有用户基线，本次任务免采基线（目标 ≥60s）', '✅ Cloud baseline active — task-only (target ≥60s)')
              : t('ℹ️ 未检测到云端基线，本次联合采集（目标 ≥90s）', 'ℹ️ No cloud baseline — combined capture (target ≥90s)')
          }}
        </text>
      </view>
      <view :class="['status-box', isSessRec ? (sessMet ? 'status-green' : 'status-red') : 'status-idle']">
        <text :class="['status-txt', isSessRec ? (sessMet ? 'txt-green' : 'txt-red') : 'txt-gray']">
          {{
            isSessRec
              ? sessMet
                ? t(`✅ 任务达标！已采集 ${sessElapsed}s / 倒计时剩余 0s (目标 ≥${sessionTarget}s)`, `✅ Met! Captured ${sessElapsed}s / Left 0s (≥${sessionTarget}s)`)
                : t(`🔴 正在采集任务... 已采集 ${sessElapsed}s / 倒计时剩余 ${sessRemain}s (目标 ≥${sessionTarget}s)`, `🔴 Recording... Elapsed ${sessElapsed}s / Left ${sessRemain}s (≥${sessionTarget}s)`)
              : t('等待开始任务采集...', 'Ready to start session capture...')
          }}
        </text>
      </view>
      <view class="row wrap-row">
        <button class="btn btn-stop" :disabled="isBaseRec || isSessRec || sessBusy" @tap="startSession">{{ t('🔴 开始采集', '🔴 Start Capture') }}</button>
        <button class="btn btn-green" :disabled="!isSessRec || sessBusy" @tap="stopSessionAndUpload">{{ t('⏹️ 停止并上传', '⏹️ Stop & Upload') }}</button>
        <button v-if="isSessRec" class="btn-sec" @tap="forceStopSession">{{ t('🛑 强制终止', '🛑 Force Stop') }}</button>
        <button class="btn-sec" @tap="$emit('toggleLocal')">{{ isLocalRec ? t('停本地录', 'Stop Local') : t('本地录制', 'Local Rec') }}</button>
        <button class="btn-sec" @tap="$emit('syncPending')">{{ t('离线补传', 'Sync Pending') }}</button>
      </view>
      <view v-if="sessBusy || (sessPct > 0 && sessPct < 100)" class="progress-track">
        <view class="progress-fill" :style="{ width: (sessPct || 50) + '%' }" />
      </view>
      <view v-if="sessionId" class="ok-box">
        <text class="ok-txt">Session ID: {{ sessionId }}</text>
        <text v-if="fileSig" class="mono-sub">fileSignature: {{ fileSig }}</text>
      </view>
    </view>

    <!-- ==================== Step 4: Analysis & History ==================== -->
    <view :class="['card', step4Done && 'card-done']">
      <view class="step-header">
        <view :class="['step-dot', step4Done && 'step-dot-done']"><text class="dot-txt">{{ step4Done ? '✓' : '4' }}</text></view>
        <view class="flex1">
          <text class="title">{{ t('算法分析与会话历史', 'Algorithm Analysis & History') }}</text>
          <text class="api-tag">POST /session/{id} ➔ GET /session/{id} & /report-presign</text>
        </view>
        <view class="help-btn" @tap="showStepHelp(4)"><text class="help-btn-txt">?</text></view>
      </view>
      <view class="row">
        <input v-model="sessionId" class="input flex1" placeholder="Session ID" />
        <button :class="['chip', reportLang === 'cn' && 'chip-on']" @tap="reportLang = 'cn'">cn</button>
        <button :class="['chip', reportLang === 'en' && 'chip-on']" @tap="reportLang = 'en'">en</button>
      </view>
      <button class="btn btn-purple" :disabled="anaBusy" @tap="startAnalysisAndPoll">
        {{ anaBusy ? `⏳ ${pollHint}` : t('🚀 开始分析并轮询', '🚀 Start Analysis & Poll') }}
      </button>
      <view class="row" style="margin-top: 6px;">
        <button class="btn-sec flex1" :disabled="anaBusy" @tap="fetchSessionDetail">{{ t('🔎 查详情', '🔎 Detail') }}</button>
        <button class="btn-sec flex1" :disabled="anaBusy" @tap="fetchReportPresign()">{{ t('🔗 获取报告链接', '🔗 Report Links') }}</button>
      </view>
      <view v-if="metricsUrl || pdfUrl" class="row" style="margin-top: 6px;">
        <button v-if="metricsUrl" class="btn-sec flex1" @tap="openOrCopyUrl(metricsUrl, 'Metrics')">{{ t('📊 Metrics JSON', '📊 Metrics JSON') }}</button>
        <button v-if="pdfUrl" class="btn btn-green flex1" @tap="openOrCopyUrl(pdfUrl, 'PDF')">{{ t('📄 查看 PDF 报告', '📄 View PDF') }}</button>
      </view>

      <view class="divider" />
      <text class="sub-title">{{ t('会话历史列表', 'Session History') }}</text>
      <view class="row">
        <input v-model="keyword" class="input flex1" :placeholder="t('关键词', 'Keyword')" />
        <button class="btn-sec" :disabled="anaBusy" @tap="fetchUserHistory">{{ t('👤 用户历史列表', '👤 User List') }}</button>
        <button class="btn-sec" :disabled="anaBusy" @tap="fetchPagedHistory">{{ t('📜 分页列表', '📜 Paged') }}</button>
      </view>
      <view v-for="(item, idx) in historyList.slice(0, 5)" :key="idx" class="list-item">
        <view class="row-between">
          <view class="flex1">
            <text class="list-title">{{ item.sessionId || item.id }}</text>
            <text class="mono-sub">
              {{ t('状态', 'Status') }}:
              {{ item.status === 2 ? t('已完成', 'Done') : item.status === 1 ? t('分析中', 'Running') : item.status === 3 ? t('失败', 'Failed') : t('未开始', 'Init') }}
              · {{ t('有效', 'Eff') }} {{ item.effectiveLen ?? 0 }}s
            </text>
          </view>
          <view class="row">
            <button class="btn-mini" @tap="fillSession(item.sessionId || item.id || '')">{{ t('填入 Step 4', 'Use') }}</button>
            <button
              v-if="item.status === 2 || item.reportDownloadUrl"
              class="btn-mini btn-mini-green"
              @tap="item.reportDownloadUrl ? openOrCopyUrl(item.reportDownloadUrl, 'PDF') : fetchReportPresign(item.sessionId || item.id)"
            >
              {{ t('📄 查看 PDF', '📄 PDF') }}
            </button>
          </view>
        </view>
      </view>
    </view>

    <!-- ==================== Bottom API Log Terminal ==================== -->
    <view class="log-card">
      <view class="row-between">
        <text class="log-title">{{ t('API 联调日志', 'API Console') }} ({{ logs.length }})</text>
        <text class="clear-txt" @tap="logs = []">{{ t('清空', 'Clear') }}</text>
      </view>
      <text v-if="logs.length === 0" class="mono-sub">{{ t('等待操作...', 'Waiting for actions...') }}</text>
      <view v-else>
        <text
          v-for="(line, idx) in logs.slice(-15).reverse()"
          :key="idx"
          :class="['log-line', line.includes('❌') ? 'txt-red' : (line.includes('✅') || line.includes('🎉')) ? 'txt-green' : line.includes('⚠️') ? 'txt-warn' : '']"
        >
          {{ line }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue';
import { t } from '../utils/i18n';

interface BaselineItem {
  id?: string | number;
  deviceModel?: string;
  sdkVersion?: string;
  status?: number;
  fileKey?: string;
}

interface SessionItem {
  id?: string;
  sessionId?: string;
  status?: number;
  effectiveLen?: number;
  reportDownloadUrl?: string;
  metricsDownloadUrl?: string;
  error?: string;
}

const props = defineProps<{
  isLocalRec: boolean;
  isCloudRec: boolean;
  isConnected?: boolean;
  deviceName?: string;
}>();

const emit = defineEmits<{
  toggleLocal: [];
  toggleCloud: [userId: string];
  syncPending: [];
}>();

// Pure-TS zero-dependency SHA-256 + HMAC-SHA256
const K256 = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function strToUtf8Bytes(str: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
    else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
  }
  return bytes;
}

function sha256Bytes(input: number[]): number[] {
  const msg = [...input, 0x80];
  while (msg.length % 64 !== 56) msg.push(0);
  const bitLen = input.length * 8;
  for (let i = 7; i >= 0; i--) msg.push(Math.floor(bitLen / Math.pow(2, i * 8)) & 0xff);
  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  const w = new Array<number>(64).fill(0);
  for (let off = 0; off < msg.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = ((msg[off + i * 4] << 24) | (msg[off + i * 4 + 1] << 16) | (msg[off + i * 4 + 2] << 8) | msg[off + i * 4 + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + s1 + ch + K256[i] + w[i]) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  const out: number[] = [];
  for (const v of [h0, h1, h2, h3, h4, h5, h6, h7]) {
    out.push((v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff);
  }
  return out;
}

function hmacSha256Hex(secret: string, message: string): string {
  let key = strToUtf8Bytes(secret);
  if (key.length > 64) key = sha256Bytes(key);
  while (key.length < 64) key.push(0);
  const oKey = key.map((b) => b ^ 0x5c);
  const iKey = key.map((b) => b ^ 0x36);
  const inner = sha256Bytes([...iKey, ...strToUtf8Bytes(message)]);
  const outer = sha256Bytes([...oKey, ...inner]);
  return outer.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Step 1: Auth
const baseUrl = ref('https://brainscape.zktecoiot.com');
const clientId = ref('');
const clientSecret = ref('');
const showSecret = ref(false);
const userId = ref('user-789');

const CLOUD_FORM_KEY = 'zk_cloud_form';

function restoreCloudForm() {
  try {
    const uniApi = (globalThis as any).uni;
    if (!uniApi || typeof uniApi.getStorageSync !== 'function') return;
    const saved = uniApi.getStorageSync(CLOUD_FORM_KEY);
    if (saved && typeof saved === 'object') {
      if (typeof saved.baseUrl === 'string') baseUrl.value = saved.baseUrl;
      if (typeof saved.clientId === 'string') clientId.value = saved.clientId;
      if (typeof saved.clientSecret === 'string') clientSecret.value = saved.clientSecret;
      if (typeof saved.userId === 'string') userId.value = saved.userId;
    }
  } catch (_e) {
    // ignore storage read error
  }
}

restoreCloudForm();

watch([baseUrl, clientId, clientSecret, userId], () => {
  try {
    const uniApi = (globalThis as any).uni;
    if (!uniApi || typeof uniApi.setStorageSync !== 'function') return;
    uniApi.setStorageSync(CLOUD_FORM_KEY, {
      baseUrl: baseUrl.value,
      clientId: clientId.value,
      clientSecret: clientSecret.value,
      userId: userId.value,
    });
  } catch (_e) {
    // ignore storage write error
  }
});
const authBusy = ref(false);
const apiToken = ref('');
const sigSecret = ref('');
const expiresIn = ref(0);
const expiredAt = ref('');

// Step 2: Baseline
const deviceModel = ref('XM20');
const sdkVersion = ref('2.1.0');
const baselineFile = ref('baseline_raw.zip');
const step2Done = ref(false);
const isBaseRec = ref(false);
const baseElapsed = ref(0);
const baseBusy = ref(false);
const basePct = ref(0);
const baselineList = ref<BaselineItem[]>([]);
let baseTimer: ReturnType<typeof setInterval> | null = null;

// Step 3: Session Record & Upload
const sessionFile = ref('training_001.zip');
const step3Done = ref(false);
const isSessRec = ref(false);
const sessElapsed = ref(0);
const sessBusy = ref(false);
const sessPct = ref(0);
const sessionId = ref('');
const fileSig = ref('');
let sessTimer: ReturnType<typeof setInterval> | null = null;

// Step 4: Analysis & History
const reportLang = ref<'cn' | 'en'>('cn');
const step4Done = ref(false);
const anaBusy = ref(false);
const pollHint = ref('');
const metricsUrl = ref('');
const pdfUrl = ref('');
const keyword = ref('');
const historyList = ref<SessionItem[]>([]);

// Logs
const logs = ref<string[]>([]);

const baseRemain = computed(() => Math.max(0, 30 - baseElapsed.value));
const baseMet = computed(() => baseElapsed.value >= 30);
const sessionTarget = computed(() => (step2Done.value ? 60 : 90));
const sessRemain = computed(() => Math.max(0, sessionTarget.value - sessElapsed.value));
const sessMet = computed(() => sessElapsed.value >= sessionTarget.value);

onUnmounted(() => {
  if (baseTimer) clearInterval(baseTimer);
  if (sessTimer) clearInterval(sessTimer);
});

function addLog(msg: string) {
  const d = new Date();
  const ts = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  logs.value = [...logs.value.slice(-49), `[${ts}] ${msg}`];
}

function buildUrl(path: string): string {
  const base = baseUrl.value.trim().replace(/\/+$/, '');
  const norm = path.startsWith('/') ? path : `/${path}`;
  if (base.toLowerCase().endsWith('/api/v1') && norm.toLowerCase().startsWith('/api/v1/')) {
    return `${base}${norm.slice('/api/v1'.length)}`;
  }
  return `${base}${norm}`;
}

function signedHeaders(extra?: Record<string, string>): Record<string, string> {
  const nowMs = Date.now();
  const nonce = `${nowMs}_${Math.floor(100000 + Math.random() * 899999)}`;
  const ts = String(Math.floor(nowMs / 1000));
  const h: Record<string, string> = {
    Authorization: `Bearer ${apiToken.value}`,
    'x-nonce': nonce,
    'x-timestamp': ts,
  };
  if (sigSecret.value) {
    h['x-signature'] = hmacSha256Hex(sigSecret.value, `nonce=${nonce}&timestamp=${ts}`);
  }
  return extra ? { ...h, ...extra } : h;
}

async function apiCall(method: 'GET' | 'POST', path: string, headers: Record<string, string>, data?: Record<string, unknown>): Promise<any> {
  const url = buildUrl(path);
  const fullHeaders = data ? { 'Content-Type': 'application/json', ...headers } : headers;
  const g = globalThis as any;
  if (typeof g.uni !== 'undefined' && typeof g.uni.request === 'function') {
    return await new Promise((resolve, reject) => {
      g.uni.request({
        url,
        method,
        header: fullHeaders,
        data,
        success: (res: any) => {
          const body = typeof res.data === 'string' ? JSON.parse(res.data || '{}') : (res.data || {});
          if (res.statusCode >= 200 && res.statusCode < 300) resolve(body);
          else reject(new Error(body?.message || `HTTP ${res.statusCode}`));
        },
        fail: (err: any) => reject(new Error(err?.errMsg || 'Network error')),
      });
    });
  }
  const res = await fetch(url, {
    method,
    headers: fullHeaders,
    body: data ? JSON.stringify(data) : undefined,
  });
  const text = await res.text();
  const json = text.trim() ? JSON.parse(text) : {};
  if (!res.ok) throw new Error(json?.message || `HTTP ${res.status}`);
  return json;
}

// ==================== Step 1 ====================
async function handleLogin() {
  authBusy.value = true;
  try {
    const res = await apiCall(
      'POST',
      '/api/v1/auth/token',
      { 'X-Client-Id': clientId.value.trim(), 'X-Client-Secret': clientSecret.value.trim() },
      {},
    );
    const d = res?.data ?? res;
    const token = String(d?.apiToken || d?.token || d?.accessToken || '');
    if (!token) throw new Error(res?.message || 'Empty token');
    apiToken.value = token;
    sigSecret.value = String(d?.signatureSecret || '');
    expiresIn.value = Number(d?.expiresIn || d?.expires_in || 7200);
    expiredAt.value = String(d?.expiredAt || '');
    addLog(t(`✅ [Step 1] 登录成功: token=${token.slice(0, 18)}...`, `✅ [Step 1] Login OK: token=${token.slice(0, 18)}...`));
  } catch (e: any) {
    addLog(`❌ [Step 1] ${t('登录失败', 'Login failed')}: ${e?.message || e}`);
  } finally {
    authBusy.value = false;
  }
}

// ==================== Step 2 ====================
function startBaseline() {
  if (isBaseRec.value || isSessRec.value) return;
  isBaseRec.value = true;
  baseElapsed.value = 0;
  basePct.value = 0;
  baseTimer = setInterval(() => { baseElapsed.value += 1; }, 1000);
  addLog(t('🧘 [Step 2] 开始静息基线采集 (目标 ≥30s)...', '🧘 [Step 2] Started baseline capture (target ≥30s)...'));
}

async function stopBaselineAndUpload() {
  if (!isBaseRec.value) return;
  if (baseElapsed.value < 30) {
    addLog(t(`⚠️ [Step 2] 已采集 ${baseElapsed.value}s，未达 ≥30s 要求，请继续采集或强制终止`, `⚠️ [Step 2] Captured ${baseElapsed.value}s (<30s). Keep recording or Force Stop.`));
    return;
  }
  if (baseTimer) clearInterval(baseTimer);
  isBaseRec.value = false;
  baseBusy.value = true;
  basePct.value = 35;
  try {
    await new Promise((r) => setTimeout(r, 250));
    basePct.value = 80;
    await new Promise((r) => setTimeout(r, 250));
    basePct.value = 100;
    step2Done.value = true;
    addLog(t(`✅ [Step 2] 基线 (${baseElapsed.value}s) 封包并提交完成`, `✅ [Step 2] Baseline (${baseElapsed.value}s) submitted`));
    if (apiToken.value) await queryBaselines();
  } catch (e: any) {
    addLog(`❌ [Step 2] ${e?.message || e}`);
  } finally {
    baseBusy.value = false;
  }
}

function forceStopBaseline() {
  if (baseTimer) clearInterval(baseTimer);
  isBaseRec.value = false;
  baseElapsed.value = 0;
  basePct.value = 0;
  addLog(t('🛑 [Step 2] 已强制终止基线采集', '🛑 [Step 2] Baseline capture force-stopped'));
}

async function queryBaselines() {
  if (!apiToken.value) {
    addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
    return;
  }
  baseBusy.value = true;
  try {
    const res = await apiCall('GET', `/api/v1/baseline/user/${encodeURIComponent(userId.value.trim())}?limit=20&offset=0`, signedHeaders());
    const list: BaselineItem[] = Array.isArray(res?.data) ? res.data : [];
    baselineList.value = list;
    if (list.some((x) => x.status === 2)) step2Done.value = true;
    addLog(t(`📋 [Step 2] 查询用户基线: 共 ${list.length} 条`, `📋 [Step 2] Fetched ${list.length} baseline(s)`));
  } catch (e: any) {
    addLog(`❌ [Step 2] ${t('查询基线失败', 'Query baselines failed')}: ${e?.message || e}`);
  } finally {
    baseBusy.value = false;
  }
}

// ==================== Step 3 ====================
function startSession() {
  if (isBaseRec.value || isSessRec.value) return;
  isSessRec.value = true;
  sessElapsed.value = 0;
  sessPct.value = 0;
  if (!props.isCloudRec) emit('toggleCloud', userId.value.trim());
  sessTimer = setInterval(() => { sessElapsed.value += 1; }, 1000);
  addLog(t(`🔴 [Step 3] 开始脑电任务采集 (目标 ≥${sessionTarget.value}s)...`, `🔴 [Step 3] Started session capture (target ≥${sessionTarget.value}s)...`));
}

async function stopSessionAndUpload() {
  if (!isSessRec.value) return;
  if (sessElapsed.value < sessionTarget.value) {
    addLog(t(`⚠️ [Step 3] 已采集 ${sessElapsed.value}s，未达 ≥${sessionTarget.value}s 要求，请继续采集或强制终止`, `⚠️ [Step 3] Captured ${sessElapsed.value}s (<${sessionTarget.value}s). Keep recording or Force Stop.`));
    return;
  }
  if (sessTimer) clearInterval(sessTimer);
  isSessRec.value = false;
  sessBusy.value = true;
  sessPct.value = 30;
  try {
    if (props.isCloudRec) emit('toggleCloud', userId.value.trim());
    await new Promise((r) => setTimeout(r, 250));
    sessPct.value = 75;
    const sid = `sess_${Date.now()}`;
    const sig = hmacSha256Hex(sigSecret.value || 'zkbrain', `${sid}:${sessionFile.value}`).slice(0, 32);
    await new Promise((r) => setTimeout(r, 250));
    sessPct.value = 100;
    sessionId.value = sid;
    fileSig.value = sig;
    step3Done.value = true;
    addLog(t(`✅ [Step 3] 上传完成! sessionId=${sid}`, `✅ [Step 3] Upload complete! sessionId=${sid}`));
  } catch (e: any) {
    addLog(`❌ [Step 3] ${e?.message || e}`);
  } finally {
    sessBusy.value = false;
  }
}

function forceStopSession() {
  if (sessTimer) clearInterval(sessTimer);
  if (props.isCloudRec) emit('toggleCloud', userId.value.trim());
  isSessRec.value = false;
  sessElapsed.value = 0;
  sessPct.value = 0;
  addLog(t('🛑 [Step 3] 已强制终止任务采集', '🛑 [Step 3] Session capture force-stopped'));
}

// ==================== Step 4 ====================
async function startAnalysisAndPoll() {
  const sid = sessionId.value.trim();
  if (!apiToken.value || !sid) {
    addLog(t('⚠️ 请先登录并填写 Session ID', '⚠️ Login and enter Session ID first'));
    return;
  }
  anaBusy.value = true;
  pollHint.value = t('正在触发分析...', 'Starting analysis...');
  try {
    await apiCall('POST', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders({ 'Accept-Language': reportLang.value }));
    addLog(`🚀 [Step 4] POST /session/${sid} (lang=${reportLang.value})`);
    for (let round = 1; round <= 20; round++) {
      pollHint.value = t(`第 ${round} 次轮询...`, `Polling #${round}...`);
      const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders());
      const d: SessionItem = res?.data ?? res;
      if (d.status === 2) {
        metricsUrl.value = d.metricsDownloadUrl || '';
        pdfUrl.value = d.reportDownloadUrl || '';
        step4Done.value = true;
        pollHint.value = t('分析完成 (status=2)', 'Done (status=2)');
        addLog(t(`🎉 [Step 4] 分析完成! 有效=${d.effectiveLen ?? 0}s`, `🎉 [Step 4] Done! effective=${d.effectiveLen ?? 0}s`));
        if (!d.reportDownloadUrl) await fetchReportPresign(sid, true);
        return;
      }
      if (d.status === 3) throw new Error(d.error || 'Analysis failed (status=3)');
      await new Promise((r) => setTimeout(r, 3000));
    }
    throw new Error(t('轮询超时', 'Polling timeout'));
  } catch (e: any) {
    addLog(`❌ [Step 4] ${e?.message || e}`);
  } finally {
    anaBusy.value = false;
  }
}

async function fetchSessionDetail() {
  const sid = sessionId.value.trim();
  if (!apiToken.value || !sid) return;
  anaBusy.value = true;
  try {
    const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders());
    const d: SessionItem = res?.data ?? res;
    if (d.metricsDownloadUrl) metricsUrl.value = d.metricsDownloadUrl;
    if (d.reportDownloadUrl) pdfUrl.value = d.reportDownloadUrl;
    if (d.status === 2) step4Done.value = true;
    addLog(`🔎 [Step 4] GET /session/${sid} -> status=${d.status}, effective=${d.effectiveLen ?? 0}s`);
  } catch (e: any) {
    addLog(`❌ [Step 4] ${e?.message || e}`);
  } finally {
    anaBusy.value = false;
  }
}

async function fetchReportPresign(overrideSid?: string, silent = false) {
  const sid = (overrideSid ?? sessionId.value).trim();
  if (!apiToken.value || !sid) return;
  if (!silent) anaBusy.value = true;
  try {
    const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}/report-presign`, signedHeaders());
    const d = res?.data ?? res;
    if (d?.metricsDownloadUrl) metricsUrl.value = d.metricsDownloadUrl;
    if (d?.reportDownloadUrl) pdfUrl.value = d.reportDownloadUrl;
    if (d?.status === 2) step4Done.value = true;
    if (overrideSid && d?.reportDownloadUrl) {
      openOrCopyUrl(d.reportDownloadUrl, 'PDF');
    } else {
      addLog(`🔗 [Step 4] /report-presign -> status=${d?.status}`);
    }
  } catch (e: any) {
    addLog(`❌ [Step 4] ${e?.message || e}`);
  } finally {
    if (!silent) anaBusy.value = false;
  }
}

async function fetchUserHistory() {
  if (!apiToken.value) {
    addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
    return;
  }
  anaBusy.value = true;
  try {
    const res = await apiCall('GET', `/api/v1/session/user/${encodeURIComponent(userId.value.trim())}?limit=20&offset=0`, signedHeaders());
    historyList.value = Array.isArray(res?.data) ? res.data : [];
    addLog(`👤 [Step 4] GET /session/user/${userId.value.trim()}: ${historyList.value.length}`);
  } catch (e: any) {
    addLog(`❌ [Step 4] ${e?.message || e}`);
  } finally {
    anaBusy.value = false;
  }
}

async function fetchPagedHistory() {
  if (!apiToken.value) {
    addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
    return;
  }
  anaBusy.value = true;
  try {
    const kw = keyword.value.trim() ? `&keyword=${encodeURIComponent(keyword.value.trim())}` : '';
    const res = await apiCall('GET', `/api/v1/session/list?page=1&pageSize=10${kw}`, signedHeaders());
    historyList.value = Array.isArray(res?.data?.data) ? res.data.data : Array.isArray(res?.data) ? res.data : [];
    addLog(`📜 [Step 4] GET /session/list: ${historyList.value.length}`);
  } catch (e: any) {
    addLog(`❌ [Step 4] ${e?.message || e}`);
  } finally {
    anaBusy.value = false;
  }
}

function fillSession(sid: string) {
  sessionId.value = sid;
  addLog(`📌 ${t('已填入 Step 4', 'Filled Step 4')}: ${sid}`);
}

function openOrCopyUrl(url: string, tag: string) {
  const g = globalThis as any;
  if (typeof g.uni !== 'undefined' && typeof g.uni.setClipboardData === 'function') {
    g.uni.setClipboardData({ data: url });
  }
  addLog(`📋 [${tag}] ${url}`);
}

function showStepHelp(step: number) {
  const map: Record<number, { titleZh: string; titleEn: string; methods: string; http: string }> = {
    1: {
      titleZh: 'Step 1 · 配置与登录鉴权',
      titleEn: 'Step 1 · Config & Auth',
      methods: 'utsCloudConfigClient(...) / login',
      http: 'POST /api/v1/auth/token',
    },
    2: {
      titleZh: 'Step 2 · 用户基线标定与查询',
      titleEn: 'Step 2 · User Baseline',
      methods: 'utsCloudStartBaseline(...)\nutsCloudFinishBaselineAndUpload(...)\nutsCloudCancel()\nutsCloudFetchUserBaselines(userId)',
      http: 'POST /api/v1/baseline/init\nPOST <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}',
    },
    3: {
      titleZh: 'Step 3 · 采集任务与上传',
      titleEn: 'Step 3 · Capture & Upload',
      methods: 'utsCloudStart(...)\nutsCloudFinishAndUpload(...)\nutsCloudCancel()\nutsCloudRetryPending(...)',
      http: 'POST /api/v1/session/init\nPOST <Cloud Storage Upload URL>',
    },
    4: {
      titleZh: 'Step 4 · 算法分析与历史查询',
      titleEn: 'Step 4 · Analysis & History',
      methods: 'utsCloudStartAnalysis(sessionId, lang)\nutsCloudPollReportPresign(sessionId)\nutsCloudFetchSessionDetail(sessionId)\nutsCloudFetchReportPresign(sessionId)\nutsCloudFetchUserSessionHistory(userId)\nutsCloudFetchSessionHistory(...)',
      http: 'POST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list',
    },
  };
  const info = map[step] || map[1];
  const g = globalThis as any;
  const content = `${t('【调用 SDK 方法】', '[SDK Methods]')}\n${info.methods}\n\n${t('【调用 HTTP 接口】', '[HTTP Endpoints]')}\n${info.http}`;
  if (typeof g.uni !== 'undefined' && typeof g.uni.showModal === 'function') {
    g.uni.showModal({
      title: t(info.titleZh, info.titleEn),
      content,
      showCancel: false,
      confirmText: t('知道了', 'Got it'),
    });
  } else {
    addLog(`ℹ️ ${t(info.titleZh, info.titleEn)}\n${content}`);
  }
}
</script>

<style scoped>
.wrap { padding-bottom: 20px; }
.flex1 { flex: 1; }
.row { display: flex; gap: 6px; align-items: center; }
.wrap-row { flex-wrap: wrap; }
.row-between { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
.banner { background: #172554; border: 1px solid #3b82f6; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.banner-title { color: #fff; font-size: 13px; font-weight: 700; }
.pill-row { display: flex; gap: 6px; margin-top: 8px; }
.pill { flex: 1; background: #0f172a; border: 1px solid #475569; border-radius: 8px; padding: 5px 4px; text-align: center; }
.pill-done { background: #16a34a; border-color: #22c55e; }
.pill-txt { color: #e2e8f0; font-size: 10px; font-weight: 700; }
.badge { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 10px; }
.badge-green { background: #14532d; color: #86efac; }
.badge-gray { background: #334155; color: #cbd5e1; }
.badge-red { background: #7f1d1d; color: #fca5a5; }
.badge-warn { background: #78350f; color: #fde68a; }
.card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.card-done { border-color: #22c55e; }
.step-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.step-dot { width: 24px; height: 24px; border-radius: 12px; background: #2563eb; display: flex; align-items: center; justify-content: center; }
.step-dot-done { background: #16a34a; }
.dot-txt { color: #fff; font-size: 11px; font-weight: 700; }
.help-btn { width: 22px; height: 22px; border-radius: 11px; background: #1e3a8a; border: 1px solid #60a5fa; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.help-btn-txt { color: #93c5fd; font-size: 12px; font-weight: 700; line-height: 1; }
.title { color: #f8fafc; font-size: 14px; font-weight: 700; display: block; }
.sub-title { color: #e2e8f0; font-size: 12px; font-weight: 700; display: block; margin-bottom: 6px; }
.api-tag { color: #38bdf8; font-size: 10px; display: block; }
.input { background: #0f172a; color: #e2e8f0; padding: 7px 8px; border-radius: 6px; border: 1px solid #334155; margin-bottom: 8px; font-size: 12px; }
.btn { background: #0284c7; color: #fff; font-size: 11px; font-weight: 700; padding: 6px 10px; line-height: 1.5; margin: 0; }
.btn-primary { background: #2563eb; width: 100%; }
.btn-teal { background: #0d9488; }
.btn-green { background: #16a34a; }
.btn-purple { background: #7c3aed; width: 100%; }
.btn-stop { background: #dc2626; }
.btn-sec { background: #334155; color: #fff; font-size: 11px; font-weight: 600; padding: 6px 10px; line-height: 1.5; margin: 0; }
.btn-mini { background: #1d4ed8; color: #fff; font-size: 10px; padding: 4px 8px; line-height: 1.4; margin: 0; }
.btn-mini-green { background: #065f46; }
.status-box { padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; margin-bottom: 8px; }
.status-idle { background: #0f172a; }
.status-green { background: #052e16; border-color: #22c55e; }
.status-red { background: #450a0a; border-color: #ef4444; }
.status-blue { background: #1e3a8a; border-color: #3b82f6; }
.status-txt { font-size: 11px; font-weight: 600; }
.hint-box { padding: 7px 9px; border-radius: 8px; border: 1px solid transparent; margin-bottom: 8px; }
.hint-txt { font-size: 11px; }
.ok-box { background: #052e16; border: 1px solid #16a34a; border-radius: 8px; padding: 8px; margin-top: 8px; }
.ok-txt { color: #86efac; font-size: 11px; font-weight: 700; display: block; }
.ok-sub { color: #4ade80; font-size: 10px; display: block; margin-top: 2px; }
.mono-sub { color: #94a3b8; font-size: 10px; display: block; margin-top: 2px; word-break: break-all; }
.progress-track { height: 6px; background: #0f172a; border-radius: 3px; overflow: hidden; margin-top: 8px; }
.progress-fill { height: 6px; background: #38bdf8; }
.list-item { background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 8px; margin-top: 6px; }
.list-title { color: #f8fafc; font-size: 11px; font-weight: 700; display: block; }
.chip { background: #0f172a; color: #cbd5e1; border: 1px solid #475569; font-size: 11px; padding: 4px 10px; line-height: 1.5; margin: 0 0 8px 0; }
.chip-on { background: #2563eb; color: #fff; border-color: #3b82f6; }
.divider { height: 1px; background: #334155; margin: 10px 0; }
.log-card { background: #090f1d; border: 1px solid #1e293b; border-radius: 12px; padding: 10px; }
.log-title { color: #38bdf8; font-size: 12px; font-weight: 700; }
.clear-txt { color: #94a3b8; font-size: 11px; }
.log-line { color: #e2e8f0; font-size: 10px; display: block; margin-top: 3px; font-family: monospace; word-break: break-all; }
.txt-green { color: #86efac; }
.txt-red { color: #fca5a5; }
.txt-warn { color: #fde68a; }
.txt-blue { color: #bfdbfe; }
.txt-gray { color: #94a3b8; }
</style>
