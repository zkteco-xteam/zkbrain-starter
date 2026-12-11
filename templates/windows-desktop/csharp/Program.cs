using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading.Tasks;

namespace ZKBrain.Windows.Demo
{
    /// <summary>
    /// ZKBrain Windows C/C++ DLL P/Invoke Interface Wrapper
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

    /// <summary>
    /// Lightweight bilingual (zh / en) helper for console output.
    /// Supports CLI arg (--lang en|zh) and interactive toggle ('L').
    /// </summary>
    internal static class ConsoleI18n
    {
        public static string CurrentLang { get; private set; } = "en";

        private static readonly Dictionary<string, (string Zh, string En)> Dict = new Dictionary<string, (string, string)>
        {
            ["banner_title"] = (
                "   ZKBrain Windows C# (.NET) 原生 BLE 扫描与脑电解析演示   ",
                "   ZKBrain Windows C# (.NET) Native BLE Scan & Parser Demo   "
            ),
            ["lang_hint"] = (
                "[语言] 当前界面语言：简体中文（支持启动参数 --lang en|zh，运行中输入 L 回车切换）",
                "[Lang] Current language: English (supports --lang en|zh, press L + Enter to toggle)"
            ),
            ["lang_switched"] = (
                "[语言] 已实时切换为：简体中文",
                "[Lang] Switched to: English"
            ),
            ["init_failed"] = (
                "[致命错误] SDK 初始化失败，错误码：{0}",
                "[Fatal Error] SDK initialization failed, code: {0}"
            ),
            ["init_ok"] = (
                "ZKBrain 运行时初始化成功（Code: 1024），核心算法引擎已解锁。",
                "ZKBrain runtime initialized (Code: 1024). Core algorithm engine unlocked."
            ),
            ["self_check"] = (
                "[自检] DLL=zkbrain_sec.dll | 初始化码={0} | AppID={1} | 全功能解锁={2}",
                "[SelfCheck] DLL=zkbrain_sec.dll | InitCode={0} | AppID={1} | AllFeatures={2}"
            ),
            ["parser_failed"] = (
                "[错误] 解析器实例化失败。",
                "[Error] Parser instantiation failed."
            ),
            ["eeg_1hz"] = (
                "[1Hz 脑电] 专注度: {0,3} | 放松度: {1,3} | 电量: {2,2}% | 温度: {3:F1} C",
                "[1Hz EEG] Attention: {0,3} | Meditation: {1,3} | Battery: {2,2}% | Temp: {3:F1} C"
            ),
            ["spectrum_line1"] = (
                "[频谱功率] Delta={0}, Theta={1}, LowAlpha={2}, HighAlpha={3}",
                "[Power Spectrum] Delta={0}, Theta={1}, LowAlpha={2}, HighAlpha={3}"
            ),
            ["spectrum_line2"] = (
                "           LowBeta={0}, HighBeta={1}, LowGamma={2}, MidGamma={3}",
                "                 LowBeta={0}, HighBeta={1}, LowGamma={2}, MidGamma={3}"
            ),
            ["off_head"] = (
                "[脱落告警] 传感器未贴合前额（Signal=200），请佩戴好头环。",
                "[Off-Head Warning] Sensor detached from forehead (Signal=200). Please fit headband."
            ),
            ["poor_signal"] = (
                "[接触不良] 信号质量码：{0}（算法处于保持模式）",
                "[Poor Signal Contact] Signal quality code: {0} (Algorithm in hold mode)"
            ),
            ["device_info"] = (
                "[设备信息] 型号: {0} | SN: {1} | 电量: {2}%",
                "[Device Info] Model: {0} | SN: {1} | Battery: {2}%"
            ),
            ["ignite_start"] = (
                "\n[自动点火] 正在下发 NeuroSky 20 字节标准 XMW 点火帧...",
                "\n[Auto-Ignition] Dispatching NeuroSky 20-byte standard XMW ignition frames..."
            ),
            ["ignite_ok"] = (
                "[自动点火] 20 字节标准点火序列下发完成，脑电数据流已激活。",
                "[Auto-Ignition] 20-byte ignition sequence completed successfully. EEG stream activated."
            ),
            ["cmd_examples_title"] = (
                "\n[硬件协议控制指令示例]：",
                "\n[Hardware Protocol Command Examples]:"
            ),
            ["cmd_ex_1"] = (
                "  1. 自研设备开启 MEMS 姿态流：       await bleManager.SendCommandAsync(\"mems_on:1;\\n\");",
                "  1. ZKTeco Enable MEMS motion stream: await bleManager.SendCommandAsync(\"mems_on:1;\\n\");"
            ),
            ["cmd_ex_2"] = (
                "  2. 自研设备设置 512Hz 采样率：      await bleManager.SendCommandAsync(\"eeg_data_rate:512;\\n\");",
                "  2. ZKTeco Set 512Hz sample rate:     await bleManager.SendCommandAsync(\"eeg_data_rate:512;\\n\");"
            ),
            ["cmd_ex_3"] = (
                "  3. 自研设备查询电量：               await bleManager.SendCommandAsync(\"battery:?\\n\");",
                "  3. ZKTeco Query battery level:       await bleManager.SendCommandAsync(\"battery:?\\n\");"
            ),
            ["cmd_ex_4"] = (
                "  4. NeuroSky 20B 点火包：            await bleManager.SendBytesAsync(MakeXmwPacket(0x15)); await Task.Delay(150); await bleManager.SendBytesAsync(MakeXmwPacket(0x17));",
                "  4. Sky (NeuroSky) Ignition packet:   await bleManager.SendBytesAsync(MakeXmwPacket(0x15)); await Task.Delay(150); await bleManager.SendBytesAsync(MakeXmwPacket(0x17));"
            ),
            ["cmd_ex_5"] = (
                "  5. NeuroSky 50Hz 陷波滤波：         await bleManager.SendBytesAsync(MakeXmwPacket(0x1B));",
                "  5. Sky 50Hz Notch filter:            await bleManager.SendBytesAsync(MakeXmwPacket(0x1B));"
            ),
            ["prompt_controls"] = (
                "\n输入 L 回车切换中/英文，直接按 Enter 断开连接并退出...\n",
                "\nPress L + Enter to toggle language (zh/en), or press Enter to disconnect and exit...\n"
            ),
            ["exited"] = (
                "程序已安全退出，硬件与解析器资源已释放。",
                "Application exited cleanly. Resources released."
            )
        };

