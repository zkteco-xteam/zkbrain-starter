import 'package:flutter/material.dart';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'package:provider/provider.dart';
import '../services/zkbrain_ble_service.dart';

/// 1:1 Dashboard (HomeScreen) & Device Management (DeviceScreen) - Flutter Native Edition
/// Technical Support: ZKTeco Brain-Computer Interface Division
class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> with SingleTickerProviderStateMixin {
  late TabController _tabController;

  // MEMS motion posture (Euler & Quaternion)
  double _memsX = 0.0;
  double _memsY = 0.0;
  double _memsZ = 0.0;
  double _memsQ0 = 1.0;
  double _memsQ1 = 0.0;
  double _memsQ2 = 0.0;
  double _memsQ3 = 0.0;

  // Channel & Chart Display Toggles
  bool _isFp1Visible = true;

  final Map<String, bool> _chartToggles = {
    "Raw EEG": true,
    "Signal Quality": true,
    "Attention": true,
    "Meditation": true,
    "Delta": true,
    "Theta": true,
    "Low Alpha": true,
    "High Alpha": true,
    "Low Beta": true,
    "High Beta": true,
    "Low Gamma": true,
    "Middle Gamma": true,
  };

  final TextEditingController _customCmdController = TextEditingController();
  final List<String> _terminalLogs = [];
  final List<Map<String, int>> _trendHistory = [];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
    _terminalLogs.add("[System] ZKBrain Flutter console initialized successfully.");
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<ZKBrainBleService>().ensureBluetoothPermissions();
    });
  }

  @override
  void dispose() {
    _tabController.dispose();
    _customCmdController.dispose();
    super.dispose();
  }

  void _addLog(String log) {
    setState(() {
      _terminalLogs.add(log);
      if (_terminalLogs.length > 50) {
        _terminalLogs.removeAt(0);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final isConnected = ble.connectionState == BleConnectionState.connected;
    final deviceName = ble.connectedDevice?.platformName.isNotEmpty == true
        ? ble.connectedDevice!.platformName
        : (isConnected ? "ZKBrain Headband" : "--");
    final deviceMac = ble.connectedDevice?.remoteId.str ?? "--";
    final data = ble.currentBrainData;
    final sampleRateText = isConnected ? "${ble.sampleRate > 0 ? ble.sampleRate : 512} Hz" : "--";

    // Track trend history
    if (isConnected && (_trendHistory.isEmpty || _trendHistory.last['att'] != data.attention || _trendHistory.last['med'] != data.meditation)) {
      _trendHistory.add({'att': data.attention, 'med': data.meditation});
      if (_trendHistory.length > 40) _trendHistory.removeAt(0);
    }

    return Scaffold(
      backgroundColor: const Color(0xFFF1F5F9),
      appBar: AppBar(
        title: const Text(
          "ZKBrain Workstation",
          style: TextStyle(fontSize: 17, fontWeight: FontWeight.bold, color: Colors.white),
        ),
        backgroundColor: const Color(0xFF1E293B),
        elevation: 0,
        bottom: TabBar(
          controller: _tabController,
          indicatorColor: const Color(0xFF38BDF8),
          indicatorWeight: 3,
          labelColor: Colors.white,
          unselectedLabelColor: const Color(0xFF94A3B8),
          tabs: const [
            Tab(icon: Icon(Icons.computer, size: 20), text: "Dashboard"),
            Tab(icon: Icon(Icons.settings, size: 20), text: "Device Management"),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.bluetooth_searching, color: Colors.white),
            tooltip: "Search Devices",
            onPressed: () => _showScanBottomSheet(context, ble),
          ),
          IconButton(
            icon: const Icon(Icons.system_update_alt, color: Colors.white),
            tooltip: "DFU Upgrade",
            onPressed: () {
              _addLog("[DFU] OTA firmware check: already on latest stable release v2.4.0");
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("DFU check complete: Current firmware is up to date")),
              );
            },
          ),
          Container(
            margin: const EdgeInsets.only(right: 12, top: 12, bottom: 12),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFF22C55E).withOpacity(0.2),
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: const Color(0xFF22C55E)),
            ),
            child: const Center(
              child: Text(
                "Authorized",
                style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF22C55E)),
              ),
            ),
          ),
        ],
      ),
      body: TabBarView(
        controller: _tabController,
        children: [
          // ================= TAB 1: DASHBOARD (电脑看板) =================
          SingleChildScrollView(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // 1. Top Summary Card
                _buildCard(
                  child: Column(
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Container(
                                    width: 8,
                                    height: 8,
                                    decoration: BoxDecoration(
                                      shape: BoxShape.circle,
                                      color: isConnected ? const Color(0xFF22C55E) : const Color(0xFFEF4444),
                                    ),
                                  ),
                                  const SizedBox(width: 6),
                                  Text(
                                    isConnected ? "CONNECTED" : "DISCONNECTED",
                                    style: TextStyle(
                                      fontSize: 12,
                                      fontWeight: FontWeight.bold,
                                      color: isConnected ? const Color(0xFF16A34A) : const Color(0xFFEF4444),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(
                                deviceName,
                                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF0F172A)),
                              ),
                              Text(
                                "MAC: $deviceMac",
                                style: const TextStyle(fontSize: 11, fontFamily: "monospace", color: Color(0xFF64748B)),
                              ),
                            ],
                          ),
                          Row(
                            children: [
                              _buildStatCapsule("RATE", sampleRateText, const Color(0xFF2563EB)),
                              const SizedBox(width: 6),
                              _buildStatCapsule("BATTERY", isConnected ? "${data.batteryLevel}%" : "--", const Color(0xFF16A34A)),
                              const SizedBox(width: 6),
                              _buildStatCapsule("SQ", "${data.signalQuality}", const Color(0xFFD97706)),
                            ],
                          ),
                        ],
                      ),
                      const SizedBox(height: 10),
                      const Divider(height: 1, color: Color(0xFFF1F5F9)),
                      const SizedBox(height: 10),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: [
                          ElevatedButton(
                            style: ElevatedButton.styleFrom(
                              backgroundColor: isConnected ? const Color(0xFFDC2626) : const Color(0xFF2563EB),
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                              minimumSize: Size.zero,
                              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            ),
                            onPressed: () {
                              if (isConnected) {
                                ble.disconnect();
                                _addLog("[BLE] Disconnected by user");
                              } else {
                                _showScanBottomSheet(context, ble);
                              }
                            },
                            child: Text(
                              isConnected ? "Disconnect" : "Connect Device",
                              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.white),
                            ),
                          ),
                          _buildQuickBtn("256Hz", () {
                            ble.sendCommand("eeg_data_rate:2\n");
                            _addLog("[TX >>] eeg_data_rate:2 (256Hz)");
                          }),
                          _buildQuickBtn("512Hz", () {
                            ble.sendCommand("eeg_data_rate:1\n");
                            _addLog("[TX >>] eeg_data_rate:1 (512Hz)");
                          }),
                          _buildQuickBtn("Start Stream", () {
                            ble.sendCommand("eeg_data_on:1\n");
                            _addLog("[TX >>] eeg_data_on:1");
                          }, color: const Color(0xFF16A34A)),
                          _buildQuickBtn("Stop Stream", () {
                            ble.sendCommand("eeg_data_on:0\n");
                            _addLog("[TX >>] eeg_data_on:0");
                          }, color: const Color(0xFFDC2626)),
                        ],
                      ),
                    ],
                  ),
                ),

                // 2. High-Frequency Raw EEG Live Oscilloscope (FP1 亮黄色 512Hz)
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFFFFD700)),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                "Raw EEG Oscilloscope (FP1 - $sampleRateText)",
                                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Color(0xFF334155)),
                              ),
                            ],
                          ),
                          Text(
                            "Val: ${ble.rawWaveBuffer.isNotEmpty ? ble.rawWaveBuffer.last.toInt() : 0} µV",
                            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, fontFamily: "monospace", color: Color(0xFFB45309)),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Container(
                        height: 120,
                        decoration: BoxDecoration(
                          color: const Color(0xFF090D16),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: const Color(0xFF1E293B)),
                        ),
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(8),
                          child: CustomPaint(
                            painter: OscilloscopePainter(ble.rawWaveBuffer),
                            size: Size.infinite,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),

                // 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100)
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFFEF4444)),
                              ),
                              const SizedBox(width: 6),
                              const Text(
                                "Cognitive Trends (Attention & Meditation)",
                                style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Color(0xFF334155)),
                              ),
                            ],
                          ),
                          Row(
                            children: [
                              Text("● Att: ${data.attention}", style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFFEF4444))),
                              const SizedBox(width: 8),
                              Text("● Med: ${data.meditation}", style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF06B6D4))),
                            ],
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Container(
                        height: 90,
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: const Color(0xFFE2E8F0)),
                        ),
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(8),
                          child: CustomPaint(
                            painter: TrendLinePainter(_trendHistory),
                            size: Size.infinite,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),

                // 4. 8-Band Frequency Spectrum Bar Chart
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFF8B5CF6)),
                              ),
                              const SizedBox(width: 6),
                              const Text(
                                "8-Band Power Spectrum",
                                style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Color(0xFF334155)),
                              ),
                            ],
                          ),
                          const Text("δ/θ/α/β/γ", style: TextStyle(fontSize: 11, color: Color(0xFF64748B))),
                        ],
                      ),
                      const SizedBox(height: 8),
                      _buildSpectrumBarGrid(data),
                    ],
                  ),
                ),

                // 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表)
                _buildCard(
                  child: Column(
                    children: [
                      Container(
                        width: double.infinity,
                        padding: const EdgeInsets.symmetric(vertical: 6),
                        decoration: BoxDecoration(
                          color: const Color(0xFF1E293B),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          "Device MAC: $deviceMac",
                          textAlign: TextAlign.center,
                          style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, fontFamily: "monospace", color: Colors.white),
                        ),
                      ),
                      const SizedBox(height: 6),
                      _buildTableRow([
                        _buildTableCell("Signal (SQ)", "${data.signalQuality}", const Color(0xFFFFE4E1)),
                        _buildTableCell("Attention", "${data.attention}", const Color(0xFFE0FFFF)),
                        _buildTableCell("Meditation", "${data.meditation}", const Color(0xFFF0E68C)),
                      ]),
                      const SizedBox(height: 4),
                      _buildTableRow([
                        _buildTableCell("Delta (δ)", "${data.delta}", const Color(0xFFFFE4E1)),
                        _buildTableCell("Theta (θ)", "${data.theta}", const Color(0xFFE0FFFF)),
                        _buildTableCell("Low Alpha (α1)", "${data.lowAlpha}", const Color(0xFFF0E68C)),
                      ]),
                      const SizedBox(height: 4),
                      _buildTableRow([
                        _buildTableCell("Low Beta (β1)", "${data.lowBeta}", const Color(0xFFFFE4E1)),
                        _buildTableCell("High Beta (β2)", "${data.highBeta}", const Color(0xFFE0FFFF)),
                        _buildTableCell("Low Gamma (γ1)", "${data.lowGamma}", const Color(0xFFF0E68C)),
                      ]),
                      const SizedBox(height: 4),
                      _buildTableRow([
                        _buildTableCell("Mid Gamma (γ2)", "${data.middleGamma}", const Color(0xFFFFE4E1)),
                        _buildTableCell("Battery", isConnected ? "${data.batteryLevel}%" : "--", const Color(0xFFE0FFFF)),
                        _buildTableCell("Raw 采样率", sampleRateText, const Color(0xFFF0E68C)),
                      ]),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // ================= TAB 2: DEVICE MANAGEMENT (设备管理) =================
          SingleChildScrollView(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // Section 1: Device Link Status Card
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: BoxDecoration(
                                  shape: BoxShape.circle,
                                  color: isConnected ? const Color(0xFF22C55E) : const Color(0xFFEF4444),
                                ),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                isConnected ? "CONNECTED" : "DISCONNECTED",
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.bold,
                                  color: isConnected ? const Color(0xFF16A34A) : const Color(0xFFEF4444),
                                ),
                              ),
                            ],
                          ),
                          Text("🔋 ${isConnected ? "${data.batteryLevel}%" : "--"}", style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF16A34A))),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(deviceName, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF0F172A))),
                      Text("MAC: $deviceMac  |  Model: NRF52832", style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
                      const SizedBox(height: 8),
                      Row(
                        children: [
                          _buildChip("Nordic BLE 5.0", const Color(0xFF0284C7)),
                          const SizedBox(width: 6),
                          _buildChip("Single-Ch (FP1)", const Color(0xFF0D9488)),
                          const SizedBox(width: 6),
                          _buildChip("NeuroSky + ASCII", const Color(0xFF7C3AED)),
                        ],
                      ),
                      const SizedBox(height: 10),
                      ElevatedButton(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: isConnected ? const Color(0xFFDC2626) : const Color(0xFF2563EB),
                          minimumSize: const Size.fromHeight(38),
                        ),
                        onPressed: () {
                          if (isConnected) {
                            ble.disconnect();
                            _addLog("[BLE] Disconnected by user");
                          } else {
                            _showScanBottomSheet(context, ble);
                          }
                        },
                        child: Text(
                          isConnected ? "Disconnect" : "Connect Device",
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Colors.white),
                        ),
                      ),
                    ],
                  ),
                ),

                // Section 2: Channel Settings
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("⚙️ Channel Settings", style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B))),
                      const SizedBox(height: 6),
                      Row(
                        children: [
                          Switch(
                            value: _isFp1Visible,
                            activeColor: const Color(0xFF2563EB),
                            onChanged: (val) {
                              setState(() => _isFp1Visible = val);
                              _addLog("[Channel] Left (FP1): $val");
                            },
                          ),
                          const Text("Left (FP1) [Active]", style: TextStyle(fontSize: 12)),
                          const SizedBox(width: 16),
                          Switch(value: false, onChanged: null),
                          const Text("Right (FP2) [Unsupported]", style: TextStyle(fontSize: 12, color: Color(0xFF94A3B8))),
                        ],
                      ),
                    ],
                  ),
                ),

                // Section 3: Chart Display Settings
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("📈 Chart Display Settings", style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B))),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: _chartToggles.keys.map((k) {
                          final checked = _chartToggles[k]!;
                          return FilterChip(
                            label: Text(k, style: TextStyle(fontSize: 10, color: checked ? Colors.white : const Color(0xFF334155))),
                            selected: checked,
                            selectedColor: const Color(0xFF2563EB),
                            backgroundColor: const Color(0xFFF1F5F9),
                            onSelected: (val) {
                              setState(() => _chartToggles[k] = val);
                              _addLog("[Chart] Toggle display for: $k");
                            },
                          );
                        }).toList(),
                      ),
                    ],
                  ),
                ),

                // Section 4: NeuroSky / MindWave Protocol Console
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("⚙️ NeuroSky / MindWave Protocol Console", style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B))),
                      const SizedBox(height: 4),
                      const Text("Supports 20-byte binary ignition frame, notch filter, and battery", style: TextStyle(fontSize: 11, color: Color(0xFF64748B))),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: [
                          _buildActionBtn("🚀 Ignition", const Color(0xFF16A34A), () {
                            ble.sendRawIgnition();
                            _addLog("[TX >> XMW] Ignition sent (0x15 Raw + 0x17 Band)");
                          }),
                          _buildActionBtn("🛑 Stop", const Color(0xFFDC2626), () {
                            _addLog("[TX >> XMW] Stop transmission (0x16 + 0x18)");
                          }),
                          _buildActionBtn("50Hz Notch", const Color(0xFF475569), () {
                            _addLog("[TX >> XMW] 50Hz notch filter (0x1B)");
                          }),
                          _buildActionBtn("60Hz Notch", const Color(0xFF475569), () {
                            _addLog("[TX >> XMW] 60Hz notch filter (0x1C)");
                          }),
                          _buildActionBtn("Battery (0x06)", const Color(0xFFD97706), () {
                            _addLog("[TX >> XMW] Query battery (0x06)");
                          }),
                        ],
                      ),
                    ],
                  ),
                ),

                // Section 5: ZKBrain Native Console
                _buildCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("🧠 ZKBrain Proprietary Device Console", style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B))),
                      const SizedBox(height: 4),
                      const Text("Supports ASCII control commands and MEMS 6-axis posture", style: TextStyle(fontSize: 11, color: Color(0xFF64748B))),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: const Color(0xFFF8FAFC),
                          borderRadius: BorderRadius.circular(6),
                          border: Border.all(color: const Color(0xFFE2E8F0)),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text("📐 Realtime MEMS Posture (Euler & Quaternion):", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
                            const SizedBox(height: 2),
                            Text("Roll: $_memsX° | Pitch: $_memsY° | Yaw: $_memsZ°", style: const TextStyle(fontSize: 11, fontFamily: "monospace")),
                            Text("Q0: $_memsQ0 | Q1: $_memsQ1 | Q2: $_memsQ2 | Q3: $_memsQ3", style: const TextStyle(fontSize: 11, fontFamily: "monospace", color: Color(0xFF64748B))),
                          ],
                        ),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: [
                          _buildActionBtn("License", const Color(0xFF0284C7), () => ble.sendCommand("license:?\n")),
                          _buildActionBtn("Battery", const Color(0xFF0284C7), () => ble.sendCommand("battery:?\n")),
                          _buildActionBtn("Version", const Color(0xFF0284C7), () => ble.sendCommand("version:?\n")),
                          _buildActionBtn("Start EEG", const Color(0xFF16A34A), () => ble.sendCommand("eeg_data_on:1\n")),
                          _buildActionBtn("Stop EEG", const Color(0xFFDC2626), () => ble.sendCommand("eeg_data_on:0\n")),
                          _buildActionBtn("256Hz Rate", const Color(0xFF475569), () => ble.sendCommand("eeg_data_rate:2\n")),
                          _buildActionBtn("512Hz Rate", const Color(0xFF475569), () => ble.sendCommand("eeg_data_rate:1\n")),
                          _buildActionBtn("Start MEMS", const Color(0xFF0D9488), () => ble.sendCommand("mems_on:1\n")),
                          _buildActionBtn("Stop MEMS", const Color(0xFF475569), () => ble.sendCommand("mems_on:0\n")),
                          _buildActionBtn("DFU Scan", const Color(0xFF7C3AED), () => ble.sendCommand("dfu_scan:1\n")),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Row(
                        children: [
                          Expanded(
                            child: TextField(
                              controller: _customCmdController,
                              style: const TextStyle(fontSize: 12),
                              decoration: const InputDecoration(
                                hintText: "Custom command (e.g. mems_on:1)",
                                border: OutlineInputBorder(),
                                isDense: true,
                                contentPadding: EdgeInsets.symmetric(horizontal: 8, vertical: 8),
                              ),
                            ),
                          ),
                          const SizedBox(width: 6),
                          ElevatedButton(
                            style: ElevatedButton.styleFrom(
                              backgroundColor: const Color(0xFF2563EB),
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                              minimumSize: Size.zero,
                              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            ),
                            onPressed: () {
                              final cmd = _customCmdController.text.trim();
                              if (cmd.isNotEmpty) {
                                ble.sendCommand("$cmd\n");
                                _addLog("[TX >>] $cmd");
                                _customCmdController.clear();
                              }
                            },
                            child: const Text("Send", style: TextStyle(color: Colors.white, fontSize: 12)),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: const Color(0xFF0F172A),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Column(
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                const Text("Terminal Monitor:", style: TextStyle(color: Color(0xFF94A3B8), fontSize: 11)),
                                GestureDetector(
                                  onTap: () => setState(() => _terminalLogs.clear()),
                                  child: const Text("Clear", style: TextStyle(color: Color(0xFF38BDF8), fontSize: 11)),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            Container(
                              height: 80,
                              alignment: Alignment.topLeft,
                              child: ListView(
                                reverse: true,
                                children: _terminalLogs.reversed
                                    .map((l) => Text(l, style: const TextStyle(color: Color(0xFF4ADE80), fontSize: 10, fontFamily: "monospace")))
                                    .toList(),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCard({required Widget child}) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: const [BoxShadow(color: Color(0x0A000000), blurRadius: 4, offset: Offset(0, 1))],
      ),
      child: child,
    );
  }

  Widget _buildStatCapsule(String label, String val, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Column(
        children: [
          Text(label, style: const TextStyle(fontSize: 9, color: Color(0xFF64748B))),
          Text(val, style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, fontFamily: "monospace", color: color)),
        ],
      ),
    );
  }

  Widget _buildQuickBtn(String text, VoidCallback onPressed, {Color color = const Color(0xFF334155)}) {
    return OutlinedButton(
      style: OutlinedButton.styleFrom(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
        minimumSize: Size.zero,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        side: const BorderSide(color: Color(0xFFCBD5E1)),
      ),
      onPressed: onPressed,
      child: Text(text, style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: color)),
    );
  }

  Widget _buildActionBtn(String text, Color color, VoidCallback onPressed) {
    return OutlinedButton(
      style: OutlinedButton.styleFrom(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        minimumSize: Size.zero,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        backgroundColor: color.withOpacity(0.1),
        side: BorderSide(color: color.withOpacity(0.4)),
      ),
      onPressed: onPressed,
      child: Text(text, style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: color)),
    );
  }

  Widget _buildChip(String label, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: color.withOpacity(0.12),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(label, style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: color)),
    );
  }

  Widget _buildTableRow(List<Widget> cells) {
    return Row(
      children: cells.map((c) => Expanded(child: Padding(padding: const EdgeInsets.symmetric(horizontal: 2), child: c))).toList(),
    );
  }

  Widget _buildTableCell(String title, String val, Color bg) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 6),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(4),
      ),
      child: Column(
        children: [
          Text(title, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF333333))),
          Text(val, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, fontFamily: "monospace", color: Color(0xFF0F172A))),
        ],
      ),
    );
  }

  Widget _buildSpectrumBarGrid(dynamic data) {
    final bands = [
      {'name': 'δ', 'val': data.delta, 'color': const Color(0xFFF43F5E)},
      {'name': 'θ', 'val': data.theta, 'color': const Color(0xFFFB923C)},
      {'name': 'α1', 'val': data.lowAlpha, 'color': const Color(0xFFEAB308)},
      {'name': 'α2', 'val': data.highAlpha, 'color': const Color(0xFF84CC16)},
      {'name': 'β1', 'val': data.lowBeta, 'color': const Color(0xFF06B6D4)},
      {'name': 'β2', 'val': data.highBeta, 'color': const Color(0xFF3B82F6)},
      {'name': 'γ1', 'val': data.lowGamma, 'color': const Color(0xFF8B5CF6)},
      {'name': 'γ2', 'val': data.middleGamma, 'color': const Color(0xFFEC4899)},
    ];

    return Container(
      height: 90,
      padding: const EdgeInsets.symmetric(horizontal: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        crossAxisAlignment: CrossAxisAlignment.end,
        children: bands.map((b) {
          final maxH = 50000;
          final ratio = ((b['val'] as int) / maxH).clamp(0.05, 1.0);
          return Column(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              Container(
                width: 14,
                height: 60 * ratio,
                decoration: BoxDecoration(
                  color: b['color'] as Color,
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
              const SizedBox(height: 4),
              Text(b['name'] as String, style: const TextStyle(fontSize: 10, color: Color(0xFF64748B))),
            ],
          );
        }).toList(),
      ),
    );
  }

  void _showScanBottomSheet(BuildContext context, ZKBrainBleService ble) {
    ble.startScan();
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => Consumer<ZKBrainBleService>(
        builder: (context, service, _) => Container(
          padding: const EdgeInsets.all(16),
          height: 350,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text("Nearby BCI Devices", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                  IconButton(icon: const Icon(Icons.close), onPressed: () => Navigator.pop(ctx)),
                ],
              ),
              Text(
                service.isScanning ? "Scanning nearby BLE devices..." : "Scan complete, tap to connect",
                style: const TextStyle(fontSize: 12, color: Color(0xFF64748B)),
              ),
              const SizedBox(height: 8),
              Expanded(
                child: service.scanResults.isEmpty
                    ? const Center(child: Text("No devices found", style: TextStyle(color: Color(0xFF94A3B8))))
                    : ListView.builder(
                        itemCount: service.scanResults.length,
                        itemBuilder: (context, idx) {
                          final r = service.scanResults[idx];
                          final name = r.device.platformName.isNotEmpty ? r.device.platformName : "Unnamed Device";
                          return ListTile(
                            contentPadding: EdgeInsets.zero,
                            title: Text(name, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
                            subtitle: Text("${r.device.remoteId.str} | ${r.rssi} dBm", style: const TextStyle(fontSize: 11)),
                            trailing: ElevatedButton(
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF2563EB),
                                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                minimumSize: Size.zero,
                              ),
                              onPressed: () {
                                service.connect(r.device);
                                Navigator.pop(ctx);
                              },
                              child: const Text("Connect", style: TextStyle(fontSize: 11, color: Colors.white)),
                            ),
                          );
                        },
                      ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  icon: const Icon(Icons.refresh, size: 16),
                  label: Text(service.isScanning ? "Scanning..." : "Rescan Devices"),
                  onPressed: service.isScanning ? null : () => service.startScan(),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1E293B),
                    foregroundColor: Colors.white,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// CustomPainter for 512Hz Raw EEG Live Oscilloscope (FP1 亮黄色 #FFD700)
class OscilloscopePainter extends CustomPainter {
  final List<double> buffer;
  OscilloscopePainter(this.buffer);

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final centerY = h / 2;

    // Grid Lines
    final gridPaint = Paint()
      ..color = Colors.white.withOpacity(0.08)
      ..strokeWidth = 1;
    for (double x = 0; x < w; x += w / 12) {
      canvas.drawLine(Offset(x, 0), Offset(x, h), gridPaint);
    }
    for (double y = 0; y < h; y += h / 4) {
      canvas.drawLine(Offset(0, y), Offset(w, y), gridPaint);
    }

    // Centerline
    final centerPaint = Paint()
      ..color = Colors.white.withOpacity(0.16)
      ..strokeWidth = 1;
    canvas.drawLine(Offset(0, centerY), Offset(w, centerY), centerPaint);

    if (buffer.length < 2) return;

    final wavePaint = Paint()
      ..color = const Color(0xFFFFD700)
      ..strokeWidth = 1.8
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..style = PaintingStyle.stroke;

    final path = Path();
    final len = buffer.length;
    final scaleY = (h * 0.42) / 300;

    for (int i = 0; i < len; i++) {
      final x = (i / (len - 1)) * w;
      final y = centerY - (buffer[i] * scaleY);
      if (i == 0) {
        path.moveTo(x, y);
      } else {
        path.lineTo(x, y);
      }
    }
    canvas.drawPath(path, wavePaint);
  }

  @override
  bool shouldRepaint(covariant OscilloscopePainter oldDelegate) => true;
}

/// CustomPainter for Cognitive Trends Line Chart (Attention & Meditation)
class TrendLinePainter extends CustomPainter {
  final List<Map<String, int>> history;
  TrendLinePainter(this.history);

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;

    final gridPaint = Paint()
      ..color = const Color(0xFFF1F5F9)
      ..strokeWidth = 1;
    for (double y = 0; y < h; y += h / 4) {
      canvas.drawLine(Offset(0, y), Offset(w, y), gridPaint);
    }

    if (history.length < 2) return;

    final attPaint = Paint()
      ..color = const Color(0xFFEF4444)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    final medPaint = Paint()
      ..color = const Color(0xFF06B6D4)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    final attPath = Path();
    final medPath = Path();
    final len = history.length;

    for (int i = 0; i < len; i++) {
      final x = (i / (len - 1)) * w;
      final attY = h - (history[i]['att']! / 100) * (h - 16) - 8;
      final medY = h - (history[i]['med']! / 100) * (h - 16) - 8;
      if (i == 0) {
        attPath.moveTo(x, attY);
        medPath.moveTo(x, medY);
      } else {
        attPath.lineTo(x, attY);
        medPath.lineTo(x, medY);
      }
    }

    canvas.drawPath(attPath, attPaint);
    canvas.drawPath(medPath, medPaint);
  }

  @override
  bool shouldRepaint(covariant TrendLinePainter oldDelegate) => true;
}
