import 'dart:async';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:zkbrain_flutter_sdk/zkbrain_flutter_sdk.dart';
import '../models/brain_data.dart';

enum BleConnectionState { disconnected, connecting, connected }

/// 1:1 shared1 AppController backed by native ZKBrain Android AAR & iOS XCFramework.
class ZKBrainBleService extends ChangeNotifier {
  final _sdk = ZKBrainFlutterSdk.instance;

  BleConnectionState connectionState = BleConnectionState.disconnected;
  String connStateLabel = 'DISCONNECTED';
  ScannedDevice? connectedDevice;
  List<ScannedDevice> scanResults = [];
  List<ScannedDevice> dfuDevices = [];
  bool isScanning = false;
  bool sdkReady = false;

  BrainData currentBrainData = const BrainData();
  MemsPose memsPose = const MemsPose();
  OtaProgressModel otaProgress = const OtaProgressModel();
  final List<double> rawWaveBuffer = [];
  int latestRawValue = 0;
  int sampleRate = 0;
  int _rawCount = 0;

  // Channel & Chart Display filter states (aligned with MiniProgram / HarmonyOS)
  String activeChannel = 'FP1';
  static const int maxHistoryPoints = 60;
  final Set<String> enabledChartMetrics = {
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
  };
  final Map<String, List<double>> metricHistoryBuffers = {
    'Signal': [],
    'Attention': [],
    'Meditation': [],
    'Delta': [],
    'Theta': [],
    'LowAlpha': [],
    'HighAlpha': [],
    'LowBeta': [],
    'HighBeta': [],
    'LowGamma': [],
    'MidGamma': [],
  };

  // Dual Recording States (System A: RecordManager, System B: CloudRecordManager)
  bool isLocalRecording = false;
  bool isCloudRecording = false;
  String activeCloudSessionId = '';
  List<Map<String, dynamic>> pendingCloudSessions = [];

  // Stability Cycle Stress Test State
  bool isCycleStressRunning = false;
  int stressCurrentRound = 0;
  int stressTotalRounds = 5;
  int stressPassCount = 0;
  int stressFailCount = 0;

  // Self-Check & Diagnostics
  Map<String, dynamic> selfCheckReport = {};
  final List<String> terminalLogs = ['[System] ZKBrain Flutter 1:1 Native SDK ready.'];
  String lastCommandResponse = '';

  final List<StreamSubscription> _subs = [];
  Timer? _rateTimer;

