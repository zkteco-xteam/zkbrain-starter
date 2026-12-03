/// 8-band EEG absolute power model aligned with MultiBrainEeg.brainWaves
class BrainWaves {
  final int delta;
  final int theta;
  final int lowAlpha;
  final int highAlpha;
  final int lowBeta;
  final int highBeta;
  final int lowGamma;
  final int middleGamma;

  const BrainWaves({
    this.delta = 0,
    this.theta = 0,
    this.lowAlpha = 0,
    this.highAlpha = 0,
    this.lowBeta = 0,
    this.highBeta = 0,
    this.lowGamma = 0,
    this.middleGamma = 0,
  });

  factory BrainWaves.fromMap(Map<String, dynamic> map) => BrainWaves(
        delta: (map['delta'] as num?)?.toInt() ?? 0,
        theta: (map['theta'] as num?)?.toInt() ?? 0,
        lowAlpha: (map['lowAlpha'] as num?)?.toInt() ?? 0,
        highAlpha: (map['highAlpha'] as num?)?.toInt() ?? 0,
        lowBeta: (map['lowBeta'] as num?)?.toInt() ?? 0,
        highBeta: (map['highBeta'] as num?)?.toInt() ?? 0,
        lowGamma: (map['lowGamma'] as num?)?.toInt() ?? 0,
        middleGamma: (map['middleGamma'] as num?)?.toInt() ?? 0,
      );
}

/// 1Hz cognitive & physiological metrics aligned with MultiBrainEeg
class BrainData {
  final int attention;
  final int meditation;
  final int signalQuality;
  final int batteryCapacity;
  final int heartRateBpm;
  final double temperature;
  final BrainWaves waves;

  const BrainData({
    this.attention = 0,
    this.meditation = 0,
    this.signalQuality = 200,
    this.batteryCapacity = 0,
    this.heartRateBpm = 0,
    this.temperature = 0.0,
    this.waves = const BrainWaves(),
  });

  factory BrainData.fromMap(Map<String, dynamic> map) => BrainData(
        attention: (map['attentionLevel'] as num?)?.toInt() ?? 0,
        meditation: (map['meditationDepth'] as num?)?.toInt() ?? 0,
        signalQuality: (map['signal'] as num?)?.toInt() ?? 200,
        batteryCapacity: (map['batteryCapacity'] as num?)?.toInt() ?? 0,
        heartRateBpm: (map['heartRateBPM'] as num?)?.toInt() ?? 0,
        temperature: (map['temperature'] as num?)?.toDouble() ?? 0.0,
        waves: BrainWaves.fromMap(map),
      );

  int get fatigueIndex {
    final active = (waves.lowBeta + waves.highBeta + waves.lowAlpha).clamp(1, 9999999);
    return ((waves.theta / active) * 80).toInt().clamp(0, 100);
  }

  String get flowState {
    if (attention >= 75 && meditation >= 60) return 'Deep Flow';
    if (attention >= 65) return 'Focused';
    if (meditation >= 70) return 'Meditation';
    if (fatigueIndex >= 65) return 'Fatigued';
    return 'Normal';
  }
}

class ScannedDevice {
  final String name;
  final String address;
  final int rssi;
  final String sn;
  final String category;
  final String manufacturer;

  const ScannedDevice({
    required this.name,
    required this.address,
    this.rssi = -100,
    this.sn = '',
    this.category = 'ZK_BRAIN_EEG',
    this.manufacturer = 'OTHER',
  });

  factory ScannedDevice.fromMap(Map<String, dynamic> map) => ScannedDevice(
        name: (map['name'] as String?) ?? 'Unknown',
        address: (map['address'] as String?) ?? '',
        rssi: (map['rssi'] as num?)?.toInt() ?? -100,
        sn: (map['sn'] as String?) ?? '',
        category: (map['category'] as String?) ?? 'ZK_BRAIN_EEG',
        manufacturer: (map['manufacturer'] as String?) ?? 'OTHER',
      );
}

class MemsPose {
  final double gx;
  final double gy;
  final double gz;
  final double q0;
  final double q1;
  final double q2;
  final double q3;

  const MemsPose({
    this.gx = 0,
    this.gy = 0,
    this.gz = 0,
    this.q0 = 1,
    this.q1 = 0,
    this.q2 = 0,
    this.q3 = 0,
  });

  MemsPose copyWith({double? gx, double? gy, double? gz, double? q0, double? q1, double? q2, double? q3}) =>
      MemsPose(
        gx: gx ?? this.gx,
        gy: gy ?? this.gy,
        gz: gz ?? this.gz,
        q0: q0 ?? this.q0,
        q1: q1 ?? this.q1,
        q2: q2 ?? this.q2,
        q3: q3 ?? this.q3,
      );
}

class OtaProgressModel {
  final String state;
  final int percent;
  final String message;

  const OtaProgressModel({this.state = 'IDLE', this.percent = 0, this.message = ''});
}
