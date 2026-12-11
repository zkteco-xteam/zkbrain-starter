import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, LayoutChangeEvent } from 'react-native';
import { MultiBrainEegDto } from '@zkteco/react-native-zkbrain-sdk';
import { ChartMetricKey, MetricHistoryMap } from '../hooks/useZKBrain';
import { useI18n } from '../utils/i18n';

interface Props {
  rawSamples: number[];
  brain: MultiBrainEegDto;
  mems: { gx: number; gy: number; gz: number; q0: number; q1: number; q2: number; q3: number };
  enabledChartMetrics: ChartMetricKey[];
  metricHistory: MetricHistoryMap;
}

interface MetricSpec {
  key: Exclude<ChartMetricKey, 'Raw EEG'>;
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

function getMetricValue(brain: MultiBrainEegDto, key: Exclude<ChartMetricKey, 'Raw EEG'>): number {
  switch (key) {
    case 'Signal Quality':
      return brain.signal;
    case 'Attention':
      return brain.attentionLevel;
    case 'Meditation':
      return brain.meditationDepth;
    case 'Delta':
      return brain.delta;
    case 'Theta':
      return brain.theta;
    case 'Low Alpha':
      return brain.lowAlpha;
    case 'High Alpha':
      return brain.highAlpha;
    case 'Low Beta':
      return brain.lowBeta;
    case 'High Beta':
      return brain.highBeta;
    case 'Low Gamma':
      return brain.lowGamma;
    case 'Middle Gamma':
      return brain.middleGamma;
  }
}

function ViewPolylineChart({
  data,
  color,
  fixedMax,
  height = 84,
}: {
  data: number[];
  color: string;
  fixedMax?: number;
  height?: number;
}) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const safeMax = fixedMax ?? Math.max(1000, ...data);
  const pad = 8;
  const usableH = Math.max(10, height - pad * 2);

  const points = data.map((val, i) => {
    const x = data.length <= 1 ? width / 2 : (i / (data.length - 1)) * Math.max(1, width - pad * 2) + pad;
    const norm = Math.max(0, Math.min(1, val / (safeMax || 1)));
    const y = pad + (1 - norm) * usableH;
    return { x, y };
  });

  return (
    <View style={[s.chartBox, { height }]} onLayout={onLayout}>
      <View style={[s.gridLine, { top: height * 0.25 }]} />
      <View style={[s.gridLine, { top: height * 0.5 }]} />
      <View style={[s.gridLine, { top: height * 0.75 }]} />
      {width > 0 && points.length === 1 && (
        <View
          style={[
            s.dot,
            { backgroundColor: color, left: points[0].x - 3, top: points[0].y - 3 },
          ]}
        />
      )}
      {width > 0 &&
        points.length >= 2 &&
        points.slice(0, -1).map((p1, idx) => {
          const p2 = points[idx + 1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx);
          const cx = (p1.x + p2.x) / 2;
          const cy = (p1.y + p2.y) / 2;
          return (
            <View
              key={idx}
              style={{
                position: 'absolute',
                left: cx - len / 2,
                top: cy - 1,
                width: Math.max(1, len),
                height: 2,
                backgroundColor: color,
                borderRadius: 1,
                transform: [{ rotate: `${angle}rad` }],
              }}
            />
          );
        })}
    </View>
  );
}

export function WaveformTab({ rawSamples, brain, mems, enabledChartMetrics, metricHistory }: Props) {
  const [gain, setGain] = useState(1.0);
  const { t } = useI18n();

  const showRaw = enabledChartMetrics.includes('Raw EEG');
  const enabledSpecs = METRIC_SPECS.filter((m) => enabledChartMetrics.includes(m.key));
  const bandSpecs = enabledSpecs.filter((m) => m.fixedMax === undefined);
  const maxBand = Math.max(1000, ...bandSpecs.map((b) => getMetricValue(brain, b.key)));

  return (
    <ScrollView style={s.page}>
      {enabledChartMetrics.length === 0 && (
        <View style={s.emptyCard}>
          <Text style={s.emptyTitle}>{t('未选择任何图表指标', 'No Chart Metrics Selected')}</Text>
          <Text style={s.emptySub}>
            {t(
              '请在「设备」页的「图表显示设置」中开启至少一项指标。',
              'Enable at least one metric under "Chart Display Settings" in the Device tab.',
            )}
          </Text>
        </View>
      )}

      {showRaw && (
        <>
          <View style={s.header}>
            <Text style={s.title}>{t('Raw EEG 实时波形', 'Raw EEG Real-Time Waveform')}</Text>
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
        </>
      )}

      {enabledSpecs.map((spec) => {
        const val = getMetricValue(brain, spec.key);
        const series = metricHistory[spec.key] ?? [];
        return (
          <View key={spec.key} style={s.card}>
            <View style={s.cardHead}>
              <View style={s.cardTitleRow}>
                <View style={[s.legendDot, { backgroundColor: spec.color }]} />
                <Text style={s.cardTitle}>{t(spec.zh, spec.en)}</Text>
              </View>
              <Text style={[s.valBadge, { color: spec.color }]}>{val}</Text>
            </View>
            <ViewPolylineChart data={series} color={spec.color} fixedMax={spec.fixedMax} />
            <Text style={s.ptsTxt}>
              {series.length} / 60 {t('点', 'pts')}
            </Text>
          </View>
        );
      })}

      {bandSpecs.length > 0 && (
        <>
          <Text style={s.title}>{t('已启用频段能量谱', 'Enabled Band Spectrum')}</Text>
          <View style={s.card}>
            {bandSpecs.map((spec) => {
              const val = getMetricValue(brain, spec.key);
              return (
                <View key={spec.key} style={s.bandRow}>
                  <Text style={s.bandName}>{t(spec.zh, spec.en)}</Text>
                  <View style={s.track}>
                    <View
                      style={[
                        s.fill,
                        { width: `${Math.min(100, (val / maxBand) * 100)}%`, backgroundColor: spec.color },
                      ]}
                    />
                  </View>
                  <Text style={s.bandVal}>{val}</Text>
                </View>
              );
            })}
          </View>
        </>
      )}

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
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  cardTitle: { color: '#f8fafc', fontSize: 13, fontWeight: '700' },
  valBadge: { fontSize: 13, fontWeight: '700', fontFamily: 'monospace' },
  chartBox: { backgroundColor: '#090f1d', borderRadius: 8, overflow: 'hidden', position: 'relative' },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.08)' },
  dot: { position: 'absolute', width: 6, height: 6, borderRadius: 3 },
  ptsTxt: { color: '#64748b', fontSize: 10, marginTop: 4 },
  emptyCard: { backgroundColor: '#1e293b', borderRadius: 12, padding: 24, marginBottom: 12, alignItems: 'center' },
  emptyTitle: { color: '#f8fafc', fontSize: 15, fontWeight: '700', marginBottom: 6 },
  emptySub: { color: '#94a3b8', fontSize: 12, textAlign: 'center' },
  bandRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  bandName: { width: 80, color: '#cbd5e1', fontSize: 11 },
  track: { flex: 1, height: 8, backgroundColor: '#0f172a', borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  bandVal: { width: 58, textAlign: 'right', color: '#94a3b8', fontSize: 11 },
  mono: { color: '#a5f3fc', fontSize: 11, fontFamily: 'monospace' },
});
