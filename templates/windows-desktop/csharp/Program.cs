using System;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Threading.Tasks;

namespace ZKBrain.Windows.Demo
{
    /// <summary>
    /// ZKBrain Windows C/C++ 动态链接库 P/Invoke 接口封装
    /// </summary>
    public static class ZKBrainNative
    {
        private const string DllName = "zkbrain_sec.dll";

        [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
        public delegate void BrainDataCallback(IntPtr intData, double hw, float temp, IntPtr userData);

        [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
        public delegate void RawWaveCallback(int raw, IntPtr userData);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern int zkbrain_sec_init([MarshalAs(UnmanagedType.LPUTF8Str)] string licenseJsonStr);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern IntPtr zkbrain_get_app_id();

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        [return: MarshalAs(UnmanagedType.I1)]
        public static extern bool zkbrain_sec_has_feature([MarshalAs(UnmanagedType.LPUTF8Str)] string featureName);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern IntPtr zkbrain_parser_create();

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern void zkbrain_parser_destroy(IntPtr handle);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern void zkbrain_parser_reset(IntPtr handle);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern void zkbrain_parser_parse(IntPtr handle, byte[] data, int len);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        public static extern void zkbrain_parser_set_callbacks(
            IntPtr handle,
            BrainDataCallback onData,
            RawWaveCallback onRaw,
            IntPtr onGravity,
            IntPtr onRRInterval,
            IntPtr onQuaternion,
            IntPtr userData
        );
    }

    class Program
    {
        // 🌟 必须使用静态字段持有委托引用，绝对不能定义在局部变量内，杜绝 GC 提前回收！
        private static ZKBrainNative.BrainDataCallback s_onBrainData;
        private static ZKBrainNative.RawWaveCallback s_onRawWave;

        static async Task Main(string[] args)
        {
            if (args.Length > 0 && args[0] == "--test-record")
            {
                await RunCloudRecordVerificationTestAsync();
                return;
            }

            Console.WriteLine("================================================================");
            Console.WriteLine("   ZKBrain Windows C# (.NET) 原生 BLE 自动扫描与解调工程   ");
            Console.WriteLine("================================================================");

            // 1. 读取 license.lic 并初始化授权
            string licPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "license.lic");
            if (!File.Exists(licPath))
            {
                licPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "../../license.lic");
            }

            if (!File.Exists(licPath))
            {
                Console.WriteLine($"[错误] 未找到授权文件: {licPath}");
                return;
            }

            string licJson = File.ReadAllText(licPath);
            int authCode = ZKBrainNative.zkbrain_sec_init(licJson);
            if (authCode != 1024)
            {
                Console.WriteLine($"[致命错误] License 鉴权失败，错误代码: {authCode}");
                return;
            }
            Console.WriteLine("✅ License 授权成功 (Code: 1024)！核心算法引擎已解锁。");

            // 2. 创建解析器实例
            IntPtr parser = ZKBrainNative.zkbrain_parser_create();
            if (parser == IntPtr.Zero)
            {
                Console.WriteLine("[错误] 解析器实例化失败！");
                return;
            }

            // 3. 注册 1Hz 综合特征与 512Hz 原始波回调
            s_onBrainData = (pIntData, hw, temp, userData) =>
            {
                int[] data = new int[15];
                Marshal.Copy(pIntData, data, 0, 15);

                int signal = data[0];
                int attention = data[1];
                int meditation = data[2];
                int battery = data[4];

                Console.WriteLine(new string('-', 60));
                if (signal == 0)
                {
                    Console.WriteLine($"🌟 [1Hz 特征] 专注度: {attention,3} | 放松度: {meditation,3} | 电量: {battery,2}% | 额温: {temp:F1}°C");
                    Console.WriteLine($"   频段能量: Delta={data[7]}, Theta={data[8]}, LowAlpha={data[9]}, HighAlpha={data[10]}, LowBeta={data[11]}");
                }
                else if (signal == 200)
                {
                    Console.WriteLine("🚨 [佩戴告警] 导联完全脱落未佩戴 (Signal=200)，请佩戴好额头电极与耳夹！");
                }
                else
                {
                    Console.WriteLine($"⚠️  [信号接触不良] 信号质量码: {signal} (ASIC算法进入保持模式)");
                }
                Console.WriteLine(new string('-', 60));
            };

            s_onRawWave = (raw, userData) =>
            {
                // 512Hz 原始微伏波形，可在 UI 示波器中批量绘制
            };

            ZKBrainNative.zkbrain_parser_set_callbacks(
                parser, 
                s_onBrainData, 
                s_onRawWave, 
                IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero
            );

            // 4. 启动 Windows 原生 BLE 自动扫描与连接
            var bleManager = new BleManager(data =>
            {
                // 物理层收到 BLE Notify 字节，直接喂给 SDK 解析
                ZKBrainNative.zkbrain_parser_parse(parser, data, data.Length);
            });

            try
            {
                // 自动扫描周围包含 brain, mind, eeg, tgam, zkt 关键字的设备并自动连接
                await bleManager.StartAutoScanAndConnectAsync(timeoutSeconds: 15);

                Console.WriteLine("\n按回车键 (Enter) 断开并退出程序...\n");
                Console.ReadLine();
            }
            finally
            {
                bleManager.Disconnect();
                ZKBrainNative.zkbrain_parser_destroy(parser);
                Console.WriteLine("✅ 程序已安全退出，资源已释放。");
            }
        }

