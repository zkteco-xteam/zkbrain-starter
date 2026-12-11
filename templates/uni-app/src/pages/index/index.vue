<template>
  <view class="root">
    <view class="topbar">
      <view>
        <text class="brand">{{ t('ZKBrain Uni-App 1:1 监测', 'ZKBrain Uni-App 1:1') }}</text>
        <text class="sub">{{ connState }} • {{ sampleRate }} Hz • ⚡{{ brain.batteryCapacity }}% • SN:{{ connectedDevice?.sn || '--' }}</text>
      </view>
      <view class="top-actions">
        <button class="btn-mini lang-btn" @tap="toggleLang">{{ isZh ? 'EN' : '中文' }}</button>
        <button class="btn-mini" @tap="handleScan">{{ isScanning ? t('扫描中...', 'Scanning...') : t('扫描', 'Scan') }}</button>
        <button class="btn-mini warn" @tap="handleDisconnect">{{ t('断开', 'Disc') }}</button>
      </view>
    </view>

    <view class="tabs">
      <button v-for="tab in tabList" :key="tab.key" :class="['tab', activeTab === tab.key && 'tab-on']" @tap="activeTab = tab.key">
        {{ t(tab.zh, tab.en) }}
      </button>
    </view>

    <scroll-view scroll-y class="body">
      <view v-if="activeTab === 'Device'">
        <view v-for="d in devices.slice(0, 5)" :key="d.address" class="dev-row">
          <view>
            <text class="dev-name">{{ d.name }} ({{ d.rssi }} dBm)</text>
            <text class="sub">{{ d.address }} SN:{{ d.sn || '--' }}</text>
          </view>
          <button class="btn-mini" @tap="handleConnect(d.address)">{{ t('连接', 'Connect') }}</button>
        </view>
        <view class="grid">
          <view class="cell"><text class="sub">{{ t('专注度', 'Attention') }}</text><text class="val">{{ brain.attentionLevel }}</text></view>
          <view class="cell"><text class="sub">{{ t('冥想度', 'Meditation') }}</text><text class="val">{{ brain.meditationDepth }}</text></view>
          <view class="cell"><text class="sub">{{ t('信号质量', 'Signal') }}</text><text class="val">{{ brain.signal }}</text></view>
          <view class="cell"><text class="sub">{{ t('电量', 'Battery') }}</text><text class="val">{{ brain.batteryCapacity }}%</text></view>
          <view class="cell"><text class="sub">{{ t('心率', 'HR') }}</text><text class="val">{{ brain.heartRateBPM }}</text></view>
          <view class="cell"><text class="sub">Delta</text><text class="val">{{ brain.delta }}</text></view>
        </view>
        <view class="chart-card">
          <text class="chart-title">{{ t('图表显示设置 (12 项)', 'Chart Display Settings (12 Metrics)') }}</text>
          <view class="chip-wrap">
            <view
              v-for="m in CHART_METRICS"
              :key="m"
              :class="['chip', enabledChartMetrics.includes(m) && 'chip-on']"
              @tap="toggleChartMetric(m)"
            >
              <text :class="['chip-txt', enabledChartMetrics.includes(m) && 'chip-txt-on']">{{ m }}</text>
            </view>
          </view>
        </view>
        <view class="cmd-row">
          <input v-model="cmdInput" class="input" :placeholder="t('输入 ASCII 指令', 'Enter ASCII Command')" />
          <button class="btn-mini" @tap="sendCmd">{{ t('发送', 'Send') }}</button>
        </view>
      </view>

      <WaveformPanel
        v-if="activeTab === 'Wave'"
        :samples="rawSamples"
        :brain="brain"
        :enabledChartMetrics="enabledChartMetrics"
        :metricHistory="metricHistory"
      />
      <RecordPanel v-if="activeTab === 'Record'" :isLocalRec="isLocalRec" :isCloudRec="isCloudRec" :isConnected="connState === 'READY' || connState === 'CONNECTED'" :deviceName="connectedDevice?.name" @toggleLocal="toggleLocal" @toggleCloud="toggleCloud" @syncPending="syncPending" />
      <OtaStressPanel v-if="activeTab === 'OTA'" :otaState="ota.state" :otaPercent="ota.percent" :otaMessage="ota.message" :stressRunning="stress.running" :stressRound="stress.round" :stressPass="stress.pass" :stressFail="stress.fail" @startOta="startOta" @abortOta="abortOta" @toggleStress="toggleStress" />

      <view v-if="activeTab === 'Diag'">
        <button class="btn-mini" @tap="runCheck">{{ t('运行 SDK 自检', 'Run SDK Self-Check') }}</button>
        <view class="log-box"><text class="log-txt">{{ logs.join('\n') }}</text></view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { zkBrainClient, type BrainMetrics, type ScannedDev } from '../../sdk/zkbrain';
