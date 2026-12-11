import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

class _MetricSpec {
  final String key;
  final String zhLabel;
  final String enLabel;
  final Color color;
  final double? fixedMax;

  const _MetricSpec({
    required this.key,
    required this.zhLabel,
    required this.enLabel,
    required this.color,
    this.fixedMax,
  });
}

class WaveformTab extends StatefulWidget {
  const WaveformTab({super.key});

  @override
  State<WaveformTab> createState() => _WaveformTabState();
}

class _WaveformTabState extends State<WaveformTab> {
  double _gain = 1.0;

  static const List<_MetricSpec> _metricSpecs = [
    _MetricSpec(key: 'Signal', zhLabel: '信号质量', enLabel: 'Signal Quality', color: Color(0xFF0EA5E9), fixedMax: 200),
    _MetricSpec(key: 'Attention', zhLabel: '专注度', enLabel: 'Attention', color: Color(0xFFEC4899), fixedMax: 100),
    _MetricSpec(key: 'Meditation', zhLabel: '放松度', enLabel: 'Meditation', color: Color(0xFF10B981), fixedMax: 100),
    _MetricSpec(key: 'Delta', zhLabel: 'Delta', enLabel: 'Delta', color: Color(0xFF4F46E5)),
    _MetricSpec(key: 'Theta', zhLabel: 'Theta', enLabel: 'Theta', color: Color(0xFF9333EA)),
    _MetricSpec(key: 'LowAlpha', zhLabel: 'Low Alpha', enLabel: 'Low Alpha', color: Color(0xFF0891B2)),
    _MetricSpec(key: 'HighAlpha', zhLabel: 'High Alpha', enLabel: 'High Alpha', color: Color(0xFF0D9488)),
    _MetricSpec(key: 'LowBeta', zhLabel: 'Low Beta', enLabel: 'Low Beta', color: Color(0xFF16A34A)),
    _MetricSpec(key: 'HighBeta', zhLabel: 'High Beta', enLabel: 'High Beta', color: Color(0xFFD97706)),
    _MetricSpec(key: 'LowGamma', zhLabel: 'Low Gamma', enLabel: 'Low Gamma', color: Color(0xFFEA580C)),
    _MetricSpec(key: 'MidGamma', zhLabel: 'Middle Gamma', enLabel: 'Middle Gamma', color: Color(0xFFDC2626)),
  ];

