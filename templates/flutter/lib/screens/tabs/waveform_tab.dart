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
      ('Delta', w.delta.toDouble(), Colors.indigoAccent),
      ('Theta', w.theta.toDouble(), Colors.purpleAccent),
      ('L-Alpha', w.lowAlpha.toDouble(), Colors.cyanAccent),
      ('H-Alpha', w.highAlpha.toDouble(), Colors.tealAccent),
      ('L-Beta', w.lowBeta.toDouble(), Colors.greenAccent),
      ('H-Beta', w.highBeta.toDouble(), Colors.amberAccent),
      ('L-Gamma', w.lowGamma.toDouble(), Colors.orangeAccent),
      ('M-Gamma', w.middleGamma.toDouble(), Colors.redAccent),
    ];
    final maxBand = bands.map((b) => b.$2).fold<double>(1000, (a, b) => a > b ? a : b);

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Row(
          children: [
            Text(
              AppI18n.t('实时脑电原始波形', 'Real-Time EEG Raw Waveform'),
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            const Spacer(),
            IconButton(
              tooltip: AppI18n.t('缩小增益', 'Zoom Out'),
              icon: const Icon(Icons.zoom_out),
              onPressed: () => setState(() => _gain = (_gain * 0.7).clamp(0.2, 5.0)),
            ),
            Text('${_gain.toStringAsFixed(1)}x'),
            IconButton(
              tooltip: AppI18n.t('放大增益', 'Zoom In'),
              icon: const Icon(Icons.zoom_in),
              onPressed: () => setState(() => _gain = (_gain * 1.4).clamp(0.2, 5.0)),
            ),
          ],
        ),
        Container(
          height: 190,
          decoration: BoxDecoration(color: const Color(0xFF090F1D), borderRadius: BorderRadius.circular(12)),
          child: CustomPaint(
            painter: _WavePainter(ble.rawWaveBuffer, _gain),
            size: Size.infinite,
          ),
        ),
        const SizedBox(height: 14),
        Text(
          AppI18n.t('8 频段脑波能量谱', '8-Band Spectrum Power'),
          style: const TextStyle(fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 8),
        ...bands.map((b) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 3),
              child: Row(
                children: [
                  SizedBox(width: 64, child: Text(b.$1, style: const TextStyle(fontSize: 12))),
                  Expanded(
                    child: LinearProgressIndicator(
                      value: (b.$2 / maxBand).clamp(0.0, 1.0),
                      color: b.$3,
                      backgroundColor: Colors.white12,
                      minHeight: 8,
                    ),
                  ),
                  const SizedBox(width: 8),
                  SizedBox(width: 62, child: Text(b.$2.toInt().toString(), textAlign: TextAlign.right, style: const TextStyle(fontSize: 11))),
                ],
              ),
            )),
        const SizedBox(height: 12),
        Card(
          color: const Color(0xFF1E293B),
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Text(
              '${AppI18n.t('MEMS 欧拉角', 'MEMS Euler')}: X=${pose.gx.toStringAsFixed(1)}  Y=${pose.gy.toStringAsFixed(1)}  Z=${pose.gz.toStringAsFixed(1)}\n'
              '${AppI18n.t('四元数', 'Quaternion')}: [${pose.q0.toStringAsFixed(3)}, ${pose.q1.toStringAsFixed(3)}, ${pose.q2.toStringAsFixed(3)}, ${pose.q3.toStringAsFixed(3)}]',
              style: const TextStyle(fontSize: 12, fontFamily: 'monospace'),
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
    final gridPaint = Paint()..color = Colors.white12..strokeWidth = 1;
    canvas.drawLine(Offset(0, mid), Offset(size.width, mid), gridPaint);
    if (samples.length < 2) return;

    final paint = Paint()
      ..color = Colors.cyanAccent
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
