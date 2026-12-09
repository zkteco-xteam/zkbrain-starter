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
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(Icons.system_update, size: 18, color: Color(0xFF007AFF)),
                    const SizedBox(width: 6),
                    Text(
                      AppI18n.t('固件 OTA 升级 (Nordic DFU / JL OTA)', 'Firmware OTA (Nordic DFU / JL OTA)'),
                      style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _fwPathCtrl,
                  decoration: InputDecoration(
                    isDense: true,
                    border: const OutlineInputBorder(),
                    labelText: AppI18n.t('固件文件路径 (.zip / .ufw)', 'Firmware File Path (.zip / .ufw)'),
                  ),
                ),
                const SizedBox(height: 10),
                ClipRRect(
                  borderRadius: BorderRadius.circular(4),
                  child: LinearProgressIndicator(
                    value: ble.otaProgress.percent / 100.0,
                    minHeight: 8,
                    backgroundColor: const Color(0xFFE5E7EB),
                    color: const Color(0xFF007AFF),
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  '${AppI18n.t('状态', 'Status')}: ${ble.otaProgress.state} (${ble.otaProgress.percent}%) ${ble.otaProgress.message}',
                  style: const TextStyle(fontSize: 12, color: Color(0xFF4B5563)),
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    OutlinedButton(onPressed: ble.startDfuScan, child: Text(AppI18n.t('扫描 DFU', 'Scan DFU'))),
                    FilledButton(
                      onPressed: targetAddr.isEmpty ? null : () => ble.startOta(targetAddr, _fwPathCtrl.text.trim(), sn: ble.connectedDevice?.sn),
                      style: FilledButton.styleFrom(backgroundColor: const Color(0xFF007AFF)),
                      child: Text(AppI18n.t('开始 OTA', 'Start OTA')),
                    ),
                    TextButton(
                      onPressed: ble.abortOta,
                      style: TextButton.styleFrom(foregroundColor: const Color(0xFFDC2626)),
                      child: Text(AppI18n.t('中止', 'Abort')),
                    ),
                  ],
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
                Row(
                  children: [
                    const Icon(Icons.repeat, size: 18, color: Color(0xFF7C3AED)),
                    const SizedBox(width: 6),
                    Text(
                      AppI18n.t('N 轮扫描-连接-断开稳定性压测', 'N-Round Scan-Connect-Disconnect Stress'),
                      style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  '${AppI18n.t('轮次', 'Round')} ${ble.stressCurrentRound}/${ble.stressTotalRounds}  |  '
                  '${AppI18n.t('通过', 'PASS')}=${ble.stressPassCount}  '
                  '${AppI18n.t('失败', 'FAIL')}=${ble.stressFailCount}',
                  style: const TextStyle(fontSize: 13, color: Color(0xFF374151)),
                ),
                const SizedBox(height: 10),
                FilledButton(
                  onPressed: targetAddr.isEmpty
                      ? null
                      : () => ble.isCycleStressRunning ? ble.stopCycleStress() : ble.startCycleStress(targetAddr, rounds: 5),
                  style: FilledButton.styleFrom(
                    backgroundColor: ble.isCycleStressRunning ? const Color(0xFFDC2626) : const Color(0xFF007AFF),
                  ),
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
