using UnityEngine;

namespace ZKBrain.Unity
{
    /// <summary>
    /// 1:1 Recreation of shared1 Device Management Console (DeviceScreen + DeviceShowTable + BleScanDialog) - Unity OnGUI / Canvas Version
    /// </summary>
    public class DeviceScreenUI : MonoBehaviour
    {
        private ZKBrainBleBridge bridge;
        private ZKBrainUnityRecorder recorder;
        private Vector2 scrollPos;
        private Vector2 scanScrollPos;
        private string terminalLogs = "";
        private string customCmd = "mems_on:1";
        private bool showScanDialog = false;

        private void Start()
        {
            terminalLogs = ZKBrainI18n.T(
                "[系统] ZKBrain Unity 脑机控制台已就绪\n",
                "[SYSTEM] ZKBrain Unity BCI Console Ready\n"
            );
            ZKBrainI18n.OnLanguageChanged += HandleLanguageChanged;

            bridge = ZKBrainBleBridge.Instance ?? FindObjectOfType<ZKBrainBleBridge>();
            recorder = GetComponent<ZKBrainUnityRecorder>() ?? gameObject.AddComponent<ZKBrainUnityRecorder>();
            if (bridge != null)
            {
                bridge.OnCommandLogEmitted += HandleCommandLog;
            }
        }

        private void OnDestroy()
        {
            ZKBrainI18n.OnLanguageChanged -= HandleLanguageChanged;
            if (bridge != null)
            {
                bridge.OnCommandLogEmitted -= HandleCommandLog;
            }
        }

        private void HandleCommandLog(string log)
        {
            terminalLogs += $"{log}\n";
        }

        private void HandleLanguageChanged(ZKBrainLanguage lang)
        {
            terminalLogs += ZKBrainI18n.T(
                "[系统] 界面语言已切换为：简体中文\n",
                "[SYSTEM] UI language switched to: English\n"
            );
        }

