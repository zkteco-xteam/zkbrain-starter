import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/zkbrain_ble_service.dart';
import '../utils/app_i18n.dart';
import 'tabs/device_tab.dart';
import 'tabs/waveform_tab.dart';
import 'tabs/record_tab.dart';
import 'tabs/ota_stress_tab.dart';
import 'tabs/diagnostics_tab.dart';

/// 1:1 shared1 Multi-Tab Main Scaffold for Flutter.
class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _tabIndex = 0;

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final isConnected = ble.connectionState == BleConnectionState.connected;

    return ValueListenableBuilder<bool>(
      valueListenable: AppI18n.isZh,
      builder: (context, isZh, _) {
        final tabs = <Widget>[
          DeviceTab(),
          WaveformTab(),
          RecordTab(),
          OtaStressTab(),
          DiagnosticsTab(),
        ];

        return Scaffold(
          appBar: AppBar(
            backgroundColor: const Color(0xFF0F172A),
            title: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  AppI18n.t('ZKBrain 1:1 脑电监测', 'ZKBrain 1:1 Monitor'),
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                Text(
                  isConnected
                      ? '${ble.connectedDevice?.name ?? AppI18n.t('设备', 'Device')} • ${ble.sampleRate} Hz'
                      : ble.connStateLabel,
                  style: TextStyle(fontSize: 11, color: isConnected ? Colors.greenAccent : Colors.white60),
                ),
              ],
            ),
            actions: [
              TextButton(
                onPressed: AppI18n.toggle,
                style: TextButton.styleFrom(
                  foregroundColor: Colors.cyanAccent,
                  minimumSize: const Size(44, 32),
                  padding: const EdgeInsets.symmetric(horizontal: 10),
                ),
                child: Text(
                  isZh ? 'EN' : '中文',
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold),
                ),
              ),
              IconButton(
                tooltip: AppI18n.t('扫描蓝牙设备', 'Scan BLE'),
                icon: Icon(ble.isScanning ? Icons.radar : Icons.bluetooth_searching),
                onPressed: () => ble.startScan(),
              ),
              if (isConnected)
                IconButton(
                  tooltip: AppI18n.t('断开连接', 'Disconnect'),
                  icon: const Icon(Icons.link_off, color: Colors.redAccent),
                  onPressed: () => ble.disconnect(),
                ),
            ],
          ),
          body: IndexedStack(index: _tabIndex, children: tabs),
          bottomNavigationBar: NavigationBar(
            selectedIndex: _tabIndex,
            onDestinationSelected: (idx) => setState(() => _tabIndex = idx),
            backgroundColor: const Color(0xFF1E293B),
            destinations: [
              NavigationDestination(icon: const Icon(Icons.memory), label: AppI18n.t('设备', 'Device')),
              NavigationDestination(icon: const Icon(Icons.show_chart), label: AppI18n.t('波形', 'Wave')),
              NavigationDestination(icon: const Icon(Icons.cloud_upload), label: AppI18n.t('录制', 'Record')),
              NavigationDestination(icon: const Icon(Icons.system_update), label: AppI18n.t('OTA/压测', 'OTA/Test')),
              NavigationDestination(icon: const Icon(Icons.health_and_safety), label: AppI18n.t('诊断', 'Diag')),
            ],
          ),
        );
      },
    );
  }
}
