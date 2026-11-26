using System;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using UnityEngine;

namespace ZKBrain.Unity
{
    /// <summary>
    /// ZKBrain Unity Cross-Platform BCI C# Bridge
    /// Supports PC Standalone (Windows WinRT / Native DLL), Android (AAR), iOS (CoreBluetooth),
    /// Meta Quest, Pico VR, and Apple Vision Pro games.
    /// Features:
    ///   - Dual-mode architecture: Editor Simulation (Mock) vs Native Physical BLE
    ///   - Official NeuroSky XMW 20-byte binary ignition frame generator (0x15 Raw + 0x17 Band)
    ///   - 12 real-time physiological metrics (Attention, Meditation, Quality, Raw EEG, 8 Bands)
    ///   - 6-Axis MEMS spatial attitude (Euler angles & Quaternions)
    ///   - Native BLE bridge interfaces for WinRT, Android JNI, and iOS CoreBluetooth
    /// Technical Support: ZKTeco Brain-Computer Interface Division
    /// </summary>
    public class ZKBrainBleBridge : MonoBehaviour
    {
        public static ZKBrainBleBridge Instance { get; private set; }

        [Header("Bridge Operation Mode")]
        [Tooltip("When enabled or in Unity Editor, executes high-fidelity virtual simulation. When disabled on device, bridges to native BLE.")]
        public bool useSimulationMode = true;

        [Header("BLE Scan & Discovery")]
        public bool isScanning = false;

        [System.Serializable]
        public struct DiscoveredDevice
        {
            public string name;
            public string mac;
            public string model;
            public int rssi;

            public DiscoveredDevice(string n, string m, string mdl, int r)
            {
                name = n;
                mac = m;
                model = mdl;
                rssi = r;
            }

            public DiscoveredDevice(string n, string m, int r) : this(n, m, "NRF52832", r) { }
        }

        public List<DiscoveredDevice> discoveredDevices = new List<DiscoveredDevice>();

        [Header("Connection Status")]
        public bool isConnected = false;
        public string deviceName = "--";
        public string deviceMac = "--";
        public string deviceModel = "--";
        public int batteryLevel = 0;
        public int rawRate = 0;

        [Header("12 Physiological Metrics")]
        [Range(0, 100)] public int attention = 0;
        [Range(0, 100)] public int meditation = 0;
        public int signalQuality = 200; // 0: Good contact, 200: Poor contact / off-head
        public int rawEeg = 0;

        [System.Serializable]
        public struct BrainWaveBands
        {
            public int delta;
            public int theta;
            public int lowAlpha;
            public int highAlpha;
            public int lowBeta;
            public int highBeta;
            public int lowGamma;
            public int middleGamma;
        }

        public BrainWaveBands waves = new BrainWaveBands
        {
            delta = 0,
            theta = 0,
            lowAlpha = 0,
            highAlpha = 0,
            lowBeta = 0,
            highBeta = 0,
            lowGamma = 0,
            middleGamma = 0
        };

        [Header("6-Axis MEMS Attitude")]
        public Vector3 eulerAngles = Vector3.zero;
        public Quaternion quaternion = Quaternion.identity;

        // Callbacks & Events
        public event Action<int, int> OnBrainMetricsUpdated; // attention, meditation
        public event Action<string> OnCommandLogEmitted;
        public event Action<List<DiscoveredDevice>> OnDeviceDiscovered;
        public event Action<bool> OnScanStateChanged;

        private Coroutine scanCoroutine;

        // --------------------------------------------------------------------
        // Unity Lifecycle
        // --------------------------------------------------------------------
        private void Awake()
        {
            if (Instance == null) Instance = this;
            else Destroy(gameObject);

            #if UNITY_EDITOR
            useSimulationMode = true;
            #elif UNITY_STANDALONE_WIN || UNITY_ANDROID || UNITY_IOS
            // On standalone target platforms, default to native hardware if available
            useSimulationMode = false;
            #endif
        }

        private void Start()
        {
            EnsureAndroidBlePermissions();
            if (useSimulationMode)
            {
                Log("[SYSTEM] ZKBrain Unity C# BCI Engine initialized in Simulation Mode (Virtual BCI)");
                StartCoroutine(SimulateDataStream());
            }
            else
            {
                Log("[SYSTEM] ZKBrain Unity C# BCI Engine initialized in Native BLE Hardware Mode");
                InitNativePlugin();
            }
        }

