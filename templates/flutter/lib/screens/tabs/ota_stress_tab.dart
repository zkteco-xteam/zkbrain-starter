import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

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
                Text(
                  AppI18n.t('固件 OTA 升级 (Nordic DFU / JL OTA)', 'Firmware OTA (Nordic DFU / JL OTA)'),
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: _fwPathCtrl,
                  decoration: InputDecoration(
                    isDense: true,
                    border: const OutlineInputBorder(),
                    labelText: AppI18n.t('固件文件路径', 'Firmware File Path'),
                  ),
                ),
                const SizedBox(height: 8),
                LinearProgressIndicator(value: ble.otaProgress.percent / 100.0),
                const SizedBox(height: 4),
                Text(
                  '${AppI18n.t('状态', 'Status')}: ${ble.otaProgress.state} (${ble.otaProgress.percent}%) ${ble.otaProgress.message}',
                  style: const TextStyle(fontSize: 12),
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  children: [
                    OutlinedButton(onPressed: ble.startDfuScan, child: Text(AppI18n.t('扫描 DFU', 'Scan DFU'))),
                    FilledButton(
                      onPressed: targetAddr.isEmpty ? null : () => ble.startOta(targetAddr, _fwPathCtrl.text.trim(), sn: ble.connectedDevice?.sn),
                      child: Text(AppI18n.t('开始 OTA', 'Start OTA')),
                    ),
                    TextButton(onPressed: ble.abortOta, child: Text(AppI18n.t('中止', 'Abort'))),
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
                Text(
                  AppI18n.t('N 轮扫描-连接-断开稳定性压测', 'N-Round Scan-Connect-Disconnect Stress'),
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 6),
                Text(
                  '${AppI18n.t('轮次', 'Round')} ${ble.stressCurrentRound}/${ble.stressTotalRounds}  |  ${AppI18n.t('通过', 'PASS')}=${ble.stressPassCount}  ${AppI18n.t('失败', 'FAIL')}=${ble.stressFailCount}',
                ),
                const SizedBox(height: 10),
                FilledButton(
                  onPressed: targetAddr.isEmpty
                      ? null
                      : () => ble.isCycleStressRunning ? ble.stopCycleStress() : ble.startCycleStress(targetAddr, rounds: 5),
                  child: Text(
                    ble.isCycleStressRunning
                        ? AppI18n.t('停止压测', 'Stop Stress')
                        : AppI18n.t('运行 5 轮压测', 'Run 5-Round Stress Test'),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
