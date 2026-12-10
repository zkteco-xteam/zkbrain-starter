import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

/// Unified Light-Theme BCI Console Tab (1:1 aligned with MiniProgram / HarmonyOS / Android Compose).
class DeviceTab extends StatefulWidget {
  final VoidCallback? onOpenScan;
  final VoidCallback? onOpenOta;

  const DeviceTab({super.key, this.onOpenScan, this.onOpenOta});

  @override
  State<DeviceTab> createState() => _DeviceTabState();
}

class _DeviceTabState extends State<DeviceTab> {
  final _cmdCtrl = TextEditingController(text: 'eeg_data_rate=1;');

  static const _channels = ['FP1', 'FP2', 'AF3', 'AF4'];
  static const _chartMetrics = [
    'Attention',
    'Meditation',
    'Signal',
    'Raw EEG',
    'Delta',
    'Theta',
    'LowAlpha',
    'HighAlpha',
    'LowBeta',
    'HighBeta',
    'LowGamma',
    'MidGamma',
  ];

  @override
  void dispose() {
    _cmdCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final data = ble.currentBrainData;
    final w = data.waves;
    final pose = ble.memsPose;
    final isConnected = ble.connectionState == BleConnectionState.connected;

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // 1. Device Status & Action Card
        _buildStatusCard(ble, isConnected),
        const SizedBox(height: 12),

        // 2. Signature 4x3 Tri-Color DeviceShowTable (Pink / Cyan / Yellow + Black MAC Header)
        _buildTriColorTable(ble, isConnected),
        const SizedBox(height: 12),

        // 3. NeuroSky 20B XMW Protocol Console
        _buildXmwConsoleCard(ble, isConnected),
        const SizedBox(height: 12),

        // 4. Channel Settings (FP1) & 12-Metric Chart Display Filter Chips
        _buildChannelAndChartCard(ble),
        const SizedBox(height: 12),

        // 5. MEMS Posture Card (Euler / Gravity + Quaternion)
        _buildMemsCard(pose.gx, pose.gy, pose.gz, pose.q0, pose.q1, pose.q2, pose.q3),
        const SizedBox(height: 12),

        // 6. Proprietary ASCII Command Console
        _buildAsciiConsoleCard(ble, isConnected),
        const SizedBox(height: 16),

        // Footer summary for quick check
        Center(
          child: Text(
            '${AppI18n.t('疲劳指数', 'Fatigue')}: ${data.fatigueIndex}  •  '
            '${AppI18n.t('心流状态', 'Flow')}: ${data.flowState}  •  '
            '${AppI18n.t('频谱总能量', 'Total Power')}: ${w.delta + w.theta + w.lowAlpha + w.highAlpha + w.lowBeta + w.highBeta + w.lowGamma + w.middleGamma}',
            style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280)),
          ),
        ),
        const SizedBox(height: 8),
      ],
    );
  }

  Widget _buildStatusCard(ZKBrainBleService ble, bool isConnected) {
    final d = ble.currentBrainData;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: isConnected ? const Color(0xFFDCFCE7) : const Color(0xFFEFF6FF),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Icon(
                    isConnected ? Icons.bluetooth_connected : Icons.bluetooth,
                    color: isConnected ? const Color(0xFF16A34A) : const Color(0xFF007AFF),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        isConnected
                            ? (ble.connectedDevice?.name ?? AppI18n.t('已连接脑电设备', 'Connected BCI Device'))
                            : AppI18n.t('未连接脑电设备', 'No BCI Device Connected'),
                        style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        isConnected
                            ? 'MAC: ${ble.connectedDevice?.address ?? '--'}  •  ${ble.sampleRate} Hz'
                            : AppI18n.t('点击右侧“扫描连接”搜索附近脑机设备', 'Tap "Scan" to discover nearby BCI devices'),
                        style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                _metricBadge(Icons.battery_std, '${AppI18n.t('电量', 'Bat')} ${d.batteryCapacity}%', const Color(0xFF16A34A)),
                _metricBadge(Icons.favorite_outline, '${AppI18n.t('心率', 'HR')} ${d.heartRateBpm} bpm', const Color(0xFFDC2626)),
                _metricBadge(Icons.thermostat_outlined, '${d.temperature.toStringAsFixed(1)} °C', const Color(0xFFD97706)),
                _metricBadge(Icons.psychology_outlined, d.flowState, const Color(0xFF007AFF)),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: FilledButton.icon(
                    onPressed: widget.onOpenScan ?? () => ble.startScan(),
                    style: FilledButton.styleFrom(backgroundColor: const Color(0xFF007AFF)),
                    icon: const Icon(Icons.bluetooth_searching, size: 18),
                    label: Text(AppI18n.t('扫描连接', 'Scan & Connect')),
                  ),
                ),
                const SizedBox(width: 8),
                if (isConnected)
                  OutlinedButton.icon(
                    onPressed: () => ble.disconnect(),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: const Color(0xFFDC2626),
                      side: const BorderSide(color: Color(0xFFFCA5A5)),
                    ),
                    icon: const Icon(Icons.link_off, size: 16),
                    label: Text(AppI18n.t('断开', 'Disconnect')),
                  )
                else
                  OutlinedButton.icon(
                    onPressed: widget.onOpenOta,
                    icon: const Icon(Icons.system_update_alt, size: 16),
                    label: Text(AppI18n.t('DFU 升级', 'DFU OTA')),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _metricBadge(IconData icon, String label, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.09),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: color.withValues(alpha: 0.25)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 13, color: color),
          const SizedBox(width: 4),
          Text(label, style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: color)),
        ],
      ),
    );
  }

  /// Signature 4x3 Tri-Color DeviceShowTable (#FFE4E1 pink / #E0FFFF cyan / #F0E68C yellow)
  Widget _buildTriColorTable(ZKBrainBleService ble, bool isConnected) {
    final d = ble.currentBrainData;
    final w = d.waves;
    const pink = Color(0xFFFFE4E1);
    const cyan = Color(0xFFE0FFFF);
    const yellow = Color(0xFFF0E68C);

    final rows = [
      [
        (AppI18n.t('专注度 Att', 'Attention'), '${d.attention}', pink),
        ('Delta', '${w.delta}', cyan),
        ('LowBeta', '${w.lowBeta}', yellow),
      ],
      [
        (AppI18n.t('放松度 Med', 'Meditation'), '${d.meditation}', pink),
        ('Theta', '${w.theta}', cyan),
        ('HighBeta', '${w.highBeta}', yellow),
      ],
      [
        (AppI18n.t('信号质量 Sig', 'Signal'), '${d.signalQuality}', pink),
        ('LowAlpha', '${w.lowAlpha}', cyan),
        ('LowGamma', '${w.lowGamma}', yellow),
      ],
      [
        ('Raw EEG', '${ble.latestRawValue}', pink),
        ('HighAlpha', '${w.highAlpha}', cyan),
        ('MidGamma', '${w.middleGamma}', yellow),
      ],
    ];

    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFF1F2937), width: 1.2),
        color: Colors.white,
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          // Top Black MAC Bar
          Container(
            width: double.infinity,
            color: const Color(0xFF111827),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            child: Row(
              children: [
                const Icon(Icons.sensors, color: Color(0xFF38BDF8), size: 15),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    isConnected
                        ? '${ble.connectedDevice?.name ?? 'ZKBrain'}  [${ble.connectedDevice?.address ?? '--'}]'
                        : AppI18n.t('DeviceShowTable • 等待设备连接', 'DeviceShowTable • Waiting for Device'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      fontFamily: 'monospace',
                    ),
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                Text(
                  'CH:${ble.activeChannel}  ${ble.sampleRate}Hz',
                  style: const TextStyle(
                    color: Color(0xFF4ADE80),
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    fontFamily: 'monospace',
                  ),
                ),
              ],
            ),
          ),
          // 4x3 Tri-Color Grid
          for (var r = 0; r < rows.length; r++)
            Container(
              decoration: BoxDecoration(
                border: r == 0 ? null : const Border(top: BorderSide(color: Color(0xFF9CA3AF), width: 0.7)),
              ),
              child: IntrinsicHeight(
                child: Row(
                  children: [
                    for (var c = 0; c < 3; c++)
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 9),
                          decoration: BoxDecoration(
                            color: rows[r][c].$3,
                            border: c == 0 ? null : const Border(left: BorderSide(color: Color(0xFF9CA3AF), width: 0.7)),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              Text(
                                rows[r][c].$1,
                                style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF374151)),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                              const SizedBox(height: 2),
                              Text(
                                rows[r][c].$2,
                                style: const TextStyle(
                                  fontSize: 15,
                                  fontWeight: FontWeight.w800,
                                  fontFamily: 'monospace',
                                  color: Color(0xFF111827),
                                ),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ],
                          ),
                        ),
                      ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildXmwConsoleCard(ZKBrainBleService ble, bool isConnected) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Icon(Icons.bolt, size: 18, color: Color(0xFF007AFF)),
                const SizedBox(width: 6),
                Text(
                  AppI18n.t('NeuroSky 20B XMW 协议控制台', 'NeuroSky 20B XMW Protocol Console'),
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              AppI18n.t('标准 20 字节二进制点火与流控指令（连接 MindWave / XM20 系列时使用）', 'Standard 20-byte ignition & stream controls for MindWave / XM20'),
              style: const TextStyle(fontSize: 11, color: Color(0xFF6B7280)),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton(
                  onPressed: isConnected ? ble.igniteXmw20b : null,
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF16A34A)),
                  child: Text(AppI18n.t('一键点火 (Raw+Band)', 'Ignite (Raw+Band)')),
                ),
                OutlinedButton(
                  onPressed: isConnected ? () => ble.sendRawBytes([0x15, 0x01], label: 'Raw ON') : null,
                  child: Text(AppI18n.t('开 Raw (0x15)', 'Raw ON (0x15)')),
                ),
                OutlinedButton(
                  onPressed: isConnected ? () => ble.sendRawBytes([0x17, 0x01], label: 'Band ON') : null,
                  child: Text(AppI18n.t('开 Band (0x17)', 'Band ON (0x17)')),
                ),
                OutlinedButton(
                  onPressed: isConnected ? ble.stopXmw20b : null,
                  style: OutlinedButton.styleFrom(foregroundColor: const Color(0xFFDC2626)),
                  child: Text(AppI18n.t('停止采集', 'Stop Stream')),
                ),
                OutlinedButton(
                  onPressed: isConnected ? () => ble.sendRawBytes([0x19, 0x01], label: 'Battery') : null,
                  child: Text(AppI18n.t('查电量 (0x19)', 'Battery (0x19)')),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildChannelAndChartCard(ZKBrainBleService ble) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              AppI18n.t('通道设置 (Channel Settings)', 'Channel Settings'),
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              children: _channels.map((ch) {
                final selected = ble.activeChannel == ch;
                return ChoiceChip(
                  label: Text(ch, style: TextStyle(fontWeight: FontWeight.w600, color: selected ? Colors.white : const Color(0xFF374151))),
                  selected: selected,
                  selectedColor: const Color(0xFF007AFF),
                  backgroundColor: const Color(0xFFF3F4F6),
                  onSelected: (_) => ble.setChannel(ch),
                );
              }).toList(),
            ),
            const SizedBox(height: 12),
            const Divider(height: 1, color: Color(0xFFE5E7EB)),
            const SizedBox(height: 12),
            Text(
              AppI18n.t('图表展示筛选 (Chart Display • 12 项)', 'Chart Display Filter (12 Metrics)'),
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: _chartMetrics.map((m) {
                final on = ble.enabledChartMetrics.contains(m);
                return FilterChip(
                  label: Text(m, style: TextStyle(fontSize: 11, color: on ? const Color(0xFF1D4ED8) : const Color(0xFF4B5563))),
                  selected: on,
                  selectedColor: const Color(0xFFDBEAFE),
                  checkmarkColor: const Color(0xFF1D4ED8),
                  backgroundColor: const Color(0xFFF9FAFB),
                  visualDensity: VisualDensity.compact,
                  onSelected: (_) => ble.toggleChartMetric(m),
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMemsCard(double gx, double gy, double gz, double q0, double q1, double q2, double q3) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Icon(Icons.screen_rotation_alt, size: 18, color: Color(0xFF7C3AED)),
                const SizedBox(width: 6),
                Text(
                  AppI18n.t('MEMS 姿态传感器 (欧拉角 & 四元数)', 'MEMS Posture (Euler & Quaternion)'),
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: const Color(0xFFF8FAFC),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: const Color(0xFFE2E8F0)),
              ),
              child: Text(
                '${AppI18n.t('重力 / 欧拉角', 'Gravity / Euler')}:  X=${gx.toStringAsFixed(2)}   Y=${gy.toStringAsFixed(2)}   Z=${gz.toStringAsFixed(2)}\n'
                '${AppI18n.t('四元数', 'Quaternion')}:       Q0=${q0.toStringAsFixed(3)}  Q1=${q1.toStringAsFixed(3)}  Q2=${q2.toStringAsFixed(3)}  Q3=${q3.toStringAsFixed(3)}',
                style: const TextStyle(fontSize: 11.5, fontFamily: 'monospace', color: Color(0xFF1E293B), height: 1.5),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAsciiConsoleCard(ZKBrainBleService ble, bool isConnected) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              AppI18n.t('自研脑环 ASCII 指令台', 'Proprietary ASCII Command Console'),
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 6,
              children: [
                ActionChip(
                  label: const Text('eeg_data_rate=1;', style: TextStyle(fontSize: 11, fontFamily: 'monospace')),
                  onPressed: isConnected ? () => ble.sendAscii('eeg_data_rate=1;') : null,
                ),
                ActionChip(
                  label: const Text('eeg_data_rate=0;', style: TextStyle(fontSize: 11, fontFamily: 'monospace')),
                  onPressed: isConnected ? () => ble.sendAscii('eeg_data_rate=0;') : null,
                ),
              ],
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _cmdCtrl,
                    decoration: InputDecoration(
                      isDense: true,
                      border: const OutlineInputBorder(),
                      hintText: AppI18n.t('输入 ASCII 控制指令...', 'Enter ASCII command...'),
                    ),
                    style: const TextStyle(fontSize: 12, fontFamily: 'monospace'),
                  ),
                ),
                const SizedBox(width: 8),
                FilledButton(
                  onPressed: isConnected ? () => ble.sendAscii(_cmdCtrl.text.trim()) : null,
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF007AFF)),
                  child: Text(AppI18n.t('发送', 'Send')),
                ),
              ],
            ),
            if (ble.lastCommandResponse.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(
                'RX: ${ble.lastCommandResponse}',
                style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF059669)),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
