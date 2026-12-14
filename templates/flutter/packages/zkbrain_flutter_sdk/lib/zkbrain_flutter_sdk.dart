import 'dart:async';
import 'dart:typed_data';
import 'package:flutter/services.dart';

/// ZKBrain Official Flutter SDK Client (1:1 Native AAR & XCFramework Bridge).
class ZKBrainFlutterSdk {
  ZKBrainFlutterSdk._();
  static final ZKBrainFlutterSdk instance = ZKBrainFlutterSdk._();

  static const MethodChannel _methods = MethodChannel('com.zkteco.zkbrain/methods');
  static const EventChannel _stateCh = EventChannel('com.zkteco.zkbrain/events/state');
  static const EventChannel _brainCh = EventChannel('com.zkteco.zkbrain/events/brain');
  static const EventChannel _rawBatchCh = EventChannel('com.zkteco.zkbrain/events/raw_batch');
  static const EventChannel _memsCh = EventChannel('com.zkteco.zkbrain/events/mems');
  static const EventChannel _otaCh = EventChannel('com.zkteco.zkbrain/events/ota');

  Stream<Map<String, dynamic>> get stateStream =>
      _stateCh.receiveBroadcastStream().map((e) => Map<String, dynamic>.from(e as Map));

  Stream<Map<String, dynamic>> get brainStream =>
      _brainCh.receiveBroadcastStream().map((e) => Map<String, dynamic>.from(e as Map));

  Stream<Int32List> get rawBatchStream => _rawBatchCh.receiveBroadcastStream().map((e) {
        if (e is Int32List) return e;
        return Int32List.fromList((e as List).cast<int>());
      });

  Stream<Map<String, dynamic>> get memsStream =>
      _memsCh.receiveBroadcastStream().map((e) => Map<String, dynamic>.from(e as Map));

  Stream<Map<String, dynamic>> get otaStream =>
      _otaCh.receiveBroadcastStream().map((e) => Map<String, dynamic>.from(e as Map));

  Future<bool> init({bool enableDebugLog = true}) async {
    final ok = await _methods.invokeMethod<bool>('init', {'enableDebugLog': enableDebugLog});
    return ok ?? false;
  }

  Future<void> startScan({int timeoutMs = 10000, bool continuous = false}) =>
      _methods.invokeMethod('startScan', {'timeoutMs': timeoutMs, 'continuous': continuous});

  Future<void> stopScan() => _methods.invokeMethod('stopScan');
  Future<void> connect(String address) => _methods.invokeMethod('connect', {'address': address});
  Future<void> connectBySn(String sn) => _methods.invokeMethod('connectBySn', {'sn': sn});
  Future<void> disconnect({String? address}) => _methods.invokeMethod('disconnect', {'address': address});

  Future<void> sendConfigCommand(Map<String, String> config) =>
      _methods.invokeMethod('sendConfigCommand', {'config': config});

  Future<void> writeAscii(String command, {String? address}) =>
      _methods.invokeMethod('writeAscii', {'address': address, 'command': command});

  Future<void> writeBytes(List<int> bytes, {String? address}) =>
      _methods.invokeMethod('writeBytes', {'address': address, 'bytes': Uint8List.fromList(bytes)});

  Future<void> queryHardwareErrorStatus() => _methods.invokeMethod('queryHardwareErrorStatus');

  Future<void> startScanDfu({int timeoutMs = 15000, String? targetSn}) =>
      _methods.invokeMethod('startScanDfu', {'timeoutMs': timeoutMs, 'targetSn': targetSn});

  Future<void> stopScanDfu() => _methods.invokeMethod('stopScanDfu');

  Future<void> startOtaUpgrade({required String address, required String filePath, String? targetSn}) =>
      _methods.invokeMethod('startOtaUpgrade', {'address': address, 'filePath': filePath, 'targetSn': targetSn});

  Future<void> abortOta() => _methods.invokeMethod('abortOta');

