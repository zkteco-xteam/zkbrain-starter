import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { OtaProgressDto } from '@zkteco/react-native-zkbrain-sdk';
import { useI18n } from '../utils/i18n';

interface Props {
  targetAddr: string;
  ota: OtaProgressDto;
  stress: { running: boolean; round: number; total: number; pass: number; fail: number };
  onStartOta: (addr: string, path: string) => void;
  onAbortOta: () => void;
  onStartStress: (addr: string) => void;
  onStopStress: () => void;
}

export function OtaStressTab(p: Props) {
  const [fwPath, setFwPath] = useState('/sdcard/Download/firmware.zip');
  const { t } = useI18n();

  return (
    <ScrollView style={s.page}>
      <View style={s.card}>
        <Text style={s.title}>{t('固件 OTA 升级 (Nordic DFU / JL OTA)', 'Firmware OTA (Nordic DFU / JL OTA)')}</Text>
        <TextInput
          style={s.input}
          value={fwPath}
          onChangeText={setFwPath}
          placeholder={t('固件文件路径', 'Firmware File Path')}
          placeholderTextColor="#64748b"
        />
        <Text style={s.sub}>
          {t('状态', 'State')}: {p.ota.state} ({p.ota.percent}%) {p.ota.message}
        </Text>
        <View style={s.row}>
          <TouchableOpacity style={s.btn} onPress={() => p.targetAddr && p.onStartOta(p.targetAddr, fwPath)}>
            <Text style={s.btnTxt}>{t('开始 OTA', 'Start OTA')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btnWarn} onPress={p.onAbortOta}>
            <Text style={s.btnTxt}>{t('中止', 'Abort')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.title}>{t('N 轮扫描-连接-断开稳定性压测', 'N-Round Scan-Connect-Disconnect Stress')}</Text>
        <Text style={s.sub}>
          {t('轮次', 'Round')} {p.stress.round}/{p.stress.total} | {t('通过', 'PASS')}={p.stress.pass} {t('失败', 'FAIL')}={p.stress.fail}
        </Text>
        <TouchableOpacity
          style={[s.btn, p.stress.running && s.btnWarn, { marginTop: 10 }]}
          onPress={() => (p.stress.running ? p.onStopStress() : p.onStartStress(p.targetAddr))}
        >
          <Text style={s.btnTxt}>
            {p.stress.running ? t('停止压测', 'Stop Stress') : t('运行 5 轮压测', 'Run 5-Round Stress Test')}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 14, marginBottom: 12 },
  title: { color: '#f8fafc', fontSize: 15, fontWeight: '700', marginBottom: 6 },
  sub: { color: '#94a3b8', fontSize: 12 },
  input: { backgroundColor: '#0f172a', color: '#e2e8f0', padding: 8, borderRadius: 8, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  btn: { backgroundColor: '#0284c7', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8 },
  btnWarn: { backgroundColor: '#dc2626', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8 },
  btnTxt: { color: '#fff', fontWeight: '600', fontSize: 12 },
});
