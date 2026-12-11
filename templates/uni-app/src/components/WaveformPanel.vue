<template>
  <view class="wrap">
    <view v-if="enabledChartMetrics.length === 0" class="empty-card">
      <text class="empty-title">{{ t('未选择任何图表指标', 'No Chart Metrics Selected') }}</text>
      <text class="empty-sub">
        {{ t('请在「设备」页的「图表显示设置」中开启至少一项指标。', 'Enable at least one metric under "Chart Display Settings" in the Device tab.') }}
      </text>
    </view>

    <view v-if="showRaw" class="panel">
      <view class="panel-head">
        <text class="panel-title">{{ t('Raw EEG 实时波形', 'Raw EEG Real-Time Waveform') }} ({{ samples.length }} {{ t('点', 'pts') }})</text>
        <view class="zoom-row">
          <button class="btn-mini" @tap="gain = Math.max(0.25, gain * 0.7)">-</button>
          <text class="sub">{{ gain.toFixed(1) }}x</text>
          <button class="btn-mini" @tap="gain = Math.min(4.0, gain * 1.4)">+</button>
        </view>
      </view>

      <view class="scope">
        <view
          v-for="(v, idx) in samples.slice(-48)"
          :key="idx"
          class="bar"
          :style="{ height: Math.min(120, Math.max(4, Math.abs(v / 2048) * 110 * gain)) + 'px' }"
        />
      </view>
    </view>

    <view v-for="spec in enabledSpecs" :key="spec.key" class="panel">
      <view class="panel-head">
        <view class="title-row">
          <view class="dot" :style="{ background: spec.color }" />
          <text class="panel-title">{{ t(spec.zh, spec.en) }}</text>
        </view>
        <text class="val-badge" :style="{ color: spec.color }">{{ getMetricValue(spec.key) }}</text>
      </view>

      <view class="trend-box">
        <view
          v-for="(pt, idx) in getSeries(spec.key)"
          :key="idx"
          class="trend-col"
          :style="{
            height: getBarHeight(pt, spec.key, spec.fixedMax) + 'px',
            background: spec.color,
          }"
        />
      </view>
      <text class="pts-txt">{{ getSeries(spec.key).length }} / 60 {{ t('点', 'pts') }}</text>
    </view>

    <view v-if="bandSpecs.length > 0" class="panel">
      <text class="panel-title">{{ t('已启用频段能量谱', 'Enabled Band Spectrum') }}</text>
      <view v-for="b in bandSpecs" :key="b.key" class="band-row">
        <text class="band-name">{{ t(b.zh, b.en) }}</text>
        <view class="track">
          <view
            class="fill"
            :style="{ width: Math.min(100, (getMetricValue(b.key) / maxBand) * 100) + '%', background: b.color }"
          />
        </view>
        <text class="band-val">{{ getMetricValue(b.key) }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { BrainMetrics } from '../sdk/zkbrain';
import { t } from '../utils/i18n';

type MetricKey =
  | 'Raw EEG'
  | 'Signal Quality'
  | 'Attention'
  | 'Meditation'
  | 'Delta'
  | 'Theta'
  | 'Low Alpha'
  | 'High Alpha'
  | 'Low Beta'
  | 'High Beta'
  | 'Low Gamma'
  | 'Middle Gamma';

type HistoryKey = Exclude<MetricKey, 'Raw EEG'>;

const props = defineProps<{
  samples: number[];
  brain: BrainMetrics;
  enabledChartMetrics: MetricKey[];
  metricHistory: Record<HistoryKey, number[]>;
}>();

const gain = ref(1.0);

interface MetricSpec {
  key: HistoryKey;
  zh: string;
  en: string;
  color: string;
  fixedMax?: number;
}

const METRIC_SPECS: MetricSpec[] = [
  { key: 'Signal Quality', zh: '信号质量', en: 'Signal Quality', color: '#38bdf8', fixedMax: 200 },
  { key: 'Attention', zh: '专注度', en: 'Attention', color: '#f472b6', fixedMax: 100 },
  { key: 'Meditation', zh: '放松度', en: 'Meditation', color: '#34d399', fixedMax: 100 },
  { key: 'Delta', zh: 'Delta', en: 'Delta', color: '#818cf8' },
  { key: 'Theta', zh: 'Theta', en: 'Theta', color: '#c084fc' },
  { key: 'Low Alpha', zh: 'Low Alpha', en: 'Low Alpha', color: '#22d3ee' },
  { key: 'High Alpha', zh: 'High Alpha', en: 'High Alpha', color: '#2dd4bf' },
  { key: 'Low Beta', zh: 'Low Beta', en: 'Low Beta', color: '#4ade80' },
  { key: 'High Beta', zh: 'High Beta', en: 'High Beta', color: '#facc15' },
  { key: 'Low Gamma', zh: 'Low Gamma', en: 'Low Gamma', color: '#fb923c' },
  { key: 'Middle Gamma', zh: 'Middle Gamma', en: 'Middle Gamma', color: '#f87171' },
];

const showRaw = computed(() => props.enabledChartMetrics.includes('Raw EEG'));
const enabledSpecs = computed(() =>
  METRIC_SPECS.filter((m) => props.enabledChartMetrics.includes(m.key)),
);
const bandSpecs = computed(() => enabledSpecs.value.filter((m) => m.fixedMax === undefined));

const getMetricValue = (key: HistoryKey): number => {
  switch (key) {
    case 'Signal Quality':
      return props.brain.signal;
    case 'Attention':
      return props.brain.attentionLevel;
    case 'Meditation':
      return props.brain.meditationDepth;
    case 'Delta':
      return props.brain.delta;
    case 'Theta':
      return props.brain.theta;
    case 'Low Alpha':
      return props.brain.lowAlpha;
    case 'High Alpha':
      return props.brain.highAlpha;
    case 'Low Beta':
      return props.brain.lowBeta;
    case 'High Beta':
      return props.brain.highBeta;
    case 'Low Gamma':
      return props.brain.lowGamma;
    case 'Middle Gamma':
      return props.brain.middleGamma;
  }
};

const getSeries = (key: HistoryKey): number[] => props.metricHistory[key] ?? [];

const getBarHeight = (val: number, key: HistoryKey, fixedMax?: number): number => {
  const series = getSeries(key);
  const maxVal = fixedMax ?? Math.max(1000, ...series);
  const ratio = Math.max(0, Math.min(1, val / (maxVal || 1)));
  return Math.max(4, Math.round(ratio * 68));
};

const maxBand = computed(() =>
  Math.max(1000, ...bandSpecs.value.map((b) => getMetricValue(b.key))),
);
</script>

<style scoped>
.wrap { display: flex; flex-direction: column; gap: 10px; }
.panel { background: #1e293b; border-radius: 12px; padding: 12px; }
.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.title-row { display: flex; align-items: center; gap: 6px; }
.dot { width: 8px; height: 8px; border-radius: 4px; }
.panel-title { color: #f8fafc; font-size: 14px; font-weight: 700; }
.val-badge { font-size: 13px; font-weight: 700; font-family: monospace; }
.zoom-row { display: flex; align-items: center; gap: 8px; }
.btn-mini { background: #334155; color: #fff; font-size: 12px; padding: 2px 10px; line-height: 1.6; }
.sub { color: #94a3b8; font-size: 12px; }
.scope { height: 140px; background: #090f1d; border-radius: 10px; padding: 8px; display: flex; align-items: center; justify-content: space-between; }
.bar { width: 4px; background: #22d3ee; border-radius: 2px; }
.trend-box { height: 80px; background: #090f1d; border-radius: 8px; padding: 6px; display: flex; align-items: flex-end; gap: 2px; overflow: hidden; }
.trend-col { flex: 1; min-width: 2px; max-width: 8px; border-radius: 2px; opacity: 0.9; }
.pts-txt { color: #64748b; font-size: 10px; margin-top: 4px; display: block; }
.empty-card { background: #1e293b; border-radius: 12px; padding: 20px; text-align: center; }
.empty-title { color: #f8fafc; font-size: 15px; font-weight: 700; display: block; margin-bottom: 6px; }
.empty-sub { color: #94a3b8; font-size: 12px; display: block; }
.band-row { display: flex; align-items: center; margin: 4px 0; }
.band-name { width: 78px; color: #cbd5e1; font-size: 11px; }
.track { flex: 1; height: 8px; background: #0f172a; border-radius: 4px; overflow: hidden; }
.fill { height: 8px; }
.band-val { width: 54px; text-align: right; color: #94a3b8; font-size: 11px; }
</style>