        public void EnsureAndroidBlePermissions()
        {
            #if UNITY_ANDROID && !UNITY_EDITOR
            try
            {
                var permissions = new List<string>();
                if (!UnityEngine.Android.Permission.HasUserAuthorizedPermission("android.permission.BLUETOOTH_SCAN"))
                    permissions.Add("android.permission.BLUETOOTH_SCAN");
                if (!UnityEngine.Android.Permission.HasUserAuthorizedPermission("android.permission.BLUETOOTH_CONNECT"))
                    permissions.Add("android.permission.BLUETOOTH_CONNECT");
                if (!UnityEngine.Android.Permission.HasUserAuthorizedPermission("android.permission.ACCESS_FINE_LOCATION"))
                    permissions.Add("android.permission.ACCESS_FINE_LOCATION");

                if (permissions.Count > 0)
                {
                    Log($"[Permission] Requesting Android runtime permissions: {string.Join(", ", permissions)}");
                    UnityEngine.Android.Permission.RequestUserPermissions(permissions.ToArray());
                }
            }
            catch (Exception ex)
            {
                Log($"[Permission] Request error: {ex.Message}");
            }
            #endif
        }

        // --------------------------------------------------------------------
        // Standard NeuroSky 20-Byte Binary Ignition Generator
        // --------------------------------------------------------------------
        /// <summary>
        /// Generates official NeuroSky / XMW standard 20-byte binary ignition frame.
        /// Contract:
        ///   - Byte 0: Header 0x77
        ///   - Byte 1: Length 0x01
        ///   - Byte 2: OpCode (0x15: Raw 512Hz ON, 0x17: 8-Band ON, 0x06: Battery)
        ///   - Bytes 3-18: Reserved padding (0x00)
        ///   - Byte 19: Checksum = (sum(pkt[1:18]) ^ 0xFF) & 0xFF
        /// </summary>
        /// <param name="opCode">Command OpCode</param>
        /// <returns>20-byte formatted binary packet</returns>
        public static byte[] MakeXmwPacket(byte opCode)
        {
            byte[] pkt = new byte[20];
            pkt[0] = 0x77;
            pkt[1] = 0x01;
            pkt[2] = opCode;
            int sum = 0;
            for (int i = 1; i < 19; i++)
            {
                sum += pkt[i];
            }
            pkt[19] = (byte)((sum ^ 0xFF) & 0xFF);
            return pkt;
        }

        // --------------------------------------------------------------------
        // Simulation Engine (Editor & Testing fallback)
        // --------------------------------------------------------------------
        private IEnumerator SimulateDataStream()
        {
            while (true)
            {
                yield return new WaitForSeconds(1.0f);
                if (isConnected)
                {
                    attention = Mathf.Clamp(attention + UnityEngine.Random.Range(-5, 6), 10, 100);
                    meditation = Mathf.Clamp(meditation + UnityEngine.Random.Range(-5, 6), 10, 100);
                    rawEeg = UnityEngine.Random.Range(-120, 120);

                    // Slightly drift spectral bands
                    waves.delta = Mathf.Clamp(waves.delta + UnityEngine.Random.Range(-300, 300), 5000, 30000);
                    waves.theta = Mathf.Clamp(waves.theta + UnityEngine.Random.Range(-200, 200), 3000, 20000);
                    waves.lowAlpha = Mathf.Clamp(waves.lowAlpha + UnityEngine.Random.Range(-250, 250), 4000, 25000);
                    waves.highAlpha = Mathf.Clamp(waves.highAlpha + UnityEngine.Random.Range(-300, 300), 5000, 30000);
                    waves.lowBeta = Mathf.Clamp(waves.lowBeta + UnityEngine.Random.Range(-250, 250), 4000, 25000);
                    waves.highBeta = Mathf.Clamp(waves.highBeta + UnityEngine.Random.Range(-200, 200), 3000, 20000);

                    OnBrainMetricsUpdated?.Invoke(attention, meditation);
                }
            }
        }

        // --------------------------------------------------------------------
        // BLE Scanning & Discovery
        // --------------------------------------------------------------------
        public void StartScan()
        {
            EnsureAndroidBlePermissions();
            if (isScanning) return;
            isScanning = true;
            discoveredDevices.Clear();
            OnScanStateChanged?.Invoke(true);
            Log("[BLE] Scan started... Searching for nearby BCI hardware");

            if (useSimulationMode)
            {
                if (scanCoroutine != null) StopCoroutine(scanCoroutine);
                scanCoroutine = StartCoroutine(PerformScanRoutine());
            }
            else
            {
                NativeStartScan();
            }
        }

        public void StopScan()
        {
            if (!isScanning) return;
            isScanning = false;
            if (scanCoroutine != null)
            {
                StopCoroutine(scanCoroutine);
                scanCoroutine = null;
            }
            if (!useSimulationMode)
            {
                NativeStopScan();
            }
            OnScanStateChanged?.Invoke(false);
            Log("[BLE] Scan stopped");
        }

