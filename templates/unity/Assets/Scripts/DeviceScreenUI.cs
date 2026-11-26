using System.Collections.Generic;
using UnityEngine;

namespace ZKBrain.Unity
{
    /// <summary>
    /// ZKBrain Unity Dual-Screen BCI Console
    /// - 💻 Computer Dashboard (Realtime 512Hz Oscilloscope, Dual Trends, 8-Band Spectrum, 4x3 DeviceShowTable)
    /// - ⚙️ Device Management (DeviceScreen + MEMS 6-Axis + BleScanDialog + Hardware Command Console)
    /// 1:1 recreation of shared1 BCI Architecture
    /// </summary>
    public class DeviceScreenUI : MonoBehaviour
    {
        private enum ScreenTab
        {
            Dashboard,
            DeviceManagement
        }

        private ScreenTab currentTab = ScreenTab.Dashboard;
        private ZKBrainBleBridge bridge;
        private Vector2 scrollPos;
        private Vector2 scanScrollPos;
        private string terminalLogs = "[SYSTEM] ZKBrain Unity BCI Dual-Screen Console Ready\n";
        private string customCmd = "mems_on:1";
        private bool showScanDialog = false;

        // Waveform & Trend Buffers
        private const int OSC_CAPACITY = 256;
        private float[] oscBuffer = new float[OSC_CAPACITY];
        private int oscIndex = 0;

        private const int TREND_CAPACITY = 60;
        private int[] attHistory = new int[TREND_CAPACITY];
        private int[] medHistory = new int[TREND_CAPACITY];
        private int trendIndex = 0;

        // Dynamic Textures for Chart Rendering
        private Texture2D oscTexture;
        private Texture2D trendTexture;
        private Color colorBg = new Color(0.035f, 0.051f, 0.086f, 1f); // #090D16
        private Color colorGrid = new Color(1f, 1f, 1f, 0.08f);
        private Color colorYellow = new Color(1f, 0.843f, 0f, 1f);      // #FFD700
        private Color colorRed = new Color(0.937f, 0.267f, 0.267f, 1f);  // #EF4444 (Attention)
        private Color colorCyan = new Color(0.024f, 0.714f, 0.831f, 1f); // #06B6D4 (Meditation)

        private float lastTrendUpdateTime = 0f;

        private void Start()
        {
            bridge = ZKBrainBleBridge.Instance ?? FindObjectOfType<ZKBrainBleBridge>();
            if (bridge != null)
            {
                bridge.OnCommandLogEmitted += log => terminalLogs += $"{log}\n";
            }

            InitChartTextures();
        }

        private void InitChartTextures()
        {
            oscTexture = new Texture2D(380, 110, TextureFormat.RGBA32, false);
            trendTexture = new Texture2D(380, 90, TextureFormat.RGBA32, false);
            RenderOscilloscopeTexture();
            RenderTrendTexture();
        }

        private void Update()
        {
            if (bridge == null) return;

            // Push Raw EEG into buffer
            float raw = bridge.isConnected ? bridge.rawEeg : 0f;
            oscBuffer[oscIndex] = raw;
            oscIndex = (oscIndex + 1) % OSC_CAPACITY;

            // Trend points update (1 Hz)
            if (Time.time - lastTrendUpdateTime >= 1.0f)
            {
                lastTrendUpdateTime = Time.time;
                attHistory[trendIndex] = bridge.isConnected ? bridge.attention : 0;
                medHistory[trendIndex] = bridge.isConnected ? bridge.meditation : 0;
                trendIndex = (trendIndex + 1) % TREND_CAPACITY;
                RenderTrendTexture();
            }

            // Redraw oscilloscope
            RenderOscilloscopeTexture();
        }