  double _currentValueFor(ZKBrainBleService ble, String key) {
    final d = ble.currentBrainData;
    final w = d.waves;
    switch (key) {
      case 'Signal':
        return d.signalQuality.toDouble();
      case 'Attention':
        return d.attention.toDouble();
      case 'Meditation':
        return d.meditation.toDouble();
      case 'Delta':
        return w.delta.toDouble();
      case 'Theta':
        return w.theta.toDouble();
      case 'LowAlpha':
        return w.lowAlpha.toDouble();
      case 'HighAlpha':
        return w.highAlpha.toDouble();
      case 'LowBeta':
        return w.lowBeta.toDouble();
      case 'HighBeta':
        return w.highBeta.toDouble();
      case 'LowGamma':
        return w.lowGamma.toDouble();
      case 'MidGamma':
        return w.middleGamma.toDouble();
      default:
        return 0;
    }
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final enabled = ble.enabledChartMetrics;
    final pose = ble.memsPose;

    final enabledSpecs = _metricSpecs.where((s) => enabled.contains(s.key)).toList();
    final showRaw = enabled.contains('Raw EEG');
    final bandSpecs = enabledSpecs.where((s) => s.fixedMax == null).toList();
    final maxBand = bandSpecs
        .map((s) => _currentValueFor(ble, s.key))
        .fold<double>(1000, (a, b) => a > b ? a : b);

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        if (enabled.isEmpty)
          Card(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 32),
              child: Column(
                children: [
                  const Icon(Icons.show_chart, size: 40, color: Color(0xFF9CA3AF)),
                  const SizedBox(height: 10),
                  Text(
                    AppI18n.t('未选择任何图表指标', 'No Chart Metrics Selected'),
                    style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 15, color: Color(0xFF111827)),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    AppI18n.t(
                      '请在“设备”页的「图表展示筛选」中开启至少一项指标以查看实时曲线。',
                      'Enable at least one metric under "Chart Display Filter" in the Device tab to view live charts.',
                    ),
                    textAlign: TextAlign.center,
                    style: const TextStyle(fontSize: 12, color: Color(0xFF6B7280), height: 1.4),
                  ),
                ],
              ),
            ),
          ),

        if (showRaw) ...[
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          AppI18n.t(
                            'Raw EEG 实时波形 (CH:${ble.activeChannel})',
                            'Raw EEG Real-Time Waveform (CH:${ble.activeChannel})',
                          ),
                          style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                        ),
                      ),
                      IconButton(
                        tooltip: AppI18n.t('缩小增益', 'Zoom Out'),
                        icon: const Icon(Icons.zoom_out, size: 20),
                        onPressed: () => setState(() => _gain = (_gain * 0.7).clamp(0.2, 5.0)),
                      ),
                      Text('${_gain.toStringAsFixed(1)}x', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                      IconButton(
                        tooltip: AppI18n.t('放大增益', 'Zoom In'),
                        icon: const Icon(Icons.zoom_in, size: 20),
                        onPressed: () => setState(() => _gain = (_gain * 1.4).clamp(0.2, 5.0)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Container(
                    height: 180,
                    decoration: BoxDecoration(
                      color: const Color(0xFF0F172A),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: CustomPaint(
                      painter: _WavePainter(ble.rawWaveBuffer, _gain),
                      size: Size.infinite,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    '${AppI18n.t('最新采样值', 'Latest Sample')}: ${ble.latestRawValue}  •  ${ble.sampleRate} Hz',
                    style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280), fontFamily: 'monospace'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 10),
        ],

        for (final spec in enabledSpecs) ...[
          _buildMetricChartCard(
            title: AppI18n.t(spec.zhLabel, spec.enLabel),
            currentValue: _currentValueFor(ble, spec.key),
            samples: ble.metricHistoryBuffers[spec.key] ?? const [],
            color: spec.color,
            fixedMax: spec.fixedMax,
          ),
          const SizedBox(height: 10),
        ],

        if (bandSpecs.isNotEmpty) ...[
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    AppI18n.t('已启用频段能量谱', 'Enabled Band Spectrum Power'),
                    style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                  ),
                  const SizedBox(height: 10),
                  ...bandSpecs.map((b) {
                    final val = _currentValueFor(ble, b.key);
                    return Padding(
                      padding: const EdgeInsets.symmetric(vertical: 4),
                      child: Row(
                        children: [
                          SizedBox(
                            width: 88,
                            child: Text(
                              AppI18n.t(b.zhLabel, b.enLabel),
                              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Color(0xFF374151)),
                            ),
                          ),
                          Expanded(
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(4),
                              child: LinearProgressIndicator(
                                value: (val / maxBand).clamp(0.0, 1.0),
                                color: b.color,
                                backgroundColor: const Color(0xFFE5E7EB),
                                minHeight: 9,
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          SizedBox(
                            width: 68,
                            child: Text(
                              val.toInt().toString(),
                              textAlign: TextAlign.right,
                              style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF111827)),
                            ),
                          ),
                        ],
                      ),
                    );
                  }),
                ],
              ),
            ),
          ),
          const SizedBox(height: 10),
        ],

        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Text(
              '${AppI18n.t('MEMS 欧拉角', 'MEMS Euler')}: X=${pose.gx.toStringAsFixed(2)}  Y=${pose.gy.toStringAsFixed(2)}  Z=${pose.gz.toStringAsFixed(2)}\n'
              '${AppI18n.t('四元数', 'Quaternion')}: [${pose.q0.toStringAsFixed(3)}, ${pose.q1.toStringAsFixed(3)}, ${pose.q2.toStringAsFixed(3)}, ${pose.q3.toStringAsFixed(3)}]',
              style: const TextStyle(fontSize: 12, fontFamily: 'monospace', color: Color(0xFF1E293B), height: 1.5),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildMetricChartCard({
    required String title,
    required double currentValue,
    required List<double> samples,
    required Color color,
    double? fixedMax,
  }) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 10,
                  height: 10,
                  decoration: BoxDecoration(color: color, shape: BoxShape.circle),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    title,
                    style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5, color: Color(0xFF111827)),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: color.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    '${currentValue.toInt()}',
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, fontFamily: 'monospace', color: color),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Container(
              height: 92,
              decoration: BoxDecoration(
                color: const Color(0xFF0F172A),
                borderRadius: BorderRadius.circular(8),
              ),
              child: CustomPaint(
                painter: _MetricLinePainter(samples: samples, color: color, fixedMax: fixedMax),
                size: Size.infinite,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              '${samples.length} / ${ZKBrainBleService.maxHistoryPoints} ${AppI18n.t('点', 'pts')}',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF6B7280)),
            ),
          ],
        ),
      ),
    );
  }
}

