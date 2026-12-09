import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

class DiagnosticsTab extends StatelessWidget {
  const DiagnosticsTab({super.key});

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final checks = (ble.selfCheckReport['checks'] as List?) ?? [];

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  AppI18n.t('SDK 自检与黑匣子归档', 'SDK Self-Check & Blackbox Archive'),
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    FilledButton.icon(
                      onPressed: ble.runSelfCheckAndExport,
                      style: FilledButton.styleFrom(backgroundColor: const Color(0xFF007AFF)),
                      icon: const Icon(Icons.verified, size: 18),
                      label: Text(AppI18n.t('运行 SDK 自检', 'Run SDK Self-Check')),
                    ),
                    OutlinedButton.icon(
                      onPressed: ble.exportDiagnosticsZip,
                      icon: const Icon(Icons.archive, size: 18),
                      label: Text(AppI18n.t('导出诊断 ZIP', 'Export ZIP Diagnostics')),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        if (checks.isNotEmpty) ...[
          Card(
            child: Column(
              children: checks.map((item) {
                final m = Map<String, dynamic>.from(item as Map);
                final ok = (m['passed'] as bool?) ?? false;
                return ListTile(
                  dense: true,
                  leading: Icon(ok ? Icons.check_circle : Icons.error, color: ok ? const Color(0xFF16A34A) : const Color(0xFFDC2626)),
                  title: Text('${m['name']}', style: const TextStyle(fontWeight: FontWeight.w600)),
                  subtitle: Text('${m['detail']}'),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 12),
        ],
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  AppI18n.t('运行时终端日志', 'Runtime Terminal Logs'),
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14, color: Color(0xFF111827)),
                ),
                const SizedBox(height: 8),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: const Color(0xFF0F172A),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: SelectableText(
                    ble.terminalLogs.reversed.take(40).join('\n'),
                    style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF4ADE80), height: 1.4),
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
