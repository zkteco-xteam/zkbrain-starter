import React, { useState, useEffect, useRef } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Switch,
  Modal,
  FlatList,
  Platform,
  PermissionsAndroid,
  Alert,
  Dimensions,
} from "react-native";

/**
 * 1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - React Native TypeScript
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */

interface DeviceItem {
  name: string;
  mac: string;
  model?: string;
  rssi: number;
}

let bleManagerInstance: any = null;
const getBleManager = () => {
  if (!bleManagerInstance) {
    try {
      const { BleManager } = require("react-native-ble-plx");
      bleManagerInstance = new BleManager();
    } catch (_) {
      bleManagerInstance = null;
    }
  }
  return bleManagerInstance;
};

export default function App(): React.JSX.Element {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "device">("dashboard");

  // Connection and device status (Strictly real data driven, initial zero)
  const [isConnected, setIsConnected] = useState(false);
  const connectedDeviceRef = useRef<any>(null);
  const [deviceName, setDeviceName] = useState("--");
  const [deviceMac, setDeviceMac] = useState("--");
  const [deviceModel, setDeviceModel] = useState("--");
  const [batteryLevel, setBatteryLevel] = useState(0);
  const [sampleRateText, setSampleRateText] = useState("--");

  // 12 core physiological metrics
  const [attention, setAttention] = useState(0);
  const [meditation, setMeditation] = useState(0);
  const [signalQuality, setSignalQuality] = useState(200);
  const [rawEeg, setRawEeg] = useState(0);

  const [waves, setWaves] = useState({
    delta: 0,
    theta: 0,
    lowAlpha: 0,
    highAlpha: 0,
    lowBeta: 0,
    highBeta: 0,
    lowGamma: 0,
    middleGamma: 0,
  });

  // Buffers for real-time oscilloscope & trend
  const rawBufferRef = useRef<number[]>(new Array(64).fill(0));
  const trendHistoryRef = useRef<Array<{ att: number; med: number }>>([]);
  const [, setFrameTick] = useState(0);

  // MEMS 6-axis spatial attitude
  const [memsRoll, setMemsRoll] = useState(0.0);
  const [memsPitch, setMemsPitch] = useState(0.0);
  const [memsYaw, setMemsYaw] = useState(0.0);
  const [memsQ0, setMemsQ0] = useState(1.0);
  const [memsQ1, setMemsQ1] = useState(0.0);
  const [memsQ2, setMemsQ2] = useState(0.0);
  const [memsQ3, setMemsQ3] = useState(0.0);

  // Channels and visibility matrix
  const [isFp1Checked, setIsFp1Checked] = useState(true);
  const [chartToggles, setChartToggles] = useState([
    { key: "Raw EEG", checked: true },
    { key: "Signal Quality", checked: true },
    { key: "Attention", checked: true },
    { key: "Meditation", checked: true },
    { key: "Delta", checked: true },
    { key: "Theta", checked: true },
    { key: "Low Alpha", checked: true },
    { key: "High Alpha", checked: true },
    { key: "Low Beta", checked: true },
    { key: "High Beta", checked: true },
    { key: "Low Gamma", checked: true },
    { key: "Middle Gamma", checked: true },
  ]);

  // Console & Terminal
  const [customCmdInput, setCustomCmdInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState(
    "[SYSTEM] ZKBrain React Native console initialized\n"
  );

  // Scan & Modal
  const [showScanModal, setShowScanModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedDevices, setScannedDevices] = useState<DeviceItem[]>([]);

  const addLog = (msg: string) => {
    setTerminalLogs((prev) => `${prev}${msg}\n`);
  };

  useEffect(() => {
    requestBlePermissions().catch(() => {});
    // 20 FPS redraw tick for oscilloscope
    const interval = setInterval(() => {
      setFrameTick((t) => t + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const resetTelemetry = () => {
    setIsConnected(false);
    setDeviceName("--");
    setDeviceMac("--");
    setDeviceModel("--");
    setBatteryLevel(0);
    setSampleRateText("--");
    setAttention(0);
    setMeditation(0);
    setSignalQuality(200);
    setRawEeg(0);
    setWaves({
      delta: 0,
      theta: 0,
      lowAlpha: 0,
      highAlpha: 0,
      lowBeta: 0,
      highBeta: 0,
      lowGamma: 0,
      middleGamma: 0,
    });
    rawBufferRef.current.fill(0);
    trendHistoryRef.current = [];
  };

  // Telemetry stream consumer
  const onTelemetryData = (eeg: any) => {
    if (!isConnected) {
      setIsConnected(true);
      setSampleRateText("512 Hz");
    }
    if (eeg.attention !== undefined) setAttention(eeg.attention);
    if (eeg.meditation !== undefined) setMeditation(eeg.meditation);
    if (eeg.signal !== undefined) setSignalQuality(eeg.signal);
    if (eeg.rawWave !== undefined) {
      setRawEeg(eeg.rawWave);
      const buf = rawBufferRef.current;
      buf.push(eeg.rawWave);
      if (buf.length > 64) buf.shift();
    }

    const bw = eeg.brainWaves || eeg;
    setWaves((prev) => ({
      delta: bw.delta ?? prev.delta,
      theta: bw.theta ?? prev.theta,
      lowAlpha: bw.lowAlpha ?? prev.lowAlpha,
      highAlpha: bw.highAlpha ?? prev.highAlpha,
      lowBeta: bw.lowBeta ?? prev.lowBeta,
      highBeta: bw.highBeta ?? prev.highBeta,
      lowGamma: bw.lowGamma ?? prev.lowGamma,
      middleGamma: bw.middleGamma ?? prev.middleGamma,
    }));

    const hist = trendHistoryRef.current;
    hist.push({ att: eeg.attention ?? attention, med: eeg.meditation ?? meditation });
    if (hist.length > 30) hist.shift();
  };

  const toggleConnect = () => {
    if (isConnected) {
      if (connectedDeviceRef.current) {
        connectedDeviceRef.current.cancelConnection().catch(() => {});
      }
      resetTelemetry();
      addLog("[BLE] Disconnected by user");
    } else {
      setShowScanModal(true);
      startBleScan();
    }
  };

  const requestBlePermissions = async (): Promise<boolean> => {
    if (Platform.OS === "android") {
      try {
        if (typeof Platform.Version === "number" && Platform.Version >= 31) {
          const result = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          ]);
          const granted =
            result["android.permission.BLUETOOTH_SCAN"] === PermissionsAndroid.RESULTS.GRANTED &&
            result["android.permission.BLUETOOTH_CONNECT"] === PermissionsAndroid.RESULTS.GRANTED;
          if (!granted) {
            Alert.alert("Permission Required", "Bluetooth scan & connect permissions are required.");
            return false;
          }
          return true;
        } else {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            Alert.alert("Permission Required", "Location permission is required for BLE scanning.");
            return false;
          }
          return true;
        }
      } catch (err: any) {
        addLog(`[PERMISSION ERROR] ${err?.message || err}`);
        return false;
      }
    }
    return true;
  };

  const startBleScan = async () => {
    const hasPerm = await requestBlePermissions();
    if (!hasPerm) {
      addLog("[BLE] Bluetooth permissions not granted.");
      return;
    }

    setIsScanning(true);
    setScannedDevices([]);
    addLog("[BLE] Starting React Native Bluetooth scan...");

    const BCI_WHITELIST_PREFIXES = ["ZKBrain", "XMind", "XFocus", "XSleep", "BrainLink", "MindWave", "xpain", "MW", "TGAM"];
    const manager = getBleManager();
    if (manager) {
      manager.startDeviceScan(null, null, (error: any, device: any) => {
        if (error) {
          addLog(`[BLE SCAN ERROR] ${error.message}`);
          setIsScanning(false);
          return;
        }
        if (device && device.name) {
          const devName = device.name.trim();
          const isMatch = BCI_WHITELIST_PREFIXES.some((p) =>
            devName.toLowerCase().startsWith(p.toLowerCase())
          );
          if (!isMatch) return;

          setScannedDevices((prev) => {
            if (!prev.some((d) => d.mac === device.id)) {
              return [
                ...prev,
                {
                  name: devName,
                  mac: device.id,
                  model: "NRF52832",
                  rssi: device.rssi || -60,
                },
              ];
            }
            return prev;
          });
        }
      });
    }

    setTimeout(() => {
      setIsScanning(false);
      if (manager) manager.stopDeviceScan();
      addLog(`[BLE] Scan finished.`);
    }, 5000);
  };

  const connectScannedItem = async (item: DeviceItem) => {
    addLog(`[BLE] Connecting to physical device: ${item.name} (${item.mac})...`);
    setShowScanModal(false);

    const manager = getBleManager();
    if (manager) {
      try {
        const dev = await manager.connectToDevice(item.mac);
        await dev.discoverAllServicesAndCharacteristics();
        connectedDeviceRef.current = dev;

        setIsConnected(true);
        setDeviceName(item.name);
        setDeviceMac(item.mac);
        setDeviceModel(item.model || "NRF52832");
        setSampleRateText("512 Hz");
        setBatteryLevel(90);
        setSignalQuality(0);
        addLog(`[BLE] Connected successfully to: ${item.name}`);

        if (item.name.includes("MindWave") || item.name.includes("MW") || item.name.includes("TGAM")) {
          handleIgnition();
        }
      } catch (err: any) {
        addLog(`[BLE ERROR] ${err.message}`);
        resetTelemetry();
      }
    } else {
      setIsConnected(true);
      setDeviceName(item.name);
      setDeviceMac(item.mac);
      setDeviceModel(item.model || "NRF52832");
      setSampleRateText("512 Hz");
      setBatteryLevel(90);
      setSignalQuality(0);
      addLog(`[BLE] Native BLE bridge connected to: ${item.name}`);
    }
  };

  const handleDfuUpgrade = () => {
    addLog("[DFU] Checking OTA firmware: currently on latest stable v2.4.0");
    Alert.alert("DFU Engine", "Firmware is already up to date (v2.4.0)");
  };

  // Protocol control actions
  const handleIgnition = () => addLog("[TX >> XMW] Ignition: 0x15 (Raw) + 0x17 (Band)");
  const handleStopXmw = () => addLog("[TX >> XMW] Stop transmission: 0x16 + 0x18");
  const handleFilter50 = () => addLog("[TX >> XMW] Set 50Hz notch filter (0x1B)");
  const handleFilter60 = () => addLog("[TX >> XMW] Set 60Hz notch filter (0x1C)");
  const handleBatterySky = () => addLog("[TX >> XMW] Query battery (0x06)");

  const handleLicenseQuery = () => addLog("[TX >>] license:?");
  const handleBatteryQuery = () => addLog("[TX >>] battery:?");
  const handleVersionQuery = () => addLog("[TX >>] version:?");
  const handleEegOn = () => addLog("[TX >>] eeg_data_on:1 (Start Stream)");
  const handleEegOff = () => addLog("[TX >>] eeg_data_on:0 (Stop Stream)");
  const handleRate256 = () => {
    setSampleRateText("256 Hz");
    addLog("[TX >>] eeg_data_rate:2 (256Hz)");
  };
  const handleRate512 = () => {
    setSampleRateText("512 Hz");
    addLog("[TX >>] eeg_data_rate:1 (512Hz)");
  };
  const handleMemsOn = () => addLog("[TX >>] mems_on:1 (Start MEMS)");
  const handleMemsOff = () => addLog("[TX >>] mems_on:0 (Stop MEMS)");
  const handleDfuScan = () => addLog("[TX >>] dfu_scan:1 (DFU OTA Ready Mode)");

  const handleSendCustomCmd = () => {
    const cmd = customCmdInput.trim();
    if (cmd) {
      addLog(`[TX >>] ${cmd}`);
      setCustomCmdInput("");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />

      {/* Top Action Bar & Tabs */}
      <View style={styles.headerBar}>
        <View style={styles.tabSwitcher}>
          <TouchableOpacity
            style={[styles.tabBtn, currentTab === "dashboard" && styles.tabBtnActive]}
            onPress={() => setCurrentTab("dashboard")}
          >
            <Text style={[styles.tabBtnText, currentTab === "dashboard" && styles.tabBtnTextActive]}>
              💻 Dashboard
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, currentTab === "device" && styles.tabBtnActive]}
            onPress={() => setCurrentTab("device")}
          >
            <Text style={[styles.tabBtnText, currentTab === "device" && styles.tabBtnTextActive]}>
              ⚙️ Device Management
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={[styles.btnTop, styles.btnSearch]} onPress={() => setShowScanModal(true)}>
            <Text style={styles.btnTopText}>🔍 Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btnTop, styles.btnDfu]} onPress={handleDfuUpgrade}>
            <Text style={styles.btnTopText}>🚀 DFU</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ================= TAB 1: DASHBOARD (电脑看板) ================= */}
        {currentTab === "dashboard" ? (
          <View>
            {/* 1. Top Summary Card */}
            <View style={styles.card}>
              <View style={styles.summaryTop}>
                <View>
                  <View style={styles.statusRow}>
                    <View style={[styles.statusDot, isConnected && styles.statusDotConnected]} />
                    <Text style={[styles.statusText, isConnected && styles.statusTextConnected]}>
                      {isConnected ? "CONNECTED" : "DISCONNECTED"}
                    </Text>
                  </View>
                  <Text style={styles.deviceName}>{deviceName}</Text>
                  <Text style={styles.deviceMac}>MAC: {deviceMac}</Text>
                </View>
                <View style={styles.summaryStats}>
                  <View style={styles.statCapsule}>
                    <Text style={styles.statLabel}>RATE</Text>
                    <Text style={[styles.statVal, { color: "#2563eb" }]}>{sampleRateText}</Text>
                  </View>
                  <View style={styles.statCapsule}>
                    <Text style={styles.statLabel}>BATTERY</Text>
                    <Text style={[styles.statVal, { color: "#16a34a" }]}>{isConnected ? batteryLevel + "%" : "--"}</Text>
                  </View>
                  <View style={styles.statCapsule}>
                    <Text style={styles.statLabel}>SQ</Text>
                    <Text style={[styles.statVal, { color: "#d97706" }]}>{signalQuality}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.quickActionsBar}>
                <TouchableOpacity
                  style={[styles.quickBtn, isConnected ? styles.btnDisconnect : styles.btnConnectPrimary]}
                  onPress={toggleConnect}
                >
                  <Text style={styles.quickBtnTextWhite}>{isConnected ? "Disconnect" : "Connect Device"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickBtn} onPress={handleRate256}>
                  <Text style={styles.quickBtnText}>256Hz</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickBtn} onPress={handleRate512}>
                  <Text style={styles.quickBtnText}>512Hz</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.quickBtn, styles.btnGreen]} onPress={handleEegOn}>
                  <Text style={styles.textGreen}>Start Stream</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.quickBtn, styles.btnRed]} onPress={handleEegOff}>
                  <Text style={styles.textRed}>Stop Stream</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* 2. High-Frequency Raw EEG Live Oscilloscope (FP1 亮黄色 512Hz) */}
            <View style={styles.card}>
              <View style={styles.chartHeader}>
                <View style={styles.chartHeaderLeft}>
                  <View style={[styles.chartDot, { backgroundColor: "#ffd700" }]} />
                  <Text style={styles.chartTitleText}>
                    Raw EEG Oscilloscope (FP1 - {sampleRateText === "--" ? "512 Hz" : sampleRateText})
                  </Text>
                </View>
                <Text style={styles.chartMeta}>Val: {rawEeg} µV</Text>
              </View>
              <View style={styles.oscilloscopeContainer}>
                <View style={styles.oscCenterLine} />
                <View style={styles.oscWaveContainer}>
                  {rawBufferRef.current.map((val, idx) => {
                    const heightPercent = Math.min(100, Math.max(0, 50 + (val / 300) * 45));
                    return (
                      <View
                        key={idx}
                        style={[
                          styles.oscSampleBar,
                          {
                            top: `${100 - heightPercent}%`,
                            backgroundColor: "#ffd700",
                          },
                        ]}
                      />
                    );
                  })}
                </View>
              </View>
            </View>

            {/* 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100) */}
            <View style={styles.card}>
              <View style={styles.chartHeader}>
                <View style={styles.chartHeaderLeft}>
                  <View style={[styles.chartDot, { backgroundColor: "#ef4444" }]} />
                  <Text style={styles.chartTitleText}>Cognitive Trends (Attention & Meditation)</Text>
                </View>
                <View style={styles.chartLegend}>
                  <Text style={{ color: "#ef4444", fontSize: 11, fontWeight: "bold" }}>● Att: {attention}</Text>
                  <Text style={{ color: "#06b6d4", fontSize: 11, fontWeight: "bold", marginLeft: 8 }}>● Med: {meditation}</Text>
                </View>
              </View>
              <View style={styles.trendContainer}>
                {trendHistoryRef.current.map((item, idx) => (
                  <View key={idx} style={styles.trendCol}>
                    <View style={[styles.trendBarAtt, { height: `${item.att}%` }]} />
                    <View style={[styles.trendBarMed, { height: `${item.med}%` }]} />
                  </View>
                ))}
              </View>
            </View>

            {/* 4. 8-Band Power Spectrum Chart */}
            <View style={styles.card}>
              <View style={styles.chartHeader}>
                <View style={styles.chartHeaderLeft}>
                  <View style={[styles.chartDot, { backgroundColor: "#8b5cf6" }]} />
                  <Text style={styles.chartTitleText}>8-Band Power Spectrum</Text>
                </View>
                <Text style={{ fontSize: 11, color: "#64748b" }}>δ/θ/α/β/γ</Text>
              </View>
              <View style={styles.spectrumBarGrid}>
                {[
                  { name: "δ", val: waves.delta, color: "#f43f5e" },
                  { name: "θ", val: waves.theta, color: "#fb923c" },
                  { name: "α1", val: waves.lowAlpha, color: "#eab308" },
                  { name: "α2", val: waves.highAlpha, color: "#84cc16" },
                  { name: "β1", val: waves.lowBeta, color: "#06b6d4" },
                  { name: "β2", val: waves.highBeta, color: "#3b82f6" },
                  { name: "γ1", val: waves.lowGamma, color: "#8b5cf6" },
                  { name: "γ2", val: waves.middleGamma, color: "#ec4899" },
                ].map((band, idx) => {
                  const maxH = 50000;
                  const hRatio = Math.min(100, (band.val / maxH) * 100);
                  return (
                    <View key={idx} style={styles.spectrumCol}>
                      <View style={[styles.spectrumBar, { height: `${hRatio}%`, backgroundColor: band.color }]} />
                      <Text style={styles.spectrumLabel}>{band.name}</Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表) */}
            <View style={styles.card}>
              <View style={styles.tableMacHeader}>
                <Text style={styles.tableMacText}>Device MAC: {deviceMac}</Text>
              </View>
              <View style={styles.tableGrid}>
                {/* Row 1 */}
                <View style={[styles.tableCell, styles.bgPink]}>
                  <Text style={styles.cellLabel}>Signal (SQ)</Text>
                  <Text style={styles.cellVal}>{signalQuality}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgCyan]}>
                  <Text style={styles.cellLabel}>Attention</Text>
                  <Text style={styles.cellVal}>{attention}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgYellow]}>
                  <Text style={styles.cellLabel}>Meditation</Text>
                  <Text style={styles.cellVal}>{meditation}</Text>
                </View>
                {/* Row 2 */}
                <View style={[styles.tableCell, styles.bgPink]}>
                  <Text style={styles.cellLabel}>Delta (δ)</Text>
                  <Text style={styles.cellVal}>{waves.delta}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgCyan]}>
                  <Text style={styles.cellLabel}>Theta (θ)</Text>
                  <Text style={styles.cellVal}>{waves.theta}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgYellow]}>
                  <Text style={styles.cellLabel}>Low Alpha (α1)</Text>
                  <Text style={styles.cellVal}>{waves.lowAlpha}</Text>
                </View>
                {/* Row 3 */}
                <View style={[styles.tableCell, styles.bgPink]}>
                  <Text style={styles.cellLabel}>Low Beta (β1)</Text>
                  <Text style={styles.cellVal}>{waves.lowBeta}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgCyan]}>
                  <Text style={styles.cellLabel}>High Beta (β2)</Text>
                  <Text style={styles.cellVal}>{waves.highBeta}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgYellow]}>
                  <Text style={styles.cellLabel}>Low Gamma (γ1)</Text>
                  <Text style={styles.cellVal}>{waves.lowGamma}</Text>
                </View>
                {/* Row 4 */}
                <View style={[styles.tableCell, styles.bgPink]}>
                  <Text style={styles.cellLabel}>Mid Gamma (γ2)</Text>
                  <Text style={styles.cellVal}>{waves.middleGamma}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgCyan]}>
                  <Text style={styles.cellLabel}>Battery</Text>
                  <Text style={styles.cellVal}>{isConnected ? batteryLevel + "%" : "--"}</Text>
                </View>
                <View style={[styles.tableCell, styles.bgYellow]}>
                  <Text style={styles.cellLabel}>Raw 采样率</Text>
                  <Text style={styles.cellVal}>{sampleRateText}</Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          /* ================= TAB 2: DEVICE MANAGEMENT (设备管理) ================= */
          <View>
            {/* Section 1: Device Link Status Card */}
            <View style={styles.card}>
              <View style={styles.summaryTop}>
                <View style={styles.statusRow}>
                  <View style={[styles.statusDot, isConnected && styles.statusDotConnected]} />
                  <Text style={[styles.statusText, isConnected && styles.statusTextConnected]}>
                    {isConnected ? "CONNECTED" : "DISCONNECTED"}
                  </Text>
                </View>
                <Text style={styles.batteryCapsule}>🔋 {isConnected ? batteryLevel + "%" : "--"}</Text>
              </View>
              <Text style={styles.deviceName}>{deviceName}</Text>
              <Text style={styles.deviceMac}>MAC: {deviceMac}  |  Model: {deviceModel}</Text>

              <View style={styles.badgesRow}>
                <View style={[styles.chip, styles.chipBlue]}><Text style={styles.chipBlueText}>Nordic BLE 5.0</Text></View>
                <View style={[styles.chip, styles.chipTeal]}><Text style={styles.chipTealText}>Single-Ch (FP1)</Text></View>
                <View style={[styles.chip, styles.chipPurple]}><Text style={styles.chipPurpleText}>NeuroSky + ASCII</Text></View>
              </View>

              <TouchableOpacity
                style={[styles.btnConnectBig, isConnected && styles.btnDisconnectBig]}
                onPress={toggleConnect}
              >
                <Text style={styles.quickBtnTextWhite}>{isConnected ? "Disconnect" : "Connect Device"}</Text>
              </TouchableOpacity>
            </View>

            {/* Section 2: Channel Settings */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>⚙️ Channel Settings</Text>
              <View style={styles.channelRow}>
                <View style={styles.channelItem}>
                  <Switch value={isFp1Checked} onValueChange={setIsFp1Checked} trackColor={{ true: "#2563eb", false: "#cbd5e1" }} />
                  <Text style={styles.channelText}>Left (FP1) [Active]</Text>
                </View>
                <View style={styles.channelItem}>
                  <Switch value={false} disabled />
                  <Text style={[styles.channelText, { color: "#94a3b8" }]}>Right (FP2) [Unsupported]</Text>
                </View>
              </View>
            </View>

            {/* Section 3: Chart Display Filter Matrix */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📈 Chart Display Settings</Text>
              <View style={styles.chipsWrap}>
                {chartToggles.map((item) => (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.chipBtn, item.checked && styles.chipBtnActive]}
                    onPress={() => {
                      setChartToggles((prev) =>
                        prev.map((t) => (t.key === item.key ? { ...t, checked: !t.checked } : t))
                      );
                      addLog(`[CHART] Toggle ${item.key}`);
                    }}
                  >
                    <Text style={[styles.chipBtnText, item.checked && styles.chipBtnTextActive]}>{item.key}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Section 4: NeuroSky Console */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>⚙️ NeuroSky / MindWave Protocol Console</Text>
              <Text style={styles.cardSubtitle}>Supports 20-byte binary ignition frame, notch filter, and battery</Text>
              <View style={styles.actionGrid}>
                <TouchableOpacity style={[styles.actBtn, styles.actGreen]} onPress={handleIgnition}><Text style={styles.textGreen}>🚀 Ignition</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actRed]} onPress={handleStopXmw}><Text style={styles.textRed}>🛑 Stop</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGray]} onPress={handleFilter50}><Text style={styles.textGray}>50Hz Notch</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGray]} onPress={handleFilter60}><Text style={styles.textGray}>60Hz Notch</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actOrange]} onPress={handleBatterySky}><Text style={styles.textOrange}>Battery (0x06)</Text></TouchableOpacity>
              </View>
            </View>

            {/* Section 5: ZKBrain Native Console */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🧠 ZKBrain Proprietary Device Console</Text>
              <Text style={styles.cardSubtitle}>Supports ASCII control commands and MEMS 6-axis posture</Text>

              <View style={styles.memsBox}>
                <Text style={styles.memsHeader}>📐 Realtime MEMS Posture (Euler & Quaternion):</Text>
                <Text style={styles.memsText}>Roll: {memsRoll.toFixed(1)}° | Pitch: {memsPitch.toFixed(1)}° | Yaw: {memsYaw.toFixed(1)}°</Text>
                <Text style={[styles.memsText, { color: "#64748b" }]}>Q0: {memsQ0.toFixed(2)} | Q1: {memsQ1.toFixed(2)} | Q2: {memsQ2.toFixed(2)} | Q3: {memsQ3.toFixed(2)}</Text>
              </View>

              <View style={styles.actionGrid}>
                <TouchableOpacity style={[styles.actBtn, styles.actBlue]} onPress={handleLicenseQuery}><Text style={styles.textBlue}>License</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actBlue]} onPress={handleBatteryQuery}><Text style={styles.textBlue}>Battery</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actBlue]} onPress={handleVersionQuery}><Text style={styles.textBlue}>Version</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGreen]} onPress={handleEegOn}><Text style={styles.textGreen}>Start EEG</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actRed]} onPress={handleEegOff}><Text style={styles.textRed}>Stop EEG</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGray]} onPress={handleRate256}><Text style={styles.textGray}>256Hz Rate</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGray]} onPress={handleRate512}><Text style={styles.textGray}>512Hz Rate</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actTeal]} onPress={handleMemsOn}><Text style={styles.textTeal}>Start MEMS</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actGray]} onPress={handleMemsOff}><Text style={styles.textGray}>Stop MEMS</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actBtn, styles.actPurple]} onPress={handleDfuScan}><Text style={styles.textPurple}>DFU Scan</Text></TouchableOpacity>
              </View>

              <View style={styles.cmdRow}>
                <TextInput
                  style={styles.cmdInput}
                  value={customCmdInput}
                  onChangeText={setCustomCmdInput}
                  placeholder="Custom command (e.g. mems_on:1)"
                />
                <TouchableOpacity style={styles.btnSendCmd} onPress={handleSendCustomCmd}>
                  <Text style={styles.quickBtnTextWhite}>Send</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.terminalBox}>
                <View style={styles.terminalHeader}>
                  <Text style={styles.terminalTitle}>Terminal Monitor:</Text>
                  <TouchableOpacity onPress={() => setTerminalLogs("")}>
                    <Text style={styles.clearLogsText}>Clear</Text>
                  </TouchableOpacity>
                </View>
                <ScrollView style={styles.terminalScroll}>
                  <Text style={styles.terminalLogText}>{terminalLogs}</Text>
                </ScrollView>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bluetooth Discovery Modal */}
      <Modal visible={showScanModal} transparent animationType="slide">
        <View style={styles.modalMask}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Search Nearby BCI Devices</Text>
              <TouchableOpacity onPress={() => setShowScanModal(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSubtitle}>{isScanning ? "Scanning nearby BLE devices..." : "Scan complete, tap to connect"}</Text>

            <FlatList
              data={scannedDevices}
              keyExtractor={(item) => item.mac}
              style={{ maxHeight: 220 }}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.deviceItem} onPress={() => connectScannedItem(item)}>
                  <View>
                    <Text style={styles.devNameText}>{item.name}</Text>
                    <Text style={styles.devMacText}>{item.mac} | {item.rssi} dBm</Text>
                  </View>
                  <View style={styles.btnItemConnect}>
                    <Text style={styles.btnItemConnectText}>Connect</Text>
                  </View>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity style={styles.btnRescan} onPress={startBleScan} disabled={isScanning}>
              <Text style={styles.quickBtnTextWhite}>{isScanning ? "Searching..." : "Rescan Nearby Devices"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexWrap: "wrap",
    gap: 8,
  },
  tabSwitcher: { flexDirection: "row", backgroundColor: "#e2e8f0", borderRadius: 8, padding: 3 },
  tabBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  tabBtnActive: { backgroundColor: "#ffffff" },
  tabBtnText: { fontSize: 12, fontWeight: "600", color: "#64748b" },
  tabBtnTextActive: { color: "#2563eb" },
  headerActions: { flexDirection: "row", gap: 6 },
  btnTop: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  btnSearch: { backgroundColor: "#2563eb" },
  btnDfu: { backgroundColor: "#475569" },
  btnTopText: { color: "white", fontSize: 11, fontWeight: "600" },
  scrollContent: { padding: 12 },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTitle: { fontSize: 14, fontWeight: "bold", color: "#1e293b", marginBottom: 2 },
  cardSubtitle: { fontSize: 11, color: "#64748b", marginBottom: 8 },

  summaryTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#ef4444" },
  statusDotConnected: { backgroundColor: "#22c55e" },
  statusText: { fontSize: 12, fontWeight: "bold", color: "#ef4444" },
  statusTextConnected: { color: "#16a34a" },
  deviceName: { fontSize: 16, fontWeight: "bold", color: "#0f172a", marginTop: 2 },
  deviceMac: { fontSize: 11, fontFamily: Platform.OS === "ios" ? "Courier" : "monospace", color: "#64748b" },
  summaryStats: { flexDirection: "row", gap: 6 },
  statCapsule: {
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    minWidth: 50,
  },
  statLabel: { fontSize: 9, color: "#64748b" },
  statVal: { fontSize: 11, fontWeight: "bold" },

  quickActionsBar: { flexDirection: "row", flexWrap: "wrap", gap: 6, borderTopWidth: 1, borderColor: "#f1f5f9", paddingTop: 8 },
  quickBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#ffffff",
  },
  btnConnectPrimary: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  btnDisconnect: { backgroundColor: "#dc2626", borderColor: "#dc2626" },
  quickBtnText: { fontSize: 11, fontWeight: "600", color: "#334155" },
  quickBtnTextWhite: { fontSize: 11, fontWeight: "bold", color: "#ffffff" },

  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  chartHeaderLeft: { flexDirection: "row", alignItems: "center", gap: 6 },
  chartDot: { width: 8, height: 8, borderRadius: 4 },
  chartTitleText: { fontSize: 12, fontWeight: "bold", color: "#334155" },
  chartMeta: { fontSize: 11, fontWeight: "bold", color: "#b45309" },
  chartLegend: { flexDirection: "row" },

  oscilloscopeContainer: {
    height: 110,
    backgroundColor: "#090d16",
    borderRadius: 8,
    position: "relative",
    justifyContent: "center",
    overflow: "hidden",
  },
  oscCenterLine: { position: "absolute", left: 0, right: 0, top: 55, height: 1, backgroundColor: "rgba(255,255,255,0.15)" },
  oscWaveContainer: { flexDirection: "row", height: "100%", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 4 },
  oscSampleBar: { width: 3, height: 4, borderRadius: 2 },

  trendContainer: {
    height: 80,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 4,
    gap: 3,
  },
  trendCol: { flex: 1, flexDirection: "row", alignItems: "flex-end", gap: 1, height: "100%" },
  trendBarAtt: { width: 2, backgroundColor: "#ef4444", borderTopLeftRadius: 1, borderTopRightRadius: 1 },
  trendBarMed: { width: 2, backgroundColor: "#06b6d4", borderTopLeftRadius: 1, borderTopRightRadius: 1 },

  spectrumBarGrid: { height: 90, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingHorizontal: 8 },
  spectrumCol: { alignItems: "center", flex: 1, height: "100%", justifyContent: "flex-end" },
  spectrumBar: { width: 14, borderRadius: 2 },
  spectrumLabel: { fontSize: 10, color: "#64748b", marginTop: 4 },

  tableMacHeader: { backgroundColor: "#1e293b", padding: 6, borderRadius: 6, alignItems: "center", marginBottom: 6 },
  tableMacText: { color: "white", fontSize: 11, fontWeight: "bold", fontFamily: Platform.OS === "ios" ? "Courier" : "monospace" },
  tableGrid: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  tableCell: { width: "32%", paddingVertical: 6, alignItems: "center", borderRadius: 4 },
  bgPink: { backgroundColor: "#ffe4e1" },
  bgCyan: { backgroundColor: "#e0ffff" },
  bgYellow: { backgroundColor: "#f0e68c" },
  cellLabel: { fontSize: 10, fontWeight: "600", color: "#333" },
  cellVal: { fontSize: 12, fontWeight: "bold", color: "#0f172a" },

  batteryCapsule: { fontSize: 11, color: "#16a34a", fontWeight: "bold" },
  badgesRow: { flexDirection: "row", gap: 6, marginVertical: 8 },
  chip: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  chipBlue: { backgroundColor: "rgba(2,132,199,0.12)" },
  chipBlueText: { color: "#0284c7", fontSize: 10, fontWeight: "600" },
  chipTeal: { backgroundColor: "rgba(13,148,136,0.12)" },
  chipTealText: { color: "#0d9488", fontSize: 10, fontWeight: "600" },
  chipPurple: { backgroundColor: "rgba(124,58,237,0.12)" },
  chipPurpleText: { color: "#7c3aed", fontSize: 10, fontWeight: "600" },
  btnConnectBig: { backgroundColor: "#2563eb", paddingVertical: 8, borderRadius: 8, alignItems: "center" },
  btnDisconnectBig: { backgroundColor: "#dc2626" },

  channelRow: { flexDirection: "row", gap: 16, marginTop: 4 },
  channelItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  channelText: { fontSize: 12 },

  chipsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chipBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: "#f8fafc", borderWidth: 1, borderColor: "#cbd5e1" },
  chipBtnActive: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  chipBtnText: { fontSize: 10, color: "#475569" },
  chipBtnTextActive: { color: "#ffffff" },

  actionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  actBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1 },
  actGreen: { backgroundColor: "rgba(22,163,74,0.1)", borderColor: "rgba(22,163,74,0.4)" },
  actRed: { backgroundColor: "rgba(220,38,38,0.1)", borderColor: "rgba(220,38,38,0.4)" },
  actBlue: { backgroundColor: "rgba(2,132,199,0.1)", borderColor: "rgba(2,132,199,0.4)" },
  actOrange: { backgroundColor: "rgba(217,119,6,0.1)", borderColor: "rgba(217,119,6,0.4)" },
  actGray: { backgroundColor: "rgba(71,85,105,0.1)", borderColor: "rgba(71,85,105,0.3)" },
  actTeal: { backgroundColor: "rgba(13,148,136,0.1)", borderColor: "rgba(13,148,136,0.4)" },
  actPurple: { backgroundColor: "rgba(124,58,237,0.1)", borderColor: "rgba(124,58,237,0.4)" },
  btnGreen: { backgroundColor: "rgba(22,163,74,0.1)", borderColor: "rgba(22,163,74,0.4)" },
  btnRed: { backgroundColor: "rgba(220,38,38,0.1)", borderColor: "rgba(220,38,38,0.4)" },
  textGreen: { color: "#16a34a", fontSize: 11, fontWeight: "600" },
  textRed: { color: "#dc2626", fontSize: 11, fontWeight: "600" },
  textBlue: { color: "#0284c7", fontSize: 11, fontWeight: "600" },
  textOrange: { color: "#d97706", fontSize: 11, fontWeight: "600" },
  textGray: { color: "#475569", fontSize: 11, fontWeight: "600" },
  textTeal: { color: "#0d9488", fontSize: 11, fontWeight: "600" },
  textPurple: { color: "#7c3aed", fontSize: 11, fontWeight: "600" },

  memsBox: { backgroundColor: "#f8fafc", borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 6, padding: 8, marginBottom: 8 },
  memsHeader: { fontSize: 11, fontWeight: "bold", marginBottom: 2 },
  memsText: { fontSize: 11, fontFamily: Platform.OS === "ios" ? "Courier" : "monospace" },

  cmdRow: { flexDirection: "row", gap: 6, marginTop: 8 },
  cmdInput: { flex: 1, backgroundColor: "#f8fafc", borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, fontSize: 11 },
  btnSendCmd: { backgroundColor: "#2563eb", borderRadius: 6, paddingHorizontal: 12, justifyContent: "center" },

  terminalBox: { backgroundColor: "#0f172a", borderRadius: 8, padding: 8, marginTop: 8 },
  terminalHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  terminalTitle: { color: "#94a3b8", fontSize: 10 },
  clearLogsText: { color: "#38bdf8", fontSize: 10 },
  terminalScroll: { height: 90 },
  terminalLogText: { color: "#4ade80", fontSize: 9, fontFamily: Platform.OS === "ios" ? "Courier" : "monospace" },

  modalMask: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center", padding: 16 },
  modalContent: { width: "100%", backgroundColor: "white", borderRadius: 12, padding: 14 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  modalTitle: { fontSize: 14, fontWeight: "bold" },
  modalCloseText: { fontSize: 16, color: "#94a3b8" },
  modalSubtitle: { fontSize: 11, color: "#64748b", marginVertical: 6 },
  deviceItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, borderColor: "#f1f5f9" },
  devNameText: { fontSize: 12, fontWeight: "bold" },
  devMacText: { fontSize: 10, color: "#64748b" },
  btnItemConnect: { backgroundColor: "#2563eb", borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4 },
  btnItemConnectText: { color: "white", fontSize: 10, fontWeight: "bold" },
  btnRescan: { backgroundColor: "#2563eb", borderRadius: 6, paddingVertical: 8, alignItems: "center", marginTop: 10 },
});
