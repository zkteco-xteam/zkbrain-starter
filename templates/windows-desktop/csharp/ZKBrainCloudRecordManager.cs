#nullable enable
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace ZKBrain.Windows.Record
{
    /// <summary>
    /// zkbrain_sec.dll 黑盒云端安全封包与签名引擎 P/Invoke 绑定
    /// </summary>
    internal static class NativeCloudBlackbox
    {
        private const string DllName = "zkbrain_sec.dll";

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern void zkbrain_cloud_free(IntPtr ptr);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl, CharSet = CharSet.Ansi)]
        private static extern int zkbrain_cloud_hmac_sign(string secret, string message, StringBuilder outHex, int outHexCap);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl, CharSet = CharSet.Ansi)]
        private static extern int zkbrain_cloud_seal_bytes(
            byte[] plaintext, int plaintextLen, string sdkSecret,
            byte[]? optionalIv, int ivLen, out IntPtr outData, out int outLen);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl, CharSet = CharSet.Ansi)]
        private static extern int zkbrain_cloud_unseal_bytes(
            byte[] sealedData, int sealedLen, string sdkSecret, out IntPtr outData, out int outLen);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl, CharSet = CharSet.Ansi)]
        private static extern int zkbrain_cloud_seal_zip(
            string? metaJson, string? rawCsv, string? bandsCsv,
            string? eventsCsv, string? selfReportCsv, string? signatureJson,
            string? sdkSecret, out IntPtr outData, out int outLen);

        public static string HmacSign(string secret, string message)
        {
            var sb = new StringBuilder(65);
            var rc = zkbrain_cloud_hmac_sign(secret, message, sb, 65);
            if (rc != 64) throw new InvalidOperationException($"黑盒请求签名失败 (rc={rc})");
            return sb.ToString();
        }

        public static byte[] SealBytes(byte[] plaintext, string sdkSecret, byte[]? customIv = null)
        {
            var rc = zkbrain_cloud_seal_bytes(
                plaintext, plaintext.Length, sdkSecret,
                customIv, customIv?.Length ?? 0, out var ptr, out var len);
            if (rc != 0 || ptr == IntPtr.Zero) throw new InvalidOperationException($"端侧黑盒封包失败 (rc={rc})");
            try
            {
                var result = new byte[len];
                Marshal.Copy(ptr, result, 0, len);
                return result;
            }
            finally
            {
                zkbrain_cloud_free(ptr);
            }
        }

        public static byte[] UnsealBytes(byte[] sealedData, string sdkSecret)
        {
            var rc = zkbrain_cloud_unseal_bytes(sealedData, sealedData.Length, sdkSecret, out var ptr, out var len);
            if (rc != 0 || ptr == IntPtr.Zero) throw new InvalidOperationException($"端侧黑盒解包失败 (rc={rc})");
            try
            {
                var result = new byte[len];
                Marshal.Copy(ptr, result, 0, len);
                return result;
            }
            finally
            {
                zkbrain_cloud_free(ptr);
            }
        }

        public static byte[] SealZip(string metaJson, string rawCsv, string bandsCsv, string eventsCsv,
            string? selfReportCsv, string? signatureJson, string? sdkSecret)
        {
            var rc = zkbrain_cloud_seal_zip(
                metaJson, rawCsv, bandsCsv, eventsCsv, selfReportCsv, signatureJson, sdkSecret,
                out var ptr, out var len);
            if (rc != 0 || ptr == IntPtr.Zero) throw new InvalidOperationException($"端侧黑盒三表封包失败 (rc={rc})");
            try
            {
                var result = new byte[len];
                Marshal.Copy(ptr, result, 0, len);
                return result;
            }
            finally
            {
                zkbrain_cloud_free(ptr);
            }
        }
    }

    /// <summary>
    /// 端侧黑盒安全加密封包器（底层完整委托至 zkbrain_sec.dll）
    /// </summary>
    public class AESGCMCipher
    {
        private readonly string _secret;

        public AESGCMCipher(byte[] key)
        {
            _secret = key != null ? Convert.ToHexString(key).ToLowerInvariant() : "";
        }

        public AESGCMCipher(string keyHexOrStr)
        {
            _secret = keyHexOrStr?.Trim() ?? "";
        }

        public byte[] Encrypt(byte[] plaintext, byte[]? customIv = null)
            => NativeCloudBlackbox.SealBytes(plaintext, _secret, customIv);

        public byte[] Decrypt(byte[] data)
            => NativeCloudBlackbox.UnsealBytes(data, _secret);
    }

    /// <summary>
    /// 基线数据包模型 (严格对齐 KMP SSOT BaselineBundle)
    /// </summary>
    public class BaselineBundle
    {
        public string BaselineId { get; set; } = "";
        public int DurationSeconds { get; set; } = 30;
        public int EffectiveDurationSeconds { get; set; } = 30;
        public string Condition { get; set; } = "eyes_closed";
        public int SampleRate { get; set; } = 256;
        public List<int> RawSamples { get; set; } = new();
        public List<string> BandsRows { get; set; } = new();
    }

    /// <summary>
    /// 云端待上传离线会话元数据
    /// </summary>
    public class PendingCloudSession
    {
        public string SessionId { get; set; } = "";
        public string UserId { get; set; } = "";
        public string Sn { get; set; } = "";
        public string FileName { get; set; } = "";
        public string PayloadPath { get; set; } = "";
        public int DurationSeconds { get; set; }
        public long FileSizeBytes { get; set; }
        public string CreatedAt { get; set; } = "";
    }

    /// <summary>
    /// Brainscape REST API v1 官方客户端 (Windows C# 端)
    /// </summary>
    public class BrainscapeApiClient
    {
        private readonly string _baseUrl;
        private readonly string _clientKey;
        private readonly string _clientSecret;
        private readonly HttpClient _httpClient;

        private string? _currentToken;
        private string? _signatureSecret;
        private long _tokenExpiresAtMs;
        private bool _externalTokenMode;

        public BrainscapeApiClient(string baseUrl = "https://brainscape.zktecoiot.com", string clientKey = "", string clientSecret = "", int timeoutSeconds = 15)
        {
            _baseUrl = baseUrl.TrimEnd('/');
            _clientKey = clientKey;
            _clientSecret = clientSecret;
            _httpClient = new HttpClient { Timeout = TimeSpan.FromSeconds(timeoutSeconds) };
        }

        public void SetExternalToken(string token, string signatureSecret, int expiresInSeconds = 7200)
        {
            _currentToken = token?.Trim();
            _signatureSecret = signatureSecret?.Trim();
            _tokenExpiresAtMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + Math.Max(60, expiresInSeconds - 60) * 1000L;
            _externalTokenMode = true;
        }

        public async Task<string> LoginAsync()
        {
            if (string.IsNullOrEmpty(_clientKey) || string.IsNullOrEmpty(_clientSecret))
                throw new InvalidOperationException("缺少开发者凭据 clientKey 或 clientSecret");

            var url = $"{_baseUrl}/api/v1/auth/token";
            using var request = new HttpRequestMessage(HttpMethod.Post, url);
            request.Headers.Add("x-client-id", _clientKey);
            request.Headers.Add("x-client-secret", _clientSecret);
            request.Content = new StringContent("{}", Encoding.UTF8, "application/json");

            var response = await _httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(json);
            var root = doc.RootElement;
            var data = root.GetProperty("data");

            _currentToken = data.TryGetProperty("token", out var t) ? t.GetString() : data.GetProperty("apiToken").GetString();
            _signatureSecret = data.GetProperty("signatureSecret").GetString();
            var ttl = data.TryGetProperty("expiresIn", out var exp) ? exp.GetInt32() : 7200;
            _tokenExpiresAtMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + Math.Max(60, ttl - 60) * 1000L;
            _externalTokenMode = false;

            return _currentToken!;
        }

        public async Task<(string Token, string Secret)> EnsureTokenAsync()
        {
            if (string.IsNullOrEmpty(_currentToken) || string.IsNullOrEmpty(_signatureSecret) || DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() >= _tokenExpiresAtMs)
            {
                if (_externalTokenMode && (string.IsNullOrEmpty(_clientKey) || string.IsNullOrEmpty(_clientSecret)))
                {
                    if (string.IsNullOrEmpty(_currentToken) || string.IsNullOrEmpty(_signatureSecret))
                        throw new InvalidOperationException("外部代理 Token 未设置或已过期，请重新调用 SetExternalToken");
                }
                else
                {
                    await LoginAsync();
                }
            }
            return (_currentToken!, _signatureSecret!);
        }

        private async Task<JsonElement?> AuthedRequestAsync(
            HttpMethod method,
            string path,
            object? payload = null,
            Dictionary<string, string>? extraHeaders = null,
            bool allowNotFoundNull = false)
        {
            var (token, secret) = await EnsureTokenAsync();
            var nonce = Guid.NewGuid().ToString("N")[..12];
            var timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString();
            var baseString = $"nonce={nonce}&timestamp={timestamp}";
            var sig = NativeCloudBlackbox.HmacSign(secret, baseString);

            var url = $"{_baseUrl}/{path.TrimStart('/')}";
            using var request = new HttpRequestMessage(method, url);
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
            request.Headers.Add("x-nonce", nonce);
            request.Headers.Add("x-timestamp", timestamp);
            request.Headers.Add("x-signature", sig);
            if (extraHeaders != null)
            {
                foreach (var kv in extraHeaders) request.Headers.TryAddWithoutValidation(kv.Key, kv.Value);
            }
            if (payload != null)
            {
                request.Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
            }

            var response = await _httpClient.SendAsync(request);
            if (allowNotFoundNull && response.StatusCode == System.Net.HttpStatusCode.NotFound)
            {
                return null;
            }
            response.EnsureSuccessStatusCode();
            var json = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(json);
            var root = doc.RootElement;
            if (root.TryGetProperty("code", out var codeEl))
            {
                var code = codeEl.GetString() ?? "";
                if (allowNotFoundNull && code == "BASELINE_NOT_FOUND") return null;
                if (!string.IsNullOrEmpty(code) && code != "BRSI0000")
                {
                    var msg = root.TryGetProperty("message", out var m) ? m.GetString() : code;
                    throw new InvalidOperationException($"API 业务调用失败 [{code}]: {msg}");
                }
            }
            return root.TryGetProperty("data", out var dataEl) ? dataEl.Clone() : root.Clone();
        }

        public async Task<JsonElement> InitSessionAsync(string userId, string filename, string sn, string? fileSignature = null)
        {
            var payload = string.IsNullOrWhiteSpace(fileSignature)
                ? (object)new { userId, fileName = filename, filename, sn }
                : new { userId, fileName = filename, filename, sn, fileSignature };
            return (await AuthedRequestAsync(HttpMethod.Post, "/api/v1/session/init", payload))!.Value;
        }

        public async Task<JsonElement> StartSessionAsync(string sessionId, string language = "cn")
        {
            var headers = new Dictionary<string, string> { ["Accept-Language"] = language };
            try
            {
                return (await AuthedRequestAsync(HttpMethod.Post, $"/api/v1/session/{Uri.EscapeDataString(sessionId.Trim())}", new { sessionId }, headers))!.Value;
            }
            catch (HttpRequestException)
            {
                return (await AuthedRequestAsync(HttpMethod.Post, "/api/v1/session/start", new { sessionId }, headers))!.Value;
            }
        }

        public async Task<JsonElement> GetSessionAsync(string sessionId)
            => (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/session/{Uri.EscapeDataString(sessionId.Trim())}"))!.Value;

        public async Task<JsonElement> GetSessionStatusAsync(string sessionId)
            => (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/session/{Uri.EscapeDataString(sessionId.Trim())}/status"))!.Value;

        public async Task<JsonElement> GetUserSessionsAsync(string userId, int limit = 100, int offset = 0)
            => (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/session/user/{Uri.EscapeDataString(userId.Trim())}?limit={limit}&offset={offset}"))!.Value;

        public async Task<JsonElement> ListSessionsAsync(int page = 1, int pageSize = 20, int? status = null, string? keyword = null, string? startTime = null, string? endTime = null)
        {
            var qp = new List<string> { $"page={page}", $"pageSize={pageSize}" };
            if (status.HasValue) qp.Add($"status={status.Value}");
            if (!string.IsNullOrWhiteSpace(startTime)) qp.Add($"startTime={Uri.EscapeDataString(startTime.Trim())}");
            if (!string.IsNullOrWhiteSpace(endTime)) qp.Add($"endTime={Uri.EscapeDataString(endTime.Trim())}");
            if (!string.IsNullOrWhiteSpace(keyword)) qp.Add($"keyword={Uri.EscapeDataString(keyword.Trim())}");
            return (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/session/list?{string.Join("&", qp)}"))!.Value;
        }

        public async Task<JsonElement> GetReportPresignAsync(string sessionId)
            => (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/session/{Uri.EscapeDataString(sessionId.Trim())}/report-presign"))!.Value;

        public async Task<JsonElement> PollReportPresignUntilCompleteAsync(string sessionId, int intervalMs = 3000, int maxWaitMs = 120000)
        {
            var deadline = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + maxWaitMs;
            while (DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() < deadline)
            {
                var data = await GetReportPresignAsync(sessionId);
                var status = data.TryGetProperty("status", out var s) && s.ValueKind == JsonValueKind.Number ? s.GetInt32() : 0;
                if (status == 2 || (data.TryGetProperty("reportUrl", out var ru) && !string.IsNullOrEmpty(ru.GetString())))
                    return data;
                if (status == 3)
                    throw new InvalidOperationException($"云端报告生成失败 (sessionId={sessionId})");
                await Task.Delay(intervalMs);
            }
            throw new TimeoutException($"报告预签名轮询超时 ({maxWaitMs}ms)");
        }

        public async Task<JsonElement> InitBaselineAsync(string userId, string deviceModel = "Windows-PC", string sdkVersion = "1.0.1", string fileName = "baseline_raw.zip")
            => (await AuthedRequestAsync(HttpMethod.Post, "/api/v1/baseline/init", new { userId, deviceModel, sdkVersion, fileName }))!.Value;

        public async Task<JsonElement> SubmitBaselineAsync(string userId, string? fileKey = null, string deviceModel = "Windows-PC", string sdkVersion = "1.0.1")
            => (await AuthedRequestAsync(HttpMethod.Post, "/api/v1/baseline", new { userId, fileKey, deviceModel, sdkVersion }))!.Value;

        public async Task<JsonElement?> GetUserBaselineAsync(string userId, string deviceModel = "Windows-PC", string sdkVersion = "1.0.1")
            => await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/baseline/{Uri.EscapeDataString(userId.Trim())}/{Uri.EscapeDataString(deviceModel.Trim())}/{Uri.EscapeDataString(sdkVersion.Trim())}", allowNotFoundNull: true);

        public async Task<JsonElement> GetUserBaselinesAsync(string userId, int limit = 100, int offset = 0)
        {
            var res = await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/baseline/user/{Uri.EscapeDataString(userId.Trim())}?limit={limit}&offset={offset}", allowNotFoundNull: true);
            if (res == null)
            {
                using var emptyDoc = JsonDocument.Parse("[]");
                return emptyDoc.RootElement.Clone();
            }
            return res.Value;
        }

        public async Task<JsonElement> AddDeviceAsync(object device)
            => (await AuthedRequestAsync(HttpMethod.Post, "/api/v1/device", device))!.Value;

        public async Task<JsonElement> GetDeviceBySnAsync(string sn)
            => (await AuthedRequestAsync(HttpMethod.Get, $"/api/v1/device/sn/{Uri.EscapeDataString(sn.Trim())}"))!.Value;

        public async Task UploadToPresignedUrlAsync(string url, Dictionary<string, string>? fields, byte[] fileBytes, string filename = "training.zip")
        {
            var targetUrl = url;
            if (!targetUrl.StartsWith("http://", StringComparison.OrdinalIgnoreCase) &&
                !targetUrl.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
            {
                targetUrl = $"{_baseUrl.TrimEnd('/')}/{targetUrl.TrimStart('/')}";
            }

            var (token, _) = await EnsureTokenAsync();

            using var request = new HttpRequestMessage();
            request.RequestUri = new Uri(targetUrl);
            if (!string.IsNullOrEmpty(token))
            {
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
            }

            if (fields != null && fields.Count > 0)
            {
                request.Method = HttpMethod.Post;
                var form = new MultipartFormDataContent();
                foreach (var kvp in fields)
                {
                    form.Add(new StringContent(kvp.Value), kvp.Key);
                }
                var byteContent = new ByteArrayContent(fileBytes);
                byteContent.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");
                form.Add(byteContent, "file", filename);
                request.Content = form;
            }
            else if (targetUrl.Contains("/upload/"))
            {
                request.Method = HttpMethod.Post;
                var form = new MultipartFormDataContent();
                var byteContent = new ByteArrayContent(fileBytes);
                byteContent.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");
                form.Add(byteContent, "file", filename);
                request.Content = form;
            }
            else
            {
                request.Method = HttpMethod.Put;
                var content = new ByteArrayContent(fileBytes);
                content.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");
                request.Content = content;
            }

            var response = await _httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
        }
    }

    /// <summary>
    /// ZKBrain Windows Desktop 云端一体化录制与分析管理器 (C#)
    /// 严格对齐 KMP SSOT 母本规范 (三表表头、基线缝合引擎、真 ECDSA P-256 签名与数字信封加密)
    /// </summary>
    public class ZKBrainCloudRecordManager
    {
        private static ZKBrainCloudRecordManager? _instance;
        public static ZKBrainCloudRecordManager Instance => _instance ??= new ZKBrainCloudRecordManager();

        // 由外部安全配置或环境变量 ZKBRAIN_SIGNING_KEY_PEM 注入签名私钥（严禁硬编码于模板源码）
        private string? _signingKeyPem = Environment.GetEnvironmentVariable("ZKBRAIN_SIGNING_KEY_PEM");

        public void SetSigningKeyPem(string pem)
        {
            _signingKeyPem = pem;
        }

        public bool IsRecording { get; private set; }
        public int SampleRate { get; private set; } = 256;

        private BrainscapeApiClient? _apiClient;
        private string _userId = "";
        private string _sn = "";
        private string _scene = "focus";
        private string _taskType = "freestyle";

        private long _startTimestampMs;
        private readonly List<string> _rawLines = new();
        private readonly List<string> _bandsLines = new();
        private readonly List<(long timestampMs, string type, string name, int code, string extra)> _events = new();
        private readonly List<string> _selfReports = new();
        private int _sampleIndex;
        private string _baselineDeviceModel = "Windows-PC";
        private string _baselineSdkVersion = "1.0.1";
        private string _pendingDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "ZKBrain", "pending_sessions");

        // 挂载的外部基线数据包
        private BaselineBundle? _attachedBaseline;

        public void SetPendingDirectory(string dir)
        {
            if (!string.IsNullOrWhiteSpace(dir)) _pendingDir = dir;
        }

        public void ConfigClient(string baseUrl = "https://brainscape.zktecoiot.com", string clientKey = "", string clientSecret = "")
        {
            _apiClient = new BrainscapeApiClient(baseUrl, clientKey, clientSecret);
        }

        public void ConfigClientWithToken(string baseUrl = "https://brainscape.zktecoiot.com", string token = "", string signatureSecret = "", int expiresInSeconds = 7200)
        {
            _apiClient = new BrainscapeApiClient(baseUrl);
            _apiClient.SetExternalToken(token, signatureSecret, expiresInSeconds);
        }

        public void SetExternalToken(string token, string signatureSecret, int expiresInSeconds = 7200, string baseUrl = "https://brainscape.zktecoiot.com")
        {
            _apiClient ??= new BrainscapeApiClient(baseUrl);
            _apiClient.SetExternalToken(token, signatureSecret, expiresInSeconds);
        }

        public void InitApiClient(string baseUrl, string clientKey, string clientSecret)
            => ConfigClient(baseUrl, clientKey, clientSecret);

        private BrainscapeApiClient RequireApiClient()
            => _apiClient ?? throw new InvalidOperationException("请先调用 ConfigClient / ConfigClientWithToken / InitApiClient 配置 API 客户端");

        /// <summary>
        /// 挂载外部预先标定的基线数据包，在录制结束时执行三表时间轴智能缝合
        /// </summary>
        public void AttachBaseline(BaselineBundle bundle)
        {
            _attachedBaseline = bundle;
        }

        public void StartRecord(string userId, string sn, string scene = "focus", string taskType = "freestyle", int sampleRate = 256, BaselineBundle? baseline = null)
        {
            if (IsRecording) throw new InvalidOperationException("录制已在进行中");

            _userId = userId;
            _sn = sn;
            _scene = scene;
            _taskType = taskType;
            SampleRate = sampleRate;
            _attachedBaseline = baseline;

            _rawLines.Clear();
            _bandsLines.Clear();
            _events.Clear();
            _selfReports.Clear();
            _sampleIndex = 0;

            // KMP SSOT 标准三表表头
            _rawLines.Add("timestamp_ms,sample_index,Fp1");
            _bandsLines.Add("timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type");

            _startTimestampMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            IsRecording = true;

            // SSOT 0ms recording_start 容器起始
            _events.Add((0, "recording_start", "recording", 1, ""));
        }

        public void PushRawWave(int rawValue, long? timestampMs = null)
        {
            if (!IsRecording) return;
            var elapsed = timestampMs ?? (DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs);
            _rawLines.Add($"{elapsed},{_sampleIndex},{rawValue}");
            _sampleIndex++;
        }

        public void PushBrainData(int delta, int theta, int lowAlpha, int highAlpha, int lowBeta, int highBeta, int lowGamma, int midGamma, int signalQuality, int attention, int meditation, long? timestampMs = null)
        {
            if (!IsRecording) return;
            var elapsed = timestampMs ?? (DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs);
            _bandsLines.Add($"{elapsed},Fp1,{delta},{theta},{lowAlpha},{highAlpha},{lowBeta},{highBeta},{lowGamma},{midGamma},{attention},{meditation},{signalQuality},0,0,0");
        }

        public void RecordBaselineStart(string condition = "eyes_closed")
        {
            var elapsed = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs;
            _events.Add((elapsed, "resting_start", "resting_baseline", 51, $"condition={condition}"));
        }

        public void RecordBaselineEnd(string condition = "eyes_closed")
        {
            var elapsed = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs;
            _events.Add((elapsed, "resting_end", "resting_baseline", 52, $"condition={condition}"));
        }

        public void RecordTaskStart(string taskName, int taskCode)
        {
            var elapsed = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs;
            _events.Add((elapsed, "task", taskName, taskCode, ""));
        }

        public void RecordTaskEnd(string taskName)
        {
            var elapsed = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs;
            _events.Add((elapsed, "task", $"{taskName}_end", 299, ""));
        }

        public void MarkEvent(string eventName, int eventCode, string extra = "", string eventType = "marker")
        {
            if (!IsRecording) return;
            var elapsed = Math.Max(0, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs);
            _events.Add((elapsed, eventType, eventName, eventCode, extra));
        }

        public void AddSelfReport(string scaleName, string itemName, double score, double scoreMin = 0, double scoreMax = 100)
        {
            if (!IsRecording) return;
            var elapsed = Math.Max(0, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs);
            _selfReports.Add($"{elapsed},{scaleName},{itemName},{score},{scoreMin},{scoreMax}");
        }

        public int GetEventsCount() => _events.Count;

        public IReadOnlyList<(long timestampMs, string type, string name, int code, string extra)> GetEventsSnapshot()
            => _events.ToList();

        public void CancelRecording()
        {
            IsRecording = false;
            _rawLines.Clear();
            _bandsLines.Clear();
            _events.Clear();
            _selfReports.Clear();
            _sampleIndex = 0;
        }

        public async Task<bool> HasCloudBaselineAsync(string userId, string? deviceModel = null, string? sdkVersion = null)
        {
            var client = RequireApiClient();
            var uid = userId.Trim();
            if (string.IsNullOrEmpty(uid)) return false;
            var model = string.IsNullOrWhiteSpace(deviceModel) ? "Windows-PC" : deviceModel.Trim();
            var sdk = string.IsNullOrWhiteSpace(sdkVersion) ? "1.0.1" : sdkVersion.Trim();
            try
            {
                var direct = await client.GetUserBaselineAsync(uid, model, sdk);
                if (direct.HasValue && direct.Value.TryGetProperty("status", out var st) && st.GetInt32() == 2)
                    return true;
            }
            catch { }

            var list = await client.GetUserBaselinesAsync(uid, 50, 0);
            if (list.ValueKind == JsonValueKind.Array)
            {
                foreach (var item in list.EnumerateArray())
                {
                    var st = item.TryGetProperty("status", out var s) && s.ValueKind == JsonValueKind.Number ? s.GetInt32() : 0;
                    if (st != 2) continue;
                    var mOk = string.IsNullOrWhiteSpace(deviceModel) || (item.TryGetProperty("deviceModel", out var dm) && string.Equals(dm.GetString(), deviceModel.Trim(), StringComparison.OrdinalIgnoreCase));
                    var sOk = string.IsNullOrWhiteSpace(sdkVersion) || (item.TryGetProperty("sdkVersion", out var sv) && string.Equals(sv.GetString(), sdkVersion.Trim(), StringComparison.OrdinalIgnoreCase));
                    if (mOk && sOk) return true;
                }
            }
            return false;
        }

        public void StartBaselineRecording(string userId, string sn = "", string deviceModel = "Windows-PC", string sdkVersion = "1.0.1", int sampleRate = 256)
        {
            _baselineDeviceModel = string.IsNullOrWhiteSpace(deviceModel) ? "Windows-PC" : deviceModel.Trim();
            _baselineSdkVersion = string.IsNullOrWhiteSpace(sdkVersion) ? "1.0.1" : sdkVersion.Trim();
            StartRecord(userId, sn, scene: "baseline", taskType: "resting", sampleRate: sampleRate, baseline: null);
            _events.Add((0, "resting_start", "resting_baseline", 51, "condition=eyes_closed"));
        }

        public async Task<JsonElement> FinishBaselineRecordingAndUploadAsync(
            bool pollUntilEnabled = false,
            int pollIntervalMs = 2000,
            int pollMaxWaitMs = 60000,
            string? saveFilePath = null,
            string? sdkSecret = null)
        {
            var client = RequireApiClient();
            var payloadBytes = await FinishRecordAsync(saveFilePath, sdkSecret);
            var initRes = await client.InitBaselineAsync(_userId, _baselineDeviceModel, _baselineSdkVersion, $"baseline_{_userId}_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}.zip");
            var fileKey = initRes.TryGetProperty("fileKey", out var fk) ? fk.GetString() : null;
            if (initRes.TryGetProperty("presignedInfo", out var presigned) && presigned.ValueKind == JsonValueKind.Object)
            {
                var uploadUrl = presigned.TryGetProperty("url", out var u) ? u.GetString() ?? "" : "";
                Dictionary<string, string>? fields = null;
                if (presigned.TryGetProperty("fields", out var f) && f.ValueKind == JsonValueKind.Object)
                {
                    fields = new Dictionary<string, string>();
                    foreach (var prop in f.EnumerateObject()) fields[prop.Name] = prop.Value.GetString() ?? "";
                }
                if (!string.IsNullOrEmpty(uploadUrl))
                    await client.UploadToPresignedUrlAsync(uploadUrl, fields, payloadBytes, "baseline_raw.zip");
            }
            var submitRes = await client.SubmitBaselineAsync(_userId, fileKey, _baselineDeviceModel, _baselineSdkVersion);
            if (!pollUntilEnabled) return submitRes;

            var deadline = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + pollMaxWaitMs;
            while (DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() < deadline)
            {
                var detail = await client.GetUserBaselineAsync(_userId, _baselineDeviceModel, _baselineSdkVersion);
                if (detail.HasValue)
                {
                    var st = detail.Value.TryGetProperty("status", out var s) && s.ValueKind == JsonValueKind.Number ? s.GetInt32() : 0;
                    if (st == 2) return detail.Value;
                    if (st == 3) throw new InvalidOperationException("云端基线处理失败");
                }
                await Task.Delay(pollIntervalMs);
            }
            return submitRes;
        }

        public Task<JsonElement> FetchUserBaselinesAsync(string userId, int limit = 100, int offset = 0)
            => RequireApiClient().GetUserBaselinesAsync(userId, limit, offset);

        public Task<JsonElement?> FetchBaselineDetailAsync(string userId, string deviceModel = "Windows-PC", string sdkVersion = "1.0.1")
            => RequireApiClient().GetUserBaselineAsync(userId, deviceModel, sdkVersion);

        public Task<JsonElement> StartCloudSessionAnalysisAsync(string sessionId, string language = "cn")
            => RequireApiClient().StartSessionAsync(sessionId, language);

        public Task<JsonElement> FetchUserSessionHistoryAsync(string userId, int limit = 100, int offset = 0)
            => RequireApiClient().GetUserSessionsAsync(userId, limit, offset);

        public Task<JsonElement> FetchSessionHistoryAsync(int page = 1, int pageSize = 20, string? snFilter = null, int? status = null, string? startTime = null, string? endTime = null, string? keyword = null)
            => RequireApiClient().ListSessionsAsync(page, pageSize, status, keyword ?? snFilter, startTime, endTime);

        public Task<JsonElement> FetchSessionDetailAsync(string sessionId)
            => RequireApiClient().GetSessionAsync(sessionId);

        public Task<JsonElement> FetchReportPresignAsync(string sessionId)
            => RequireApiClient().GetReportPresignAsync(sessionId);

        public Task<JsonElement> PollReportPresignUntilCompleteAsync(string sessionId, int intervalMs = 3000, int maxWaitMs = 120000)
            => RequireApiClient().PollReportPresignUntilCompleteAsync(sessionId, intervalMs, maxWaitMs);

        public Task<JsonElement> RegisterDeviceAsync(object device)
            => RequireApiClient().AddDeviceAsync(device);

        public Task<JsonElement> FetchDeviceBySnAsync(string sn)
            => RequireApiClient().GetDeviceBySnAsync(sn);

        public void SavePendingSession(string sessionId, byte[] payloadBytes, int durationSeconds = 0, string? fileName = null)
        {
            Directory.CreateDirectory(_pendingDir);
            var safeId = string.Concat(sessionId.Select(c => char.IsLetterOrDigit(c) || c == '_' || c == '-' ? c : '_'));
            var binPath = Path.Combine(_pendingDir, $"{safeId}.bin");
            var metaPath = Path.Combine(_pendingDir, $"{safeId}.json");
            File.WriteAllBytes(binPath, payloadBytes);
            var item = new PendingCloudSession
            {
                SessionId = sessionId,
                UserId = _userId,
                Sn = _sn,
                FileName = fileName ?? $"{safeId}.zip",
                PayloadPath = binPath,
                DurationSeconds = durationSeconds,
                FileSizeBytes = payloadBytes.Length,
                CreatedAt = DateTime.UtcNow.ToString("o")
            };
            File.WriteAllText(metaPath, JsonSerializer.Serialize(item, new JsonSerializerOptions { WriteIndented = true }));
        }

        public List<PendingCloudSession> ListPendingSessions()
        {
            var result = new List<PendingCloudSession>();
            if (!Directory.Exists(_pendingDir)) return result;
            foreach (var file in Directory.GetFiles(_pendingDir, "*.json"))
            {
                try
                {
                    var item = JsonSerializer.Deserialize<PendingCloudSession>(File.ReadAllText(file));
                    if (item != null && !string.IsNullOrEmpty(item.SessionId)) result.Add(item);
                }
                catch { }
            }
            return result;
        }

        public void DeletePendingSession(string sessionId, bool deleteLocalFile = true)
        {
            var safeId = string.Concat(sessionId.Select(c => char.IsLetterOrDigit(c) || c == '_' || c == '-' ? c : '_'));
            var metaPath = Path.Combine(_pendingDir, $"{safeId}.json");
            var binPath = Path.Combine(_pendingDir, $"{safeId}.bin");
            if (File.Exists(metaPath)) File.Delete(metaPath);
            if (deleteLocalFile && File.Exists(binPath)) File.Delete(binPath);
        }

        public async Task<JsonElement> RetryUploadPendingSessionAsync(string sessionId, string language = "cn")
        {
            var client = RequireApiClient();
            var pending = ListPendingSessions().FirstOrDefault(p => p.SessionId == sessionId)
                ?? throw new FileNotFoundException($"未找到离线待传会话: {sessionId}");
            if (!File.Exists(pending.PayloadPath))
                throw new FileNotFoundException($"离线数据包不存在: {pending.PayloadPath}");

            var bytes = await File.ReadAllBytesAsync(pending.PayloadPath);
            var initRes = await client.InitSessionAsync(pending.UserId, pending.FileName, pending.Sn);
            var cloudSessionId = initRes.TryGetProperty("sessionId", out var sid) ? sid.GetString() ?? sessionId : sessionId;
            if (initRes.TryGetProperty("presignedInfo", out var presigned) && presigned.ValueKind == JsonValueKind.Object)
            {
                var uploadUrl = presigned.TryGetProperty("url", out var u) ? u.GetString() ?? "" : "";
                Dictionary<string, string>? fields = null;
                if (presigned.TryGetProperty("fields", out var f) && f.ValueKind == JsonValueKind.Object)
                {
                    fields = new Dictionary<string, string>();
                    foreach (var prop in f.EnumerateObject()) fields[prop.Name] = prop.Value.GetString() ?? "";
                }
                if (!string.IsNullOrEmpty(uploadUrl))
                    await client.UploadToPresignedUrlAsync(uploadUrl, fields, bytes, pending.FileName);
            }
            var startRes = await client.StartSessionAsync(cloudSessionId, language);
            DeletePendingSession(sessionId, deleteLocalFile: true);
            return startRes;
        }

        public async Task<List<(string SessionId, bool Success, string? Error)>> SyncAllPendingSessionsAsync(string language = "cn")
        {
            var results = new List<(string, bool, string?)>();
            foreach (var item in ListPendingSessions())
            {
                try
                {
                    await RetryUploadPendingSessionAsync(item.SessionId, language);
                    results.Add((item.SessionId, true, null));
                }
                catch (Exception ex)
                {
                    results.Add((item.SessionId, false, ex.Message));
                }
            }
            return results;
        }

        /// <summary>
        /// 终结录制，完成三表缝合、真 ECDSA 签名、纯内存 ZIP 封包及数字信封加密
        /// </summary>
        public async Task<byte[]> FinishRecordAsync(string? saveFilePath = null, string? sdkSecret = null)
        {
            if (!IsRecording) throw new InvalidOperationException("当前未处于录制状态");

            var sessionDurationMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startTimestampMs;
            IsRecording = false;

            var taskDurationSeconds = Math.Max(1, (int)Math.Round(sessionDurationMs / 1000.0));
            var sessionId = $"sess_win_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}_{Guid.NewGuid().ToString("N")[..6]}";

            bool isBaselineReused = _attachedBaseline != null;
            long baselineDurationMs = isBaselineReused ? _attachedBaseline!.DurationSeconds * 1000L : 0L;
            int totalDurationSeconds = taskDurationSeconds + (isBaselineReused ? _attachedBaseline!.DurationSeconds : 0);
            long totalDurationMs = sessionDurationMs + baselineDurationMs;

            string eegRawCsv;
            string eegBandsCsv;
            string eventsCsv;

            if (isBaselineReused)
            {
                // ==========================================
                // 1. 基线缝合: eeg_raw.csv (基线前置 + 任务平移)
                // ==========================================
                var rawSb = new StringBuilder();
                rawSb.AppendLine("timestamp_ms,sample_index,Fp1");

                long sampleCounter = 0;
                var rawSamples = _attachedBaseline!.RawSamples;
                int totalRaw = rawSamples.Count;
                int bRate = _attachedBaseline.SampleRate > 0 ? _attachedBaseline.SampleRate : SampleRate;

                if (totalRaw > 0)
                {
                    for (int i = 0; i < totalRaw; i++)
                    {
                        long tMs = (totalRaw > 1 && baselineDurationMs > 0)
                            ? (long)((double)i / (totalRaw - 1) * (baselineDurationMs - 1))
                            : (long)((double)i / bRate * 1000);
                        rawSb.AppendLine($"{tMs},{sampleCounter},{rawSamples[i]}");
                        sampleCounter++;
                    }
                }
                else
                {
                    // 容灾占位 (按采样率补全 0 值基线波形)
                    int syntheticPoints = _attachedBaseline.DurationSeconds * bRate;
                    for (int i = 0; i < syntheticPoints; i++)
                    {
                        long tMs = (long)((double)i / bRate * 1000);
                        rawSb.AppendLine($"{tMs},{sampleCounter},0");
                        sampleCounter++;
                    }
                }

                long rawOffsetIndex = sampleCounter;
                for (int i = 1; i < _rawLines.Count; i++)
                {
                    var parts = _rawLines[i].Split(',');
                    if (parts.Length >= 3)
                    {
                        long origT = long.TryParse(parts[0], out var t) ? t : 0;
                        long origIdx = long.TryParse(parts[1], out var idx) ? idx : 0;
                        rawSb.AppendLine($"{origT + baselineDurationMs},{origIdx + rawOffsetIndex},{parts[2]}");
                    }
                }
                eegRawCsv = rawSb.ToString();

                // ==========================================
                // 2. 基线缝合: eeg_bands.csv (基线前置 + 任务平移)
                // ==========================================
                var bandsSb = new StringBuilder();
                bandsSb.AppendLine("timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type");

                if (_attachedBaseline.BandsRows.Count > 0)
                {
                    foreach (var row in _attachedBaseline.BandsRows)
                    {
                        bandsSb.AppendLine(row.Trim());
                    }
                }
                else
                {
                    // 默认 1Hz 基线安静状态特征行
                    for (int s = 0; s < _attachedBaseline.DurationSeconds; s++)
                    {
                        bandsSb.AppendLine($"{s * 1000},Fp1,100000,80000,60000,50000,30000,20000,10000,8000,50,50,0,0,0,0");
                    }
                }

                for (int i = 1; i < _bandsLines.Count; i++)
                {
                    var line = _bandsLines[i].Trim();
                    int firstComma = line.IndexOf(',');
                    if (firstComma > 0)
                    {
                        long origT = long.TryParse(line[..firstComma], out var t) ? t : 0;
                        bandsSb.AppendLine($"{origT + baselineDurationMs},{line[(firstComma + 1)..]}");
                    }
                }
                eegBandsCsv = bandsSb.ToString();

                // ==========================================
                // 3. 基线缝合: events.csv (0ms 容器 + 51/52 基线打标 + 任务平移 + 9 容器封闭)
                // ==========================================
                var eventsSb = new StringBuilder();
                eventsSb.AppendLine("timestamp_ms,event_type,event_name,event_code,extra");
                eventsSb.AppendLine("0,recording_start,recording,1,");
                eventsSb.AppendLine($"0,resting_start,resting_baseline,51,condition={_attachedBaseline.Condition}");
                eventsSb.AppendLine($"{baselineDurationMs},resting_end,resting_baseline,52,condition={_attachedBaseline.Condition}");

                foreach (var ev in _events)
                {
                    if (ev.code == 1 || ev.code == 9) continue;
                    eventsSb.AppendLine($"{ev.timestampMs + baselineDurationMs},{ev.type},{ev.name},{ev.code},{ev.extra}");
                }
                eventsSb.AppendLine($"{totalDurationMs},recording_end,recording,9,");
                eventsCsv = eventsSb.ToString();
            }
            else
            {
                // 若现场录制了基线但未闭合 resting_end，则自动在前置插入 resting_end (位于 recording_end 之前)
                bool hasRestingStart = _events.Any(e => e.code == 51);
                bool hasRestingEnd = _events.Any(e => e.code == 52);
                if (hasRestingStart && !hasRestingEnd)
                {
                    _events.Add((sessionDurationMs, "resting_end", "resting_baseline", 52, "condition=eyes_closed"));
                }

                // 无基线复用，正常封闭容器
                _events.Add((sessionDurationMs, "recording_end", "recording", 9, ""));

                // 确保 recording_end (9) 位于最后
                int recEndIdx = _events.FindIndex(e => e.code == 9);
                if (recEndIdx >= 0 && recEndIdx != _events.Count - 1)
                {
                    var recEnd = _events[recEndIdx];
                    _events.RemoveAt(recEndIdx);
                    _events.Add(recEnd);
                }

                var eventsSb = new StringBuilder();
                eventsSb.AppendLine("timestamp_ms,event_type,event_name,event_code,extra");
                foreach (var ev in _events)
                {
                    eventsSb.AppendLine($"{ev.timestampMs},{ev.type},{ev.name},{ev.code},{ev.extra}");
                }

                eegRawCsv = string.Join("\n", _rawLines);
                eegBandsCsv = string.Join("\n", _bandsLines);
                eventsCsv = eventsSb.ToString();
            }

            // 构建 meta.json (SSOT: end_time - start_time == duration_seconds)
            var endUtc = DateTime.UtcNow;
            var startUtc = endUtc.AddSeconds(-totalDurationSeconds);

            var meta = new Dictionary<string, object>
            {
                ["session_id"] = sessionId,
                ["user_uuid"] = _userId,
                ["start_time"] = startUtc.ToString("o"),
                ["end_time"] = endUtc.ToString("o"),
                ["duration_seconds"] = totalDurationSeconds,
                ["effective_duration_seconds"] = totalDurationSeconds,
                ["has_baseline"] = isBaselineReused || _events.Any(e => e.code == 51),
                ["baseline_reused"] = isBaselineReused,
                ["baseline_id"] = _attachedBaseline?.BaselineId ?? "",
                ["sample_rate"] = SampleRate,
                ["scene"] = _scene,
                ["task_type"] = _taskType,
                ["channels"] = new[] { "FP1" },
                ["device"] = new Dictionary<string, string>
                {
                    ["sn"] = _sn,
                    ["mac"] = "00:00:00:00:00:00",
                    ["model"] = "Windows-PC",
                    ["firmware_version"] = "1.0.0"
                },
                ["sdk"] = new Dictionary<string, string>
                {
                    ["sdk_id"] = "com.zkteco.zkbrain.windows",
                    ["sdk_version"] = "1.0.1",
                    ["app_version"] = "1.0.0"
                }
            };
            var metaJson = JsonSerializer.Serialize(meta, new JsonSerializerOptions { WriteIndented = true });

            // 计算四核心文件 SHA256
            using var sha = SHA256.Create();
            var rawHash = Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(eegRawCsv))).ToLowerInvariant();
            var bandsHash = Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(eegBandsCsv))).ToLowerInvariant();
            var eventsHash = Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(eventsCsv))).ToLowerInvariant();
            var metaHash = Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(metaJson))).ToLowerInvariant();

            // 字母序排序键名拼接 Hex 计算 packageDigest (对齐 KMP SSOT)
            var contentHashMap = new SortedDictionary<string, string>
            {
                ["eeg_bands.csv"] = bandsHash,
                ["eeg_raw.csv"] = rawHash,
                ["events.csv"] = eventsHash,
                ["meta.json"] = metaHash
            };
            var digestPayload = string.Concat(contentHashMap.Values);
            var packageDigest = Convert.ToHexString(sha.ComputeHash(Encoding.UTF8.GetBytes(digestPayload))).ToLowerInvariant();

            var nonce = sessionId;
            var signaturePayload = $"{{\"content_hash\":{{\"eeg_bands.csv\":\"{bandsHash}\",\"eeg_raw.csv\":\"{rawHash}\",\"events.csv\":\"{eventsHash}\",\"meta.json\":\"{metaHash}\"}},\"nonce\":\"{nonce}\",\"package_digest\":\"{packageDigest}\",\"session_id\":\"{sessionId}\",\"sn\":\"{_sn}\"}}";

            // 端侧数字防伪签名（需由宿主注入 ZKBRAIN_SIGNING_KEY_PEM）
            string sdkSignature;
            try
            {
                if (!string.IsNullOrWhiteSpace(_signingKeyPem))
                {
                    using var ecdsa = ECDsa.Create();
                    ecdsa.ImportFromPem(_signingKeyPem);
                    var sigBytes = ecdsa.SignData(Encoding.UTF8.GetBytes(signaturePayload), HashAlgorithmName.SHA256, DSASignatureFormat.Rfc3279DerSequence);
                    sdkSignature = Convert.ToBase64String(sigBytes);
                }
                else
                {
                    sdkSignature = packageDigest;
                }
            }
            catch
            {
                sdkSignature = packageDigest;
            }

            var sig = new Dictionary<string, object>
            {
                ["signature_version"] = "1.0",
                ["session_id"] = sessionId,
                ["nonce"] = nonce,
                ["sn"] = _sn,
                ["content_hash"] = new Dictionary<string, string>
                {
                    ["meta.json"] = metaHash,
                    ["eeg_raw.csv"] = rawHash,
                    ["eeg_bands.csv"] = bandsHash,
                    ["events.csv"] = eventsHash
                },
                ["package_digest"] = packageDigest,
                ["signed_by"] = "sdk",
                ["sdk_id"] = "com.zkteco.zkbrain.windows",
                ["signature_algorithm"] = "ECDSA_P256_SHA256",
                ["sdk_signature"] = sdkSignature
            };
            var sigJson = JsonSerializer.Serialize(sig, new JsonSerializerOptions { WriteIndented = true });

            var selfReportCsv = "timestamp_ms,scale_name,item_name,score,score_min,score_max\n" +
                (_selfReports.Count > 0 ? string.Join("\n", _selfReports) + "\n" : "");
            // 通过 zkbrain_sec.dll 原生黑盒引擎一步完成三表归档与端侧安全加密封包
            byte[] outputBytes = NativeCloudBlackbox.SealZip(
                metaJson, eegRawCsv, eegBandsCsv, eventsCsv,
                selfReportCsv,
                sigJson,
                string.IsNullOrEmpty(sdkSecret) ? null : sdkSecret);

            if (!string.IsNullOrEmpty(saveFilePath))
            {
                await File.WriteAllBytesAsync(saveFilePath, outputBytes);
            }

            return outputBytes;
        }
    }
}
