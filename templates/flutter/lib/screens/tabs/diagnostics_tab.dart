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
        Wrap(
          spacing: 8,
          children: [
            FilledButton.icon(
              onPressed: ble.runSelfCheckAndExport,
              icon: const Icon(Icons.verified),
              label: Text(AppI18n.t('运行 SDK 自检', 'Run SDK Self-Check')),
            ),
            OutlinedButton.icon(
              onPressed: ble.exportDiagnosticsZip,
              icon: const Icon(Icons.archive),
              label: Text(AppI18n.t('导出诊断 ZIP', 'Export ZIP Diagnostics')),
            ),
          ],
        ),
        const SizedBox(height: 10),
        if (checks.isNotEmpty)
          Card(
            color: const Color(0xFF1E293B),
            child: Column(
              children: checks.map((item) {
                final m = Map<String, dynamic>.from(item as Map);
                final ok = (m['passed'] as bool?) ?? false;
                return ListTile(
                  dense: true,
                  leading: Icon(ok ? Icons.check_circle : Icons.error, color: ok ? Colors.greenAccent : Colors.redAccent),
                  title: Text('${m['name']}'),
                  subtitle: Text('${m['detail']}'),
                );
              }).toList(),
            ),
          ),
        const SizedBox(height: 10),
        Text(
          AppI18n.t('运行时终端日志', 'Runtime Terminal Logs'),
          style: const TextStyle(fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 6),
        Container(
          padding: const EdgeInsets.all(10),
          decoration: BoxDecoration(color: const Color(0xFF090F1D), borderRadius: BorderRadius.circular(10)),
          child: SelectableText(
            ble.terminalLogs.reversed.take(40).join('\n'),
            style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Colors.greenAccent),
          ),
        ),
      ],
    );
  }
}
