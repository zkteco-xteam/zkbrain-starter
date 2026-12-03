<template>
  <view class="wrap">
    <view class="card">
      <text class="title">Firmware OTA (App UTS Nordic DFU / JL OTA)</text>
      <input v-model="fwPath" class="input" placeholder="/sdcard/Download/firmware.zip" />
      <text class="sub">State: {{ otaState }} ({{ otaPercent }}%) {{ otaMessage }}</text>
      <view class="row">
        <button class="btn" @tap="$emit('startOta', fwPath)">Start OTA</button>
        <button class="btn-warn" @tap="$emit('abortOta')">Abort</button>
      </view>
    </view>

    <view class="card">
      <text class="title">N-Round BLE Stability Stress</text>
      <text class="sub">Round {{ stressRound }}/5 | PASS={{ stressPass }} FAIL={{ stressFail }}</text>
      <button class="btn" @tap="$emit('toggleStress')">{{ stressRunning ? 'Stop Stress' : 'Run 5-Round Stress' }}</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ otaState: string; otaPercent: number; otaMessage: string; stressRunning: boolean; stressRound: number; stressPass: number; stressFail: number }>();
defineEmits<{ startOta: [path: string]; abortOta: []; toggleStress: [] }>();
const fwPath = ref('/sdcard/Download/firmware.zip');
</script>

<style scoped>
.card { background: #1e293b; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.title { color: #f8fafc; font-size: 14px; font-weight: 700; display: block; margin-bottom: 4px; }
.sub { color: #94a3b8; font-size: 12px; display: block; margin-bottom: 10px; }
.input { background: #0f172a; color: #e2e8f0; padding: 8px; border-radius: 6px; margin-bottom: 8px; font-size: 12px; }
.row { display: flex; gap: 8px; }
.btn { background: #0284c7; color: #fff; font-size: 12px; padding: 6px 12px; }
.btn-warn { background: #dc2626; color: #fff; font-size: 12px; padding: 6px 12px; }
</style>