import { isZh, toggleLang, t } from '../../utils/i18n';
import WaveformPanel from '../../components/WaveformPanel.vue';
import RecordPanel from '../../components/RecordPanel.vue';
import OtaStressPanel from '../../components/OtaStressPanel.vue';

const tabList = [
  { key: 'Device', zh: '设备', en: 'Device' },
  { key: 'Wave', zh: '波形', en: 'Wave' },
  { key: 'Record', zh: '录制', en: 'Record' },
  { key: 'OTA', zh: 'OTA', en: 'OTA' },
  { key: 'Diag', zh: '诊断', en: 'Diag' },
] as const;
const activeTab = ref<(typeof tabList)[number]['key']>('Device');
const connState = ref('DISCONNECTED');
const isScanning = ref(false);
const devices = ref<ScannedDev[]>([]);
const connectedDevice = ref<ScannedDev | null>(null);
const rawSamples = ref<number[]>([]);
const sampleRate = ref(0);
const brain = ref<BrainMetrics>({ signal: 200, attentionLevel: 0, meditationDepth: 0, batteryCapacity: 0, heartRateBPM: 0, delta: 0, theta: 0, lowAlpha: 0, highAlpha: 0, lowBeta: 0, highBeta: 0, lowGamma: 0, middleGamma: 0 });
const CHART_METRICS = [
  'Raw EEG',
  'Signal Quality',
  'Attention',
  'Meditation',
  'Delta',
  'Theta',
  'Low Alpha',
  'High Alpha',
  'Low Beta',
  'High Beta',
  'Low Gamma',
  'Middle Gamma',
] as const;
type ChartMetricKey = (typeof CHART_METRICS)[number];
type HistoryMetricKey = Exclude<ChartMetricKey, 'Raw EEG'>;
const MAX_HISTORY_POINTS = 60;

const enabledChartMetrics = ref<ChartMetricKey[]>([...CHART_METRICS]);
const metricHistory = ref<Record<HistoryMetricKey, number[]>>({
  'Signal Quality': [],
  Attention: [],
  Meditation: [],
  Delta: [],
  Theta: [],
  'Low Alpha': [],
  'High Alpha': [],
  'Low Beta': [],
  'High Beta': [],
  'Low Gamma': [],
  'Middle Gamma': [],
});

const toggleChartMetric = (metric: ChartMetricKey) => {
  if (enabledChartMetrics.value.includes(metric)) {
    enabledChartMetrics.value = enabledChartMetrics.value.filter((m) => m !== metric);
  } else {
    enabledChartMetrics.value = [...enabledChartMetrics.value, metric];
  }
};

const cmdInput = ref('eeg_data_on:1,eeg_data_rate:2,mems_on:1');
const isLocalRec = ref(false);
const isCloudRec = ref(false);
const ota = ref({ state: 'IDLE', percent: 0, message: '' });
const stress = ref({ running: false, round: 0, pass: 0, fail: 0 });
const logs = ref<string[]>([t('[系统] Uni-App 1:1 SDK 控制台已就绪。', '[System] Uni-App 1:1 SDK Console ready.')]);
let rawCounter = 0;

