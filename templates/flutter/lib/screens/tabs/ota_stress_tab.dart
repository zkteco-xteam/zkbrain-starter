import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';

class OtaStressTab extends StatefulWidget {
  const OtaStressTab({super.key});

  @override
  State<OtaStressTab> createState() => _OtaStressTabState();
}

class _OtaStressTabState extends State<OtaStressTab> {
  final _fwPathCtrl = TextEditingController(text: '/sdcard/Download/firmware.zip');

  @override
  void dispose() {
    _fwPathCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final targetAddr = ble.connectedDevice?.address ?? (ble.scanResults.isNotEmpty ? ble.scanResults.first.address : '');

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Card(
          color: const Color(0xFF1E293B),
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Firmware OTA (Nordic DFU / JL OTA)', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                TextField(
                  controller: _fwPathCtrl,
                  decoration: const InputDecoration(isDense: true, border: OutlineInputBorder(), labelText: 'Firmware File Path'),
                ),
                const SizedBox(height: 8),
                LinearProgressIndicator(value: ble.otaProgress.percent / 100.0),
                const SizedBox(height: 4),
                Text('Status: ${ble.otaProgress.state} (${ble.otaProgress.percent}%) ${ble.otaProgress.message}', style: const TextStyle(fontSize: 12)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  children: [
                    OutlinedButton(onPressed: ble.startDfuScan, child: const Text('Scan DFU')),
                    FilledButton(
                      onPressed: targetAddr.isEmpty ? null : () => ble.startOta(targetAddr, _fwPathCtrl.text.trim(), sn: ble.connectedDevice?.sn),
                      child: const Text('Start OTA'),
                    ),
                    TextButton(onPressed: ble.abortOta, child: const Text('Abort')),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 10),
        Card(
          color: const Color(0xFF1E293B),
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('N-Round Scan-Connect-Disconnect Stress', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 6),
                Text('Round ${ble.stressCurrentRound}/${ble.stressTotalRounds}  |  PASS=${ble.stressPassCount}  FAIL=${ble.stressFailCount}'),
                const SizedBox(height: 10),
                FilledButton(
                  onPressed: targetAddr.isEmpty
                      ? null
                      : () => ble.isCycleStressRunning ? ble.stopCycleStress() : ble.startCycleStress(targetAddr, rounds: 5),
                  child: Text(ble.isCycleStressRunning ? 'Stop Stress' : 'Run 5-Round Stress Test'),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
