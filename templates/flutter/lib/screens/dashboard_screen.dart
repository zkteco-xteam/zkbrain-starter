import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/zkbrain_ble_service.dart';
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

  static const _tabs = <Widget>[
    DeviceTab(),
    WaveformTab(),
    RecordTab(),
    OtaStressTab(),
    DiagnosticsTab(),
  ];

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final isConnected = ble.connectionState == BleConnectionState.connected;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: const Color(0xFF0F172A),
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('ZKBrain 1:1 Monitor', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            Text(
              isConnected ? '${ble.connectedDevice?.name ?? 'Device'} • ${ble.sampleRate} Hz' : ble.connStateLabel,
              style: TextStyle(fontSize: 11, color: isConnected ? Colors.greenAccent : Colors.white60),
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: 'Scan BLE',
            icon: Icon(ble.isScanning ? Icons.radar : Icons.bluetooth_searching),
            onPressed: () => ble.startScan(),
          ),
          if (isConnected)
            IconButton(
              tooltip: 'Disconnect',
              icon: const Icon(Icons.link_off, color: Colors.redAccent),
              onPressed: () => ble.disconnect(),
            ),
        ],
      ),
      body: IndexedStack(index: _tabIndex, children: _tabs),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tabIndex,
        onDestinationSelected: (idx) => setState(() => _tabIndex = idx),
        backgroundColor: const Color(0xFF1E293B),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.memory), label: 'Device'),
          NavigationDestination(icon: Icon(Icons.show_chart), label: 'Wave'),
          NavigationDestination(icon: Icon(Icons.cloud_upload), label: 'Record'),
          NavigationDestination(icon: Icon(Icons.system_update), label: 'OTA/Test'),
          NavigationDestination(icon: Icon(Icons.health_and_safety), label: 'Diag'),
        ],
      ),
    );
  }
}