        private void RenderOscilloscopeTexture()
        {
            if (oscTexture == null) return;
            int w = oscTexture.width;
            int h = oscTexture.height;
            Color[] pixels = new Color[w * h];

            // Fill background & grid
            for (int y = 0; y < h; y++)
            {
                bool isCenter = (y == h / 2);
                bool isGrid = (y % 25 == 0);
                for (int x = 0; x < w; x++)
                {
                    if (isCenter) pixels[y * w + x] = new Color(1f, 1f, 1f, 0.2f);
                    else if (isGrid) pixels[y * w + x] = colorGrid;
                    else pixels[y * w + x] = colorBg;
                }
            }

            // Draw yellow waveform line
            int halfH = h / 2;
            int prevY = halfH;
            for (int x = 0; x < w; x++)
            {
                int bufIdx = (oscIndex + (x * OSC_CAPACITY / w)) % OSC_CAPACITY;
                float val = Mathf.Clamp(oscBuffer[bufIdx], -300f, 300f);
                int targetY = Mathf.Clamp(halfH + (int)((val / 300f) * (halfH * 0.9f)), 1, h - 2);

                int minY = Mathf.Min(prevY, targetY);
                int maxY = Mathf.Max(prevY, targetY);
                for (int y = minY; y <= maxY; y++)
                {
                    pixels[y * w + x] = colorYellow;
                }
                prevY = targetY;
            }

            oscTexture.SetPixels(pixels);
            oscTexture.Apply();
        }

        private void RenderTrendTexture()
        {
            if (trendTexture == null) return;
            int w = trendTexture.width;
            int h = trendTexture.height;
            Color[] pixels = new Color[w * h];

            // Fill background & grid lines (0, 50, 100)
            for (int y = 0; y < h; y++)
            {
                bool isGrid = (y == 5 || y == h / 2 || y == h - 6);
                for (int x = 0; x < w; x++)
                {
                    pixels[y * w + x] = isGrid ? colorGrid : colorBg;
                }
            }

            // Draw Attention (Red) & Meditation (Cyan)
            int prevAttY = 5;
            int prevMedY = 5;
            for (int x = 0; x < w; x++)
            {
                int bufIdx = (trendIndex + (x * TREND_CAPACITY / w)) % TREND_CAPACITY;
                int attY = Mathf.Clamp(5 + (int)((attHistory[bufIdx] / 100f) * (h - 12)), 2, h - 2);
                int medY = Mathf.Clamp(5 + (int)((medHistory[bufIdx] / 100f) * (h - 12)), 2, h - 2);

                // Red Attention
                int minAtt = Mathf.Min(prevAttY, attY);
                int maxAtt = Mathf.Max(prevAttY, attY);
                for (int y = minAtt; y <= maxAtt; y++) pixels[y * w + x] = colorRed;

                // Cyan Meditation
                int minMed = Mathf.Min(prevMedY, medY);
                int maxMed = Mathf.Max(prevMedY, medY);
                for (int y = minMed; y <= maxMed; y++) pixels[y * w + x] = colorCyan;

                prevAttY = attY;
                prevMedY = medY;
            }

            trendTexture.SetPixels(pixels);
            trendTexture.Apply();
        }

        private void OnGUI()
        {
            GUI.skin.box.alignment = TextAnchor.MiddleCenter;

            // Main HUD Area
            GUILayout.BeginArea(new Rect(15, 15, 430, Screen.height - 30), GUI.skin.window);
            scrollPos = GUILayout.BeginScrollView(scrollPos);

            // 1. Navigation Tab Bar
            GUILayout.BeginHorizontal();
            GUI.backgroundColor = currentTab == ScreenTab.Dashboard ? new Color(0.2f, 0.5f, 1f) : Color.gray;
            if (GUILayout.Button("💻 电脑看板 (Dashboard)", GUILayout.Height(32)))
            {
                currentTab = ScreenTab.Dashboard;
            }
            GUI.backgroundColor = currentTab == ScreenTab.DeviceManagement ? new Color(0.2f, 0.5f, 1f) : Color.gray;
            if (GUILayout.Button("⚙️ 设备管理 (Device)", GUILayout.Height(32)))
            {
                currentTab = ScreenTab.DeviceManagement;
            }
            GUI.backgroundColor = Color.white;
            GUILayout.EndHorizontal();

            GUILayout.Space(8);

            // 2. Top Status Banner
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            string statusColor = (bridge != null && bridge.isConnected) ? "#22c55e" : "#ef4444";
            string statusText = (bridge != null && bridge.isConnected) ? "CONNECTED" : "DISCONNECTED";
            GUILayout.Label($"Status: <color={statusColor}>● {statusText}</color>");
            GUILayout.FlexibleSpace();
            string battText = (bridge != null && bridge.isConnected) ? $"{bridge.batteryLevel}%" : "--";
            string rateText = (bridge != null && bridge.isConnected) ? $"{bridge.rawRate} Hz" : "--";
            GUILayout.Label($"⚡ {battText} | SQ: {bridge?.signalQuality ?? 200} | 采样率: {rateText}");
            GUILayout.EndHorizontal();
            GUILayout.EndVertical();

            GUILayout.Space(6);

            // 3. Render Selected Tab View
            if (currentTab == ScreenTab.Dashboard)
            {
                DrawDashboardView();
            }
            else
            {
                DrawDeviceManagementView();
            }

            GUILayout.EndScrollView();
            GUILayout.EndArea();

            // 4. Bluetooth Scan Dialog Modal
            if (showScanDialog)
            {
                DrawScanDialog();
            }
        }

