import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { MultiBrainEegDto } from '@zkteco/react-native-zkbrain-sdk';
import { useI18n } from '../utils/i18n';

interface Props {
  rawSamples: number[];
  brain: MultiBrainEegDto;
  mems: { gx: number; gy: number; gz: number; q0: number; q1: number; q2: number; q3: number };
}

export function WaveformTab({ rawSamples, brain, mems }: Props) {
  const [gain, setGain] = useState(1.0);
  const { t } = useI18n();
  const bands: Array<[string, number, string]> = [
    ['Delta', brain.delta, '#818cf8'],
    ['Theta', brain.theta, '#c084fc'],
    ['L-Alpha', brain.lowAlpha, '#22d3ee'],
    ['H-Alpha', brain.highAlpha, '#2dd4bf'],
    ['L-Beta', brain.lowBeta, '#4ade80'],
    ['H-Beta', brain.highBeta, '#facc15'],
    ['L-Gamma', brain.lowGamma, '#fb923c'],
    ['M-Gamma', brain.middleGamma, '#f87171'],
  ];
  const maxBand = Math.max(1000, ...bands.map((b) => b[1]));

  return (
    <ScrollView style={s.page}>
      <View style={s.header}>
        <Text style={s.title}>{t('实时脑电原始波形', 'Real-Time EEG Raw Waveform')}</Text>
        <View style={s.zoomRow}>
          <TouchableOpacity style={s.zBtn} onPress={() => setGain((g) => Math.max(0.25, g * 0.7))}>
            <Text style={s.btnTxt}>-</Text>
          </TouchableOpacity>
          <Text style={s.sub}>{gain.toFixed(1)}x</Text>
          <TouchableOpacity style={s.zBtn} onPress={() => setGain((g) => Math.min(4.0, g * 1.4))}>
            <Text style={s.btnTxt}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.scope}>
        {rawSamples.slice(-64).map((val, idx) => {
          const h = Math.min(120, Math.max(4, Math.abs(val / 2048) * 110 * gain));
          return <View key={idx} style={[s.bar, { height: h }]} />;
        })}
      </View>

      <Text style={s.title}>{t('8 频段脑波能量谱', '8-Band Spectrum')}</Text>
      <View style={s.card}>
        {bands.map(([label, val, color]) => (
          <View key={label} style={s.bandRow}>
            <Text style={s.bandName}>{label}</Text>
            <View style={s.track}>
              <View style={[s.fill, { width: `${Math.min(100, (val / maxBand) * 100)}%`, backgroundColor: color }]} />
            </View>
            <Text style={s.bandVal}>{val}</Text>
          </View>
        ))}
      </View>

      <View style={s.card}>
        <Text style={s.mono}>
          {t('MEMS 欧拉角', 'MEMS Euler')}: X={mems.gx.toFixed(1)} Y={mems.gy.toFixed(1)} Z={mems.gz.toFixed(1)}{'\n'}
          {t('四元数', 'Quat')}: [{mems.q0.toFixed(3)}, {mems.q1.toFixed(3)}, {mems.q2.toFixed(3)}, {mems.q3.toFixed(3)}]
        </Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  zoomRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  zBtn: { backgroundColor: '#334155', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  btnTxt: { color: '#fff', fontWeight: '700' },
  title: { color: '#f8fafc', fontSize: 15, fontWeight: '700', marginBottom: 6 },
  sub: { color: '#94a3b8', fontSize: 12 },
  scope: { height: 150, backgroundColor: '#090f1d', borderRadius: 12, padding: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  bar: { width: 3, backgroundColor: '#22d3ee', borderRadius: 2 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 12, marginBottom: 12 },
  bandRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  bandName: { width: 64, color: '#cbd5e1', fontSize: 11 },
  track: { flex: 1, height: 8, backgroundColor: '#0f172a', borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  bandVal: { width: 58, textAlign: 'right', color: '#94a3b8', fontSize: 11 },
  mono: { color: '#a5f3fc', fontSize: 11, fontFamily: 'monospace' },
});