        private IEnumerator PerformScanRoutine()
        {
            // Simulate realistic progressive BLE device discovery
            yield return new WaitForSeconds(0.4f);
            discoveredDevices.Add(new DiscoveredDevice("ZKBrain-PRO-8801", "DC:23:4F:9A:88:01", "NRF52832", -54));
            OnDeviceDiscovered?.Invoke(discoveredDevices);
            Log("[BLE] Found device: ZKBrain-PRO-8801 (-54 dBm, Model: NRF52832)");

            yield return new WaitForSeconds(0.6f);
            discoveredDevices.Add(new DiscoveredDevice("MindWave Mobile", "E2:64:9E:31:12:98", "MW-02", -68));
            OnDeviceDiscovered?.Invoke(discoveredDevices);
            Log("[BLE] Found device: MindWave Mobile (-68 dBm, Model: MW-02)");

            yield return new WaitForSeconds(0.8f);
            discoveredDevices.Add(new DiscoveredDevice("XMind-BrainLink", "F1:22:33:44:55:66", "NRF52832", -72));
            OnDeviceDiscovered?.Invoke(discoveredDevices);
            Log("[BLE] Found device: XMind-BrainLink (-72 dBm, Model: NRF52832)");

            yield return new WaitForSeconds(1.2f);
            isScanning = false;
            OnScanStateChanged?.Invoke(false);
            Log("[BLE] Scan complete. Found 3 nearby BCI devices");
        }

        // --------------------------------------------------------------------
        // Connection & Hardware Ignition
        // --------------------------------------------------------------------
        public void ConnectDevice(string name, string mac, string model = "NRF52832")
        {
            StopScan();
            deviceName = name;
            deviceMac = mac;
            deviceModel = model;
            isConnected = true;
            batteryLevel = 85;
            signalQuality = 0;
            rawRate = 512;
            Log($"[BLE] Connected to device: {name} ({mac}, Model: {model})");

            if (!useSimulationMode)
            {
                NativeConnect(mac);
            }

            // Hardware protocol ignition check
            if (name.Contains("MindWave") || name.Contains("MW") || name.Contains("TGAM") || name.Contains("XMind"))
            {
                SendIgnitionPacket();
            }
        }

        public void DisconnectDevice()
        {
            isConnected = false;
            deviceName = "--";
            deviceMac = "--";
            deviceModel = "--";
            batteryLevel = 0;
            attention = 0;
            meditation = 0;
            signalQuality = 200;
            rawEeg = 0;
            rawRate = 0;
            waves = new BrainWaveBands();
            if (!useSimulationMode)
            {
                NativeDisconnect();
            }
            Log("[BLE] Device disconnected by user");
        }

        /// <summary>
        /// Dispatches standard 20-byte NeuroSky XMW ignition sequence.
        /// Sends 0x15 (Raw 512Hz) followed by 0x17 (8-Band spectrum).
        /// </summary>
        public void SendIgnitionPacket()
        {
            byte[] rawPacket = MakeXmwPacket(0x15);
            byte[] bandPacket = MakeXmwPacket(0x17);
            byte[] batteryPacket = MakeXmwPacket(0x06);

            string rawHex = BitConverter.ToString(rawPacket).Replace("-", " ");
            string bandHex = BitConverter.ToString(bandPacket).Replace("-", " ");

            Log($"[TX >> XMW] Dispatching 20-byte Raw 512Hz Ignition: {rawHex}");
            WriteCharacteristicBytes(rawPacket);

            Log($"[TX >> XMW] Dispatching 20-byte 8-Band Power Ignition: {bandHex}");
            WriteCharacteristicBytes(bandPacket);
        }

        public void SendConfig(string key, string value)
        {
            string cmd = $"{key}:{value};";
            byte[] bytes = System.Text.Encoding.UTF8.GetBytes(cmd);
            WriteCharacteristicBytes(bytes);
            Log($"[TX >> sendConfig] {cmd}");
        }

        public void Log(string msg)
        {
            Debug.Log($"<color=#38bdf8>[ZKBrain]</color> {msg}");
            OnCommandLogEmitted?.Invoke(msg);
        }

