import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

class RecordTab extends StatelessWidget {
  const RecordTab({super.key});

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZkbrainBleService>();
    final isConnected = ble.connState == 'READY' || ble.connState == 'CONNECTED';
    final devName = ble.connectedDevice?.name ?? '';

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                AppI18n.t('📁 本地脑电录制归档', '📁 Local EEG Recording'),
                style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: isConnected ? const Color(0xFFDCFCE7) : const Color(0xFFE2E8F0),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  isConnected
                      ? AppI18n.t('已连接: $devName', 'Connected: $devName')
                      : AppI18n.t('未连接设备', 'Disconnected'),
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: isConnected ? const Color(0xFF166534) : const Color(0xFF475569),
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  AppI18n.t('本地三表归档 (ZKBrainRecordManager)', 'Local Recording (ZKBrainRecordManager)'),
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                Text(
                  AppI18n.t(
                    '采集当前设备原始脑电波形与 8 频段指标，按本地加密 ZIP 格式归档保存。',
                    'Records raw EEG and 8-band power features into an encrypted local ZIP archive.',
                  ),
                  style: const TextStyle(fontSize: 12, color: Color(0xFF64748B)),
                ),
                const SizedBox(height: 14),
                FilledButton(
                  style: FilledButton.styleFrom(
                    backgroundColor: ble.isLocalRecording ? const Color(0xFFDC2626) : const Color(0xFF2563EB),
                  ),
                  onPressed: () => ble.toggleLocalRecord(),
                  child: Text(
                    ble.isLocalRecording
                        ? AppI18n.t('⏹ 停止本地录制并归档', '⏹ Stop & Save Archive')
                        : AppI18n.t('⏺ 开始本地录制', '⏺ Start Local Recording'),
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