  ZKBrainBleService() {
    _rateTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      sampleRate = _rawCount;
      _rawCount = 0;
      notifyListeners();
    });
    _initBridge();
  }

  Future<void> _initBridge() async {
    try {
      _subs.add(_sdk.stateStream.listen(_handleStateEvent));
      _subs.add(_sdk.brainStream.listen((m) {
        currentBrainData = BrainData.fromMap(m);
        _appendMetricHistory(currentBrainData);
        notifyListeners();
      }));
      _subs.add(_sdk.rawBatchStream.listen((batch) {
        _rawCount += batch.length;
        if (batch.isNotEmpty) {
          latestRawValue = batch.last;
        }
        for (final v in batch) {
          rawWaveBuffer.add(v.toDouble());
        }
        if (rawWaveBuffer.length > 512) {
          rawWaveBuffer.removeRange(0, rawWaveBuffer.length - 512);
        }
        notifyListeners();
      }));
      _subs.add(_sdk.memsStream.listen((m) {
        if (m['type'] == 'gravity') {
          memsPose = memsPose.copyWith(
            gx: (m['x'] as num?)?.toDouble(),
            gy: (m['y'] as num?)?.toDouble(),
            gz: (m['z'] as num?)?.toDouble(),
          );
        } else if (m['type'] == 'quaternion') {
          memsPose = memsPose.copyWith(
            q0: (m['q0'] as num?)?.toDouble(),
            q1: (m['q1'] as num?)?.toDouble(),
            q2: (m['q2'] as num?)?.toDouble(),
            q3: (m['q3'] as num?)?.toDouble(),
          );
        }
        notifyListeners();
      }));
      _subs.add(_sdk.otaStream.listen((m) {
        otaProgress = OtaProgressModel(
          state: (m['state'] as String?) ?? 'IDLE',
          percent: (m['percent'] as num?)?.toInt() ?? 0,
          message: (m['message'] as String?) ?? '',
        );
        notifyListeners();
      }));
      sdkReady = await _sdk.init(enableDebugLog: true);
      _log('[Native] ZKBrainManager.init() -> $sdkReady');
    } catch (e) {
      _log('[Bridge] Running without native plugin attached: $e');
    }
  }

  void _handleStateEvent(Map<String, dynamic> ev) {
    final kind = ev['event'] as String?;
    if (kind == 'connState') {
      connStateLabel = (ev['state'] as String?) ?? 'DISCONNECTED';
      if (connStateLabel == 'READY' || connStateLabel == 'CONNECTED') {
        connectionState = BleConnectionState.connected;
      } else if (connStateLabel == 'CONNECTING' || connStateLabel == 'DISCOVERING_SERVICES') {
        connectionState = BleConnectionState.connecting;
      } else {
        connectionState = BleConnectionState.disconnected;
      }
      if (ev['device'] is Map) {
        connectedDevice = ScannedDevice.fromMap(Map<String, dynamic>.from(ev['device'] as Map));
      }
    } else if (kind == 'scanState') {
      isScanning = (ev['state'] as String?) == 'SCANNING';
    } else if (kind == 'scannedDevices') {
      final list = (ev['devices'] as List? ?? []);
      scanResults = list.map((e) => ScannedDevice.fromMap(Map<String, dynamic>.from(e as Map))).toList();
    } else if (kind == 'dfuDevices') {
      final list = (ev['devices'] as List? ?? []);
      dfuDevices = list.map((e) => ScannedDevice.fromMap(Map<String, dynamic>.from(e as Map))).toList();
    } else if (kind == 'commandResponse') {
      lastCommandResponse = (ev['text'] as String?) ?? '';
      _log('[RX <<] $lastCommandResponse');
    } else if (kind == 'hardwareError') {
      _log('[HW_ERR] ${ev['code']}: ${ev['message']}');
    } else if (kind == 'disconnected') {
      _log('[BLE_DISC] reason=${ev['reason']}');
      connectedDevice = null;
      connectionState = BleConnectionState.disconnected;
    }
    notifyListeners();
  }

  void _log(String msg) {
    terminalLogs.add(msg);
    if (terminalLogs.length > 200) terminalLogs.removeAt(0);
    notifyListeners();
  }

  Future<bool> ensureBluetoothPermissions() async {
    if (!kIsWeb && Platform.isAndroid) {
      final s = await [Permission.bluetoothScan, Permission.bluetoothConnect, Permission.locationWhenInUse].request();
      final ok = (s[Permission.bluetoothScan]?.isGranted ?? false) && (s[Permission.bluetoothConnect]?.isGranted ?? false);
      if (!ok) _log('[Permission] Missing Android BLE permissions.');
      return ok;
    }
    if (!kIsWeb && Platform.isIOS) {
      return (await Permission.bluetooth.request()).isGranted;
    }
    return true;
  }

  Future<void> startScan({int timeoutMs = 10000}) async {
    if (!await ensureBluetoothPermissions()) return;
    scanResults = [];
    isScanning = true;
    notifyListeners();
    await _sdk.startScan(timeoutMs: timeoutMs);
  }

  Future<void> stopScan() => _sdk.stopScan();
  Future<void> connect(String address) => _sdk.connect(address);
  Future<void> disconnect() => _sdk.disconnect();

  Future<void> sendConfig(Map<String, String> config) async {
    _log('[TX >>] $config');
    await _sdk.sendConfigCommand(config);
  }

  Future<void> sendAscii(String cmd) async {
    _log('[TX >>] $cmd');
    await _sdk.writeAscii(cmd);
  }

  Future<void> sendRawBytes(List<int> bytes, {String? label}) async {
    final hex = bytes.map((b) => b.toRadixString(16).padLeft(2, '0').toUpperCase()).join(' ');
    _log('[TX 20B >>] ${label ?? ''} [$hex]');
    await _sdk.writeBytes(bytes);
  }

  /// NeuroSky 20-byte XMW standard ignition (0x15 Raw + 0x17 Band)
  Future<void> igniteXmw20b() async {
    await sendRawBytes([0x15, 0x01], label: 'Raw ON');
    await Future.delayed(const Duration(milliseconds: 120));
    await sendRawBytes([0x17, 0x01], label: 'Band ON');
  }

  Future<void> stopXmw20b() async {
    await sendRawBytes([0x16, 0x00], label: 'Raw OFF');
    await Future.delayed(const Duration(milliseconds: 120));
    await sendRawBytes([0x18, 0x00], label: 'Band OFF');
  }

  Future<void> setChannel(String channel) async {
    activeChannel = channel;
    notifyListeners();
    if (connectionState == BleConnectionState.connected) {
      await sendConfig({'eeg_channel': channel});
    }
  }

  void _appendMetricHistory(BrainData d) {
    final w = d.waves;
    final updates = <String, double>{
      'Signal': d.signalQuality.toDouble(),
      'Attention': d.attention.toDouble(),
      'Meditation': d.meditation.toDouble(),
      'Delta': w.delta.toDouble(),
      'Theta': w.theta.toDouble(),
      'LowAlpha': w.lowAlpha.toDouble(),
      'HighAlpha': w.highAlpha.toDouble(),
      'LowBeta': w.lowBeta.toDouble(),
      'HighBeta': w.highBeta.toDouble(),
      'LowGamma': w.lowGamma.toDouble(),
      'MidGamma': w.middleGamma.toDouble(),
    };
    updates.forEach((key, val) {
      final buf = metricHistoryBuffers[key];
      if (buf != null) {
        buf.add(val);
        if (buf.length > maxHistoryPoints) {
          buf.removeAt(0);
        }
      }
    });
  }

  void toggleChartMetric(String metric) {
    if (enabledChartMetrics.contains(metric)) {
      enabledChartMetrics.remove(metric);
    } else {
      enabledChartMetrics.add(metric);
    }
    notifyListeners();
  }

  Future<void> runSelfCheckAndExport() async {
    selfCheckReport = await _sdk.runSelfCheck();
    _log('[SelfCheck] allPassed=${selfCheckReport['allPassed']}');
    notifyListeners();
  }

  Future<String?> exportDiagnosticsZip() async {
    final path = await _sdk.exportDiagnosticArchive();
    _log('[Diagnostics] Exported ZIP -> $path');
    return path;
  }

  // System A: Account RecordManager
  Future<void> toggleLocalRecord() async {
    if (!isLocalRecording) {
      await _sdk.recordStart();
      isLocalRecording = true;
      _log('[RecordManager] Started + Baseline (eyes_open)');
    } else {
      final r = await _sdk.recordFinish();
      isLocalRecording = false;
      _log('[RecordManager] Finished ZIP=${r['zipPath']} dur=${r['durationSeconds']}s');
    }
    notifyListeners();
  }

  // System B: S3 CloudRecordManager + Offline Queue
  Future<void> toggleCloudRecord(String userId) async {
    if (!isCloudRecording) {
      activeCloudSessionId = await _sdk.cloudStart(userId: userId);
      isCloudRecording = true;
      _log('[CloudRecord] Started session=$activeCloudSessionId');
    } else {
      final res = await _sdk.cloudFinishAndUpload();
      isCloudRecording = false;
      _log('[CloudRecord] Upload=${res['uploadSuccess']} offline=${res['isOfflineSession']}');
      await refreshPendingCloud();
    }
    notifyListeners();
  }

  Future<void> refreshPendingCloud() async {
    pendingCloudSessions = await _sdk.cloudListPending();
    notifyListeners();
  }

  Future<void> syncPendingCloud() async {
    final n = await _sdk.cloudSyncAllPending();
    _log('[CloudRecord] Synced $n pending offline session(s).');
    await refreshPendingCloud();
  }

  // Stability Stress Cycle Runner (aligned with BleCycleStressRunner)
  Future<void> startCycleStress(String targetAddress, {int rounds = 5}) async {
    if (isCycleStressRunning) return;
    isCycleStressRunning = true;
    stressTotalRounds = rounds;
    stressCurrentRound = 0;
    stressPassCount = 0;
    stressFailCount = 0;
    notifyListeners();

    for (var i = 1; i <= rounds && isCycleStressRunning; i++) {
      stressCurrentRound = i;
      _log('[Stress] Round $i/$rounds connecting $targetAddress...');
      await _sdk.connect(targetAddress);
      await Future.delayed(const Duration(seconds: 6));
      if (connectionState == BleConnectionState.connected && _rawCount >= 0) {
        stressPassCount++;
        _log('[Stress] Round $i PASS');
      } else {
        stressFailCount++;
        _log('[Stress] Round $i FAIL ($connStateLabel)');
      }
      await _sdk.disconnect();
      await Future.delayed(const Duration(seconds: 2));
    }
    isCycleStressRunning = false;
    notifyListeners();
  }

  void stopCycleStress() {
    isCycleStressRunning = false;
    notifyListeners();
  }

  Future<void> startDfuScan() => _sdk.startScanDfu();
  Future<void> startOta(String address, String filePath, {String? sn}) =>
      _sdk.startOtaUpgrade(address: address, filePath: filePath, targetSn: sn);
  Future<void> abortOta() => _sdk.abortOta();

  @override
  void dispose() {
    _rateTimer?.cancel();
    for (final s in _subs) {
      s.cancel();
    }
    super.dispose();
  }
}
