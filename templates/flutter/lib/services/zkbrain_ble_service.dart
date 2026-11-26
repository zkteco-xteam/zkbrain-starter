import 'dart:async';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'package:permission_handler/permission_handler.dart';
import '../models/brain_data.dart';

enum BleConnectionState { disconnected, connecting, connected }

/// ZKBrain BLE communication and protocol dispatch service
class ZKBrainBleService extends ChangeNotifier {
  BleConnectionState connectionState = BleConnectionState.disconnected;
  BluetoothDevice? connectedDevice;
  List<ScanResult> scanResults = [];
  bool isScanning = false;

  BrainData currentBrainData = const BrainData();
  final List<double> rawWaveBuffer = [];
  int sampleRate = 0;
  int _rawCount = 0;

  StreamSubscription? _scanSub;
  StreamSubscription? _dataSub;
  Timer? _rateTimer;

  ZKBrainBleService() {
    _rateTimer = Timer.periodic(const Duration(seconds: 1), (timer) {
      sampleRate = _rawCount;
      _rawCount = 0;
      notifyListeners();
    });
  }

  /// Request runtime Bluetooth and Location permissions across Android & iOS
  Future<bool> ensureBluetoothPermissions() async {
    if (!kIsWeb && Platform.isAndroid) {
      final statuses = await [
        Permission.bluetoothScan,
        Permission.bluetoothConnect,
        Permission.locationWhenInUse,
      ].request();

      final bleGranted = (statuses[Permission.bluetoothScan]?.isGranted ?? false) &&
          (statuses[Permission.bluetoothConnect]?.isGranted ?? false);
      final locGranted = statuses[Permission.locationWhenInUse]?.isGranted ?? false;

      // On Android 12+, bluetoothScan & bluetoothConnect are mandatory; fail if not granted
      if (!bleGranted) {
        lastCommandResponse = "[Permission] Bluetooth Scan and Connect permissions are required. Please grant in settings.";
        notifyListeners();
        return false;
      }
    } else if (!kIsWeb && Platform.isIOS) {
      final status = await Permission.bluetooth.request();
      if (!status.isGranted) {
        lastCommandResponse = "[Permission] Please allow Bluetooth access in iOS Settings.";
        notifyListeners();
        return false;
      }
    }

    final adapterState = await FlutterBluePlus.adapterState.first;
    if (adapterState != BluetoothAdapterState.on) {
      lastCommandResponse = "[Bluetooth Disabled] Please turn on Bluetooth in system settings.";
      notifyListeners();
      return false;
    }
    return true;
  }

  static const List<String> bciWhitelistPrefixes = [
    "ZKBrain", "XMind", "XFocus", "XSleep", "BrainLink", "MindWave", "xpain", "MW", "TGAM"
  ];

  /// Start scanning nearby BLE BCI devices
  Future<void> startScan() async {
    final hasPerm = await ensureBluetoothPermissions();
    if (!hasPerm) return;

    scanResults.clear();
    isScanning = true;
    notifyListeners();

    _scanSub?.cancel();
    _scanSub = FlutterBluePlus.scanResults.listen((results) {
      scanResults = results.where((r) {
        final name = r.device.platformName.isNotEmpty ? r.device.platformName : r.advertisementData.advName;
        if (name.isEmpty) return false;
        return bciWhitelistPrefixes.any((p) => name.toLowerCase().startsWith(p.toLowerCase()));
      }).toList();
      notifyListeners();
    });

    await FlutterBluePlus.startScan(timeout: const Duration(seconds: 10));
    isScanning = false;
    notifyListeners();
  }

  Future<void> stopScan() async {
    await FlutterBluePlus.stopScan();
    isScanning = false;
    notifyListeners();
  }

  BluetoothCharacteristic? _writeCharacteristic;
  BluetoothCharacteristic? _notifyCharacteristic;
  String lastCommandResponse = "No response received yet.";
  final List<int> _rxBuffer = [];