        public static void InitFromArgs(string[] args)
        {
            if (args == null) return;
            for (int i = 0; i < args.Length; i++)
            {
                string a = (args[i] ?? string.Empty).Trim().ToLowerInvariant();
                if (a == "--lang" && i + 1 < args.Length)
                {
                    SetLang(args[i + 1]);
                    return;
                }
                if (a.StartsWith("--lang="))
                {
                    SetLang(a.Substring("--lang=".Length));
                    return;
                }
            }
        }

        public static void SetLang(string lang)
        {
            string norm = (lang ?? string.Empty).Trim().ToLowerInvariant();
            if (norm == "en" || norm == "zh")
            {
                CurrentLang = norm;
            }
        }

        public static string Toggle()
        {
            CurrentLang = CurrentLang == "zh" ? "en" : "zh";
            return CurrentLang;
        }

        public static string T(string key, params object[] args)
        {
            string template = key;
            if (Dict.TryGetValue(key, out var pair))
            {
                template = CurrentLang == "en" ? pair.En : pair.Zh;
            }
            return (args != null && args.Length > 0) ? string.Format(template, args) : template;
        }
    }

    class Program
    {
        // Static fields to hold delegates and prevent premature GC collection
        private static ZKBrainNative.BrainDataCallback s_onBrainData;
        private static ZKBrainNative.RawWaveCallback s_onRawWave;

        private static void PrintBanner()
        {
            Console.WriteLine("================================================================");
            Console.WriteLine(ConsoleI18n.T("banner_title"));
            Console.WriteLine("================================================================");
            Console.WriteLine(ConsoleI18n.T("lang_hint"));
        }

        private static void PrintCommandExamples()
        {
            Console.WriteLine(ConsoleI18n.T("cmd_examples_title"));
            Console.WriteLine(ConsoleI18n.T("cmd_ex_1"));
            Console.WriteLine(ConsoleI18n.T("cmd_ex_2"));
            Console.WriteLine(ConsoleI18n.T("cmd_ex_3"));
            Console.WriteLine(ConsoleI18n.T("cmd_ex_4"));
            Console.WriteLine(ConsoleI18n.T("cmd_ex_5"));
        }

