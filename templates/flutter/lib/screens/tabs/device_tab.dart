import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

class DeviceTab extends StatefulWidget {
  const DeviceTab({super.key});

  @override
  State<DeviceTab> createState() => _DeviceTabState();
}

class _DeviceTabState extends State<DeviceTab> {
  final _cmdCtrl = TextEditingController(text: 'eeg_data_on:1,eeg_data_rate:2,mems_on:1');

  @override
  void dispose() {
    _cmdCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final d = ble.currentBrainData;

    final metrics = [
      (AppI18n.t('专注度', 'Attention'), '${d.attention}', Colors.cyanAccent),
      (AppI18n.t('冥想度', 'Meditation'), '${d.meditation}', Colors.tealAccent),
      (AppI18n.t('信号质量', 'Signal'), '${d.signalQuality}', d.signalQuality == 0 ? Colors.greenAccent : Colors.orangeAccent),
      (AppI18n.t('采样率 (Hz)', 'Rate (Hz)'), '${ble.sampleRate}', Colors.lightBlueAccent),
      (AppI18n.t('电量', 'Battery'), '${d.batteryCapacity}%', Colors.amberAccent),
      (AppI18n.t('心率 (bpm)', 'HR (bpm)'), '${d.heartRateBpm}', Colors.pinkAccent),
      ('Delta', '${d.waves.delta}', Colors.indigoAccent),
      ('Theta', '${d.waves.theta}', Colors.purpleAccent),
      ('LowAlpha', '${d.waves.lowAlpha}', Colors.greenAccent),
      ('HighAlpha', '${d.waves.highAlpha}', Colors.lightGreenAccent),
      ('LowBeta', '${d.waves.lowBeta}', Colors.orangeAccent),
      ('HighBeta', '${d.waves.highBeta}', Colors.deepOrangeAccent),
    ];

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Card(
          color: const Color(0xFF1E293B),
          child: ListTile(
            title: Text(
              ble.connectedDevice?.name ?? AppI18n.t('未连接设备', 'No Device Connected'),
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            subtitle: Text(
              '${ble.connStateLabel} • ${AppI18n.t('心流', 'Flow')}: ${d.flowState} • SN: ${ble.connectedDevice?.sn ?? '--'}',
            ),
            trailing: FilledButton(
              onPressed: () => ble.isScanning ? ble.stopScan() : ble.startScan(),
              child: Text(ble.isScanning ? AppI18n.t('停止', 'Stop') : AppI18n.t('扫描', 'Scan')),
            ),
          ),
        ),
        if (ble.scanResults.isNotEmpty) ...[
          const SizedBox(height: 8),
          Text(
            AppI18n.t('已发现设备', 'Discovered Devices'),
            style: const TextStyle(fontSize: 13, color: Colors.white70),
          ),
          ...ble.scanResults.take(6).map((dev) => Card(
                color: const Color(0xFF1E293B),
                child: ListTile(
                  dense: true,
                  title: Text('${dev.name} (${dev.rssi} dBm)'),
                  subtitle: Text('${dev.address}  SN:${dev.sn}'),
                  trailing: OutlinedButton(
                    onPressed: () => ble.connect(dev.address),
                    child: Text(AppI18n.t('连接', 'Connect')),
                  ),
                ),
              )),
        ],
        const SizedBox(height: 10),
        GridView.count(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          crossAxisCount: 3,
          childAspectRatio: 1.75,
          crossAxisSpacing: 8,
          mainAxisSpacing: 8,
          children: metrics
              .map((m) => Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(color: const Color(0xFF1E293B), borderRadius: BorderRadius.circular(10)),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(m.$1, style: const TextStyle(fontSize: 11, color: Colors.white60)),
                        const SizedBox(height: 2),
                        Text(m.$2, style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: m.$3)),
                      ],
                    ),
                  ))
              .toList(),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: _cmdCtrl,
                decoration: InputDecoration(
                  isDense: true,
                  border: const OutlineInputBorder(),
                  labelText: AppI18n.t('配置 / ASCII 指令', 'Config / ASCII Command'),
                ),
              ),
            ),
            const SizedBox(width: 8),
            FilledButton(
              onPressed: () => ble.sendAscii(_cmdCtrl.text.trim()),
              child: Text(AppI18n.t('发送', 'Send')),
            ),
          ],
        ),
      ],
    );
  }
}