  /// Connect to selected BLE device
  Future<void> connect(BluetoothDevice device) async {
    await stopScan();
    connectionState = BleConnectionState.connecting;
    notifyListeners();

    try {
      await device.connect(autoConnect: false);
      connectedDevice = device;
      connectionState = BleConnectionState.connected;
      notifyListeners();

      final services = await device.discoverServices();
      BluetoothCharacteristic? targetWrite;
      BluetoothCharacteristic? targetNotify;

      // Match UART characteristics with priority for NUS and standard BCI UUIDs
      for (final service in services) {
        for (final char in service.characteristics) {
          final uuid = char.uuid.str.toLowerCase();
          final canWrite = char.properties.write || char.properties.writeWithoutResponse;
          final canNotify = char.properties.notify || char.properties.indicate;

          if (uuid.contains("6e400002") || uuid.contains("ffe2") || uuid.contains("fff2")) {
            targetWrite = char;
          } else if (targetWrite == null && canWrite) {
            targetWrite = char;
          }

          if (uuid.contains("6e400003") ||
              uuid.contains("ffe1") ||
              uuid.contains("fff1") ||
              uuid.contains("fff4")) {
            targetNotify = char;
          } else if (targetNotify == null && canNotify) {
            targetNotify = char;
          }
        }
      }

      _writeCharacteristic = targetWrite;
      _notifyCharacteristic = targetNotify;

      if (_notifyCharacteristic != null) {
        await _notifyCharacteristic!.setNotifyValue(true);
        await _dataSub?.cancel();
        _dataSub = _notifyCharacteristic!.lastValueStream.listen(_onDataReceived);
      }

      // Auto-ignition sequence for NeuroSky MindWave / XMW hardware: 0x15 (Raw) + 0x17 (Band)
      Future.delayed(const Duration(milliseconds: 350), () async {
        try {
          await sendXmwCommand(0x15, "Auto-ignition Raw (0x15)");
          await Future.delayed(const Duration(milliseconds: 150));
          await sendXmwCommand(0x17, "Auto-ignition Band (0x17)");
        } catch (e) {
          debugPrint("Auto-ignition failed: $e");
        }
      });
    } catch (e) {
      debugPrint("BLE connection error: $e");
      connectionState = BleConnectionState.disconnected;
      notifyListeners();
    }
  }

  /// Send key-value configuration commands (ASCII protocol)
  Future<void> sendConfigCommand(Map<String, String> config) async {
    for (final entry in config.entries) {
      final cmd = "${entry.key}:${entry.value};\n";
      await sendCommandString(cmd, "Config: ${entry.key}:${entry.value}");
    }
  }

  /// Send 20-byte binary XMW commands (NeuroSky / MindWave series)
  Future<void> sendXmwCommand(int opCode, [String desc = ""]) async {
    final packet = List<int>.filled(20, 0);
    packet[0] = 0x77;
    packet[1] = 0x01;
    packet[2] = opCode & 0xFF;
    int sum = 0;
    for (int i = 1; i <= 18; i++) {
      sum += packet[i];
    }
    packet[19] = (sum ^ 0xFF) & 0xFF;

    await sendCommandBytes(packet, desc.isNotEmpty ? desc : "XMW OpCode 0x${opCode.toRadixString(16).toUpperCase()}");
  }

  /// Write byte stream to peripheral characteristic
  Future<void> sendCommandBytes(List<int> bytes, [String desc = ""]) async {
    if (_writeCharacteristic != null) {
      await _writeCharacteristic!.write(bytes, withoutResponse: false);
      lastCommandResponse = "[TX >>] ${desc.isNotEmpty ? desc : bytes.toString()}";
      notifyListeners();
    } else {
      lastCommandResponse = "[Disconnected] Cannot send: $desc";
      notifyListeners();
    }
  }

  Future<void> sendCommandString(String text, [String desc = ""]) async {
    await sendCommandBytes(text.codeUnits, desc.isNotEmpty ? desc : text.trim());
  }

  Future<void> disconnect() async {
    await _dataSub?.cancel();
    await connectedDevice?.disconnect();
    connectedDevice = null;
    connectionState = BleConnectionState.disconnected;
    notifyListeners();
  }

