<template>
  <view class="wrap">
    <view class="card">
      <text class="title">System A: RecordManager (Account + REST API)</text>
      <text class="sub">Captures Baseline (>=30s) + Task (>=60s) &amp; exports signed 3-table ZIP.</text>
      <button class="btn" @tap="$emit('toggleLocal')">
        {{ isLocalRec ? 'Finish Local Record' : 'Start Local Record' }}
      </button>
    </view>

    <view class="card">
      <text class="title">System B: CloudRecordManager (Direct S3 + Offline Queue)</text>
      <input v-model="userId" class="input" placeholder="User ID" />
      <view class="row">
        <button class="btn" @tap="$emit('toggleCloud', userId)">
          {{ isCloudRec ? 'Finish & Upload' : 'Start S3 Record' }}
        </button>
        <button class="btn-sec" @tap="$emit('syncPending')">Retry Sync Pending</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ isLocalRec: boolean; isCloudRec: boolean }>();
defineEmits<{ toggleLocal: []; toggleCloud: [userId: string]; syncPending: [] }>();
const userId = ref('uniapp_user_01');
</script>

<style scoped>
.card { background: #1e293b; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.title { color: #f8fafc; font-size: 14px; font-weight: 700; display: block; margin-bottom: 4px; }
.sub { color: #94a3b8; font-size: 12px; display: block; margin-bottom: 10px; }
.input { background: #0f172a; color: #e2e8f0; padding: 8px; border-radius: 6px; margin-bottom: 10px; font-size: 12px; }
.row { display: flex; gap: 8px; }
.btn { background: #0284c7; color: #fff; font-size: 12px; padding: 6px 12px; }
.btn-sec { background: #334155; color: #fff; font-size: 12px; padding: 6px 12px; }
</style>