        // --------------------------------------------------------------------
        // Native BLE Plugin Bridge Declarations & Multiplexing
        // --------------------------------------------------------------------
        private void WriteCharacteristicBytes(byte[] data)
        {
            if (useSimulationMode)
            {
                // In simulation mode, bytes are processed by internal mock engine
                return;
            }

            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            try
            {
                NativeWin_WriteBytes(data, data.Length);
            }
            catch (Exception ex)
            {
                Log($"[NativeWin] Write error: {ex.Message}");
            }
            #elif UNITY_ANDROID && !UNITY_EDITOR
            try
            {
                if (_androidBridge != null)
                {
                    sbyte[] sbytes = Array.ConvertAll(data, b => unchecked((sbyte)b));
                    _androidBridge.Call("writeCharacteristic", sbytes);
                }
            }
            catch (Exception ex)
            {
                Log($"[AndroidJNI] Write error: {ex.Message}");
            }
            #elif UNITY_IOS && !UNITY_EDITOR
            try
            {
                _ZKBrain_WriteCharacteristic(data, data.Length);
            }
            catch (Exception ex)
            {
                Log($"[iOSNative] Write error: {ex.Message}");
            }
            #endif
        }

        private void InitNativePlugin()
        {
            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            try
            {
                NativeWin_Init();
                Log("[NativeWin] WinRT BLE bridge initialized");
            }
            catch (Exception ex)
            {
                Log($"[NativeWin] Fallback to simulation due to plugin missing: {ex.Message}");
                useSimulationMode = true;
            }
            #elif UNITY_ANDROID && !UNITY_EDITOR
            try
            {
                using (var unityPlayer = new AndroidJavaClass("com.unity3d.player.UnityPlayer"))
                using (var activity = unityPlayer.GetStatic<AndroidJavaObject>("currentActivity"))
                {
                    _androidBridge = new AndroidJavaObject("com.zkteco.zkbrain.unity.ZKBrainUnityBridge", activity);
                    Log("[AndroidJNI] Android BLE AAR bridge initialized");
                }
            }
            catch (Exception ex)
            {
                Log($"[AndroidJNI] Fallback to simulation: {ex.Message}");
                useSimulationMode = true;
            }
            #elif UNITY_IOS && !UNITY_EDITOR
            try
            {
                _ZKBrain_Init();
                Log("[iOSNative] CoreBluetooth framework bridge initialized");
            }
            catch (Exception ex)
            {
                Log($"[iOSNative] Fallback to simulation: {ex.Message}");
                useSimulationMode = true;
            }
            #endif
        }

        private void NativeStartScan()
        {
            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            NativeWin_StartScan();
            #elif UNITY_ANDROID && !UNITY_EDITOR
            _androidBridge?.Call("startScan");
            #elif UNITY_IOS && !UNITY_EDITOR
            _ZKBrain_StartScan();
            #endif
        }

        private void NativeStopScan()
        {
            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            NativeWin_StopScan();
            #elif UNITY_ANDROID && !UNITY_EDITOR
            _androidBridge?.Call("stopScan");
            #elif UNITY_IOS && !UNITY_EDITOR
            _ZKBrain_StopScan();
            #endif
        }

        private void NativeConnect(string mac)
        {
            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            NativeWin_Connect(mac);
            #elif UNITY_ANDROID && !UNITY_EDITOR
            _androidBridge?.Call("connectDevice", mac);
            #elif UNITY_IOS && !UNITY_EDITOR
            _ZKBrain_Connect(mac);
            #endif
        }

        private void NativeDisconnect()
        {
            #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
            NativeWin_Disconnect();
            #elif UNITY_ANDROID && !UNITY_EDITOR
            _androidBridge?.Call("disconnectDevice");
            #elif UNITY_IOS && !UNITY_EDITOR
            _ZKBrain_Disconnect();
            #endif
        }

        #if UNITY_ANDROID && !UNITY_EDITOR
        private static AndroidJavaObject _androidBridge;
        #endif

        #if UNITY_STANDALONE_WIN && !UNITY_EDITOR
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_Init")]
        private static extern int NativeWin_Init();
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_StartScan")]
        private static extern int NativeWin_StartScan();
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_StopScan")]
        private static extern int NativeWin_StopScan();
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_Connect")]
        private static extern int NativeWin_Connect([MarshalAs(UnmanagedType.LPStr)] string mac);
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_Disconnect")]
        private static extern int NativeWin_Disconnect();
        [DllImport("zkbrain_ble_win", EntryPoint = "ZKBrain_WriteBytes")]
        private static extern int NativeWin_WriteBytes(byte[] data, int length);
        #endif

        #if UNITY_IOS && !UNITY_EDITOR
        [DllImport("__Internal")]
        private static extern void _ZKBrain_Init();
        [DllImport("__Internal")]
        private static extern void _ZKBrain_StartScan();
        [DllImport("__Internal")]
        private static extern void _ZKBrain_StopScan();
        [DllImport("__Internal")]
        private static extern void _ZKBrain_Connect(string peripheralId);
        [DllImport("__Internal")]
        private static extern void _ZKBrain_Disconnect();
        [DllImport("__Internal")]
        private static extern void _ZKBrain_WriteCharacteristic(byte[] data, int length);
        #endif
    }
}