  Future<Map<String, dynamic>> runSelfCheck() async {
    final res = await _methods.invokeMapMethod<String, dynamic>('runSelfCheck');
    return res ?? <String, dynamic>{};
  }

  Future<String> exportDiagnosticReport() async =>
      await _methods.invokeMethod<String>('exportDiagnosticReport') ?? '';

  Future<String?> exportDiagnosticArchive({String? outputPath}) =>
      _methods.invokeMethod<String>('exportDiagnosticArchive', {'outputPath': outputPath});

  // 体系 A: 个人版/企业版账号与业务录制管理
  Future<Map<String, dynamic>> recordLoginAndList(String email, String password) async =>
      await _methods.invokeMapMethod<String, dynamic>('recordLoginAndList', {'email': email, 'password': password}) ?? {};

  Future<void> recordStart({String scene = 'focus', String condition = 'eyes_open'}) =>
      _methods.invokeMethod('recordStart', {'scene': scene, 'condition': condition});

  Future<void> recordMarkTask({String taskName = 'task', int taskCode = 61}) =>
      _methods.invokeMethod('recordMarkTask', {'taskName': taskName, 'taskCode': taskCode});

  Future<Map<String, dynamic>> recordFinish() async =>
      await _methods.invokeMapMethod<String, dynamic>('recordFinish') ?? {};

  // 体系 B: S3 存储桶直传与离线自愈队列
  Future<void> cloudConfigClient({
    String baseUrl = 'https://brainscape.zktecoiot.com',
    required String clientKey,
    required String clientSecret,
  }) =>
      _methods.invokeMethod('cloudConfigClient', {
        'baseUrl': baseUrl,
        'clientKey': clientKey,
        'clientSecret': clientSecret,
      });

  Future<void> cloudConfigClientWithToken({
    String baseUrl = 'https://brainscape.zktecoiot.com',
    required String token,
    required String signatureSecret,
    int expiresInSeconds = 7200,
  }) =>
      _methods.invokeMethod('cloudConfigClientWithToken', {
        'baseUrl': baseUrl,
        'token': token,
        'signatureSecret': signatureSecret,
        'expiresInSeconds': expiresInSeconds,
      });

  Future<void> cloudSetExternalToken({
    required String token,
    required String signatureSecret,
    int expiresInSeconds = 7200,
    String baseUrl = 'https://brainscape.zktecoiot.com',
  }) =>
      _methods.invokeMethod('cloudSetExternalToken', {
        'token': token,
        'signatureSecret': signatureSecret,
        'expiresInSeconds': expiresInSeconds,
        'baseUrl': baseUrl,
      });

  Future<bool> cloudHasBaseline({required String userId}) async =>
      await _methods.invokeMethod<bool>('cloudHasBaseline', {'userId': userId}) ?? false;

  Future<String> cloudStartBaseline({required String userId, String? sn}) async =>
      await _methods.invokeMethod<String>('cloudStartBaseline', {'userId': userId, 'sn': sn}) ?? '';

  Future<Map<String, dynamic>> cloudFinishBaselineAndUpload({bool pollUntilEnabled = false}) async =>
      await _methods.invokeMapMethod<String, dynamic>(
        'cloudFinishBaselineAndUpload',
        {'pollUntilEnabled': pollUntilEnabled},
      ) ??
      {};

  Future<List<Map<String, dynamic>>> cloudFetchUserBaselines({
    required String userId,
    int limit = 100,
    int offset = 0,
  }) async {
    final raw = await _methods.invokeListMethod<dynamic>('cloudFetchUserBaselines', {
          'userId': userId,
          'limit': limit,
          'offset': offset,
        }) ??
        [];
    return raw.map((e) => Map<String, dynamic>.from(e as Map)).toList();
  }

