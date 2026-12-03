import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';

class RecordTab extends StatefulWidget {
  const RecordTab({super.key});

  @override
  State<RecordTab> createState() => _RecordTabState();
}

class _RecordTabState extends State<RecordTab> {
  final _userIdCtrl = TextEditingController(text: 'flutter_user_01');

  @override
  void dispose() {
    _userIdCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();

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
                const Text('System A: RecordManager (Account + REST API)', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 6),
                const Text('Captures Baseline (>=30s) + Task (>=60s), signs & archives 3-table ZIP.', style: TextStyle(fontSize: 12, color: Colors.white70)),
                const SizedBox(height: 10),
                FilledButton.icon(
                  onPressed: ble.toggleLocalRecord,
                  icon: Icon(ble.isLocalRecording ? Icons.stop : Icons.fiber_manual_record),
                  label: Text(ble.isLocalRecording ? 'Finish Local Record' : 'Start Local Record'),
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
                const Text('System B: CloudRecordManager (Direct S3 + Offline Queue)', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                TextField(
                  controller: _userIdCtrl,
                  decoration: const InputDecoration(isDense: true, border: OutlineInputBorder(), labelText: 'User ID'),
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    FilledButton.icon(
                      onPressed: () => ble.toggleCloudRecord(_userIdCtrl.text.trim()),
                      icon: Icon(ble.isCloudRecording ? Icons.cloud_done : Icons.cloud_upload),
                      label: Text(ble.isCloudRecording ? 'Finish & Upload' : 'Start S3 Cloud Record'),
                    ),
                    OutlinedButton(onPressed: ble.refreshPendingCloud, child: Text('Pending (${ble.pendingCloudSessions.length})')),
                    OutlinedButton(onPressed: ble.syncPendingCloud, child: const Text('Retry Sync All')),
                  ],
                ),
                if (ble.activeCloudSessionId.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 8),
                    child: Text('Active Session: ${ble.activeCloudSessionId}', style: const TextStyle(fontSize: 12, color: Colors.cyanAccent)),
                  ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
