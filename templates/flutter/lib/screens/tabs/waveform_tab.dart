import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

class WaveformTab extends StatefulWidget {
  const WaveformTab({super.key});

  @override
  State<WaveformTab> createState() => _WaveformTabState();
}

class _WaveformTabState extends State<WaveformTab> {
  double _gain = 1.0;

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final w = ble.currentBrainData.waves;
    final pose = ble.memsPose;

    final bands = [
      ('Delta', w.delta.toDouble(), const Color(0xFF4F46E5)),
      ('Theta', w.theta.toDouble(), const Color(0xFF9333EA)),
      ('LowAlpha', w.lowAlpha.toDouble(), const Color(0xFF0891B2)),
      ('HighAlpha', w.highAlpha.toDouble(), const Color(0xFF0D9488)),
      ('LowBeta', w.lowBeta.toDouble(), const Color(0xFF16A34A)),
      ('HighBeta', w.highBeta.toDouble(), const Color(0xFFD97706)),
      ('LowGamma', w.lowGamma.toDouble(), const Color(0xFFEA580C)),
      ('MidGamma', w.middleGamma.toDouble(), const Color(0xFFDC2626)),
    ];
    final maxBand = bands.map((b) => b.$2).fold<double>(1000, (a, b) => a > b ? a : b);

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(
                      AppI18n.t('实时脑电原始波形 (CH:${ble.activeChannel})', 'Real-Time EEG Raw Waveform (CH:${ble.activeChannel})'),
                      style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                    ),
                    const Spacer(),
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
                  height: 200,
                  decoration: BoxDecoration(
                    color: const Color(0xFF0F172A),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: CustomPaint(
                    painter: _WavePainter(ble.rawWaveBuffer, _gain),
                    size: Size.infinite,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  '${AppI18n.t('已启用图表指标', 'Enabled Metrics')}: ${ble.enabledChartMetrics.join(', ')}',
                  style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280)),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  AppI18n.t('8 频段脑波能量谱', '8-Band Spectrum Power'),
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                ),
                const SizedBox(height: 10),
                ...bands.map((b) => Padding(
                      padding: const EdgeInsets.symmetric(vertical: 4),
                      child: Row(
                        children: [
                          SizedBox(
                            width: 72,
                            child: Text(b.$1, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Color(0xFF374151))),
                          ),
                          Expanded(
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(4),
                              child: LinearProgressIndicator(
                                value: (b.$2 / maxBand).clamp(0.0, 1.0),
                                color: b.$3,
                                backgroundColor: const Color(0xFFE5E7EB),
                                minHeight: 9,
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          SizedBox(
                            width: 68,
                            child: Text(
                              b.$2.toInt().toString(),
                              textAlign: TextAlign.right,
                              style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF111827)),
                            ),
                          ),
                        ],
                      ),
                    )),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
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
