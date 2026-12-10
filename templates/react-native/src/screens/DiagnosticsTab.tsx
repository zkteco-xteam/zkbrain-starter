import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SelfCheckReportDto } from '@zkteco/react-native-zkbrain-sdk';
import { useI18n } from '../utils/i18n';

interface Props {
  selfCheck: SelfCheckReportDto | null;
  logs: string[];
  onRunSelfCheck: () => void;
  onExportZip: () => void;
}

export function DiagnosticsTab({ selfCheck, logs, onRunSelfCheck, onExportZip }: Props) {
  const { t } = useI18n();

  return (
    <ScrollView style={s.page}>
      <View style={s.row}>
        <TouchableOpacity style={s.btn} onPress={onRunSelfCheck}>
          <Text style={s.btnTxt}>{t('运行 SDK 自检', 'Run SDK Self-Check')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnSec} onPress={onExportZip}>
          <Text style={s.btnTxt}>{t('导出诊断 ZIP', 'Export ZIP Diagnostics')}</Text>
        </TouchableOpacity>
      </View>

      {selfCheck && (
        <View style={s.card}>
          <Text style={s.title}>
            {t('自检结果', 'Self-Check')} ({selfCheck.allPassed ? t('通过', 'PASS') : t('告警', 'WARN')})
          </Text>
          {(selfCheck.checks ?? []).map((c, idx) => (
            <Text key={idx} style={[s.item, { color: c.passed ? '#4ade80' : '#f87171' }]}>
              {c.passed ? '[OK]' : '[ERR]'} {c.name}: {c.detail}
            </Text>
          ))}
        </View>
      )}

      <View style={s.term}>
        <Text style={s.mono}>{logs.join('\n')}</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  btn: { backgroundColor: '#0284c7', paddingVertical: 9, paddingHorizontal: 12, borderRadius: 8 },
  btnSec: { backgroundColor: '#334155', paddingVertical: 9, paddingHorizontal: 12, borderRadius: 8 },
  btnTxt: { color: '#fff', fontWeight: '600', fontSize: 12 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 12, marginBottom: 12 },
  title: { color: '#f8fafc', fontSize: 14, fontWeight: '700', marginBottom: 6 },
  item: { fontSize: 12, marginVertical: 2 },
  term: { backgroundColor: '#090f1d', borderRadius: 10, padding: 10 },
  mono: { color: '#4ade80', fontFamily: 'monospace', fontSize: 11 },
});
