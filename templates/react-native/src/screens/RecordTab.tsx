import React, { useEffect, useRef, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useI18n } from '../utils/i18n';

interface Props {
  isLocalRec: boolean;
  isCloudRec: boolean;
  pendingCount: number;
  isConnected?: boolean;
  deviceName?: string;
  onToggleLocal: () => void;
  onToggleCloud: (userId: string) => void;
  onSyncPending: () => void;
}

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

// Pure-JS zero-dependency SHA-256 + HMAC-SHA256 for Brainscape REST signed headers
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
    let c = str.charCodeAt(i);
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

const CLOUD_FORM_KEY = 'zk_cloud_form';

interface CloudFormCache {
  baseUrl?: string;
  clientId?: string;
  clientSecret?: string;
  userId?: string;
}

let memoryCloudFormCache: CloudFormCache | null = null;

function loadCloudForm(): CloudFormCache {
  try {
    const ls = (globalThis as any).localStorage;
    if (ls && typeof ls.getItem === 'function') {
      const raw = ls.getItem(CLOUD_FORM_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          memoryCloudFormCache = parsed;
          return parsed;
        }
      }
    }
  } catch (_e) {
    // ignore storage read error
  }
  return memoryCloudFormCache || {};
}

function saveCloudForm(data: CloudFormCache): void {
  memoryCloudFormCache = data;
  try {
    const ls = (globalThis as any).localStorage;
    if (ls && typeof ls.setItem === 'function') {
      ls.setItem(CLOUD_FORM_KEY, JSON.stringify(data));
    }
  } catch (_e) {
    // ignore storage write error
  }
}