  void _onDataReceived(List<int> bytes) {
    if (bytes.isEmpty) return;
    _rxBuffer.addAll(bytes);
    _parseBuffer();
  }

  void _parseBuffer() {
    bool hasUpdate = false;
    while (_rxBuffer.length >= 3) {
      // Find 0xAA 0xAA preamble
      if (_rxBuffer[0] != 0xAA || _rxBuffer[1] != 0xAA) {
        _rxBuffer.removeAt(0);
        continue;
      }

      final pLength = _rxBuffer[2];
      if (pLength > 169) {
        // Invalid payload length in ThinkGear protocol
        _rxBuffer.removeAt(0);
        continue;
      }

      final packetTotalLen = 3 + pLength + 1;
      if (_rxBuffer.length < packetTotalLen) {
        // Wait for more incoming bytes
        break;
      }

      // Verify checksum
      int sum = 0;
      for (int i = 3; i < 3 + pLength; i++) {
        sum += _rxBuffer[i];
      }
      final expectedChecksum = (~sum) & 0xFF;
      final actualChecksum = _rxBuffer[3 + pLength];

      if (expectedChecksum != actualChecksum) {
        _rxBuffer.removeAt(0);
        continue;
      }

      // Checksum verified! Parse payload bytes
      int att = currentBrainData.attention;
      int med = currentBrainData.meditation;
      int quality = currentBrainData.signalQuality;
      BrainWaves waves = currentBrainData.waves;

      int idx = 3;
      final end = 3 + pLength;
      while (idx < end) {
        final code = _rxBuffer[idx++];
        if (code == 0x02) {
          // Signal quality
          if (idx < end) quality = _rxBuffer[idx++];
        } else if (code == 0x04) {
          // Attention
          if (idx < end) att = _rxBuffer[idx++];
        } else if (code == 0x05) {
          // Meditation
          if (idx < end) med = _rxBuffer[idx++];
        } else if (code == 0x80) {
          // Raw wave (16-bit signed integer)
          if (idx < end) {
            final vLength = _rxBuffer[idx++];
            if (vLength == 2 && idx + 1 < end) {
              final rawVal = (_rxBuffer[idx] << 8) | _rxBuffer[idx + 1];
              final signedRaw = rawVal >= 32768 ? rawVal - 65536 : rawVal;
              _rawCount++;
              rawWaveBuffer.add(signedRaw.toDouble());
              if (rawWaveBuffer.length > 500) {
                rawWaveBuffer.removeAt(0);
              }
              idx += 2;
              hasUpdate = true;
            }
          }
        } else if (code == 0x83) {
          // ASIC EEG 8-band power (24 bytes: 8 x 3-byte unsigned big-endian)
          if (idx < end) {
            final vLength = _rxBuffer[idx++];
            if (vLength == 24 && idx + 24 <= end) {
              int parse3Bytes(int offset) {
                return (_rxBuffer[offset] << 16) | (_rxBuffer[offset + 1] << 8) | _rxBuffer[offset + 2];
              }
              waves = BrainWaves(
                delta: parse3Bytes(idx),
                theta: parse3Bytes(idx + 3),
                lowAlpha: parse3Bytes(idx + 6),
                highAlpha: parse3Bytes(idx + 9),
                lowBeta: parse3Bytes(idx + 12),
                highBeta: parse3Bytes(idx + 15),
                lowGamma: parse3Bytes(idx + 18),
                middleGamma: parse3Bytes(idx + 21),
              );
              idx += 24;
              hasUpdate = true;
            }
          }
        }
      }

      currentBrainData = BrainData(
        attention: att,
        meditation: med,
        signalQuality: quality,
        waves: waves,
      );
      hasUpdate = true;

      // Consume valid packet
      _rxBuffer.removeRange(0, packetTotalLen);
    }

    if (hasUpdate) {
      notifyListeners();
    }
  }

  void updateDemoData(BrainData data) {
    currentBrainData = data;
    notifyListeners();
  }

  @override
  void dispose() {
    _scanSub?.cancel();
    _dataSub?.cancel();
    _rateTimer?.cancel();
    super.dispose();
  }
}
