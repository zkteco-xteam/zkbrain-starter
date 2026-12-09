<template>
  <view class="panel">
    <view class="panel-head">
      <text class="panel-title">{{ t('实时脑电原始波形', 'EEG Raw Waveform') }} ({{ samples.length }} {{ t('点', 'pts') }})</text>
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

    <text class="panel-title">{{ t('8 频段脑波能量谱', '8-Band Spectrum') }}</text>
    <view v-for="b in bandList" :key="b.name" class="band-row">
      <text class="band-name">{{ b.name }}</text>
      <view class="track">
        <view class="fill" :style="{ width: Math.min(100, (b.val / maxBand) * 100) + '%', background: b.color }" />
      </view>
      <text class="band-val">{{ b.val }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { BrainMetrics } from '../sdk/zkbrain';
import { t } from '../utils/i18n';

const props = defineProps<{ samples: number[]; brain: BrainMetrics }>();
const gain = ref(1.0);

const bandList = computed(() => [
  { name: 'Delta', val: props.brain.delta, color: '#818cf8' },
  { name: 'Theta', val: props.brain.theta, color: '#c084fc' },
  { name: 'L-Alpha', val: props.brain.lowAlpha, color: '#22d3ee' },
  { name: 'H-Alpha', val: props.brain.highAlpha, color: '#2dd4bf' },
  { name: 'L-Beta', val: props.brain.lowBeta, color: '#4ade80' },
  { name: 'H-Beta', val: props.brain.highBeta, color: '#facc15' },
  { name: 'L-Gamma', val: props.brain.lowGamma, color: '#fb923c' },
  { name: 'M-Gamma', val: props.brain.middleGamma, color: '#f87171' },
]);

const maxBand = computed(() => Math.max(1000, ...bandList.value.map((b) => b.val)));
</script>

<style scoped>
.panel { background: #1e293b; border-radius: 12px; padding: 12px; }
.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.panel-title { color: #f8fafc; font-size: 14px; font-weight: 700; }
.zoom-row { display: flex; align-items: center; gap: 8px; }
.btn-mini { background: #334155; color: #fff; font-size: 12px; padding: 2px 10px; line-height: 1.6; }
.sub { color: #94a3b8; font-size: 12px; }
.scope { height: 140px; background: #090f1d; border-radius: 10px; padding: 8px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.bar { width: 4px; background: #22d3ee; border-radius: 2px; }
.band-row { display: flex; align-items: center; margin: 4px 0; }
.band-name { width: 64px; color: #cbd5e1; font-size: 11px; }
.track { flex: 1; height: 8px; background: #0f172a; border-radius: 4px; overflow: hidden; }
.fill { height: 8px; }
.band-val { width: 54px; text-align: right; color: #94a3b8; font-size: 11px; }
</style>