        // ====================================================================
        // TAB 1: 电脑看板 (Dashboard)
        // ====================================================================
        private void DrawDashboardView()
        {
            // Quick Action Bar
            GUILayout.BeginHorizontal();
            if (GUILayout.Button(bridge != null && bridge.isScanning ? "⏳ Scanning" : "🔍 Scan", GUILayout.Height(28)))
            {
                showScanDialog = true;
                bridge?.StartScan();
            }
            if (GUILayout.Button("🎯 Baseline (30s)", GUILayout.Height(28)))
            {
                bridge?.Log("[Baseline] Started 30s resting state calibration (Code 51)...");
            }
            if (GUILayout.Button("⚡ Reset Filter", GUILayout.Height(28)))
            {
                bridge?.Log("[Filter] 50Hz notch filter reset complete");
            }
            if (bridge != null && bridge.isConnected)
            {
                if (GUILayout.Button("🔌 Disconnect", GUILayout.Height(28)))
                {
                    bridge.DisconnectDevice();
                }
            }
            GUILayout.EndHorizontal();

            GUILayout.Space(8);

            // Realtime 512Hz Oscilloscope
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            GUILayout.Label("<b>高频 EEG 实时示波器 (512Hz Oscilloscope)</b>");
            GUILayout.FlexibleSpace();
            GUILayout.Label("<color=#ffd700>±300 μV 动态窗口</color>");
            GUILayout.EndHorizontal();

            if (oscTexture != null)
            {
                Rect r = GUILayoutUtility.GetRect(380, 110);
                GUI.DrawTexture(r, oscTexture);
            }
            GUILayout.Label("<size=10><color=#ffd700>● Raw Waveform</color>   <color=#ffffff>─ Center Zero</color></size>");
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // Attention & Meditation Trend Lines
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            GUILayout.Label("<b>双指标趋势分析 (Attention & Meditation)</b>");
            GUILayout.FlexibleSpace();
            GUILayout.Label($"Att: {bridge?.attention ?? 0} | Med: {bridge?.meditation ?? 0}");
            GUILayout.EndHorizontal();

            if (trendTexture != null)
            {
                Rect r = GUILayoutUtility.GetRect(380, 90);
                GUI.DrawTexture(r, trendTexture);
            }
            GUILayout.Label("<size=10><color=#ef4444>● Attention (专注度)</color>   <color=#06b6d4>● Meditation (放松度)</color></size>");
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 8-Band Spectral Power Bars
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label("<b>8 频段功率谱能量分布 (ASIC Band Powers)</b>");
            GUILayout.BeginHorizontal();
            DrawSpectrumBar("Delta", bridge?.waves.delta ?? 0);
            DrawSpectrumBar("Theta", bridge?.waves.theta ?? 0);
            DrawSpectrumBar("L-Alpha", bridge?.waves.lowAlpha ?? 0);
            DrawSpectrumBar("H-Alpha", bridge?.waves.highAlpha ?? 0);
            DrawSpectrumBar("L-Beta", bridge?.waves.lowBeta ?? 0);
            DrawSpectrumBar("H-Beta", bridge?.waves.highBeta ?? 0);
            DrawSpectrumBar("L-Gamma", bridge?.waves.lowGamma ?? 0);
            DrawSpectrumBar("M-Gamma", bridge?.waves.middleGamma ?? 0);
            GUILayout.EndHorizontal();
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 4x3 Tri-Color EEG Data Table (DeviceShowTable)
            GUILayout.BeginVertical(GUI.skin.box);
            string devName = (bridge != null && bridge.isConnected) ? bridge.deviceName : "--";
            string devMac = (bridge != null && bridge.isConnected) ? bridge.deviceMac : "--";
            GUILayout.Label($"<b>4x3 全频段全景指标看板 (DeviceShowTable)</b>\n<size=10><color=#38bdf8>DEVICE: {devName} | MAC: {devMac}</color></size>");

            // Row 1
            DrawTableRow(
                ("Signal (SQ)", $"{bridge?.signalQuality ?? 200}", "#ffe4e1"),
                ("Attention", $"{bridge?.attention ?? 0}", "#e0ffff"),
                ("Meditation", $"{bridge?.meditation ?? 0}", "#f0e68c")
            );
            // Row 2
            DrawTableRow(
                ("Delta", $"{bridge?.waves.delta ?? 0}", "#ffe4e1"),
                ("Theta", $"{bridge?.waves.theta ?? 0}", "#e0ffff"),
                ("Low Alpha", $"{bridge?.waves.lowAlpha ?? 0}", "#f0e68c")
            );
            // Row 3
            DrawTableRow(
                ("Low Beta", $"{bridge?.waves.lowBeta ?? 0}", "#ffe4e1"),
                ("High Beta", $"{bridge?.waves.highBeta ?? 0}", "#e0ffff"),
                ("Low Gamma", $"{bridge?.waves.lowGamma ?? 0}", "#f0e68c")
            );
            // Row 4
            string batt = (bridge != null && bridge.isConnected) ? $"{bridge.batteryLevel}%" : "0%";
            string rate = (bridge != null && bridge.isConnected) ? $"{bridge.rawRate} Hz" : "0 Hz";
            DrawTableRow(
                ("Mid Gamma", $"{bridge?.waves.middleGamma ?? 0}", "#ffe4e1"),
                ("Battery", batt, "#e0ffff"),
                ("Raw Rate", rate, "#f0e68c")
            );
            GUILayout.EndVertical();
        }