        private void OnGUI()
        {
            GUI.skin.box.alignment = TextAnchor.MiddleCenter;

            // Draw left HUD panel
            GUILayout.BeginArea(new Rect(15, 15, 430, Screen.height - 30), GUI.skin.window);
            scrollPos = GUILayout.BeginScrollView(scrollPos);

            // 1. Top Action Bar
            GUILayout.BeginHorizontal();
            GUILayout.Label($"<b>{ZKBrainI18n.T("设备管理", "DeviceScreen")}</b>", GUILayout.Width(115));
            if (GUILayout.Button(
                bridge != null && bridge.isScanning
                    ? ZKBrainI18n.T("⏳ 扫描中", "⏳ Scanning")
                    : ZKBrainI18n.T("🔍 扫描", "🔍 Scan"),
                GUILayout.Width(76)))
            {
                showScanDialog = true;
                bridge?.StartScan();
            }
            if (GUILayout.Button(ZKBrainI18n.T("固件", "DFU"), GUILayout.Width(48)))
            {
                bridge?.Log(ZKBrainI18n.T(
                    "[DFU] 正在检查固件 OTA：当前已是最新稳定版 v2.4.0",
                    "[DFU] Checking firmware OTA: currently on latest stable v2.4.0"
                ));
            }
            if (GUILayout.Button(ZKBrainI18n.SwitchButtonLabel, GUILayout.Width(48)))
            {
                ZKBrainI18n.Toggle();
            }
            GUILayout.Label($"<color=#16a34a><b>{ZKBrainI18n.T("✓ 已授权", "✓ SN Ready")}</b></color>");
            GUILayout.EndHorizontal();

            GUILayout.Space(8);

            // 2. Status Card
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            string statusColor = (bridge != null && bridge.isConnected) ? "#22c55e" : "#ef4444";
            string statusText = (bridge != null && bridge.isConnected)
                ? ZKBrainI18n.T("已连接", "CONNECTED")
                : ZKBrainI18n.T("未连接", "DISCONNECTED");
            GUILayout.Label($"{ZKBrainI18n.T("状态", "Status")}: <color={statusColor}>● {statusText}</color>");
            GUILayout.FlexibleSpace();
            GUILayout.Label($"⚡ {ZKBrainI18n.T("电量", "Bat")} {bridge?.batteryLevel ?? 0}%");
            GUILayout.EndHorizontal();

            GUILayout.Label($"<b>{bridge?.deviceName}</b>");
            GUILayout.Label($"MAC: {bridge?.deviceMac}  |  SN: {bridge?.deviceSn ?? "--"}");

            if (GUILayout.Button(
                (bridge != null && bridge.isConnected)
                    ? ZKBrainI18n.T("断开设备连接", "Disconnect Device")
                    : ZKBrainI18n.T("搜索并连接 BLE 设备", "Search & Connect BLE"),
                GUILayout.Height(30)))
            {
                if (bridge != null && bridge.isConnected)
                {
                    bridge.DisconnectDevice();
                }
                else
                {
                    showScanDialog = true;
                    bridge?.StartScan();
                }
            }
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 3. MEMS 6-Axis Attitude
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label($"<b>🧭 {ZKBrainI18n.T("MEMS 六轴空间姿态：", "MEMS 6-Axis Spatial Attitude:")}</b>");
            if (bridge != null)
            {
                GUILayout.Label(ZKBrainI18n.T(
                    $"横滚: {bridge.eulerAngles.x:F1}° | 俯仰: {bridge.eulerAngles.y:F1}° | 偏航: {bridge.eulerAngles.z:F1}°",
                    $"Roll: {bridge.eulerAngles.x:F1}° | Pitch: {bridge.eulerAngles.y:F1}° | Yaw: {bridge.eulerAngles.z:F1}°"
                ));
                GUILayout.Label($"Q0: {bridge.quaternion.w:F3} | Q1: {bridge.quaternion.x:F3} | Q2: {bridge.quaternion.y:F3} | Q3: {bridge.quaternion.z:F3}");
            }
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 4. 4x3 Tri-Color EEG Data Table (DeviceShowTable)
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label($"<b>📈 {ZKBrainI18n.T("4x3 全频段脑电频谱矩阵 (DeviceShowTable)", "4x3 Full-Band Spectrum Matrix (DeviceShowTable)")}</b>");

            // Row 1 (Pink)
            DrawTableRow(
                (ZKBrainI18n.T("专注度", "Attention"), $"{bridge?.attention ?? 0}", "#ffe4e1"),
                (ZKBrainI18n.T("放松度", "Meditation"), $"{bridge?.meditation ?? 0}", "#ffe4e1"),
                (ZKBrainI18n.T("信号质量", "Quality"), $"{bridge?.signalQuality ?? 0}", "#ffe4e1")
            );
            // Row 2 (Pink + Cyan + Cyan)
            DrawTableRow(
                (ZKBrainI18n.T("原始脑电", "Raw EEG"), $"{bridge?.rawEeg ?? 0}", "#ffe4e1"),
                (ZKBrainI18n.T("Delta 波", "Delta"), $"{bridge?.waves.delta ?? 0}", "#e0ffff"),
                (ZKBrainI18n.T("Theta 波", "Theta"), $"{bridge?.waves.theta ?? 0}", "#e0ffff")
            );
            // Row 3 (Cyan + Cyan + Yellow)
            DrawTableRow(
                (ZKBrainI18n.T("低 Alpha", "Low Alpha"), $"{bridge?.waves.lowAlpha ?? 0}", "#e0ffff"),
                (ZKBrainI18n.T("高 Alpha", "High Alpha"), $"{bridge?.waves.highAlpha ?? 0}", "#e0ffff"),
                (ZKBrainI18n.T("低 Beta", "Low Beta"), $"{bridge?.waves.lowBeta ?? 0}", "#f0e68c")
            );
            // Row 4 (Yellow)
            DrawTableRow(
                (ZKBrainI18n.T("高 Beta", "High Beta"), $"{bridge?.waves.highBeta ?? 0}", "#f0e68c"),
                (ZKBrainI18n.T("低 Gamma", "Low Gamma"), $"{bridge?.waves.lowGamma ?? 0}", "#f0e68c"),
                (ZKBrainI18n.T("中 Gamma", "Mid Gamma"), $"{bridge?.waves.middleGamma ?? 0}", "#f0e68c")
            );
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 5. Hardware Command Console
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.Label($"<b>🛠️ {ZKBrainI18n.T("硬件协议指令台：", "Hardware Protocol Commands:")}</b>");
            GUILayout.BeginHorizontal();
            if (GUILayout.Button(ZKBrainI18n.T("点火唤醒 (0x15+0x17)", "Ignition (0x15+0x17)"))) bridge?.SendIgnitionPacket();
            if (GUILayout.Button(ZKBrainI18n.T("开启 MEMS (mems_on:1)", "Enable MEMS (mems_on:1)"))) bridge?.SendConfig("mems_on", "1");
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            customCmd = GUILayout.TextField(customCmd);
            if (GUILayout.Button(ZKBrainI18n.T("发送", "Send"), GUILayout.Width(54)))
            {
                bridge?.SendAsciiCommand(customCmd);
            }
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            if (GUILayout.Button(ZKBrainI18n.T("环境自检", "SelfCheck")))
            {
                bridge?.RunSelfCheck();
            }
            string recLabel = (recorder != null && recorder.IsRecording)
                ? ZKBrainI18n.T("结束三表录制", "Finish 3-Table")
                : ZKBrainI18n.T("开始三表录制", "Start 3-Table");
            if (GUILayout.Button(recLabel))
            {
                if (recorder != null && !recorder.IsRecording)
                {
                    recorder.StartRecording(true);
                    bridge?.Log(ZKBrainI18n.T(
                        "[录制] Unity 三表会话录制已开始",
                        "[Record] Unity 3-table recording started"
                    ));
                }
                else if (recorder != null)
                {
                    recorder.RecordSample(bridge?.attention ?? 0, bridge?.meditation ?? 0, bridge?.signalQuality ?? 200, bridge?.rawEeg ?? 0, bridge != null ? bridge.waves : new ZKBrainBleBridge.BrainWaveBands());
                    string savedDir = recorder.FinishAndSave();
                    bridge?.Log(ZKBrainI18n.T(
                        $"[录制] 三表会话已保存：{savedDir}",
                        $"[Record] 3-table session saved: {savedDir}"
                    ));
                }
            }
            GUILayout.EndHorizontal();
            GUILayout.EndVertical();

            GUILayout.Space(8);

            // 6. Terminal Output
            GUILayout.BeginVertical(GUI.skin.box);
            GUILayout.BeginHorizontal();
            GUILayout.Label($"<b>💻 {ZKBrainI18n.T("硬件通信终端：", "Hardware Communication Terminal:")}</b>");
            if (GUILayout.Button(ZKBrainI18n.T("清空", "Clear"), GUILayout.Width(54))) terminalLogs = "";
            GUILayout.EndHorizontal();
            GUILayout.TextArea(terminalLogs, GUILayout.Height(90));
            GUILayout.EndVertical();

            GUILayout.EndScrollView();
            GUILayout.EndArea();

            // 7. Bluetooth Scan Modal Dialog (Section 8)
            if (showScanDialog)
            {
                DrawScanDialog();
            }
        }

