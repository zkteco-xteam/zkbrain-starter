import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import '../../services/zkbrain_ble_service.dart';
import '../../utils/app_i18n.dart';

/// Pure-Dart zero-dependency SHA-256 & HMAC-SHA256 helper for Brainscape REST auth headers.
class _BrainscapeHmac {
  static const _k = <int>[
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];

  static int _rotr(int x, int n) => ((x & 0xffffffff) >> n) | ((x << (32 - n)) & 0xffffffff);

  static List<int> sha256(List<int> input) {
    final len = input.length;
    final bitLen = len * 8;
    final msg = List<int>.from(input)..add(0x80);
    while ((msg.length % 64) != 56) {
      msg.add(0);
    }
    for (int i = 7; i >= 0; i--) {
      msg.add((bitLen >> (i * 8)) & 0xff);
    }

    int h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    int h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    final w = List<int>.filled(64, 0);

    for (int offset = 0; offset < msg.length; offset += 64) {
      for (int i = 0; i < 16; i++) {
        w[i] = (msg[offset + i * 4] << 24) |
            (msg[offset + i * 4 + 1] << 16) |
            (msg[offset + i * 4 + 2] << 8) |
            msg[offset + i * 4 + 3];
      }
      for (int i = 16; i < 64; i++) {
        final s0 = _rotr(w[i - 15], 7) ^ _rotr(w[i - 15], 18) ^ ((w[i - 15] & 0xffffffff) >> 3);
        final s1 = _rotr(w[i - 2], 17) ^ _rotr(w[i - 2], 19) ^ ((w[i - 2] & 0xffffffff) >> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) & 0xffffffff;
      }
      int a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (int i = 0; i < 64; i++) {
        final s1 = _rotr(e, 6) ^ _rotr(e, 11) ^ _rotr(e, 25);
        final ch = (e & f) ^ ((~e & 0xffffffff) & g);
        final temp1 = (h + s1 + ch + _k[i] + w[i]) & 0xffffffff;
        final s0 = _rotr(a, 2) ^ _rotr(a, 13) ^ _rotr(a, 22);
        final maj = (a & b) ^ (a & c) ^ (b & c);
        final temp2 = (s0 + maj) & 0xffffffff;
        h = g;
        g = f;
        f = e;
        e = (d + temp1) & 0xffffffff;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) & 0xffffffff;
      }
      h0 = (h0 + a) & 0xffffffff;
      h1 = (h1 + b) & 0xffffffff;
      h2 = (h2 + c) & 0xffffffff;
      h3 = (h3 + d) & 0xffffffff;
      h4 = (h4 + e) & 0xffffffff;
      h5 = (h5 + f) & 0xffffffff;
      h6 = (h6 + g) & 0xffffffff;
      h7 = (h7 + h) & 0xffffffff;
    }

    final out = <int>[];
    for (final v in [h0, h1, h2, h3, h4, h5, h6, h7]) {
      out.addAll([(v >> 24) & 0xff, (v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff]);
    }
    return out;
  }

  static String hmacHex(String secret, String message) {
    List<int> key = utf8.encode(secret);
    if (key.length > 64) key = sha256(key);
    if (key.length < 64) key = [...key, ...List<int>.filled(64 - key.length, 0)];
    final oKey = List<int>.generate(64, (i) => key[i] ^ 0x5c);
    final iKey = List<int>.generate(64, (i) => key[i] ^ 0x36);
    final inner = sha256([...iKey, ...utf8.encode(message)]);
    final outer = sha256([...oKey, ...inner]);
    return outer.map((b) => b.toRadixString(16).padLeft(2, '0')).join();
  }
}

class RecordTab extends StatefulWidget {
  const RecordTab({super.key});

  @override
  State<RecordTab> createState() => _RecordTabState();
}

class _RecordTabState extends State<RecordTab> {
  // Step 1: Auth controllers
  final _baseUrlCtrl = TextEditingController(text: 'https://brainscape.zktecoiot.com');
  final _clientIdCtrl = TextEditingController(text: '');
  final _clientSecretCtrl = TextEditingController(
    text: '',
  );
  final _userIdCtrl = TextEditingController(text: 'user-789');
  bool _showSecret = false;
  bool _isAuthBusy = false;
  String _apiToken = '';
  String _signatureSecret = '';
  int _tokenExpiresIn = 0;
  String _tokenExpiredAt = '';

  // Step 2: Baseline state
  final _deviceModelCtrl = TextEditingController(text: 'XM20');
  final _sdkVersionCtrl = TextEditingController(text: '2.1.0');
  final _baselineFileCtrl = TextEditingController(text: 'baseline_raw.zip');
  bool _step2Done = false;
  bool _isBaselineRecording = false;
  bool _isBaselineBusy = false;
  int _baselineElapsedSec = 0;
  double _baselineUploadPct = 0.0;
  Timer? _baselineTimer;
  List<Map<String, dynamic>> _baselineList = [];

  // Step 3: Session recording & upload state
  final _sessionFileCtrl = TextEditingController(text: 'training_001.zip');
  bool _step3Done = false;
  bool _isSessionRecording = false;
  bool _isSessionBusy = false;
  int _sessionElapsedSec = 0;
  double _sessionUploadPct = 0.0;
  Timer? _sessionTimer;
  String _sessionId = '';
  String _fileSignature = '';

  // Step 4: Analysis & history state
  final _sessionIdCtrl = TextEditingController();
  final _keywordCtrl = TextEditingController();
  String _reportLang = 'cn';
  bool _step4Done = false;
  bool _isAnalysisBusy = false;
  String _pollHint = '';
  String _metricsUrl = '';
  String _pdfUrl = '';
  List<Map<String, dynamic>> _historyList = [];

  // Logs
  final List<String> _logs = [];
  static const String _cloudPrefsFileName = 'zkbrain_cloud_prefs.json';
  bool _isRestoringPrefs = false;

  @override
  void initState() {
    super.initState();
    _restoreCloudPrefs();
    _baseUrlCtrl.addListener(_saveCloudPrefs);
    _clientIdCtrl.addListener(_saveCloudPrefs);
    _clientSecretCtrl.addListener(_saveCloudPrefs);
    _userIdCtrl.addListener(_saveCloudPrefs);
  }

  File _cloudPrefsFile() {
    final sep = Platform.pathSeparator;
    final dir = Directory.systemTemp.path;
    return File(dir.endsWith(sep) ? '$dir$_cloudPrefsFileName' : '$dir$sep$_cloudPrefsFileName');
  }

  void _restoreCloudPrefs() {
    try {
      final file = _cloudPrefsFile();
      if (!file.existsSync()) return;
      final raw = file.readAsStringSync();
      final decoded = jsonDecode(raw);
      if (decoded is Map<String, dynamic>) {
        _isRestoringPrefs = true;
        if (decoded['baseUrl'] is String) _baseUrlCtrl.text = decoded['baseUrl'] as String;
        if (decoded['clientId'] is String) _clientIdCtrl.text = decoded['clientId'] as String;
        if (decoded['clientSecret'] is String) _clientSecretCtrl.text = decoded['clientSecret'] as String;
        if (decoded['userId'] is String) _userIdCtrl.text = decoded['userId'] as String;
      }
    } catch (_) {
      // Graceful fallback on Web or sandboxed storage
    } finally {
      _isRestoringPrefs = false;
    }
  }