class _WavePainter extends CustomPainter {
  final List<double> samples;
  final double gain;
  _WavePainter(this.samples, this.gain);

  @override
  void paint(Canvas canvas, Size size) {
    final mid = size.height / 2;
    final gridPaint = Paint()
      ..color = Colors.white12
      ..strokeWidth = 1;
    canvas.drawLine(Offset(0, mid), Offset(size.width, mid), gridPaint);
    canvas.drawLine(Offset(0, size.height * 0.25), Offset(size.width, size.height * 0.25), gridPaint);
    canvas.drawLine(Offset(0, size.height * 0.75), Offset(size.width, size.height * 0.75), gridPaint);
    if (samples.length < 2) return;

    final paint = Paint()
      ..color = const Color(0xFF38BDF8)
      ..strokeWidth = 1.6
      ..style = PaintingStyle.stroke;
    final path = Path();
    final step = size.width / (samples.length - 1);
    for (var i = 0; i < samples.length; i++) {
      final y = (mid - (samples[i] / 2048.0) * (size.height * 0.42) * gain).clamp(4.0, size.height - 4.0);
      if (i == 0) {
        path.moveTo(0, y);
      } else {
        path.lineTo(i * step, y);
      }
    }
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant _WavePainter old) => true;
}

class _MetricLinePainter extends CustomPainter {
  final List<double> samples;
  final Color color;
  final double? fixedMax;

  _MetricLinePainter({
    required this.samples,
    required this.color,
    this.fixedMax,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final gridPaint = Paint()
      ..color = Colors.white12
      ..strokeWidth = 1;
    canvas.drawLine(Offset(0, size.height * 0.25), Offset(size.width, size.height * 0.25), gridPaint);
    canvas.drawLine(Offset(0, size.height * 0.5), Offset(size.width, size.height * 0.5), gridPaint);
    canvas.drawLine(Offset(0, size.height * 0.75), Offset(size.width, size.height * 0.75), gridPaint);

    if (samples.isEmpty) return;

    final maxVal = fixedMax ??
        samples.fold<double>(1000.0, (prev, el) => el > prev ? el : prev);
    final safeMax = maxVal <= 0 ? 1.0 : maxVal;

    final linePaint = Paint()
      ..color = color
      ..strokeWidth = 2.0
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    if (samples.length == 1) {
      final y = (size.height - (samples[0] / safeMax) * (size.height - 12) - 6).clamp(6.0, size.height - 6.0);
      canvas.drawCircle(Offset(size.width / 2, y), 3.0, Paint()..color = color);
      return;
    }

    final path = Path();
    final step = size.width / (samples.length - 1);
    for (var i = 0; i < samples.length; i++) {
      final norm = (samples[i] / safeMax).clamp(0.0, 1.0);
      final y = (size.height - norm * (size.height - 12) - 6).clamp(6.0, size.height - 6.0);
      if (i == 0) {
        path.moveTo(0, y);
      } else {
        path.lineTo(i * step, y);
      }
    }
    canvas.drawPath(path, linePaint);
  }

  @override
  bool shouldRepaint(covariant _MetricLinePainter old) => true;
}