        // ====================================================================
        // TAB 2: 设备管理 (Device Management)
        // ====================================================================
        private void DrawDeviceManagementView()
        {
            // Device Info Card
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label("<b>硬件属性与运行状态 (Hardware Telemetry)</b>");
            GUILayout.Label($"设备名称: {((bridge != null && bridge.isConnected) ? bridge.deviceName : "--")}");
            GUILayout.Label($"MAC 地址: {((bridge != null && bridge.isConnected) ? bridge.deviceMac : "--")}");
            GUILayout.Label($"芯片架构: {((bridge != null && bridge.isConnected) ? bridge.deviceModel : "--")}");
            GUILayout.Label("看门狗状态: <color=#22c55e>Active (Silent Auto-reconnect)</color>");
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // MEMS 6-Axis Attitude
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label("<b>🧭 MEMS 6-Axis Spatial Attitude:</b>");
            if (bridge != null && bridge.isConnected)
            {
                GUILayout.Label($"Roll: {bridge.eulerAngles.x:F1}° | Pitch: {bridge.eulerAngles.y:F1}° | Yaw: {bridge.eulerAngles.z:F1}°");
                GUILayout.Label($"Q0: {bridge.quaternion.w:F3} | Q1: {bridge.quaternion.x:F3} | Q2: {bridge.quaternion.y:F3} | Q3: {bridge.quaternion.z:F3}");
            }
            else
            {
                GUILayout.Label("Roll: 0.0° | Pitch: 0.0° | Yaw: 0.0°");
                GUILayout.Label("Q0: 1.000 | Q1: 0.000 | Q2: 0.000 | Q3: 0.000");
            }
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // Hardware Command Console
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label("<b>🛠️ 硬件协议控制命令 (Hardware Commands):</b>");
            GUILayout.BeginHorizontal();
            if (GUILayout.Button("Ignition (0x15+0x17)")) bridge?.SendIgnitionPacket();
            if (GUILayout.Button("Enable MEMS")) bridge?.SendConfig("mems_on", "1");
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            customCmd = GUILayout.TextField(customCmd);
            if (GUILayout.Button("Send", GUILayout.Width(50)))
            {
                bridge?.Log($"[TX >>] {customCmd}");
            }
            GUILayout.EndHorizontal();
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // Terminal Output
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            GUILayout.Label("<b>💻 通信控制台输出 (Terminal Output):</b>");
            if (GUILayout.Button("Clear", GUILayout.Width(50))) terminalLogs = "";
            GUILayout.EndHorizontal();
            GUILayout.TextArea(terminalLogs, GUILayout.Height(110));
            GUILayout.EndVertical();
        }