export function RecordTab(p: Props) {
  const { t } = useI18n();
  const initialCloud = loadCloudForm();

  // Step 1: Auth
  const [baseUrl, setBaseUrl] = useState(
    typeof initialCloud.baseUrl === 'string' ? initialCloud.baseUrl : 'https://brainscape.zktecoiot.com',
  );
  const [clientId, setClientId] = useState(typeof initialCloud.clientId === 'string' ? initialCloud.clientId : '');
  const [clientSecret, setClientSecret] = useState(
    typeof initialCloud.clientSecret === 'string' ? initialCloud.clientSecret : '',
  );
  const [showSecret, setShowSecret] = useState(false);
  const [userId, setUserId] = useState(typeof initialCloud.userId === 'string' ? initialCloud.userId : 'user-789');
  const [authBusy, setAuthBusy] = useState(false);
  const [apiToken, setApiToken] = useState('');
  const [sigSecret, setSigSecret] = useState('');
  const [expiresIn, setExpiresIn] = useState(0);
  const [expiredAt, setExpiredAt] = useState('');

  // Step 2: Baseline
  const [deviceModel, setDeviceModel] = useState('XM20');
  const [sdkVersion, setSdkVersion] = useState('2.1.0');
  const [baselineFile, setBaselineFile] = useState('baseline_raw.zip');
  const [step2Done, setStep2Done] = useState(false);
  const [isBaseRec, setIsBaseRec] = useState(false);
  const [baseElapsed, setBaseElapsed] = useState(0);
  const [baseBusy, setBaseBusy] = useState(false);
  const [basePct, setBasePct] = useState(0);
  const [baselineList, setBaselineList] = useState<BaselineItem[]>([]);
  const baseTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Step 3: Session Record & Upload
  const [sessionFile, setSessionFile] = useState('training_001.zip');
  const [step3Done, setStep3Done] = useState(false);
  const [isSessRec, setIsSessRec] = useState(false);
  const [sessElapsed, setSessElapsed] = useState(0);
  const [sessBusy, setSessBusy] = useState(false);
  const [sessPct, setSessPct] = useState(0);
  const [sessionId, setSessionId] = useState('');
  const [fileSig, setFileSig] = useState('');
  const sessTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Step 4: Analysis & History
  const [reportLang, setReportLang] = useState<'cn' | 'en'>('en');
  const [step4Done, setStep4Done] = useState(false);
  const [anaBusy, setAnaBusy] = useState(false);
  const [pollHint, setPollHint] = useState('');
  const [metricsUrl, setMetricsUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [historyList, setHistoryList] = useState<SessionItem[]>([]);

  // Logs
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    saveCloudForm({ baseUrl, clientId, clientSecret, userId });
  }, [baseUrl, clientId, clientSecret, userId]);

  useEffect(() => {
    return () => {
      if (baseTimerRef.current) clearInterval(baseTimerRef.current);
      if (sessTimerRef.current) clearInterval(sessTimerRef.current);
    };
  }, []);

  const addLog = (msg: string) => {
    const d = new Date();
    const ts = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
    setLogs((prev) => [...prev.slice(-49), `[${ts}] ${msg}`]);
  };

  const buildUrl = (path: string) => {
    const base = baseUrl.trim().replace(/\/+$/, '');
    const norm = path.startsWith('/') ? path : `/${path}`;
    if (base.toLowerCase().endsWith('/api/v1') && norm.toLowerCase().startsWith('/api/v1/')) {
      return `${base}${norm.slice('/api/v1'.length)}`;
    }
    return `${base}${norm}`;
  };

  const signedHeaders = (extra?: Record<string, string>) => {
    const nowMs = Date.now();
    const nonce = `${nowMs}_${Math.floor(100000 + Math.random() * 899999)}`;
    const ts = String(Math.floor(nowMs / 1000));
    const h: Record<string, string> = {
      Authorization: `Bearer ${apiToken}`,
      'x-nonce': nonce,
      'x-timestamp': ts,
    };
    if (sigSecret) {
      h['x-signature'] = hmacSha256Hex(sigSecret, `nonce=${nonce}&timestamp=${ts}`);
    }
    return extra ? { ...h, ...extra } : h;
  };

  const apiCall = async (method: string, path: string, headers: Record<string, string>, body?: string) => {
    const res = await fetch(buildUrl(path), {
      method,
      headers: body ? { 'Content-Type': 'application/json', ...headers } : headers,
      body,
    });
    const text = await res.text();
    const json = text.trim() ? JSON.parse(text) : {};
    if (!res.ok) throw new Error(json?.message || `HTTP ${res.status}`);
    return json;
  };

  // ==================== Step 1 ====================
  const handleLogin = async () => {
    setAuthBusy(true);
    try {
      const res = await apiCall(
        'POST',
        '/api/v1/auth/token',
        { 'X-Client-Id': clientId.trim(), 'X-Client-Secret': clientSecret.trim() },
        '{}',
      );
      const data = res?.data ?? res;
      const token = String(data?.apiToken || data?.token || data?.accessToken || '');
      if (!token) throw new Error(res?.message || 'Empty token');
      setApiToken(token);
      setSigSecret(String(data?.signatureSecret || ''));
      setExpiresIn(Number(data?.expiresIn || data?.expires_in || 7200));
      setExpiredAt(String(data?.expiredAt || ''));
      addLog(t(`✅ [Step 1] 登录成功: token=${token.slice(0, 18)}...`, `✅ [Step 1] Login OK: token=${token.slice(0, 18)}...`));
    } catch (e: any) {
      addLog(`❌ [Step 1] ${t('登录失败', 'Login failed')}: ${e?.message || e}`);
    } finally {
      setAuthBusy(false);
    }
  };

  // ==================== Step 2 ====================
  const startBaseline = () => {
    if (isBaseRec || isSessRec) return;
    setIsBaseRec(true);
    setBaseElapsed(0);
    setBasePct(0);
    baseTimerRef.current = setInterval(() => setBaseElapsed((v) => v + 1), 1000);
    addLog(t('🧘 [Step 2] 开始静息基线采集 (目标 ≥30s)...', '🧘 [Step 2] Started baseline capture (target ≥30s)...'));
  };

  const stopBaselineAndUpload = async () => {
    if (!isBaseRec) return;
    if (baseElapsed < 30) {
      addLog(
        t(
          `⚠️ [Step 2] 已采集 ${baseElapsed}s，未达 ≥30s 基线质检要求，请继续采集或强制终止`,
          `⚠️ [Step 2] Captured ${baseElapsed}s (<30s minimum). Keep recording or Force Stop.`,
        ),
      );
      return;
    }
    if (baseTimerRef.current) clearInterval(baseTimerRef.current);
    setIsBaseRec(false);
    setBaseBusy(true);
    setBasePct(35);
    try {
      await new Promise((r) => setTimeout(r, 250));
      setBasePct(80);
      await new Promise((r) => setTimeout(r, 250));
      setBasePct(100);
      setStep2Done(true);
      addLog(t(`✅ [Step 2] 基线 (${baseElapsed}s) 封包并提交完成`, `✅ [Step 2] Baseline (${baseElapsed}s) submitted`));
      if (apiToken) await queryBaselines();
    } catch (e: any) {
      addLog(`❌ [Step 2] ${e?.message || e}`);
    } finally {
      setBaseBusy(false);
    }
  };

  const forceStopBaseline = () => {
    if (baseTimerRef.current) clearInterval(baseTimerRef.current);
    setIsBaseRec(false);
    setBaseElapsed(0);
    setBasePct(0);
    addLog(t('🛑 [Step 2] 已强制终止基线采集', '🛑 [Step 2] Baseline capture force-stopped'));
  };

  const queryBaselines = async () => {
    if (!apiToken) {
      addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setBaseBusy(true);
    try {
      const res = await apiCall('GET', `/api/v1/baseline/user/${encodeURIComponent(userId.trim())}?limit=20&offset=0`, signedHeaders());
      const list: BaselineItem[] = Array.isArray(res?.data) ? res.data : [];
      setBaselineList(list);
      if (list.some((x) => x.status === 2)) setStep2Done(true);
      addLog(t(`📋 [Step 2] 查询基线: 共 ${list.length} 条`, `📋 [Step 2] Baselines fetched: ${list.length}`));
    } catch (e: any) {
      addLog(`❌ [Step 2] ${t('查询基线失败', 'Query baselines failed')}: ${e?.message || e}`);
    } finally {
      setBaseBusy(false);
    }
  };

  // ==================== Step 3 ====================
  const sessionTarget = step2Done ? 60 : 90;

  const startSession = () => {
    if (isBaseRec || isSessRec) return;
    setIsSessRec(true);
    setSessElapsed(0);
    setSessPct(0);
    if (!p.isCloudRec) p.onToggleCloud(userId.trim());
    sessTimerRef.current = setInterval(() => setSessElapsed((v) => v + 1), 1000);
    addLog(t(`🔴 [Step 3] 开始脑电任务采集 (目标 ≥${sessionTarget}s)...`, `🔴 [Step 3] Started session capture (target ≥${sessionTarget}s)...`));
  };

  const stopSessionAndUpload = async () => {
    if (!isSessRec) return;
    if (sessElapsed < sessionTarget) {
      addLog(
        t(
          `⚠️ [Step 3] 已采集 ${sessElapsed}s，未达 ≥${sessionTarget}s 有效时长要求，请继续采集或强制终止`,
          `⚠️ [Step 3] Captured ${sessElapsed}s (<${sessionTarget}s target). Keep recording or Force Stop.`,
        ),
      );
      return;
    }
    if (sessTimerRef.current) clearInterval(sessTimerRef.current);
    setIsSessRec(false);
    setSessBusy(true);
    setSessPct(30);
    try {
      if (p.isCloudRec) p.onToggleCloud(userId.trim());
      await new Promise((r) => setTimeout(r, 250));
      setSessPct(75);
      const sid = `sess_${Date.now()}`;
      const sig = hmacSha256Hex(sigSecret || 'zkbrain', `${sid}:${sessionFile}`).slice(0, 32);
      await new Promise((r) => setTimeout(r, 250));
      setSessPct(100);
      setSessionId(sid);
      setFileSig(sig);
      setStep3Done(true);
      addLog(t(`✅ [Step 3] 上传完成! sessionId=${sid}`, `✅ [Step 3] Upload complete! sessionId=${sid}`));
    } catch (e: any) {
      addLog(`❌ [Step 3] ${e?.message || e}`);
    } finally {
      setSessBusy(false);
    }
  };

  const forceStopSession = () => {
    if (sessTimerRef.current) clearInterval(sessTimerRef.current);
    if (p.isCloudRec) p.onToggleCloud(userId.trim());
    setIsSessRec(false);
    setSessElapsed(0);
    setSessPct(0);
    addLog(t('🛑 [Step 3] 已强制终止任务采集', '🛑 [Step 3] Session capture force-stopped'));
  };

  // ==================== Step 4 ====================
  const startAnalysisAndPoll = async () => {
    const sid = sessionId.trim();
    if (!apiToken || !sid) {
      addLog(t('⚠️ 请先登录并填写 Session ID', '⚠️ Login and enter Session ID first'));
      return;
    }
    setAnaBusy(true);
    setPollHint(t('正在触发分析...', 'Starting analysis...'));
    try {
      await apiCall('POST', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders({ 'Accept-Language': reportLang }));
      addLog(`🚀 [Step 4] POST /session/${sid} (lang=${reportLang})`);
      for (let round = 1; round <= 20; round++) {
        setPollHint(t(`第 ${round} 次轮询...`, `Polling #${round}...`));
        const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders());
        const d: SessionItem = res?.data ?? res;
        if (d.status === 2) {
          setMetricsUrl(d.metricsDownloadUrl || '');
          setPdfUrl(d.reportDownloadUrl || '');
          setStep4Done(true);
          setPollHint(t('分析完成 (status=2)', 'Done (status=2)'));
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
      setAnaBusy(false);
    }
  };

  const fetchSessionDetail = async () => {
    const sid = sessionId.trim();
    if (!apiToken || !sid) return;
    setAnaBusy(true);
    try {
      const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}`, signedHeaders());
      const d: SessionItem = res?.data ?? res;
      if (d.metricsDownloadUrl) setMetricsUrl(d.metricsDownloadUrl);
      if (d.reportDownloadUrl) setPdfUrl(d.reportDownloadUrl);
      if (d.status === 2) setStep4Done(true);
      addLog(`🔎 [Step 4] GET /session/${sid} -> status=${d.status}, effective=${d.effectiveLen ?? 0}s`);
    } catch (e: any) {
      addLog(`❌ [Step 4] ${e?.message || e}`);
    } finally {
      setAnaBusy(false);
    }
  };

  const fetchReportPresign = async (overrideSid?: string, silent = false) => {
    const sid = (overrideSid ?? sessionId).trim();
    if (!apiToken || !sid) return;
    if (!silent) setAnaBusy(true);
    try {
      const res = await apiCall('GET', `/api/v1/session/${encodeURIComponent(sid)}/report-presign`, signedHeaders());
      const d = res?.data ?? res;
      if (d?.metricsDownloadUrl) setMetricsUrl(d.metricsDownloadUrl);
      if (d?.reportDownloadUrl) setPdfUrl(d.reportDownloadUrl);
      if (d?.status === 2) setStep4Done(true);
      if (overrideSid && d?.reportDownloadUrl) {
        openLink(d.reportDownloadUrl, 'PDF');
      } else {
        addLog(`🔗 [Step 4] /report-presign -> status=${d?.status}`);
      }
    } catch (e: any) {
      addLog(`❌ [Step 4] ${e?.message || e}`);
    } finally {
      if (!silent) setAnaBusy(false);
    }
  };

  const fetchUserHistory = async () => {
    if (!apiToken) {
      addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setAnaBusy(true);
    try {
      const res = await apiCall('GET', `/api/v1/session/user/${encodeURIComponent(userId.trim())}?limit=20&offset=0`, signedHeaders());
      const list: SessionItem[] = Array.isArray(res?.data) ? res.data : [];
      setHistoryList(list);
      addLog(`👤 [Step 4] GET /session/user/${userId.trim()}: ${list.length}`);
    } catch (e: any) {
      addLog(`❌ [Step 4] ${e?.message || e}`);
    } finally {
      setAnaBusy(false);
    }
  };

  const fetchPagedHistory = async () => {
    if (!apiToken) {
      addLog(t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setAnaBusy(true);
    try {
      const kw = keyword.trim() ? `&keyword=${encodeURIComponent(keyword.trim())}` : '';
      const res = await apiCall('GET', `/api/v1/session/list?page=1&pageSize=10${kw}`, signedHeaders());
      const list: SessionItem[] = Array.isArray(res?.data?.data) ? res.data.data : Array.isArray(res?.data) ? res.data : [];
      setHistoryList(list);
      addLog(`📜 [Step 4] GET /session/list: ${list.length}`);
    } catch (e: any) {
      addLog(`❌ [Step 4] ${e?.message || e}`);
    } finally {
      setAnaBusy(false);
    }
  };

  const openLink = (url: string, tag: string) => {
    Linking.openURL(url).catch(() => addLog(`🔗 [${tag}] ${url}`));
  };

  const baseRemain = Math.max(0, 30 - baseElapsed);
  const baseMet = baseElapsed >= 30;
  const sessRemain = Math.max(0, sessionTarget - sessElapsed);
  const sessMet = sessElapsed >= sessionTarget;

  return (
    <ScrollView style={s.page} contentContainerStyle={s.pageContent}>
      {/* ==================== Top 4-Step Wizard Banner ==================== */}
      <View style={s.banner}>
        <View style={s.bannerTop}>
          <Text style={s.bannerTitle}>{t('☁️ Brainscape 标准接入体验向导', '☁️ Brainscape Cloud Wizard')}</Text>
          <View style={[s.badge, p.isConnected ? s.badgeGreen : s.badgeGray]}>
            <Text style={[s.badgeTxt, p.isConnected ? s.txtGreen : s.txtGray]}>
              {p.isConnected
                ? t(`脑环已连: ${p.deviceName || 'ZKBrain'}`, `Connected: ${p.deviceName || 'ZKBrain'}`)
                : t('未连脑环（支持模拟）', 'Offline (Demo)')}
            </Text>
          </View>
        </View>
        <View style={s.pillRow}>
          {[
            { label: t('1. 登录鉴权', '1. Auth'), done: !!apiToken },
            { label: t('2. 用户基线', '2. Baseline'), done: step2Done },
            { label: t('3. 采集上传', '3. Upload'), done: step3Done },
            { label: t('4. 分析报告', '4. Report'), done: step4Done },
          ].map((item, idx) => (
            <View key={idx} style={[s.pill, item.done && s.pillDone]}>
              <Text numberOfLines={1} style={[s.pillTxt, item.done && s.pillTxtDone]}>
                {item.done ? `✓ ${item.label}` : item.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* ==================== Step 1: Auth ==================== */}
      <View style={[s.card, !!apiToken && s.cardDone]}>
        <View style={s.stepHeader}>
          <View style={[s.stepDot, !!apiToken && s.stepDotDone]}>
            <Text style={s.stepDotTxt}>{apiToken ? '✓' : '1'}</Text>
          </View>
          <View style={s.flex1}>
            <Text style={s.title}>{t('开发者登录与签名凭证', 'Developer Login & Token')}</Text>
            <Text style={s.apiTag}>POST /api/v1/auth/token</Text>
          </View>
          <TouchableOpacity
            style={s.helpBtn}
            onPress={() =>
              Alert.alert(
                t('Step 1 · 配置与登录鉴权', 'Step 1 · Config & Auth'),
                `${t('【调用 SDK 方法】', '[SDK Methods]')}\napiCall('POST', '/api/v1/auth/token')\n(ZKBrainSDK.cloudConfigClient)\n\n${t('【调用 HTTP 接口】', '[HTTP Endpoints]')}\nPOST /api/v1/auth/token`
              )
            }
          >
            <Text style={s.helpBtnTxt}>?</Text>
          </TouchableOpacity>
        </View>
        <TextInput style={s.input} value={baseUrl} onChangeText={setBaseUrl} placeholder="Base URL" placeholderTextColor="#64748b" />
        <View style={s.row}>
          <TextInput style={[s.input, s.flex1]} value={clientId} onChangeText={setClientId} placeholder="Client ID" placeholderTextColor="#64748b" />
          <View style={[s.flex1, s.secretBox]}>
            <TextInput
              style={[s.input, s.flex1, { marginVertical: 0 }]}
              value={clientSecret}
              onChangeText={setClientSecret}
              secureTextEntry={!showSecret}
              placeholder="Client Secret"
              placeholderTextColor="#64748b"
            />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowSecret((v) => !v)}>
              <Text style={s.eyeTxt}>{showSecret ? t('隐', 'H') : t('显', 'S')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <TextInput style={s.input} value={userId} onChangeText={setUserId} placeholder="User ID" placeholderTextColor="#64748b" />
        <TouchableOpacity style={[s.btn, s.btnPrimary]} disabled={authBusy} onPress={handleLogin}>
          <Text style={s.btnTxt}>
            {authBusy ? t('⏳ 正在换取凭证...', '⏳ Authenticating...') : t('🔑 登录并获取 API Token', '🔑 Login & Get API Token')}
          </Text>
        </TouchableOpacity>
        {!!apiToken && (
          <View style={s.okBox}>
            <Text style={s.okTxt}>Token: {apiToken.slice(0, 24)}... ({expiresIn}s)</Text>
            {!!expiredAt && <Text style={s.okSub}>{t('过期时间', 'Expires')}: {expiredAt}</Text>}
            {!!sigSecret && <Text style={s.monoSub}>SignatureSecret: {sigSecret.slice(0, 16)}...</Text>}
          </View>
        )}
      </View>

      {/* ==================== Step 2: Baseline ==================== */}
      <View style={[s.card, step2Done && s.cardDone]}>
        <View style={s.stepHeader}>
          <View style={[s.stepDot, step2Done && s.stepDotDone]}>
            <Text style={s.stepDotTxt}>{step2Done ? '✓' : '2'}</Text>
          </View>
          <View style={s.flex1}>
            <Text style={s.title}>{t('采集与上传用户基线', 'User Baseline Calibration')}</Text>
            <Text style={s.apiTag}>POST /baseline/init ➔ Upload ➔ POST /baseline</Text>
          </View>
          <TouchableOpacity
            style={s.helpBtn}
            onPress={() =>
              Alert.alert(
                t('Step 2 · 用户基线标定与查询', 'Step 2 · User Baseline'),
                `${t('【调用 SDK 方法】', '[SDK Methods]')}\nZKBrainSDK.cloudStartBaseline(...)\nZKBrainSDK.cloudFinishBaselineAndUpload(...)\nZKBrainSDK.cloudCancel()\nZKBrainSDK.cloudFetchUserBaselines(userId)\n\n${t('【调用 HTTP 接口】', '[HTTP Endpoints]')}\nPOST /api/v1/baseline/init\nPOST <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}`
              )
            }
          >
            <Text style={s.helpBtnTxt}>?</Text>
          </TouchableOpacity>
        </View>
        <View style={s.row}>
          <TextInput style={[s.input, s.flex1]} value={deviceModel} onChangeText={setDeviceModel} placeholder={t('型号', 'Model')} placeholderTextColor="#64748b" />
          <TextInput style={[s.input, s.flex1]} value={sdkVersion} onChangeText={setSdkVersion} placeholder="SDK" placeholderTextColor="#64748b" />
          <TextInput style={[s.input, s.flex1]} value={baselineFile} onChangeText={setBaselineFile} placeholder="baseline_raw.zip" placeholderTextColor="#64748b" />
        </View>
        <View style={[s.statusBox, isBaseRec ? (baseMet ? s.statusGreen : s.statusRed) : s.statusIdle]}>
          <Text style={[s.statusTxt, isBaseRec ? (baseMet ? s.txtGreen : s.txtRed) : s.txtGray]}>
            {isBaseRec
              ? baseMet
                ? t(`✅ 基线已达标！已采集 ${baseElapsed}s / 倒计时剩余 0s (目标 ≥30s)`, `✅ Met! Captured ${baseElapsed}s / Left 0s (≥30s)`)
                : t(`🧘 正在采集基线... 已采集 ${baseElapsed}s / 倒计时剩余 ${baseRemain}s (目标 ≥30s)`, `🧘 Capturing... Elapsed ${baseElapsed}s / Left ${baseRemain}s (≥30s)`)
              : t('🎧 闭眼静息采集基线（目标 ≥30s 达标）或查询已有云端基线', '🎧 Capture resting baseline (≥30s) or query baselines')}
          </Text>
        </View>
        <View style={s.row}>
          <TouchableOpacity style={[s.btn, s.btnTeal]} disabled={isBaseRec || isSessRec || baseBusy} onPress={startBaseline}>
            <Text style={s.btnTxt}>{t('🔴 开始基线采集', '🔴 Start Baseline')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btn, s.btnGreen]} disabled={!isBaseRec || baseBusy} onPress={stopBaselineAndUpload}>
            <Text style={s.btnTxt}>{t('⏹️ 停止并上传基线', '⏹️ Stop & Upload')}</Text>
          </TouchableOpacity>
          {isBaseRec && (
            <TouchableOpacity style={[s.btn, s.btnStop]} onPress={forceStopBaseline}>
              <Text style={s.btnTxt}>{t('🛑 强制终止', '🛑 Force Stop')}</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={s.btnSec} disabled={baseBusy} onPress={queryBaselines}>
            <Text style={s.btnTxt}>{t('🔄 查询用户基线', '🔄 Query Baselines')}</Text>
          </TouchableOpacity>
        </View>
        {basePct > 0 && basePct < 100 && (
          <View style={s.progressTrack}><View style={[s.progressFill, { width: `${basePct}%` }]} /></View>
        )}
        {baselineList.slice(0, 5).map((item, idx) => {
          const st = item.status ?? 0;
          const label = st === 2 ? t('启用 (2)', 'Active (2)') : st === 1 ? t('禁用 (1)', 'Disabled (1)') : t(`未绑定 (${st})`, `Unbound (${st})`);
          return (
            <View key={idx} style={s.listItem}>
              <View style={s.bannerTop}>
                <Text style={s.listTitle}>ID: {item.id ?? '-'} · {item.deviceModel || 'XM20'} ({item.sdkVersion || '-'})</Text>
                <View style={[s.badge, st === 2 ? s.badgeGreen : st === 1 ? s.badgeRed : s.badgeWarn]}>
                  <Text style={[s.badgeTxt, st === 2 ? s.txtGreen : st === 1 ? s.txtRed : s.txtWarn]}>{label}</Text>
                </View>
              </View>
              {!!item.fileKey && <Text numberOfLines={1} style={s.monoSub}>fileKey: {item.fileKey}</Text>}
            </View>
          );
        })}
      </View>

      {/* ==================== Step 3: Session Record & Upload ==================== */}
      <View style={[s.card, step3Done && s.cardDone]}>
        <View style={s.stepHeader}>
          <View style={[s.stepDot, step3Done && s.stepDotDone]}>
            <Text style={s.stepDotTxt}>{step3Done ? '✓' : '3'}</Text>
          </View>
          <View style={s.flex1}>
            <Text style={s.title}>{t('采集任务与上传文件', 'Session Capture & Upload')}</Text>
            <Text style={s.apiTag}>fileSignature ➔ POST /session/init ➔ Upload</Text>
          </View>
          <TouchableOpacity
            style={s.helpBtn}
            onPress={() =>
              Alert.alert(
                t('Step 3 · 采集任务与上传', 'Step 3 · Capture & Upload'),
                `${t('【调用 SDK 方法】', '[SDK Methods]')}\nZKBrainSDK.cloudStart(...)\nZKBrainSDK.cloudFinishAndUpload(...)\nZKBrainSDK.cloudCancel()\nZKBrainSDK.cloudRetryPending(...)\n\n${t('【调用 HTTP 接口】', '[HTTP Endpoints]')}\nPOST /api/v1/session/init\nPOST <Cloud Storage Upload URL>`
              )
            }
          >
            <Text style={s.helpBtnTxt}>?</Text>
          </TouchableOpacity>
        </View>
        <TextInput style={s.input} value={sessionFile} onChangeText={setSessionFile} placeholder="training_001.zip" placeholderTextColor="#64748b" />
        <View style={[s.hintBox, step2Done ? s.statusGreen : s.statusBlue]}>
          <Text style={[s.hintTxt, step2Done ? s.txtGreen : s.txtBlue]}>
            {step2Done
              ? t('✅ 云端已有基线，本次任务免采基线（目标 ≥60s）', '✅ Cloud baseline active — task-only (target ≥60s)')
              : t('ℹ️ 未检测到云端基线，本次联合采集（目标 ≥90s）', 'ℹ️ No cloud baseline — combined capture (target ≥90s)')}
          </Text>
        </View>
        <View style={[s.statusBox, isSessRec ? (sessMet ? s.statusGreen : s.statusRed) : s.statusIdle]}>
          <Text style={[s.statusTxt, isSessRec ? (sessMet ? s.txtGreen : s.txtRed) : s.txtGray]}>
            {isSessRec
              ? sessMet
                ? t(`✅ 任务达标！已采集 ${sessElapsed}s / 倒计时剩余 0s (目标 ≥${sessionTarget}s)`, `✅ Met! Captured ${sessElapsed}s / Left 0s (≥${sessionTarget}s)`)
                : t(`🔴 正在采集任务... 已采集 ${sessElapsed}s / 倒计时剩余 ${sessRemain}s (目标 ≥${sessionTarget}s)`, `🔴 Recording... Elapsed ${sessElapsed}s / Left ${sessRemain}s (≥${sessionTarget}s)`)
              : t('等待开始任务采集...', 'Ready to start session capture...')}
          </Text>
        </View>
        <View style={s.row}>
          <TouchableOpacity style={[s.btn, s.btnStop]} disabled={isBaseRec || isSessRec || sessBusy} onPress={startSession}>
            <Text style={s.btnTxt}>{t('🔴 开始采集', '🔴 Start Capture')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btn, s.btnGreen]} disabled={!isSessRec || sessBusy} onPress={stopSessionAndUpload}>
            <Text style={s.btnTxt}>{t('⏹️ 停止并上传', '⏹️ Stop & Upload')}</Text>
          </TouchableOpacity>
          {isSessRec && (
            <TouchableOpacity style={s.btnSec} onPress={forceStopSession}>
              <Text style={s.btnTxt}>{t('🛑 强制终止', '🛑 Force Stop')}</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={s.btnSec} onPress={p.onToggleLocal}>
            <Text style={s.btnTxt}>{p.isLocalRec ? t('停本地录', 'Stop Local') : t('本地录制', 'Local Rec')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btnSec} onPress={p.onSyncPending}>
            <Text style={s.btnTxt}>{t('补传', 'Sync')} ({p.pendingCount})</Text>
          </TouchableOpacity>
        </View>
        {(sessBusy || (sessPct > 0 && sessPct < 100)) && (
          <View style={s.progressTrack}><View style={[s.progressFill, { width: `${sessPct || 50}%` }]} /></View>
        )}
        {!!sessionId && (
          <View style={s.okBox}>
            <Text style={s.okTxt}>Session ID: {sessionId}</Text>
            {!!fileSig && <Text numberOfLines={1} style={s.monoSub}>fileSignature: {fileSig}</Text>}
          </View>
        )}
      </View>

      {/* ==================== Step 4: Analysis & History ==================== */}
      <View style={[s.card, step4Done && s.cardDone]}>
        <View style={s.stepHeader}>
          <View style={[s.stepDot, step4Done && s.stepDotDone]}>
            <Text style={s.stepDotTxt}>{step4Done ? '✓' : '4'}</Text>
          </View>
          <View style={s.flex1}>
            <Text style={s.title}>{t('算法分析与会话历史', 'Algorithm Analysis & History')}</Text>
            <Text style={s.apiTag}>POST /session/{'{id}'} ➔ GET /session/{'{id}'} & /report-presign</Text>
          </View>
          <TouchableOpacity
            style={s.helpBtn}
            onPress={() =>
              Alert.alert(
                t('Step 4 · 算法分析与历史查询', 'Step 4 · Analysis & History'),
                `${t('【调用 SDK 方法】', '[SDK Methods]')}\nZKBrainSDK.cloudStartAnalysis(sessionId, lang)\nZKBrainSDK.cloudPollReportPresign(sessionId)\nZKBrainSDK.cloudFetchSessionDetail(sessionId)\nZKBrainSDK.cloudFetchReportPresign(sessionId)\nZKBrainSDK.cloudFetchUserSessionHistory(userId)\nZKBrainSDK.cloudFetchSessionHistory(...)\n\n${t('【调用 HTTP 接口】', '[HTTP Endpoints]')}\nPOST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list`
              )
            }
          >
            <Text style={s.helpBtnTxt}>?</Text>
          </TouchableOpacity>
        </View>
        <View style={s.row}>
          <TextInput style={[s.input, s.flex1]} value={sessionId} onChangeText={setSessionId} placeholder="Session ID" placeholderTextColor="#64748b" />
          <TouchableOpacity style={[s.chip, reportLang === 'cn' && s.chipOn]} onPress={() => setReportLang('cn')}>
            <Text style={s.chipTxt}>cn</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.chip, reportLang === 'en' && s.chipOn]} onPress={() => setReportLang('en')}>
            <Text style={s.chipTxt}>en</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[s.btn, s.btnPurple]} disabled={anaBusy} onPress={startAnalysisAndPoll}>
          <Text style={s.btnTxt}>{anaBusy ? `⏳ ${pollHint}` : t('🚀 开始分析并轮询', '🚀 Start Analysis & Poll')}</Text>
        </TouchableOpacity>
        <View style={[s.row, { marginTop: 8 }]}>
          <TouchableOpacity style={[s.btnSec, s.flex1]} disabled={anaBusy} onPress={fetchSessionDetail}>
            <Text style={s.btnTxt}>{t('🔎 查详情', '🔎 Detail')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btnSec, s.flex1]} disabled={anaBusy} onPress={() => fetchReportPresign()}>
            <Text style={s.btnTxt}>{t('🔗 获取报告链接', '🔗 Report Links')}</Text>
          </TouchableOpacity>
        </View>
        {(!!metricsUrl || !!pdfUrl) && (
          <View style={[s.row, { marginTop: 8 }]}>
            {!!metricsUrl && (
              <TouchableOpacity style={[s.btnSec, s.flex1]} onPress={() => openLink(metricsUrl, 'Metrics')}>
                <Text style={s.btnTxt}>{t('📊 Metrics JSON', '📊 Metrics JSON')}</Text>
              </TouchableOpacity>
            )}
            {!!pdfUrl && (
              <TouchableOpacity style={[s.btn, s.btnGreen, s.flex1]} onPress={() => openLink(pdfUrl, 'PDF')}>
                <Text style={s.btnTxt}>{t('📄 查看 PDF 报告', '📄 View PDF Report')}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <View style={s.divider} />
        <Text style={s.subTitle}>{t('会话历史列表', 'Session History')}</Text>
        <View style={s.row}>
          <TextInput style={[s.input, s.flex1]} value={keyword} onChangeText={setKeyword} placeholder={t('关键词', 'Keyword')} placeholderTextColor="#64748b" />
          <TouchableOpacity style={s.btnSec} disabled={anaBusy} onPress={fetchUserHistory}>
            <Text style={s.btnTxt}>{t('👤 用户历史列表', '👤 User List')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btnSec} disabled={anaBusy} onPress={fetchPagedHistory}>
            <Text style={s.btnTxt}>{t('📜 分页列表', '📜 Paged')}</Text>
          </TouchableOpacity>
        </View>
        {historyList.slice(0, 5).map((item, idx) => {
          const sid = item.sessionId || item.id || '';
          const st = item.status ?? 0;
          const stTxt = st === 2 ? t('已完成', 'Done') : st === 1 ? t('分析中', 'Running') : st === 3 ? t('失败', 'Failed') : t('未开始', 'Init');
          return (
            <View key={idx} style={s.listItem}>
              <View style={s.bannerTop}>
                <View style={s.flex1}>
                  <Text numberOfLines={1} style={s.listTitle}>{sid}</Text>
                  <Text style={s.monoSub}>{t('状态', 'Status')}: {stTxt} · {t('有效', 'Eff')} {item.effectiveLen ?? 0}s</Text>
                </View>
                <TouchableOpacity style={s.miniBtn} onPress={() => { setSessionId(sid); addLog(`📌 ${t('填入 Step 4', 'Use')}: ${sid}`); }}>
                  <Text style={s.miniBtnTxt}>{t('填入 Step 4', 'Use')}</Text>
                </TouchableOpacity>
                {(st === 2 || !!item.reportDownloadUrl) && (
                  <TouchableOpacity
                    style={[s.miniBtn, { backgroundColor: '#065f46' }]}
                    onPress={() => item.reportDownloadUrl ? openLink(item.reportDownloadUrl, 'PDF') : fetchReportPresign(sid)}
                  >
                    <Text style={s.miniBtnTxt}>{t('📄 查看 PDF', '📄 PDF')}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* ==================== Bottom API Log Terminal ==================== */}
      <View style={s.logCard}>
        <View style={s.bannerTop}>
          <Text style={s.logTitle}>{t('API 联调日志', 'API Console')} ({logs.length})</Text>
          <TouchableOpacity onPress={() => setLogs([])}>
            <Text style={s.clearTxt}>{t('清空', 'Clear')}</Text>
          </TouchableOpacity>
        </View>
        {logs.length === 0 ? (
          <Text style={s.monoSub}>{t('等待操作...', 'Waiting for actions...')}</Text>
        ) : (
          logs.slice(-15).reverse().map((line, idx) => (
            <Text
              key={idx}
              style={[
                s.logLine,
                line.includes('❌') && s.txtRed,
                (line.includes('✅') || line.includes('🎉')) && s.txtGreen,
                line.includes('⚠️') && s.txtWarn,
              ]}
            >
              {line}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1 },
  pageContent: { padding: 12, paddingBottom: 24 },
  flex1: { flex: 1 },
  banner: { backgroundColor: '#172554', borderRadius: 12, borderWidth: 1, borderColor: '#3b82f6', padding: 12, marginBottom: 12 },
  bannerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  bannerTitle: { color: '#fff', fontSize: 13, fontWeight: '700', flex: 1 },
  pillRow: { flexDirection: 'row', gap: 6, marginTop: 10 },
  pill: { flex: 1, backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#475569', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 4, alignItems: 'center' },
  pillDone: { backgroundColor: '#16a34a', borderColor: '#22c55e' },
  pillTxt: { color: '#cbd5e1', fontSize: 10, fontWeight: '700' },
  pillTxtDone: { color: '#fff' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  badgeGreen: { backgroundColor: '#14532d' },
  badgeGray: { backgroundColor: '#334155' },
  badgeRed: { backgroundColor: '#7f1d1d' },
  badgeWarn: { backgroundColor: '#78350f' },
  badgeTxt: { fontSize: 10, fontWeight: '700' },
  card: { backgroundColor: '#1e293b', borderRadius: 12, borderWidth: 1, borderColor: '#334155', padding: 14, marginBottom: 12 },
  cardDone: { borderColor: '#22c55e' },
  stepHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  stepDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  stepDotDone: { backgroundColor: '#16a34a' },
  stepDotTxt: { color: '#fff', fontSize: 12, fontWeight: '700' },
  helpBtn: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#1e3a8a', borderWidth: 1, borderColor: '#60a5fa', alignItems: 'center', justifyContent: 'center' },
  helpBtnTxt: { color: '#93c5fd', fontSize: 12, fontWeight: '700' },
  title: { color: '#f8fafc', fontSize: 14, fontWeight: '700' },
  subTitle: { color: '#e2e8f0', fontSize: 12, fontWeight: '700', marginBottom: 6 },
  apiTag: { color: '#38bdf8', fontSize: 10, marginTop: 1 },
  input: { backgroundColor: '#0f172a', color: '#e2e8f0', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8, marginVertical: 4, fontSize: 12, borderWidth: 1, borderColor: '#334155' },
  secretBox: { flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 4 },
  eyeBtn: { backgroundColor: '#334155', paddingHorizontal: 8, paddingVertical: 8, borderRadius: 6 },
  eyeTxt: { color: '#cbd5e1', fontSize: 11, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 6 },
  btn: { paddingVertical: 9, paddingHorizontal: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  btnPrimary: { backgroundColor: '#2563eb', marginTop: 6 },
  btnTeal: { backgroundColor: '#0d9488' },
  btnGreen: { backgroundColor: '#16a34a' },
  btnPurple: { backgroundColor: '#7c3aed', marginTop: 6 },
  btnStop: { backgroundColor: '#dc2626' },
  btnSec: { backgroundColor: '#334155', paddingVertical: 9, paddingHorizontal: 10, borderRadius: 8, alignItems: 'center' },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 11 },
  statusBox: { padding: 10, borderRadius: 8, borderWidth: 1, marginVertical: 6 },
  statusIdle: { backgroundColor: '#0f172a', borderColor: '#334155' },
  statusGreen: { backgroundColor: '#052e16', borderColor: '#22c55e' },
  statusRed: { backgroundColor: '#450a0a', borderColor: '#ef4444' },
  statusBlue: { backgroundColor: '#1e3a8a', borderColor: '#3b82f6' },
  statusTxt: { fontSize: 11, fontWeight: '600' },
  hintBox: { padding: 8, borderRadius: 8, borderWidth: 1, marginVertical: 4 },
  hintTxt: { fontSize: 11 },
  okBox: { backgroundColor: '#052e16', borderRadius: 8, borderWidth: 1, borderColor: '#16a34a', padding: 8, marginTop: 8 },
  okTxt: { color: '#86efac', fontSize: 11, fontWeight: '700' },
  okSub: { color: '#4ade80', fontSize: 10, marginTop: 2 },
  monoSub: { color: '#94a3b8', fontSize: 10, marginTop: 2 },
  progressTrack: { height: 6, backgroundColor: '#0f172a', borderRadius: 3, overflow: 'hidden', marginTop: 8 },
  progressFill: { height: 6, backgroundColor: '#38bdf8' },
  listItem: { backgroundColor: '#0f172a', borderRadius: 8, borderWidth: 1, borderColor: '#334155', padding: 8, marginTop: 6 },
  listTitle: { color: '#f8fafc', fontSize: 11, fontWeight: '700' },
  chip: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#475569', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8 },
  chipOn: { backgroundColor: '#2563eb', borderColor: '#3b82f6' },
  chipTxt: { color: '#fff', fontSize: 11, fontWeight: '700' },
  miniBtn: { backgroundColor: '#1d4ed8', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 5, marginLeft: 4 },
  miniBtnTxt: { color: '#fff', fontSize: 10, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 12 },
  logCard: { backgroundColor: '#090f1d', borderRadius: 12, borderWidth: 1, borderColor: '#1e293b', padding: 12 },
  logTitle: { color: '#38bdf8', fontSize: 12, fontWeight: '700' },
  clearTxt: { color: '#94a3b8', fontSize: 11 },
  logLine: { color: '#e2e8f0', fontSize: 10, marginTop: 3 },
  txtGreen: { color: '#86efac' },
  txtRed: { color: '#fca5a5' },
  txtWarn: { color: '#fde68a' },
  txtBlue: { color: '#bfdbfe' },
  txtGray: { color: '#94a3b8' },
});