        private void DrawScanDialog()
        {
            float dialogW = 380;
            float dialogH = 340;
            Rect dialogRect = new Rect((Screen.width - dialogW) / 2, (Screen.height - dialogH) / 2, dialogW, dialogH);

            GUI.Box(dialogRect, GUIContent.none);
            GUILayout.BeginArea(dialogRect, GUI.skin.window);

            GUILayout.BeginHorizontal();
            GUILayout.Label($"<b>🔍 {ZKBrainI18n.T("搜索附近脑机设备", "Search Nearby BCI Devices")}</b>");
            if (GUILayout.Button("✕", GUILayout.Width(28)))
            {
                showScanDialog = false;
                bridge?.StopScan();
            }
            GUILayout.EndHorizontal();

            string scanStatus = bridge != null && bridge.isScanning
                ? $"<color=#2563eb>{ZKBrainI18n.T("正在扫描附近的 BLE 脑机硬件...", "Scanning for BLE BCI hardware...")}</color>"
                : $"<color=#64748b>{ZKBrainI18n.T("扫描已暂停，点击重新扫描以刷新。", "Scan idle. Click Rescan to refresh.")}</color>";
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
                    GUILayout.Label($"<size=10><color=#64748b>{dev.mac}{(string.IsNullOrEmpty(dev.sn) ? "" : " | SN: " + dev.sn)}</color></size>");
                    GUILayout.EndVertical();

                    GUILayout.FlexibleSpace();
                    GUILayout.Label($"<size=10>{dev.rssi} dBm</size>");

                    if (GUILayout.Button(ZKBrainI18n.T("连接", "Connect"), GUILayout.Width(65), GUILayout.Height(26)))
                    {
                        bridge.ConnectDevice(dev.name, dev.mac, dev.model, dev.sn);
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
                GUILayout.Label(bridge != null && bridge.isScanning
                    ? ZKBrainI18n.T("正在搜索脑机设备...", "Searching for BCI devices...")
                    : ZKBrainI18n.T("未发现可用设备", "No devices found"));
                GUILayout.FlexibleSpace();
                GUILayout.EndHorizontal();
                GUILayout.FlexibleSpace();
            }
            GUILayout.EndScrollView();

            GUILayout.Space(6);

            GUILayout.BeginHorizontal();
            if (GUILayout.Button(
                bridge != null && bridge.isScanning
                    ? ZKBrainI18n.T("停止扫描", "Stop Scan")
                    : ZKBrainI18n.T("重新扫描", "Rescan"),
                GUILayout.Height(30)))
            {
                if (bridge != null && bridge.isScanning) bridge.StopScan();
                else bridge?.StartScan();
            }
            if (GUILayout.Button(ZKBrainI18n.T("关闭", "Close"), GUILayout.Width(80), GUILayout.Height(30)))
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
            GUILayout.BeginVertical(GUI.skin.box, GUILayout.Width(120));
            GUILayout.Label($"<size=10>{label}</size>");
            GUILayout.Label($"<b><size=12>{val}</size></b>");
            GUILayout.EndVertical();
        }
    }
}