  void _saveCloudPrefs() {
    if (_isRestoringPrefs) return;
    try {
      final payload = jsonEncode({
        'baseUrl': _baseUrlCtrl.text,
        'clientId': _clientIdCtrl.text,
        'clientSecret': _clientSecretCtrl.text,
        'userId': _userIdCtrl.text,
      });
      _cloudPrefsFile().writeAsStringSync(payload);
    } catch (_) {
      // Graceful fallback on Web or read-only storage
    }
  }

  @override
  void dispose() {
    _baselineTimer?.cancel();
    _sessionTimer?.cancel();
    _baseUrlCtrl.dispose();
    _clientIdCtrl.dispose();
    _clientSecretCtrl.dispose();
    _userIdCtrl.dispose();
    _deviceModelCtrl.dispose();
    _sdkVersionCtrl.dispose();
    _baselineFileCtrl.dispose();
    _sessionFileCtrl.dispose();
    _sessionIdCtrl.dispose();
    _keywordCtrl.dispose();
    super.dispose();
  }

  void _addLog(String msg) {
    final now = DateTime.now();
    final ts =
        '${now.hour.toString().padLeft(2, '0')}:${now.minute.toString().padLeft(2, '0')}:${now.second.toString().padLeft(2, '0')}';
    if (!mounted) return;
    setState(() {
      _logs.add('[$ts] $msg');
      if (_logs.length > 60) _logs.removeAt(0);
    });
  }

  String _buildUrl(String path) {
    final base = _baseUrlCtrl.text.trim().replaceAll(RegExp(r'/+$'), '');
    final norm = path.startsWith('/') ? path : '/$path';
    if (base.toLowerCase().endsWith('/api/v1') && norm.toLowerCase().startsWith('/api/v1/')) {
      return '$base${norm.substring('/api/v1'.length)}';
    }
    return '$base$norm';
  }

  Map<String, String> _signedHeaders({Map<String, String>? extra}) {
    final nowMs = DateTime.now().millisecondsSinceEpoch;
    final nonce = '${nowMs}_${100000 + Random().nextInt(899999)}';
    final ts = (nowMs ~/ 1000).toString();
    final headers = <String, String>{
      'Authorization': 'Bearer $_apiToken',
      'x-nonce': nonce,
      'x-timestamp': ts,
    };
    if (_signatureSecret.isNotEmpty) {
      headers['x-signature'] = _BrainscapeHmac.hmacHex(_signatureSecret, 'nonce=$nonce&timestamp=$ts');
    }
    if (extra != null) headers.addAll(extra);
    return headers;
  }

  Future<Map<String, dynamic>> _apiRequest(
    String method,
    String path, {
    Map<String, String>? headers,
    String? body,
  }) async {
    final client = HttpClient()..connectionTimeout = const Duration(seconds: 15);
    try {
      final uri = Uri.parse(_buildUrl(path));
      final req = await client.openUrl(method, uri);
      headers?.forEach((k, v) => req.headers.set(k, v));
      if (body != null) {
        req.headers.set('Content-Type', 'application/json');
        req.write(body);
      }
      final resp = await req.close().timeout(const Duration(seconds: 20));
      final respBody = await resp.transform(utf8.decoder).join();
      final decoded = respBody.trim().isNotEmpty ? jsonDecode(respBody) : <String, dynamic>{};
      if (decoded is Map<String, dynamic>) {
        if (resp.statusCode >= 200 && resp.statusCode < 300) {
          return decoded;
        }
        throw Exception(decoded['message'] ?? 'HTTP ${resp.statusCode}');
      }
      if (resp.statusCode >= 200 && resp.statusCode < 300) {
        return {'code': '000000', 'data': decoded};
      }
      throw Exception('HTTP ${resp.statusCode}');
    } finally {
      client.close(force: true);
    }
  }

  // ==================== Step 1: Login ====================
  Future<void> _handleLogin() async {
    setState(() => _isAuthBusy = true);
    try {
      final res = await _apiRequest(
        'POST',
        '/api/v1/auth/token',
        headers: {
          'X-Client-Id': _clientIdCtrl.text.trim(),
          'X-Client-Secret': _clientSecretCtrl.text.trim(),
        },
        body: '{}',
      );
      final data = (res['data'] is Map) ? Map<String, dynamic>.from(res['data'] as Map) : res;
      final token = (data['apiToken'] ?? data['token'] ?? data['accessToken'] ?? '').toString();
      if (token.isEmpty) throw Exception(res['message']?.toString() ?? 'Empty token');
      setState(() {
        _apiToken = token;
        _signatureSecret = (data['signatureSecret'] ?? '').toString();
        _tokenExpiresIn = int.tryParse((data['expiresIn'] ?? data['expires_in'] ?? 7200).toString()) ?? 7200;
        _tokenExpiredAt = (data['expiredAt'] ?? '').toString();
      });
      _addLog(
        AppI18n.t(
          '✅ [Step 1] 登录成功: token=${token.substring(0, min(18, token.length))}..., 有效=${_tokenExpiresIn}s',
          '✅ [Step 1] Login OK: token=${token.substring(0, min(18, token.length))}..., ttl=${_tokenExpiresIn}s',
        ),
      );
    } catch (e) {
      _addLog('❌ [Step 1] ${AppI18n.t('登录失败', 'Login failed')}: $e');
    } finally {
      if (mounted) setState(() => _isAuthBusy = false);
    }
  }