onMounted(() => {
  zkBrainClient.bindListeners({
    onState: (ev, data) => {
      if (ev === 'connState') connState.value = data.state ?? 'DISCONNECTED';
      if (ev === 'scannedDevices') devices.value = Array.isArray(data) ? data : [];
      if (ev === 'connectedDevice') connectedDevice.value = data && typeof data === 'object' ? data : null;
    },
    onBrain: (b) => {
      brain.value = b;
      const prev = metricHistory.value;
      metricHistory.value = {
        'Signal Quality': [...prev['Signal Quality'], b.signal].slice(-MAX_HISTORY_POINTS),
        Attention: [...prev.Attention, b.attentionLevel].slice(-MAX_HISTORY_POINTS),
        Meditation: [...prev.Meditation, b.meditationDepth].slice(-MAX_HISTORY_POINTS),
        Delta: [...prev.Delta, b.delta].slice(-MAX_HISTORY_POINTS),
        Theta: [...prev.Theta, b.theta].slice(-MAX_HISTORY_POINTS),
        'Low Alpha': [...prev['Low Alpha'], b.lowAlpha].slice(-MAX_HISTORY_POINTS),
        'High Alpha': [...prev['High Alpha'], b.highAlpha].slice(-MAX_HISTORY_POINTS),
        'Low Beta': [...prev['Low Beta'], b.lowBeta].slice(-MAX_HISTORY_POINTS),
        'High Beta': [...prev['High Beta'], b.highBeta].slice(-MAX_HISTORY_POINTS),
        'Low Gamma': [...prev['Low Gamma'], b.lowGamma].slice(-MAX_HISTORY_POINTS),
        'Middle Gamma': [...prev['Middle Gamma'], b.middleGamma].slice(-MAX_HISTORY_POINTS),
      };
    },
    onRawBatch: (batch) => {
      rawCounter += batch.length;
      rawSamples.value = [...rawSamples.value, ...batch].slice(-128);
    },
    onOta: (state, percent, message) => { ota.value = { state, percent, message }; },
  });
  zkBrainClient.init();
  setInterval(() => { sampleRate.value = rawCounter; rawCounter = 0; }, 1000);
});

const log = (s: string) => { logs.value = [s, ...logs.value].slice(0, 40); };
const handleScan = () => { isScanning.value = true; zkBrainClient.startScan(10000); setTimeout(() => { isScanning.value = false; }, 10000); };
const handleConnect = (addr: string) => zkBrainClient.connect(addr);
const handleDisconnect = () => zkBrainClient.disconnect();
const sendCmd = () => { log(`[TX >>] ${cmdInput.value}`); zkBrainClient.writeAscii(cmdInput.value); };
const toggleLocal = () => { isLocalRec.value = !isLocalRec.value; log(`[RecordManager] active=${isLocalRec.value}`); };
const toggleCloud = (uid: string) => { isCloudRec.value = !isCloudRec.value; log(`[CloudRecord] user=${uid} active=${isCloudRec.value}`); };
const syncPending = () => log('[CloudRecord] Triggered pending queue retry.');
const startOta = (p: string) => log(`[OTA] Start path=${p}`);
const abortOta = () => log('[OTA] Aborted.');
const toggleStress = () => { stress.value.running = !stress.value.running; log(`[Stress] running=${stress.value.running}`); };
const runCheck = () => log(`[SelfCheck] ${zkBrainClient.runSelfCheck()}`);
</script>

<style scoped>
.root { min-height: 100vh; background: #0f172a; padding: 12px; box-sizing: border-box; }
.topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.brand { color: #f8fafc; font-size: 16px; font-weight: 700; display: block; }
.sub { color: #94a3b8; font-size: 11px; }
.top-actions { display: flex; gap: 6px; }
.tabs { display: flex; gap: 6px; margin-bottom: 10px; }
.tab { flex: 1; background: #1e293b; color: #94a3b8; font-size: 12px; padding: 4px 0; }
.tab-on { background: #0284c7; color: #fff; }
.body { height: calc(100vh - 120px); }
.dev-row { background: #1e293b; border-radius: 10px; padding: 8px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
.dev-name { color: #f8fafc; font-size: 13px; display: block; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0; }
.cell { background: #1e293b; border-radius: 10px; padding: 8px; text-align: center; }
.val { color: #38bdf8; font-size: 16px; font-weight: 700; display: block; }
.cmd-row { display: flex; gap: 6px; }
.chart-card { background: #1e293b; border-radius: 10px; padding: 10px; margin-bottom: 10px; }
.chart-title { color: #f8fafc; font-size: 13px; font-weight: 700; display: block; margin-bottom: 8px; }
.chip-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { background: #0f172a; border: 1px solid #334155; border-radius: 14px; padding: 4px 10px; }
.chip-on { background: #0369a1; border-color: #38bdf8; }
.chip-txt { color: #94a3b8; font-size: 11px; }
.chip-txt-on { color: #f8fafc; font-weight: 600; }
.input { flex: 1; background: #1e293b; color: #e2e8f0; padding: 6px 8px; border-radius: 6px; font-size: 12px; }
.btn-mini { background: #0284c7; color: #fff; font-size: 11px; padding: 4px 10px; line-height: 1.6; }
.lang-btn { background: #1e293b; color: #38bdf8; border: 1px solid #38bdf8; }
.warn { background: #dc2626; }
.log-box { background: #090f1d; border-radius: 8px; padding: 10px; margin-top: 8px; }
.log-txt { color: #4ade80; font-size: 11px; font-family: monospace; white-space: pre-wrap; }
</style>
