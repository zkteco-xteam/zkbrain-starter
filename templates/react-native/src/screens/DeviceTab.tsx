import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ZKBrainDeviceDto, MultiBrainEegDto } from '@zkteco/react-native-zkbrain-sdk';
import { CHART_METRICS, ChartMetricKey } from '../hooks/useZKBrain';
import { useI18n } from '../utils/i18n';

interface Props {
  connState: string;
  isScanning: boolean;
  devices: ZKBrainDeviceDto[];
  connectedDevice: ZKBrainDeviceDto | null;
  brain: MultiBrainEegDto;
  sampleRate: number;
  enabledChartMetrics: ChartMetricKey[];
  onToggleChartMetric: (metric: ChartMetricKey) => void;
  onScan: () => void;
  onStopScan: () => void;
  onConnect: (addr: string) => void;
  onDisconnect: () => void;
  onSendCmd: (cmd: string) => void;
}

export function DeviceTab(p: Props) {
  const [cmd, setCmd] = useState('eeg_data_on:1,eeg_data_rate:2,mems_on:1');
  const { t } = useI18n();
  const cells: Array<[string, string | number]> = [
    [t('专注度', 'Attention'), p.brain.attentionLevel],
    [t('冥想度', 'Meditation'), p.brain.meditationDepth],
    [t('信号质量', 'Signal'), p.brain.signal],
    [t('采样率(Hz)', 'Rate(Hz)'), p.sampleRate],
    [t('电量', 'Battery'), `${p.brain.batteryCapacity}%`],
    [t('心率', 'HR'), p.brain.heartRateBPM],
    ['Delta', p.brain.delta],
    ['Theta', p.brain.theta],
    ['LowAlpha', p.brain.lowAlpha],
    ['HighAlpha', p.brain.highAlpha],
    ['LowBeta', p.brain.lowBeta],
    ['HighBeta', p.brain.highBeta],
  ];

  return (
    <ScrollView style={s.page}>
      <View style={s.card}>
        <Text style={s.title}>{p.connectedDevice?.name ?? t('未连接设备', 'No Device Connected')}</Text>
        <Text style={s.sub}>{p.connState} • SN: {p.connectedDevice?.sn || '--'}</Text>
        <View style={s.row}>
          <TouchableOpacity style={s.btn} onPress={p.isScanning ? p.onStopScan : p.onScan}>
            <Text style={s.btnTxt}>{p.isScanning ? t('停止扫描', 'Stop Scan') : t('扫描蓝牙', 'Scan BLE')}</Text>
          </TouchableOpacity>
          {p.connectedDevice && (
            <TouchableOpacity style={[s.btn, s.btnWarn]} onPress={p.onDisconnect}>
              <Text style={s.btnTxt}>{t('断开连接', 'Disconnect')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {p.devices.slice(0, 5).map((d) => (
        <View key={d.address} style={s.devItem}>
          <View>
            <Text style={s.devName}>{d.name} ({d.rssi} dBm)</Text>
            <Text style={s.sub}>{d.address}  SN:{d.sn || '--'}</Text>
          </View>
          <TouchableOpacity style={s.btnSmall} onPress={() => p.onConnect(d.address)}>
            <Text style={s.btnTxt}>{t('连接', 'Connect')}</Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={s.grid}>
        {cells.map(([label, val]) => (
          <View key={String(label)} style={s.cell}>
            <Text style={s.sub}>{label}</Text>
            <Text style={s.val}>{String(val)}</Text>
          </View>
        ))}
      </View>

      <View style={s.card}>
        <Text style={s.sectionTitle}>{t('图表显示设置 (12 项)', 'Chart Display Settings (12 Metrics)')}</Text>
        <View style={s.chipWrap}>
          {CHART_METRICS.map((m) => {
            const active = p.enabledChartMetrics.includes(m);
            return (
              <TouchableOpacity
                key={m}
                style={[s.chip, active && s.chipActive]}
                onPress={() => p.onToggleChartMetric(m)}
              >
                <Text style={[s.chipTxt, active && s.chipTxtActive]}>{m}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={s.card}>
        <TextInput
          style={s.input}
          value={cmd}
          onChangeText={setCmd}
          placeholder={t('输入 ASCII 控制指令', 'Enter ASCII Command')}
          placeholderTextColor="#64748b"
        />
        <TouchableOpacity style={s.btn} onPress={() => p.onSendCmd(cmd)}>
          <Text style={s.btnTxt}>{t('发送 ASCII 指令', 'Send ASCII Command')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 12, marginBottom: 10 },
  title: { color: '#f8fafc', fontSize: 16, fontWeight: '700' },
  sub: { color: '#94a3b8', fontSize: 11, marginTop: 2 },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  btn: { backgroundColor: '#0284c7', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  btnWarn: { backgroundColor: '#dc2626' },
  btnSmall: { backgroundColor: '#0f766e', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  btnTxt: { color: '#fff', fontWeight: '600', fontSize: 12, textAlign: 'center' },
  devItem: { backgroundColor: '#1e293b', borderRadius: 10, padding: 10, marginBottom: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  devName: { color: '#e2e8f0', fontWeight: '600', fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  cell: { width: '31%', backgroundColor: '#1e293b', borderRadius: 10, padding: 10, alignItems: 'center' },
  val: { color: '#38bdf8', fontSize: 16, fontWeight: '700', marginTop: 2 },
  sectionTitle: { color: '#f8fafc', fontSize: 13, fontWeight: '700', marginBottom: 8 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  chipActive: { backgroundColor: '#0369a1', borderColor: '#38bdf8' },
  chipTxt: { color: '#94a3b8', fontSize: 11, fontWeight: '600' },
  chipTxtActive: { color: '#f8fafc' },
  input: { backgroundColor: '#0f172a', color: '#e2e8f0', padding: 8, borderRadius: 8, marginBottom: 8, fontSize: 12 },
});