        private static async Task RunCloudRecordVerificationTestAsync()
        {
            Console.WriteLine("================================================================");
            Console.WriteLine("🧪 [Test] Windows C# SDK 云录制三表缝合与真 ECDSA 签名自动化测试");
            Console.WriteLine("================================================================");

            // 1. 构建 30 秒基线数据包
            var baselineBundle = new ZKBrain.Windows.Record.BaselineBundle
            {
                BaselineId = "base_csharp_20261124_001",
                DurationSeconds = 30,
                Condition = "eyes_closed",
                SampleRate = 256
            };
            for (int i = 0; i < 30 * 256; i++)
            {
                baselineBundle.RawSamples.Add(200 + (i % 60));
            }
            for (int s = 0; s < 30; s++)
            {
                baselineBundle.BandsRows.Add($"{s * 1000},Fp1,110000,85000,65000,55000,32000,22000,11000,8500,55,60,0,0,0,0");
            }

            // 2. 启动录制 (挂载基线)
            var recorder = ZKBrain.Windows.Record.ZKBrainCloudRecordManager.Instance;
            recorder.StartRecord("user_csharp_tester", "P7SC263300050", "focus", "math", 256, baselineBundle);

            // 模拟推送 10 秒任务波形与频段数据
            recorder.RecordTaskStart("math_task", 102);
            for (int i = 0; i < 10 * 256; i++)
            {
                recorder.PushRawWave(600 + (i % 80), (long)(i * 1000.0 / 256.0));
            }
            for (int s = 0; s < 10; s++)
            {
                recorder.PushBrainData(90000, 70000, 50000, 40000, 60000, 45000, 25000, 18000, 0, 85, 45, s * 1000);
            }
            recorder.RecordTaskEnd("math_task");

            // 3. 终结录制输出 ZIP
            var zipBytes = await recorder.FinishRecordAsync();
            if (zipBytes == null || zipBytes.Length == 0)
            {
                throw new Exception("ZIP 字节流为空！");
            }
            Console.WriteLine($"  ✅ [PASS] 成功生成 ZIP 封包，大小: {zipBytes.Length} 字节");

            // 4. 解包验证三表与文件
            using var zipStream = new MemoryStream(zipBytes);
            using var archive = new System.IO.Compression.ZipArchive(zipStream, System.IO.Compression.ZipArchiveMode.Read);
            var entryNames = archive.Entries.Select(e => e.FullName).ToList();
            Console.WriteLine($"  📦 ZIP 内文件清单: [{string.Join(", ", entryNames)}]");

            if (!entryNames.Contains("eeg_raw.csv") || !entryNames.Contains("eeg_bands.csv") ||
                !entryNames.Contains("events.csv") || !entryNames.Contains("meta.json") ||
                !entryNames.Contains("signature.json"))
            {
                throw new Exception("ZIP 内缺少必要核心文件！");
            }

            string ReadZipEntryText(string name)
            {
                var entry = archive.GetEntry(name)!;
                using var s = entry.Open();
                using var r = new StreamReader(s, System.Text.Encoding.UTF8);
                return r.ReadToEnd();
            }

            var rawCsv = ReadZipEntryText("eeg_raw.csv");
            var bandsCsv = ReadZipEntryText("eeg_bands.csv");
            var eventsCsv = ReadZipEntryText("events.csv");
            var sigJson = ReadZipEntryText("signature.json");

            var rawLines = rawCsv.Split('\n', StringSplitOptions.RemoveEmptyEntries).Select(l => l.Trim()).ToList();
            var bandsLines = bandsCsv.Split('\n', StringSplitOptions.RemoveEmptyEntries).Select(l => l.Trim()).ToList();
            var eventsLines = eventsCsv.Split('\n', StringSplitOptions.RemoveEmptyEntries).Select(l => l.Trim()).ToList();

            // 4.1 表头断言
            if (rawLines[0] != "timestamp_ms,sample_index,Fp1")
            {
                throw new Exception($"raw 表头不符: {rawLines[0]}");
            }
            Console.WriteLine("  ✅ [PASS] eeg_raw.csv 表头严格对齐: timestamp_ms,sample_index,Fp1");

            if (bandsLines[0] != "timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type")
            {
                throw new Exception($"bands 表头不符: {bandsLines[0]}");
            }
            Console.WriteLine("  ✅ [PASS] eeg_bands.csv 表头严格对齐 16 列大驼峰母本规范");

            if (eventsLines[1] != "0,recording_start,recording,1," ||
                eventsLines[2] != "0,resting_start,resting_baseline,51,condition=eyes_closed" ||
                eventsLines[3] != "30000,resting_end,resting_baseline,52,condition=eyes_closed")
            {
                throw new Exception("events.csv 0ms 容器与基线打标未严格对齐！");
            }
            Console.WriteLine("  ✅ [PASS] events.csv 0ms 容器封闭与 51/52 结构严密合规");

            // 4.2 基线缝合与自增 sample_index 校验
            int totalExpectedSamples = 30 * 256 + 10 * 256;
            if (rawLines.Count - 1 != totalExpectedSamples)
            {
                throw new Exception($"raw 采样总数不匹配: 实际 {rawLines.Count - 1}, 预期 {totalExpectedSamples}");
            }
            for (int i = 0; i < totalExpectedSamples; i++)
            {
                var parts = rawLines[i + 1].Split(',');
                long idx = long.Parse(parts[1]);
                if (idx != i) throw new Exception($"sample_index 不连续: 第 {i} 行得到 {idx}");
            }
            Console.WriteLine($"  ✅ [PASS] 基线与任务数据完美缝合 (总采样 {totalExpectedSamples} 行，sample_index 严格单调无断点)");

            // 4.3 验签校验
            using var doc = System.Text.Json.JsonDocument.Parse(sigJson);
            var root = doc.RootElement;
            string alg = root.GetProperty("signature_algorithm").GetString()!;
            string sigBase64 = root.GetProperty("sdk_signature").GetString()!;
            if (alg != "ECDSA_P256_SHA256" || string.IsNullOrEmpty(sigBase64))
            {
                throw new Exception("签名算法或签名值非法！");
            }

            // 官方私钥解开提取公钥独立验证签名 DER
            string pem = @"-----BEGIN PRIVATE KEY-----
MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgGndSf/mt0CzxH2Ky
INsoG+Q1hOpfFTPt7bQvCmmPNJ6hRANCAASpk1U7l2S7o1r/Esc8HiThwEgUQ9NY
ERkkVy/m+bqYGlHbpCIE5o3QMairbr8ADutvmJMRNF1btXPtSZUJMkGI
-----END PRIVATE KEY-----";
            using var ecdsa = System.Security.Cryptography.ECDsa.Create();
            ecdsa.ImportFromPem(pem);

            var contentHashObj = root.GetProperty("content_hash");
            string pDigest = root.GetProperty("package_digest").GetString()!;
            string sId = root.GetProperty("session_id").GetString()!;
            string sn = root.GetProperty("sn").GetString()!;
            string nonce = root.GetProperty("nonce").GetString()!;

            string payload = $"{{\"content_hash\":{{\"eeg_bands.csv\":\"{contentHashObj.GetProperty("eeg_bands.csv").GetString()}\",\"eeg_raw.csv\":\"{contentHashObj.GetProperty("eeg_raw.csv").GetString()}\",\"events.csv\":\"{contentHashObj.GetProperty("events.csv").GetString()}\",\"meta.json\":\"{contentHashObj.GetProperty("meta.json").GetString()}\"}},\"nonce\":\"{nonce}\",\"package_digest\":\"{pDigest}\",\"session_id\":\"{sId}\",\"sn\":\"{sn}\"}}";

            byte[] sigBytes = Convert.FromBase64String(sigBase64);
            bool verified = ecdsa.VerifyData(System.Text.Encoding.UTF8.GetBytes(payload), sigBytes, System.Security.Cryptography.HashAlgorithmName.SHA256, System.Security.Cryptography.DSASignatureFormat.Rfc3279DerSequence);
            if (!verified)
            {
                throw new Exception("ECDSA P-256 签名验证失败！");
            }
            Console.WriteLine("  ✅ [PASS] 官方 ECDSA NIST P-256 验签 100% 成功！真实非对称签名！");

            // 4.4 AES-256-GCM 数字信封校验
            string secret = "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90";
            var cipher = new ZKBrain.Windows.Record.AESGCMCipher(secret);
            byte[] enc = cipher.Encrypt(zipBytes);
            if (enc.Length != zipBytes.Length + 12 + 16)
            {
                throw new Exception("加密包长度不符合 [IV(12)][Ciphertext][Tag(16)] 物理封包结构！");
            }
            byte[] dec = cipher.Decrypt(enc);
            if (!dec.SequenceEqual(zipBytes))
            {
                throw new Exception("解密数据与明文不一致！");
            }
            Console.WriteLine("  ✅ [PASS] AES-256-GCM 数字信封封包与双向解密校验完美通过！");

            Console.WriteLine("----------------------------------------------------------------");
            Console.WriteLine("🎉 Windows C# SDK 自动化测试全量通过！\n");
        }
    }
}