  Future<String> cloudStart({
    required String userId,
    String scene = 'focus',
    String taskType = 'freestyle',
    String? sn,
    int sampleRate = 256,
  }) async =>
      await _methods.invokeMethod<String>('cloudStart', {
        'userId': userId,
        'scene': scene,
        'taskType': taskType,
        'sn': sn,
        'sampleRate': sampleRate,
      }) ??
      '';

  Future<Map<String, dynamic>> cloudFinishAndUpload({
    String language = 'cn',
    bool pollResult = false,
  }) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudFinishAndUpload', {
        'language': language,
        'pollResult': pollResult,
      }) ??
      {};

  Future<void> cloudCancel() => _methods.invokeMethod('cloudCancel');

  Future<void> cloudMarkEvent({required String eventName, required int eventCode}) =>
      _methods.invokeMethod('cloudMarkEvent', {'eventName': eventName, 'eventCode': eventCode});

  Future<Map<String, dynamic>> cloudStartAnalysis({
    required String sessionId,
    String language = 'cn',
  }) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudStartAnalysis', {
        'sessionId': sessionId,
        'language': language,
      }) ??
      {};

  Future<Map<String, dynamic>> cloudFetchSessionHistory({
    int page = 1,
    int pageSize = 20,
  }) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudFetchSessionHistory', {
        'page': page,
        'pageSize': pageSize,
      }) ??
      {};

  Future<List<Map<String, dynamic>>> cloudFetchUserSessionHistory({
    required String userId,
    int limit = 100,
    int offset = 0,
  }) async {
    final raw = await _methods.invokeListMethod<dynamic>('cloudFetchUserSessionHistory', {
          'userId': userId,
          'limit': limit,
          'offset': offset,
        }) ??
        [];
    return raw.map((e) => Map<String, dynamic>.from(e as Map)).toList();
  }

  Future<Map<String, dynamic>> cloudFetchSessionDetail({required String sessionId}) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudFetchSessionDetail', {
        'sessionId': sessionId,
      }) ??
      {};

  Future<Map<String, dynamic>> cloudFetchReportPresign({required String sessionId}) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudFetchReportPresign', {
        'sessionId': sessionId,
      }) ??
      {};

  Future<Map<String, dynamic>> cloudPollReportPresign({required String sessionId}) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudPollReportPresign', {
        'sessionId': sessionId,
      }) ??
      {};

  Future<List<Map<String, dynamic>>> cloudListPending() async {
    final raw = await _methods.invokeListMethod<dynamic>('cloudListPending') ?? [];
    return raw.map((e) => Map<String, dynamic>.from(e as Map)).toList();
  }

  Future<int> cloudSyncAllPending() async =>
      await _methods.invokeMethod<int>('cloudSyncAllPending') ?? 0;

  Future<Map<String, dynamic>> cloudRetryPending({required String sessionId}) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudRetryPending', {
        'sessionId': sessionId,
      }) ??
      {};

  Future<void> cloudDeletePending({required String sessionId}) =>
      _methods.invokeMethod('cloudDeletePending', {'sessionId': sessionId});

  Future<List<Map<String, dynamic>>> cloudListPendingBaselines() async {
    final raw = await _methods.invokeListMethod<dynamic>('cloudListPendingBaselines') ?? [];
    return raw.map((e) => Map<String, dynamic>.from(e as Map)).toList();
  }

  Future<int> cloudSyncAllPendingBaselines() async =>
      await _methods.invokeMethod<int>('cloudSyncAllPendingBaselines') ?? 0;

  Future<Map<String, dynamic>> cloudRegisterDevice({
    required String sn,
    String? name,
    String userId = '',
  }) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudRegisterDevice', {
        'sn': sn,
        'name': name,
        'userId': userId,
      }) ??
      {};

  Future<Map<String, dynamic>> cloudFetchDeviceBySn({required String sn}) async =>
      await _methods.invokeMapMethod<String, dynamic>('cloudFetchDeviceBySn', {'sn': sn}) ?? {};
}
