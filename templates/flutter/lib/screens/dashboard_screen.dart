import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/zkbrain_ble_service.dart';
import '../utils/app_i18n.dart';
import 'tabs/device_tab.dart';
import 'tabs/waveform_tab.dart';
import 'tabs/record_tab.dart';
import 'tabs/ota_stress_tab.dart';
import 'tabs/diagnostics_tab.dart';

/// Unified Light-Theme BCI Console Scaffold (1:1 aligned with MiniProgram / HarmonyOS / shared1).
class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _tabIndex = 0;

  void _openScanModal(BuildContext context) {
    final ble = context.read<ZKBrainBleService>();
    ble.startScan();
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(18)),
      ),
      builder: (_) => const _BleScanSheet(),
    );
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final isConnected = ble.connectionState == BleConnectionState.connected;

    return ValueListenableBuilder<bool>(
      valueListenable: AppI18n.isZh,
      builder: (context, isZh, _) {
        final tabs = <Widget>[
          DeviceTab(
            onOpenScan: () => _openScanModal(context),
            onOpenOta: () => setState(() => _tabIndex = 3),
          ),
          const WaveformTab(),
          Theme(
            data: ThemeData(
              brightness: Brightness.dark,
              useMaterial3: true,
              scaffoldBackgroundColor: const Color(0xFF0F172A),
            ),
            child: const ColoredBox(
              color: Color(0xFF0F172A),
              child: RecordTab(),
            ),
          ),
          const OtaStressTab(),
          const DiagnosticsTab(),
        ];

        return Scaffold(
          appBar: AppBar(
            bottom: const PreferredSize(
              preferredSize: Size.fromHeight(1),
              child: Divider(height: 1, color: Color(0xFFE5E7EB)),
            ),
            title: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  AppI18n.t('ZKBrain 脑电控制台', 'ZKBrain BCI Console'),
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                ),
                const SizedBox(height: 2),
                Row(
                  children: [
                    Container(
                      width: 7,
                      height: 7,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: isConnected ? const Color(0xFF16A34A) : const Color(0xFF9CA3AF),
                      ),
                    ),
                    const SizedBox(width: 5),
                    Text(
                      isConnected
                          ? '${ble.connectedDevice?.name ?? AppI18n.t('设备', 'Device')} • ${ble.sampleRate} Hz'
                          : ble.connStateLabel,
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w500,
                        color: isConnected ? const Color(0xFF15803D) : const Color(0xFF6B7280),
                      ),
                    ),
                  ],
                ),
              ],
            ),
            actions: [
              Padding(
                padding: const EdgeInsets.only(right: 4),
                child: OutlinedButton(
                  onPressed: AppI18n.toggle,
                  style: OutlinedButton.styleFrom(
                    foregroundColor: const Color(0xFF007AFF),
                    side: const BorderSide(color: Color(0xFFBFDBFE)),
                    minimumSize: const Size(44, 30),
                    padding: const EdgeInsets.symmetric(horizontal: 10),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                  ),
                  child: Text(
                    isZh ? 'EN' : '中文',
                    style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
                  ),
                ),
              ),
              IconButton(
                tooltip: AppI18n.t('扫描蓝牙设备', 'Scan BLE Devices'),
                icon: Icon(
                  ble.isScanning ? Icons.radar : Icons.bluetooth_searching,
                  color: const Color(0xFF007AFF),
                ),
                onPressed: () => _openScanModal(context),
              ),
              if (isConnected)
                IconButton(
                  tooltip: AppI18n.t('断开连接', 'Disconnect'),
                  icon: const Icon(Icons.link_off, color: Color(0xFFDC2626)),
                  onPressed: () => ble.disconnect(),
                ),
            ],
          ),
          body: IndexedStack(index: _tabIndex, children: tabs),
          bottomNavigationBar: Container(
            decoration: const BoxDecoration(
              border: Border(top: BorderSide(color: Color(0xFFE5E7EB))),
            ),
            child: NavigationBar(
              selectedIndex: _tabIndex,
              onDestinationSelected: (idx) => setState(() => _tabIndex = idx),
              backgroundColor: Colors.white,
              surfaceTintColor: Colors.white,
              indicatorColor: const Color(0xFFDBEAFE),
              destinations: [
                NavigationDestination(icon: const Icon(Icons.memory_outlined), selectedIcon: const Icon(Icons.memory, color: Color(0xFF007AFF)), label: AppI18n.t('控制台', 'Console')),
                NavigationDestination(icon: const Icon(Icons.show_chart_outlined), selectedIcon: const Icon(Icons.show_chart, color: Color(0xFF007AFF)), label: AppI18n.t('波形', 'Wave')),
                NavigationDestination(icon: const Icon(Icons.fiber_manual_record_outlined), selectedIcon: const Icon(Icons.fiber_manual_record, color: Color(0xFF007AFF)), label: AppI18n.t('录制', 'Record')),
                NavigationDestination(icon: const Icon(Icons.system_update_outlined), selectedIcon: const Icon(Icons.system_update, color: Color(0xFF007AFF)), label: AppI18n.t('OTA/压测', 'OTA')),
                NavigationDestination(icon: const Icon(Icons.health_and_safety_outlined), selectedIcon: const Icon(Icons.health_and_safety, color: Color(0xFF007AFF)), label: AppI18n.t('诊断', 'Diag')),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _BleScanSheet extends StatelessWidget {
  const _BleScanSheet();

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 36,
                height: 4,
                margin: const EdgeInsets.only(bottom: 12),
                decoration: BoxDecoration(color: const Color(0xFFD1D5DB), borderRadius: BorderRadius.circular(2)),
              ),
            ),
            Row(
              children: [
                Text(
                  AppI18n.t('扫描蓝牙脑电设备', 'Scan BLE BCI Devices'),
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                ),
                const Spacer(),
                if (ble.isScanning)
                  const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2))
                else
                  TextButton.icon(
                    onPressed: () => ble.startScan(),
                    icon: const Icon(Icons.refresh, size: 16),
                    label: Text(AppI18n.t('重新扫描', 'Rescan')),
                  ),
              ],
            ),
            const SizedBox(height: 8),
            ConstrainedBox(
              constraints: const BoxConstraints(maxHeight: 340),
              child: ble.scanResults.isEmpty
                  ? Padding(
                      padding: const EdgeInsets.symmetric(vertical: 28),
                      child: Center(
                        child: Text(
                          ble.isScanning
                              ? AppI18n.t('正在搜索附近脑电设备...', 'Searching nearby BCI devices...')
                              : AppI18n.t('暂未发现设备，请确认设备已开机并开启蓝牙', 'No devices found. Ensure device & BLE are ON.'),
                          style: const TextStyle(color: Color(0xFF6B7280), fontSize: 13),
                        ),
                      ),
                    )
                  : ListView.separated(
                      shrinkWrap: true,
                      itemCount: ble.scanResults.length,
                      separatorBuilder: (_, __) => const Divider(height: 1, color: Color(0xFFF3F4F6)),
                      itemBuilder: (_, idx) {
                        final d = ble.scanResults[idx];
                        return ListTile(
                          contentPadding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                          leading: const CircleAvatar(
                            backgroundColor: Color(0xFFEFF6FF),
                            child: Icon(Icons.bluetooth, color: Color(0xFF007AFF), size: 20),
                          ),
                          title: Text(d.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
                          subtitle: Text(
                            '${d.address}${d.sn.isNotEmpty ? ' • SN: ${d.sn}' : ''}',
                            style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280)),
                          ),
                          trailing: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text('${d.rssi} dBm', style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280))),
                              const SizedBox(width: 8),
                              FilledButton(
                                onPressed: () {
                                  ble.stopScan();
                                  ble.connect(d.address);
                                  Navigator.of(context).pop();
                                },
                                style: FilledButton.styleFrom(
                                  backgroundColor: const Color(0xFF007AFF),
                                  padding: const EdgeInsets.symmetric(horizontal: 12),
                                  minimumSize: const Size(56, 32),
                                ),
                                child: Text(AppI18n.t('连接', 'Connect'), style: const TextStyle(fontSize: 12)),
                              ),
                            ],
                          ),
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
