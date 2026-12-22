<template>
  <view class="wrap">
    <view class="banner">
      <view class="row-between">
        <text class="banner-title">{{ t('📁 本地脑电录制归档', '📁 Local EEG Recording') }}</text>
        <text :class="['badge', isConnected ? 'badge-green' : 'badge-gray']">
          {{ isConnected ? t(`已连接: ${deviceName || 'ZKBrain'}`, `Connected: ${deviceName || 'ZKBrain'}`) : t('未连接设备', 'Disconnected') }}
        </text>
      </view>
    </view>

    <view class="card">
      <text class="title">{{ t('本地三表归档 (ZKBrainRecordManager)', 'Local Recording (ZKBrainRecordManager)') }}</text>
      <text class="desc">
        {{ t('采集当前设备原始脑电波形与 8 频段指标，按本地加密 ZIP 格式归档保存。', 'Records raw EEG and 8-band power features into an encrypted local ZIP archive.') }}
      </text>
      <button :class="['btn', isLocalRec ? 'btn-danger' : 'btn-primary']" @tap="$emit('toggleLocal')">
        {{ isLocalRec ? t('⏹ 停止本地录制并归档', '⏹ Stop & Save Archive') : t('⏺ 开始本地录制', '⏺ Start Local Recording') }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useI18n } from '../utils/i18n';

defineProps<{
  isLocalRec: boolean;
  isConnected?: boolean;
  deviceName?: string;
}>();

defineEmits<{
  toggleLocal: [];
}>();

const { t } = useI18n();
</script>

<style scoped>
.wrap { padding: 14px; }
.banner { background: #0f172a; border-radius: 12px; padding: 14px; margin-bottom: 12px; }
.row-between { display: flex; justify-content: space-between; align-items: center; }
.banner-title { color: #ffffff; font-size: 16px; font-weight: 700; }
.badge { padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
.badge-green { background: #dcfce7; color: #166534; }
.badge-gray { background: #e2e8f0; color: #475569; }
.card { background: #ffffff; border-radius: 12px; padding: 16px; border: 1px solid #e2e8f0; }
.title { display: block; font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
.desc { display: block; font-size: 12px; color: #64748b; line-height: 18px; margin-bottom: 14px; }
.btn { border-radius: 8px; padding: 10px 14px; font-size: 13px; font-weight: 700; color: #ffffff; border: none; }
.btn-primary { background: #2563eb; }
.btn-danger { background: #dc2626; }
</style>