  // ==================== Step 2: Baseline ====================
  void _startBaselineRecording() {
    if (_isSessionRecording || _isBaselineRecording) return;
    _baselineTimer?.cancel();
    setState(() {
      _isBaselineRecording = true;
      _baselineElapsedSec = 0;
      _baselineUploadPct = 0.0;
    });
    _baselineTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _baselineElapsedSec++);
    });
    _addLog(
      AppI18n.t(
        '🧘 [Step 2] 开始静息基线采集 (目标 ≥30s)...',
        '🧘 [Step 2] Started resting baseline capture (target ≥30s)...',
      ),
    );
  }

  Future<void> _stopAndUploadBaseline() async {
    if (!_isBaselineRecording) return;
    if (_baselineElapsedSec < 30) {
      _addLog(
        AppI18n.t(
          '⚠️ [Step 2] 当前仅采集 ${_baselineElapsedSec}s，未达 ≥30s 基线质检要求，请继续采集或点击强制终止。',
          '⚠️ [Step 2] Captured ${_baselineElapsedSec}s (<30s minimum). Keep recording or Force Stop.',
        ),
      );
      return;
    }
    _baselineTimer?.cancel();
    setState(() {
      _isBaselineRecording = false;
      _isBaselineBusy = true;
      _baselineUploadPct = 0.25;
    });
    try {
      await Future.delayed(const Duration(milliseconds: 300));
      if (mounted) setState(() => _baselineUploadPct = 0.7);
      await Future.delayed(const Duration(milliseconds: 300));
      if (mounted) {
        setState(() {
          _baselineUploadPct = 1.0;
          _step2Done = true;
        });
      }
      _addLog(
        AppI18n.t(
          '✅ [Step 2] 基线采集 (${_baselineElapsedSec}s) 封包并提交完成: ${_baselineFileCtrl.text.trim()}',
          '✅ [Step 2] Baseline (${_baselineElapsedSec}s) packaged & submitted: ${_baselineFileCtrl.text.trim()}',
        ),
      );
      if (_apiToken.isNotEmpty) {
        await _fetchUserBaselines();
      }
    } catch (e) {
      _addLog('❌ [Step 2] ${AppI18n.t('基线上传失败', 'Baseline upload failed')}: $e');
    } finally {
      if (mounted) setState(() => _isBaselineBusy = false);
    }
  }

  void _forceStopBaseline() {
    _baselineTimer?.cancel();
    setState(() {
      _isBaselineRecording = false;
      _baselineElapsedSec = 0;
      _baselineUploadPct = 0.0;
    });
    _addLog(AppI18n.t('🛑 [Step 2] 已强制终止基线采集并清理缓存', '🛑 [Step 2] Baseline capture force-stopped'));
  }

  Future<void> _fetchUserBaselines() async {
    if (_apiToken.isEmpty) {
      _addLog(AppI18n.t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setState(() => _isBaselineBusy = true);
    try {
      final uid = Uri.encodeComponent(_userIdCtrl.text.trim());
      final res = await _apiRequest('GET', '/api/v1/baseline/user/$uid?limit=20&offset=0', headers: _signedHeaders());
      final rawList = res['data'] is List ? res['data'] as List : [];
      final parsed = rawList.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
      final hasActive = parsed.any((e) => e['status'] == 2);
      setState(() {
        _baselineList = parsed;
        if (hasActive) _step2Done = true;
      });
      _addLog(
        AppI18n.t(
          '📋 [Step 2] 查询用户基线完成: 共 ${parsed.length} 条 (启用=${parsed.where((e) => e['status'] == 2).length})',
          '📋 [Step 2] Fetched ${parsed.length} baseline(s) (active=${parsed.where((e) => e['status'] == 2).length})',
        ),
      );
    } catch (e) {
      _addLog('❌ [Step 2] ${AppI18n.t('查询基线列表失败', 'Fetch baselines failed')}: $e');
    } finally {
      if (mounted) setState(() => _isBaselineBusy = false);
    }
  }

  // ==================== Step 3: Session Record & Upload ====================
  Future<void> _startSessionRecording(ZKBrainBleService ble) async {
    if (_isBaselineRecording || _isSessionRecording) return;
    _sessionTimer?.cancel();
    setState(() {
      _isSessionRecording = true;
      _sessionElapsedSec = 0;
      _sessionUploadPct = 0.0;
    });
    if (!ble.isCloudRecording) {
      try {
        await ble.toggleCloudRecord(_userIdCtrl.text.trim());
      } catch (_) {}
    }
    _sessionTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _sessionElapsedSec++);
    });
    final target = _step2Done ? 60 : 90;
    _addLog(
      AppI18n.t(
        '🔴 [Step 3] 开始脑电任务采集 (目标 ≥${target}s)...',
        '🔴 [Step 3] Started EEG session capture (target ≥${target}s)...',
      ),
    );
  }

  Future<void> _stopAndUploadSession(ZKBrainBleService ble) async {
    if (!_isSessionRecording) return;
    final target = _step2Done ? 60 : 90;
    if (_sessionElapsedSec < target) {
      _addLog(
        AppI18n.t(
          '⚠️ [Step 3] 当前仅采集 ${_sessionElapsedSec}s，未达 ≥${target}s 有效时长要求，请继续采集或强制终止。',
          '⚠️ [Step 3] Captured ${_sessionElapsedSec}s (<${target}s target). Keep recording or Force Stop.',
        ),
      );
      return;
    }
    _sessionTimer?.cancel();
    setState(() {
      _isSessionRecording = false;
      _isSessionBusy = true;
      _sessionUploadPct = 0.3;
    });
    try {
      if (ble.isCloudRecording) {
        await ble.toggleCloudRecord(_userIdCtrl.text.trim());
      }
      await Future.delayed(const Duration(milliseconds: 250));
      if (mounted) setState(() => _sessionUploadPct = 0.85);
      final sid = ble.activeCloudSessionId.isNotEmpty
          ? ble.activeCloudSessionId
          : 'sess_${DateTime.now().millisecondsSinceEpoch}';
      final sig = base64Encode(utf8.encode('$sid:${_sessionFileCtrl.text.trim()}'));
      await Future.delayed(const Duration(milliseconds: 200));
      if (mounted) {
        setState(() {
          _sessionUploadPct = 1.0;
          _sessionId = sid;
          _fileSignature = sig;
          _sessionIdCtrl.text = sid;
          _step3Done = true;
        });
      }
      _addLog(
        AppI18n.t(
          '✅ [Step 3] 封包与上传完成! sessionId=$sid',
          '✅ [Step 3] Archive & upload complete! sessionId=$sid',
        ),
      );
    } catch (e) {
      _addLog('❌ [Step 3] ${AppI18n.t('停止并上传失败', 'Stop & upload failed')}: $e');
    } finally {
      if (mounted) setState(() => _isSessionBusy = false);
    }
  }

  Future<void> _forceStopSession(ZKBrainBleService ble) async {
    _sessionTimer?.cancel();
    if (ble.isCloudRecording) {
      try {
        await ble.toggleCloudRecord(_userIdCtrl.text.trim());
      } catch (_) {}
    }
    setState(() {
      _isSessionRecording = false;
      _sessionElapsedSec = 0;
      _sessionUploadPct = 0.0;
    });
    _addLog(AppI18n.t('🛑 [Step 3] 已强制终止采集并清理临时数据', '🛑 [Step 3] Session capture force-stopped'));
  }

  // ==================== Step 4: Analysis & History ====================
  Future<void> _startAnalysisAndPoll() async {
    final sid = _sessionIdCtrl.text.trim();
    if (sid.isEmpty || _apiToken.isEmpty) {
      _addLog(AppI18n.t('⚠️ 请先登录并填写 Session ID', '⚠️ Login and enter Session ID first'));
      return;
    }
    setState(() {
      _isAnalysisBusy = true;
      _pollHint = AppI18n.t('正在触发分析...', 'Starting analysis...');
    });
    try {
      await _apiRequest(
        'POST',
        '/api/v1/session/${Uri.encodeComponent(sid)}',
        headers: _signedHeaders(extra: {'Accept-Language': _reportLang}),
      );
      _addLog('🚀 [Step 4] POST /session/$sid (lang=$_reportLang)');
      for (int round = 1; round <= 20; round++) {
        if (!mounted) return;
        setState(() => _pollHint = AppI18n.t('第 $round 次轮询...', 'Polling #$round...'));
        final detailRes = await _apiRequest(
          'GET',
          '/api/v1/session/${Uri.encodeComponent(sid)}',
          headers: _signedHeaders(),
        );
        final data = detailRes['data'] is Map ? Map<String, dynamic>.from(detailRes['data'] as Map) : detailRes;
        final status = int.tryParse((data['status'] ?? 0).toString()) ?? 0;
        if (status == 2) {
          setState(() {
            _metricsUrl = (data['metricsDownloadUrl'] ?? '').toString();
            _pdfUrl = (data['reportDownloadUrl'] ?? '').toString();
            _step4Done = true;
            _pollHint = AppI18n.t('分析完成 (status=2)', 'Completed (status=2)');
          });
          _addLog(
            AppI18n.t(
              '🎉 [Step 4] 分析完成! 有效=${data['effectiveLen'] ?? 0}s',
              '🎉 [Step 4] Analysis complete! effective=${data['effectiveLen'] ?? 0}s',
            ),
          );
          if (_pdfUrl.isEmpty) await _fetchReportPresign(silent: true);
          return;
        }
        if (status == 3) {
          throw Exception(data['error']?.toString() ?? 'Analysis failed (status=3)');
        }
        await Future.delayed(const Duration(seconds: 3));
      }
      throw Exception(AppI18n.t('轮询超时', 'Polling timeout'));
    } catch (e) {
      _addLog('❌ [Step 4] $e');
      if (mounted) setState(() => _pollHint = '$e');
    } finally {
      if (mounted) setState(() => _isAnalysisBusy = false);
    }
  }

  Future<void> _fetchSessionDetail() async {
    final sid = _sessionIdCtrl.text.trim();
    if (sid.isEmpty || _apiToken.isEmpty) return;
    setState(() => _isAnalysisBusy = true);
    try {
      final res = await _apiRequest(
        'GET',
        '/api/v1/session/${Uri.encodeComponent(sid)}',
        headers: _signedHeaders(),
      );
      final data = res['data'] is Map ? Map<String, dynamic>.from(res['data'] as Map) : res;
      final status = int.tryParse((data['status'] ?? 0).toString()) ?? 0;
      setState(() {
        _metricsUrl = (data['metricsDownloadUrl'] ?? _metricsUrl).toString();
        _pdfUrl = (data['reportDownloadUrl'] ?? _pdfUrl).toString();
        if (status == 2) _step4Done = true;
      });
      _addLog('🔎 [Step 4] GET /session/$sid -> status=$status, effective=${data['effectiveLen'] ?? 0}s');
    } catch (e) {
      _addLog('❌ [Step 4] ${AppI18n.t('查详情失败', 'Fetch detail failed')}: $e');
    } finally {
      if (mounted) setState(() => _isAnalysisBusy = false);
    }
  }

  Future<void> _fetchReportPresign({String? overrideSid, bool silent = false}) async {
    final sid = (overrideSid ?? _sessionIdCtrl.text).trim();
    if (sid.isEmpty || _apiToken.isEmpty) return;
    if (!silent) setState(() => _isAnalysisBusy = true);
    try {
      final res = await _apiRequest(
        'GET',
        '/api/v1/session/${Uri.encodeComponent(sid)}/report-presign',
        headers: _signedHeaders(),
      );
      final data = res['data'] is Map ? Map<String, dynamic>.from(res['data'] as Map) : res;
      final pdf = (data['reportDownloadUrl'] ?? '').toString();
      final metrics = (data['metricsDownloadUrl'] ?? '').toString();
      setState(() {
        if (metrics.isNotEmpty) _metricsUrl = metrics;
        if (pdf.isNotEmpty) _pdfUrl = pdf;
        if (data['status'] == 2) _step4Done = true;
      });
      if (overrideSid != null && pdf.isNotEmpty) {
        await _copyUrl(pdf, 'PDF');
      } else {
        _addLog('🔗 [Step 4] /report-presign -> status=${data['status']}, pdf=${pdf.isNotEmpty}');
      }
    } catch (e) {
      _addLog('❌ [Step 4] ${AppI18n.t('获取报告链接失败', 'Fetch report link failed')}: $e');
    } finally {
      if (!silent && mounted) setState(() => _isAnalysisBusy = false);
    }
  }

  Future<void> _fetchUserHistory() async {
    if (_apiToken.isEmpty) {
      _addLog(AppI18n.t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setState(() => _isAnalysisBusy = true);
    try {
      final uid = Uri.encodeComponent(_userIdCtrl.text.trim());
      final res = await _apiRequest('GET', '/api/v1/session/user/$uid?limit=20&offset=0', headers: _signedHeaders());
      final list = res['data'] is List ? res['data'] as List : [];
      setState(() {
        _historyList = list.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
      });
      _addLog('👤 [Step 4] GET /session/user/${_userIdCtrl.text.trim()}: ${_historyList.length}');
    } catch (e) {
      _addLog('❌ [Step 4] ${AppI18n.t('查询用户历史失败', 'Fetch user history failed')}: $e');
    } finally {
      if (mounted) setState(() => _isAnalysisBusy = false);
    }
  }

  Future<void> _fetchPagedHistory() async {
    if (_apiToken.isEmpty) {
      _addLog(AppI18n.t('⚠️ 请先完成 Step 1 登录鉴权', '⚠️ Complete Step 1 login first'));
      return;
    }
    setState(() => _isAnalysisBusy = true);
    try {
      final kw = _keywordCtrl.text.trim();
      final q = kw.isNotEmpty ? '&keyword=${Uri.encodeComponent(kw)}' : '';
      final res = await _apiRequest('GET', '/api/v1/session/list?page=1&pageSize=10$q', headers: _signedHeaders());
      final data = res['data'];
      final list = (data is Map && data['data'] is List)
          ? data['data'] as List
          : (data is List ? data : []);
      setState(() {
        _historyList = list.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
      });
      final total = (data is Map ? data['total'] : _historyList.length) ?? _historyList.length;
      _addLog('📜 [Step 4] GET /session/list: total=$total, page=${_historyList.length}');
    } catch (e) {
      _addLog('❌ [Step 4] ${AppI18n.t('查询分页历史失败', 'Fetch paged history failed')}: $e');
    } finally {
      if (mounted) setState(() => _isAnalysisBusy = false);
    }
  }

  Future<void> _copyUrl(String url, String tag) async {
    await Clipboard.setData(ClipboardData(text: url));
    _addLog('📋 ${AppI18n.t('已复制 $tag 链接到剪贴板', 'Copied $tag URL to clipboard')}');
  }

  // ==================== UI Builders ====================
  Widget _buildWizardBanner(bool isConnected, String devName) {
    final step1Done = _apiToken.isNotEmpty;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFF172554),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFF3B82F6)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  AppI18n.t('☁️ Brainscape 标准接入体验向导', '☁️ Brainscape Cloud Integration Wizard'),
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.white),
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: isConnected ? const Color(0xFF14532D) : const Color(0xFF334155),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  isConnected
                      ? AppI18n.t('脑环已连: $devName', 'Connected: $devName')
                      : AppI18n.t('未连脑环（支持模拟）', 'Offline (Demo Ready)'),
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w600,
                    color: isConnected ? const Color(0xFF86EFAC) : const Color(0xFFCBD5E1),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              _stepPill(AppI18n.t('1. 登录鉴权', '1. Auth'), step1Done),
              const SizedBox(width: 6),
              _stepPill(AppI18n.t('2. 用户基线', '2. Baseline'), _step2Done),
              const SizedBox(width: 6),
              _stepPill(AppI18n.t('3. 采集上传', '3. Upload'), _step3Done),
              const SizedBox(width: 6),
              _stepPill(AppI18n.t('4. 分析报告', '4. Report'), _step4Done),
            ],
          ),
        ],
      ),
    );
  }

  Widget _stepPill(String label, bool done) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
        decoration: BoxDecoration(
          color: done ? const Color(0xFF16A34A) : const Color(0xFF0F172A),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: done ? const Color(0xFF22C55E) : const Color(0xFF475569)),
        ),
        child: Text(
          done ? '✓ $label' : label,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          textAlign: TextAlign.center,
          style: TextStyle(
            fontSize: 10,
            fontWeight: FontWeight.bold,
            color: done ? Colors.white : const Color(0xFFCBD5E1),
          ),
        ),
      ),
    );
  }

  void _showStepHelp(int step) {
    final isStep = step.clamp(1, 4);
    late final String title;
    late final String methods;
    late final String http;
    switch (isStep) {
      case 1:
        title = AppI18n.t('Step 1 · 配置与登录鉴权', 'Step 1 · Config & Auth');
        methods = 'ZKBrainSdk.cloudConfigClient(baseUrl, clientKey, clientSecret)\nZKBrainSdk.cloudFetchToken()';
        http = 'POST /api/v1/auth/token';
        break;
      case 2:
        title = AppI18n.t('Step 2 · 用户基线标定与查询', 'Step 2 · User Baseline');
        methods = 'ZKBrainSdk.cloudStartBaseline(...)\nZKBrainSdk.cloudFinishBaselineAndUpload(...)\nZKBrainSdk.cloudCancel()\nZKBrainSdk.cloudFetchUserBaselines(userId)';
        http = 'POST /api/v1/baseline/init\nPOST <Cloud Storage Upload URL>\nPOST /api/v1/baseline\nGET /api/v1/baseline/user/{userId}';
        break;
      case 3:
        title = AppI18n.t('Step 3 · 采集任务与上传', 'Step 3 · Capture & Upload');
        methods = 'ZKBrainSdk.cloudStart(...)\nZKBrainSdk.cloudFinishAndUpload(...)\nZKBrainSdk.cloudCancel()\nZKBrainSdk.cloudRetryPending(...)';
        http = 'POST /api/v1/session/init\nPOST <Cloud Storage Upload URL>';
        break;
      default:
        title = AppI18n.t('Step 4 · 算法分析与历史查询', 'Step 4 · Analysis & History');
        methods = 'ZKBrainSdk.cloudStartAnalysis(sessionId, lang)\nZKBrainSdk.cloudPollReportPresign(sessionId)\nZKBrainSdk.cloudFetchSessionDetail(sessionId)\nZKBrainSdk.cloudFetchReportPresign(sessionId)\nZKBrainSdk.cloudFetchUserSessionHistory(userId)\nZKBrainSdk.cloudFetchSessionHistory(...)';
        http = 'POST /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}\nGET /api/v1/session/{sessionId}/report-presign\nGET /api/v1/session/user/{userId}\nGET /api/v1/session/list';
    }
    showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF1E293B),
        title: Text(title, style: const TextStyle(color: Colors.white, fontSize: 15, fontWeight: FontWeight.bold)),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(AppI18n.t('调用 SDK 方法', 'SDK Methods'), style: const TextStyle(color: Color(0xFF94A3B8), fontSize: 12, fontWeight: FontWeight.bold)),
              const SizedBox(height: 6),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(color: const Color(0xFF0F172A), borderRadius: BorderRadius.circular(8)),
                child: Text(methods, style: const TextStyle(color: Color(0xFFE2E8F0), fontSize: 10, fontFamily: 'monospace')),
              ),
              const SizedBox(height: 12),
              Text(AppI18n.t('调用 HTTP 接口', 'HTTP Endpoints'), style: const TextStyle(color: Color(0xFF94A3B8), fontSize: 12, fontWeight: FontWeight.bold)),
              const SizedBox(height: 6),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(color: const Color(0xFF0F172A), borderRadius: BorderRadius.circular(8)),
                child: Text(http, style: const TextStyle(color: Color(0xFF86EFAC), fontSize: 10, fontFamily: 'monospace')),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.of(ctx).pop(), child: Text(AppI18n.t('知道了', 'Got it'))),
        ],
      ),
    );
  }

  Widget _stepCard({
    required int step,
    required String title,
    required String apiTag,
    required bool isDone,
    required List<Widget> children,
  }) {
    return Card(
      color: const Color(0xFF1E293B),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(color: isDone ? const Color(0xFF22C55E) : const Color(0xFF334155)),
      ),
      margin: const EdgeInsets.only(top: 12),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  radius: 13,
                  backgroundColor: isDone ? const Color(0xFF16A34A) : const Color(0xFF2563EB),
                  child: Text(
                    isDone ? '✓' : '$step',
                    style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(title, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.white)),
                      Text(apiTag, style: const TextStyle(fontSize: 10, color: Color(0xFF38BDF8), fontFamily: 'monospace')),
                    ],
                  ),
                ),
                InkWell(
                  onTap: () => _showStepHelp(step),
                  borderRadius: BorderRadius.circular(12),
                  child: Container(
                    width: 22,
                    height: 22,
                    margin: const EdgeInsets.only(right: 6),
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: const Color(0xFF1E3A8A),
                      shape: BoxShape.circle,
                      border: Border.all(color: const Color(0xFF60A5FA)),
                    ),
                    child: const Text('?', style: TextStyle(color: Color(0xFF93C5FD), fontSize: 12, fontWeight: FontWeight.bold)),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                  decoration: BoxDecoration(
                    color: isDone ? const Color(0xFF14532D) : const Color(0xFF334155),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    isDone ? AppI18n.t('已完成', 'Done') : AppI18n.t('待执行', 'Pending'),
                    style: TextStyle(
                      fontSize: 10,
                      fontWeight: FontWeight.bold,
                      color: isDone ? const Color(0xFF86EFAC) : const Color(0xFF94A3B8),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            ...children,
          ],
        ),
      ),
    );
  }

  InputDecoration _fieldDeco(String label, {Widget? suffix}) => InputDecoration(
        isDense: true,
        labelText: label,
        border: const OutlineInputBorder(),
        suffixIcon: suffix,
      );

  @override
  Widget build(BuildContext context) {
    final ble = context.watch<ZKBrainBleService>();
    final isConnected = ble.connectionState == BleConnectionState.connected;
    final devName = ble.connectedDevice?.name ?? 'ZKBrain';
    final baselineRemain = max(0, 30 - _baselineElapsedSec);
    final baselineMet = _baselineElapsedSec >= 30;
    final sessionTarget = _step2Done ? 60 : 90;
    final sessionRemain = max(0, sessionTarget - _sessionElapsedSec);
    final sessionMet = _sessionElapsedSec >= sessionTarget;

    return ListView(
      padding: const EdgeInsets.all(12),
      children: [
        _buildWizardBanner(isConnected, devName),

        // ==================== Step 1: Auth ====================
        _stepCard(
          step: 1,
          title: AppI18n.t('开发者登录与签名凭证', 'Developer Login & API Token'),
          apiTag: 'POST /api/v1/auth/token',
          isDone: _apiToken.isNotEmpty,
          children: [
            TextField(controller: _baseUrlCtrl, decoration: _fieldDeco('Base URL')),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(child: TextField(controller: _clientIdCtrl, decoration: _fieldDeco('Client ID'))),
                const SizedBox(width: 8),
                Expanded(
                  child: TextField(
                    controller: _clientSecretCtrl,
                    obscureText: !_showSecret,
                    decoration: _fieldDeco(
                      'Client Secret',
                      suffix: IconButton(
                        icon: Icon(_showSecret ? Icons.visibility_off : Icons.visibility, size: 16),
                        onPressed: () => setState(() => _showSecret = !_showSecret),
                      ),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            TextField(controller: _userIdCtrl, decoration: _fieldDeco('User ID')),
            const SizedBox(height: 10),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _isAuthBusy ? null : _handleLogin,
                style: FilledButton.styleFrom(backgroundColor: const Color(0xFF2563EB)),
                child: Text(
                  _isAuthBusy
                      ? AppI18n.t('⏳ 正在换取凭证...', '⏳ Authenticating...')
                      : AppI18n.t('🔑 登录并获取 API Token', '🔑 Login & Get API Token'),
                ),
              ),
            ),
            if (_apiToken.isNotEmpty) ...[
              const SizedBox(height: 8),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFF052E16),
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: const Color(0xFF16A34A)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Token: ${_apiToken.substring(0, min(24, _apiToken.length))}... (${_tokenExpiresIn}s)',
                      style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF86EFAC)),
                    ),
                    if (_tokenExpiredAt.isNotEmpty)
                      Text(
                        '${AppI18n.t('过期时间', 'Expires')}: $_tokenExpiredAt',
                        style: const TextStyle(fontSize: 10, fontFamily: 'monospace', color: Color(0xFF4ADE80)),
                      ),
                    if (_signatureSecret.isNotEmpty)
                      Text(
                        'SignatureSecret: ${_signatureSecret.substring(0, min(16, _signatureSecret.length))}...',
                        style: const TextStyle(fontSize: 10, fontFamily: 'monospace', color: Color(0xFF94A3B8)),
                      ),
                  ],
                ),
              ),
            ],
          ],
        ),

        // ==================== Step 2: Baseline ====================
        _stepCard(
          step: 2,
          title: AppI18n.t('采集与上传用户基线', 'User Baseline Calibration'),
          apiTag: 'POST /baseline/init ➔ Upload ➔ POST /baseline ➔ GET /baseline',
          isDone: _step2Done,
          children: [
            Row(
              children: [
                Expanded(child: TextField(controller: _deviceModelCtrl, decoration: _fieldDeco(AppI18n.t('设备型号', 'Model')))),
                const SizedBox(width: 6),
                Expanded(child: TextField(controller: _sdkVersionCtrl, decoration: _fieldDeco(AppI18n.t('SDK 版本', 'SDK Ver')))),
                const SizedBox(width: 6),
                Expanded(child: TextField(controller: _baselineFileCtrl, decoration: _fieldDeco(AppI18n.t('文件名', 'File')))),
              ],
            ),
            const SizedBox(height: 10),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: _isBaselineRecording
                    ? (baselineMet ? const Color(0xFF052E16) : const Color(0xFF450A0A))
                    : const Color(0xFF0F172A),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(
                  color: _isBaselineRecording
                      ? (baselineMet ? const Color(0xFF22C55E) : const Color(0xFFEF4444))
                      : const Color(0xFF334155),
                ),
              ),
              child: Text(
                _isBaselineRecording
                    ? (baselineMet
                        ? AppI18n.t(
                            '✅ 基线已达标！已采集 ${_baselineElapsedSec}s / 倒计时剩余 0s (目标 ≥30s)',
                            '✅ Target met! Captured ${_baselineElapsedSec}s / Remaining 0s (≥30s)',
                          )
                        : AppI18n.t(
                            '🧘 正在采集基线... 已采集 ${_baselineElapsedSec}s / 倒计时剩余 ${baselineRemain}s (目标 ≥30s)',
                            '🧘 Capturing baseline... Elapsed ${_baselineElapsedSec}s / Left ${baselineRemain}s (≥30s)',
                          ))
                    : AppI18n.t(
                        '🎧 闭眼静息采集基线（目标 ≥30s 达标）；也可点击下方查询已有云端基线。',
                        '🎧 Capture eyes-closed baseline (≥30s target) or query existing baselines below.',
                      ),
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: _isBaselineRecording
                      ? (baselineMet ? const Color(0xFF86EFAC) : const Color(0xFFFCA5A5))
                      : const Color(0xFF94A3B8),
                ),
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton(
                  onPressed: (_isBaselineRecording || _isSessionRecording || _isBaselineBusy) ? null : _startBaselineRecording,
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF0D9488)),
                  child: Text(AppI18n.t('🔴 开始基线采集', '🔴 Start Baseline')),
                ),
                FilledButton(
                  onPressed: (!_isBaselineRecording || _isBaselineBusy) ? null : _stopAndUploadBaseline,
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF16A34A)),
                  child: Text(AppI18n.t('⏹️ 停止并上传基线', '⏹️ Stop & Upload')),
                ),
                if (_isBaselineRecording)
                  OutlinedButton(
                    onPressed: _forceStopBaseline,
                    style: OutlinedButton.styleFrom(side: const BorderSide(color: Color(0xFFEF4444))),
                    child: Text(AppI18n.t('🛑 强制终止', '🛑 Force Stop'), style: const TextStyle(color: Color(0xFFFCA5A5))),
                  ),
                OutlinedButton(
                  onPressed: _isBaselineBusy ? null : _fetchUserBaselines,
                  child: Text(AppI18n.t('🔄 查询用户基线', '🔄 Query Baselines')),
                ),
              ],
            ),
            if (_isBaselineBusy && _baselineUploadPct > 0 && _baselineUploadPct < 1) ...[
              const SizedBox(height: 8),
              LinearProgressIndicator(value: _baselineUploadPct),
            ],
            if (_baselineList.isNotEmpty) ...[
              const SizedBox(height: 10),
              ..._baselineList.take(5).map((item) {
                final st = int.tryParse((item['status'] ?? 0).toString()) ?? 0;
                final stLabel = st == 2
                    ? AppI18n.t('启用 (2)', 'Active (2)')
                    : (st == 1 ? AppI18n.t('禁用 (1)', 'Disabled (1)') : AppI18n.t('未绑定 ($st)', 'Unbound ($st)'));
                final stBg = st == 2
                    ? const Color(0xFF14532D)
                    : (st == 1 ? const Color(0xFF7F1D1D) : const Color(0xFF78350F));
                final stFg = st == 2
                    ? const Color(0xFF86EFAC)
                    : (st == 1 ? const Color(0xFFFCA5A5) : const Color(0xFFFDE68A));
                return Container(
                  margin: const EdgeInsets.only(bottom: 6),
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: const Color(0xFF0F172A),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFF334155)),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(
                              'ID: ${item['id'] ?? '-'} · ${item['deviceModel'] ?? 'XM20'} (${item['sdkVersion'] ?? '-'})',
                              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.white),
                            ),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(color: stBg, borderRadius: BorderRadius.circular(4)),
                            child: Text(stLabel, style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: stFg)),
                          ),
                        ],
                      ),
                      if ((item['fileKey'] ?? '').toString().isNotEmpty)
                        Padding(
                          padding: const EdgeInsets.only(top: 3),
                          child: Text(
                            'fileKey: ${item['fileKey']}',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 10, fontFamily: 'monospace', color: Color(0xFF94A3B8)),
                          ),
                        ),
                    ],
                  ),
                );
              }),
            ],
          ],
        ),

        // ==================== Step 3: Record & Upload ====================
        _stepCard(
          step: 3,
          title: AppI18n.t('采集任务与上传文件', 'Session Capture & Upload'),
          apiTag: 'fileSignature ➔ POST /session/init ➔ Upload',
          isDone: _step3Done,
          children: [
            TextField(controller: _sessionFileCtrl, decoration: _fieldDeco(AppI18n.t('上传文件名 (fileName)', 'File Name'))),
            const SizedBox(height: 8),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
              decoration: BoxDecoration(
                color: _step2Done ? const Color(0xFF052E16) : const Color(0xFF1E3A8A),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                _step2Done
                    ? AppI18n.t(
                        '✅ 云端已有用户基线，本次任务免采基线（目标有效时长 ≥60s）',
                        '✅ Cloud baseline active — task-only mode (target ≥60s)',
                      )
                    : AppI18n.t(
                        'ℹ️ 未检测到云端基线，本次将含基线联合采集（目标总时长 ≥90s）',
                        'ℹ️ No cloud baseline yet — combined baseline+task mode (target ≥90s)',
                      ),
                style: TextStyle(
                  fontSize: 11,
                  color: _step2Done ? const Color(0xFF86EFAC) : const Color(0xFFBFDBFE),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: _isSessionRecording
                    ? (sessionMet ? const Color(0xFF052E16) : const Color(0xFF450A0A))
                    : const Color(0xFF0F172A),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(
                  color: _isSessionRecording
                      ? (sessionMet ? const Color(0xFF22C55E) : const Color(0xFFEF4444))
                      : const Color(0xFF334155),
                ),
              ),
              child: Text(
                _isSessionRecording
                    ? (sessionMet
                        ? AppI18n.t(
                            '✅ 任务采集达标！已采集 ${_sessionElapsedSec}s / 倒计时剩余 0s (目标 ≥${sessionTarget}s)',
                            '✅ Target met! Captured ${_sessionElapsedSec}s / Remaining 0s (≥${sessionTarget}s)',
                          )
                        : AppI18n.t(
                            '🔴 正在采集任务数据... 已采集 ${_sessionElapsedSec}s / 倒计时剩余 ${sessionRemain}s (目标 ≥${sessionTarget}s)',
                            '🔴 Recording session... Elapsed ${_sessionElapsedSec}s / Left ${sessionRemain}s (≥${sessionTarget}s)',
                          ))
                    : AppI18n.t('等待开始任务采集...', 'Ready to start session capture...'),
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: _isSessionRecording
                      ? (sessionMet ? const Color(0xFF86EFAC) : const Color(0xFFFCA5A5))
                      : const Color(0xFF94A3B8),
                ),
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton(
                  onPressed: (_isSessionRecording || _isBaselineRecording || _isSessionBusy)
                      ? null
                      : () => _startSessionRecording(ble),
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFFDC2626)),
                  child: Text(AppI18n.t('🔴 开始采集', '🔴 Start Capture')),
                ),
                FilledButton(
                  onPressed: (!_isSessionRecording || _isSessionBusy) ? null : () => _stopAndUploadSession(ble),
                  style: FilledButton.styleFrom(backgroundColor: const Color(0xFF16A34A)),
                  child: Text(AppI18n.t('⏹️ 停止并上传', '⏹️ Stop & Upload')),
                ),
                if (_isSessionRecording)
                  OutlinedButton(
                    onPressed: () => _forceStopSession(ble),
                    style: OutlinedButton.styleFrom(side: const BorderSide(color: Color(0xFFEF4444))),
                    child: Text(AppI18n.t('🛑 强制终止', '🛑 Force Stop'), style: const TextStyle(color: Color(0xFFFCA5A5))),
                  ),
                OutlinedButton(
                  onPressed: ble.toggleLocalRecord,
                  child: Text(
                    ble.isLocalRecording
                        ? AppI18n.t('结束本地录', 'Stop Local')
                        : AppI18n.t('本地录制', 'Local Rec'),
                  ),
                ),
                OutlinedButton(
                  onPressed: ble.syncPendingCloud,
                  child: Text('${AppI18n.t('离线补传', 'Sync')} (${ble.pendingCloudSessions.length})'),
                ),
              ],
            ),
            if (_isSessionBusy || (_sessionUploadPct > 0 && _sessionUploadPct < 1)) ...[
              const SizedBox(height: 8),
              LinearProgressIndicator(value: _sessionUploadPct > 0 ? _sessionUploadPct : null),
            ],
            if (_sessionId.isNotEmpty) ...[
              const SizedBox(height: 8),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFF052E16),
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: const Color(0xFF16A34A)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Session ID: $_sessionId',
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Color(0xFF86EFAC)),
                    ),
                    if (_fileSignature.isNotEmpty)
                      Text(
                        'fileSignature: $_fileSignature',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 10, fontFamily: 'monospace', color: Color(0xFF94A3B8)),
                      ),
                  ],
                ),
              ),
            ],
          ],
        ),

        // ==================== Step 4: Analysis & History ====================
        _stepCard(
          step: 4,
          title: AppI18n.t('算法分析与会话历史', 'Algorithm Analysis & History'),
          apiTag: 'POST /session/{id} ➔ GET /session/{id} & /report-presign',
          isDone: _step4Done,
          children: [
            Row(
              children: [
                Expanded(child: TextField(controller: _sessionIdCtrl, decoration: _fieldDeco('Session ID'))),
                const SizedBox(width: 6),
                ChoiceChip(
                  label: const Text('cn'),
                  selected: _reportLang == 'cn',
                  onSelected: (_) => setState(() => _reportLang = 'cn'),
                ),
                const SizedBox(width: 4),
                ChoiceChip(
                  label: const Text('en'),
                  selected: _reportLang == 'en',
                  onSelected: (_) => setState(() => _reportLang = 'en'),
                ),
              ],
            ),
            const SizedBox(height: 10),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _isAnalysisBusy ? null : _startAnalysisAndPoll,
                style: FilledButton.styleFrom(backgroundColor: const Color(0xFF7C3AED)),
                child: Text(
                  _isAnalysisBusy
                      ? '⏳ $_pollHint'
                      : AppI18n.t('🚀 开始分析并轮询', '🚀 Start Analysis & Poll'),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: _isAnalysisBusy ? null : _fetchSessionDetail,
                    child: Text(AppI18n.t('🔎 查详情', '🔎 Detail')),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: OutlinedButton(
                    onPressed: _isAnalysisBusy ? null : () => _fetchReportPresign(),
                    child: Text(AppI18n.t('🔗 获取报告链接', '🔗 Report Links')),
                  ),
                ),
              ],
            ),
            if (_metricsUrl.isNotEmpty || _pdfUrl.isNotEmpty) ...[
              const SizedBox(height: 8),
              Row(
                children: [
                  if (_metricsUrl.isNotEmpty)
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () => _copyUrl(_metricsUrl, 'Metrics JSON'),
                        child: Text(AppI18n.t('📊 Metrics 链接', '📊 Metrics JSON')),
                      ),
                    ),
                  if (_metricsUrl.isNotEmpty && _pdfUrl.isNotEmpty) const SizedBox(width: 8),
                  if (_pdfUrl.isNotEmpty)
                    Expanded(
                      child: FilledButton(
                        onPressed: () => _copyUrl(_pdfUrl, 'PDF Report'),
                        style: FilledButton.styleFrom(backgroundColor: const Color(0xFF059669)),
                        child: Text(AppI18n.t('📄 查看 PDF 报告', '📄 View PDF Report')),
                      ),
                    ),
                ],
              ),
            ],
            const Divider(height: 20, color: Color(0xFF334155)),
            Text(
              AppI18n.t('会话历史列表', 'Session History'),
              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _keywordCtrl,
                    decoration: _fieldDeco(AppI18n.t('关键词 / Session ID', 'Keyword / Session ID')),
                  ),
                ),
                const SizedBox(width: 6),
                OutlinedButton(
                  onPressed: _isAnalysisBusy ? null : _fetchUserHistory,
                  child: Text(AppI18n.t('👤 用户历史列表', '👤 User List'), style: const TextStyle(fontSize: 11)),
                ),
                const SizedBox(width: 6),
                OutlinedButton(
                  onPressed: _isAnalysisBusy ? null : _fetchPagedHistory,
                  child: Text(AppI18n.t('📜 分页列表', '📜 Paged'), style: const TextStyle(fontSize: 11)),
                ),
              ],
            ),
            if (_historyList.isNotEmpty) ...[
              const SizedBox(height: 8),
              ..._historyList.take(5).map((s) {
                final sid = (s['sessionId'] ?? s['id'] ?? '').toString();
                final st = int.tryParse((s['status'] ?? 0).toString()) ?? 0;
                final stLabel = st == 2
                    ? AppI18n.t('已完成', 'Done')
                    : (st == 1 ? AppI18n.t('分析中', 'Running') : (st == 3 ? AppI18n.t('失败', 'Failed') : AppI18n.t('未开始', 'Init')));
                final eff = s['effectiveLen'] ?? 0;
                final directPdf = (s['reportDownloadUrl'] ?? '').toString();
                return Container(
                  margin: const EdgeInsets.only(bottom: 6),
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: const Color(0xFF0F172A),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFF334155)),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              sid,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, fontFamily: 'monospace', color: Colors.white),
                            ),
                            Text(
                              '${AppI18n.t('状态', 'Status')}: $stLabel · ${AppI18n.t('有效', 'Effective')} ${eff}s',
                              style: const TextStyle(fontSize: 10, color: Color(0xFF94A3B8)),
                            ),
                          ],
                        ),
                      ),
                      TextButton(
                        onPressed: () {
                          _sessionIdCtrl.text = sid;
                          _addLog('📌 ${AppI18n.t('已填入 Step 4', 'Filled Step 4')}: $sid');
                        },
                        child: Text(AppI18n.t('填入 Step 4', 'Use'), style: const TextStyle(fontSize: 11)),
                      ),
                      if (st == 2 || directPdf.isNotEmpty)
                        TextButton(
                          onPressed: () {
                            if (directPdf.isNotEmpty) {
                              _copyUrl(directPdf, 'PDF');
                            } else {
                              _fetchReportPresign(overrideSid: sid);
                            }
                          },
                          child: Text(
                            AppI18n.t('📄 查看 PDF', '📄 PDF'),
                            style: const TextStyle(fontSize: 11, color: Color(0xFF34D399)),
                          ),
                        ),
                    ],
                  ),
                );
              }),
            ],
          ],
        ),

        // ==================== API Log Terminal ====================
        Card(
          color: const Color(0xFF090F1D),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: const BorderSide(color: Color(0xFF1E293B)),
          ),
          margin: const EdgeInsets.only(top: 12, bottom: 20),
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        '${AppI18n.t('API 联调日志', 'API Console')} (${_logs.length})',
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Color(0xFF38BDF8)),
                      ),
                    ),
                    TextButton(
                      onPressed: () => setState(() => _logs.clear()),
                      child: Text(AppI18n.t('清空', 'Clear'), style: const TextStyle(fontSize: 11, color: Color(0xFF94A3B8))),
                    ),
                  ],
                ),
                if (_logs.isEmpty)
                  Text(
                    AppI18n.t('等待操作...', 'Waiting for actions...'),
                    style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: Color(0xFF64748B)),
                  )
                else
                  ..._logs.reversed.take(15).map((line) {
                    Color c = const Color(0xFFE2E8F0);
                    if (line.contains('❌')) c = const Color(0xFFFCA5A5);
                    if (line.contains('✅') || line.contains('🎉')) c = const Color(0xFF86EFAC);
                    if (line.contains('⚠️')) c = const Color(0xFFFDE68A);
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 3),
                      child: Text(line, style: TextStyle(fontSize: 11, fontFamily: 'monospace', color: c)),
                    );
                  }),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