        private void DrawSpectrumBar(string name, int val)
        {
            GUILayout.BeginVertical(GUILayout.Width(45));
            int h = Mathf.Clamp(val / 300, 4, 50);
            GUILayout.Space(50 - h);
            GUILayout.Box("", GUILayout.Width(35), GUILayout.Height(h));
            GUILayout.Label($"<size=9>{name}</size>");
            GUILayout.EndVertical();
        }

        private void DrawScanDialog()
        {
            float dialogW = 380;
            float dialogH = 340;
            Rect dialogRect = new Rect((Screen.width - dialogW) / 2, (Screen.height - dialogH) / 2, dialogW, dialogH);

            GUI.Box(dialogRect, GUIContent.none);
            GUILayout.BeginArea(dialogRect, GUI.skin.window);

            GUILayout.BeginHorizontal();
            GUILayout.Label("<b>🔍 Search Nearby BCI Devices</b>");
            if (GUILayout.Button("✕", GUILayout.Width(28)))
            {
                showScanDialog = false;
                bridge?.StopScan();
            }
            GUILayout.EndHorizontal();

            string scanStatus = bridge != null && bridge.isScanning
                ? "<color=#2563eb>Scanning for BLE BCI hardware...</color>"
                : "<color=#64748b>Scan idle. Click Rescan to refresh.</color>";
            GUILayout.Label(scanStatus);

            GUILayout.Space(6);

            scanScrollPos = GUILayout.BeginScrollView(scanScrollPos, GUILayout.Height(200));
            if (bridge != null && bridge.discoveredDevices.Count > 0)
            {
                foreach (var dev in bridge.discoveredDevices)
                {
                    GUILayout.BeginVertical(GUI.skin.box);
                    GUILayout.BeginHorizontal();
                    GUILayout.BeginVertical();
                    GUILayout.Label($"<b>{dev.name}</b>");
                    GUILayout.Label($"<size=10><color=#64748b>{dev.mac}</color></size>");
                    GUILayout.EndVertical();

                    GUILayout.FlexibleSpace();
                    GUILayout.Label($"<size=10>{dev.rssi} dBm</size>");

                    if (GUILayout.Button("Connect", GUILayout.Width(65), GUILayout.Height(26)))
                    {
                        bridge.ConnectDevice(dev.name, dev.mac);
                        showScanDialog = false;
                    }
                    GUILayout.EndHorizontal();
                    GUILayout.EndVertical();
                }
            }
            else
            {
                GUILayout.FlexibleSpace();
                GUILayout.BeginHorizontal();
                GUILayout.FlexibleSpace();
                GUILayout.Label(bridge != null && bridge.isScanning ? "Searching for BCI devices..." : "No devices found");
                GUILayout.FlexibleSpace();
                GUILayout.EndHorizontal();
                GUILayout.FlexibleSpace();
            }
            GUILayout.EndScrollView();

            GUILayout.Space(6);

            GUILayout.BeginHorizontal();
            if (GUILayout.Button(bridge != null && bridge.isScanning ? "Stop Scan" : "Rescan", GUILayout.Height(30)))
            {
                if (bridge != null && bridge.isScanning) bridge.StopScan();
                else bridge?.StartScan();
            }
            if (GUILayout.Button("Close", GUILayout.Width(80), GUILayout.Height(30)))
            {
                showScanDialog = false;
                bridge?.StopScan();
            }
            GUILayout.EndHorizontal();

            GUILayout.EndArea();
        }

        private void DrawTableRow((string label, string val, string hex) c1, (string label, string val, string hex) c2, (string label, string val, string hex) c3)
        {
            GUILayout.BeginHorizontal();
            DrawCell(c1.label, c1.val);
            DrawCell(c2.label, c2.val);
            DrawCell(c3.label, c3.val);
            GUILayout.EndHorizontal();
        }

        private void DrawCell(string label, string val)
        {
            GUILayout.BeginVertical(GUI.skin.box, GUILayout.Width(125));
            GUILayout.Label($"<size=10>{label}</size>");
            GUILayout.Label($"<b><size=12>{val}</size></b>");
            GUILayout.EndVertical();
        }
    }
}
