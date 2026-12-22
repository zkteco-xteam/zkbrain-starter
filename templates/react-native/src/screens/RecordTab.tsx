import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useI18n } from '../utils/i18n';

interface Props {
  isLocalRec: boolean;
  isConnected?: boolean;
  deviceName?: string;
  onToggleLocal: () => void;
}

export const RecordTab: React.FC<Props> = ({
  isLocalRec,
  isConnected,
  deviceName,
  onToggleLocal,
}) => {
  const { t } = useI18n();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>{t('📁 本地脑电录制归档', '📁 Local EEG Recording')}</Text>
        <Text style={[styles.badge, isConnected ? styles.badgeGreen : styles.badgeGray]}>
          {isConnected ? `${t('已连接', 'Connected')}: ${deviceName || 'ZKBrain'}` : t('未连接设备', 'Disconnected')}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t('本地三表归档 (ZKBrainRecordManager)', 'Local Recording (ZKBrainRecordManager)')}</Text>
        <Text style={styles.desc}>
          {t(
            '采集当前设备原始脑电波形与 8 频段指标，按本地加密 ZIP 格式归档保存。',
            'Records raw EEG and 8-band power features into an encrypted local ZIP archive.'
          )}
        </Text>
        <TouchableOpacity
          style={[styles.btn, isLocalRec ? styles.btnDanger : styles.btnPrimary]}
          onPress={onToggleLocal}
        >
          <Text style={styles.btnText}>
            {isLocalRec ? t('⏹ 停止本地录制并归档', '⏹ Stop & Save Archive') : t('⏺ 开始本地录制', '⏺ Start Local Recording')}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 14 },
  banner: { backgroundColor: '#0F172A', borderRadius: 12, padding: 14, marginBottom: 12 },
  bannerTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', marginBottom: 6 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, fontSize: 11, fontWeight: '600' },
  badgeGreen: { backgroundColor: '#DCFCE7', color: '#166534' },
  badgeGray: { backgroundColor: '#E2E8F0', color: '#475569' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 8 },
  desc: { fontSize: 12, color: '#64748B', lineHeight: 18, marginBottom: 14 },
  btn: { borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  btnPrimary: { backgroundColor: '#2563EB' },
  btnDanger: { backgroundColor: '#DC2626' },
  btnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
});