        static async Task Main(string[] args)
        {
            Console.OutputEncoding = Encoding.UTF8;
            ConsoleI18n.InitFromArgs(args);

            PrintBanner();

            // 1. Initialize runtime & Windows crash protection (license-free mode, no license file required)
            int authCode = ZKBrainNative.zkbrain_sec_init(null);
            if (authCode != 1024)
            {
                Console.WriteLine(ConsoleI18n.T("init_failed", authCode));
                return;
            }
            Console.WriteLine(ConsoleI18n.T("init_ok"));
            RunSelfCheck(authCode);

            // 2. Create parser instance
            IntPtr parser = ZKBrainNative.zkbrain_parser_create();
            if (parser == IntPtr.Zero)
            {
                Console.WriteLine(ConsoleI18n.T("parser_failed"));
                return;
            }

            // 3. Register 1Hz metrics and 512Hz raw waveform callbacks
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
                    Console.WriteLine(ConsoleI18n.T("eeg_1hz", attention, meditation, battery, temp));
                    Console.WriteLine(ConsoleI18n.T("spectrum_line1", data[7], data[8], data[9], data[10]));
                    Console.WriteLine(ConsoleI18n.T("spectrum_line2", data[11], data[12], data[13], data[14]));
                }
                else if (signal == 200)
                {
                    Console.WriteLine(ConsoleI18n.T("off_head"));
                }
                else
                {
                    Console.WriteLine(ConsoleI18n.T("poor_signal", signal));
                }
                Console.WriteLine(new string('-', 60));
            };

            s_onRawWave = (raw, userData) =>
            {
                // 512Hz raw microvolt waveform, ready for oscilloscope UI plotting
            };

            ZKBrainNative.zkbrain_parser_set_callbacks(
                parser,
                s_onBrainData,
                s_onRawWave,
                IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero
            );

            // 4. Start Windows Native BLE Auto Scan & Connect
            BleManager bleManager = null;
            bleManager = new BleManager(data =>
            {
                // BLE Notify bytes directly piped to SDK parser
                ZKBrainNative.zkbrain_parser_parse(parser, data, data.Length);
            });

            try
            {
                // Auto scan for nearby devices containing brain, mind, eeg, tgam, zkt keywords
                await bleManager.StartAutoScanAndConnectAsync(timeoutSeconds: 15);

                if (!string.IsNullOrEmpty(bleManager.ModelNumber) || !string.IsNullOrEmpty(bleManager.DeviceSn))
                {
                    string mdl = string.IsNullOrEmpty(bleManager.ModelNumber) ? "--" : bleManager.ModelNumber;
                    string sn = string.IsNullOrEmpty(bleManager.DeviceSn) ? "--" : bleManager.DeviceSn;
                    Console.WriteLine(ConsoleI18n.T("device_info", mdl, sn, bleManager.BatteryLevel));
                }

                if (bleManager.CanWrite)
                {
                    Console.WriteLine(ConsoleI18n.T("ignite_start"));
                    // Raw 512Hz ignition: 77 01 15 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 e9
                    await bleManager.SendBytesAsync(MakeXmwPacket(0x15));
                    await Task.Delay(150);
                    // Band power ignition: 77 01 17 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 e7
                    await bleManager.SendBytesAsync(MakeXmwPacket(0x17));
                    Console.WriteLine(ConsoleI18n.T("ignite_ok"));

                    PrintCommandExamples();
                }

                Console.WriteLine(ConsoleI18n.T("prompt_controls"));
                while (true)
                {
                    string line = Console.ReadLine();
                    if (line == null) break;
                    string trimmed = line.Trim().ToLowerInvariant();
                    if (trimmed == "l" || trimmed == "lang")
                    {
                        ConsoleI18n.Toggle();
                        Console.WriteLine(ConsoleI18n.T("lang_switched"));
                        PrintCommandExamples();
                        Console.WriteLine(ConsoleI18n.T("prompt_controls"));
                        continue;
                    }
                    break;
                }
            }
            finally
            {
                bleManager.Disconnect();
                ZKBrainNative.zkbrain_parser_destroy(parser);
                Console.WriteLine(ConsoleI18n.T("exited"));
            }
        }

        /// <summary>
        /// Runs diagnostic self-check for native DLL initialization, AppID binding, and full-feature unlock status.
        /// </summary>
        public static void RunSelfCheck(int authCode)
        {
            IntPtr appIdPtr = ZKBrainNative.zkbrain_get_app_id();
            string appId = appIdPtr != IntPtr.Zero ? Marshal.PtrToStringUTF8(appIdPtr) : "unknown";
            bool allUnlocked = ZKBrainNative.zkbrain_sec_has_feature("all");
            Console.WriteLine(ConsoleI18n.T("self_check", authCode, appId, allUnlocked));
        }

        /// <summary>
        /// Constructs standard 20-byte NeuroSky XMW binary command packet (0x77 header + 0x01 length + opCode + 16 zero padding + XOR checksum)
        /// </summary>
        public static byte[] MakeXmwPacket(byte opCode)
        {
            byte[] pkt = new byte[20];
            pkt[0] = 0x77;
            pkt[1] = 0x01;
            pkt[2] = opCode;
            int sum = 0;
            for (int i = 1; i < 19; i++) sum += pkt[i];
            pkt[19] = (byte)((sum ^ 0xFF) & 0xFF);
            return pkt;
        }
    }
}
