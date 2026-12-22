import { useEffect, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  ZKBrainRnSdk,
  ZKBrainDeviceDto,
  MultiBrainEegDto,
  OtaProgressDto,
  SelfCheckReportDto,
} from '@zkteco/react-native-zkbrain-sdk';

export const CHART_METRICS = [
  'Raw EEG',
  'Signal Quality',
  'Attention',
  'Meditation',
  'Delta',
  'Theta',
  'Low Alpha',
  'High Alpha',
  'Low Beta',
  'High Beta',
  'Low Gamma',
  'Middle Gamma',
] as const;

export type ChartMetricKey = (typeof CHART_METRICS)[number];
export type MetricHistoryMap = Record<Exclude<ChartMetricKey, 'Raw EEG'>, number[]>;

const MAX_HISTORY_POINTS = 60;

const EMPTY_HISTORY: MetricHistoryMap = {
  'Signal Quality': [],
  Attention: [],
  Meditation: [],
  Delta: [],
  Theta: [],
  'Low Alpha': [],
  'High Alpha': [],
  'Low Beta': [],
  'High Beta': [],
  'Low Gamma': [],
  'Middle Gamma': [],
};

const DEFAULT_BRAIN: MultiBrainEegDto = {
  signal: 200,
  attentionLevel: 0,
  meditationDepth: 0,
  batteryCapacity: 0,
  heartRateBPM: 0,
  temperature: 0,
  delta: 0,
  theta: 0,
  lowAlpha: 0,
  highAlpha: 0,
  lowBeta: 0,
  highBeta: 0,
  lowGamma: 0,
  middleGamma: 0,
};

export function useZKBrain() {
  const [connState, setConnState] = useState('DISCONNECTED');
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<ZKBrainDeviceDto[]>([]);
  const [connectedDevice, setConnectedDevice] = useState<ZKBrainDeviceDto | null>(null);
  const [brainData, setBrainData] = useState<MultiBrainEegDto>(DEFAULT_BRAIN);
  const [rawSamples, setRawSamples] = useState<number[]>([]);
  const [enabledChartMetrics, setEnabledChartMetrics] = useState<ChartMetricKey[]>([...CHART_METRICS]);
  const [metricHistory, setMetricHistory] = useState<MetricHistoryMap>(EMPTY_HISTORY);
  const [sampleRate, setSampleRate] = useState(0);
  const [mems, setMems] = useState({ gx: 0, gy: 0, gz: 0, q0: 1, q1: 0, q2: 0, q3: 0 });
  const [ota, setOta] = useState<OtaProgressDto>({ state: 'IDLE', percent: 0, message: '', speed: 0 });
  const [isLocalRec, setIsLocalRec] = useState(false);
  const [selfCheck, setSelfCheck] = useState<SelfCheckReportDto | null>(null);
  const [stressStatus, setStressStatus] = useState({ running: false, round: 0, total: 5, pass: 0, fail: 0 });
  const [logs, setLogs] = useState<string[]>(['[System] ZKBrain RN 1:1 Native SDK initialized.']);

  const rawCounter = useRef(0);
  const stressAbort = useRef(false);
  const connStateRef = useRef(connState);

  useEffect(() => {
    connStateRef.current = connState;
  }, [connState]);

  const appendLog = (line: string) =>
    setLogs((prev) => [line, ...prev].slice(0, 60));

  const ensureBlePermissions = async (): Promise<boolean> => {
    if (Platform.OS !== 'android') return true;
    const apiLevel = typeof Platform.Version === 'number' ? Platform.Version : parseInt(String(Platform.Version), 10) || 0;
    const perms =
      apiLevel >= 31
        ? [
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          ]
        : [PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION];
    const results = await PermissionsAndroid.requestMultiple(perms);
    const allGranted = perms.every((p) => results[p] === PermissionsAndroid.RESULTS.GRANTED);
    if (!allGranted) {
      appendLog('[Permission] Bluetooth/Location permissions denied.');
    }
    return allGranted;
  };

  useEffect(() => {
    const subs = [
      ZKBrainRnSdk.onState((ev) => {
        if (ev.event === 'connState') setConnState(ev.state ?? 'DISCONNECTED');
        if (ev.event === 'scanState') setIsScanning(ev.state === 'SCANNING');
        if (ev.event === 'scannedDevices') setDevices(ev.devices ?? []);
        if (ev.event === 'connectedDevice') setConnectedDevice(ev.device ?? null);
        if (ev.event === 'commandResponse') appendLog(`[RX <<] ${ev.text}`);
        if (ev.event === 'hardwareError') appendLog(`[HW_ERR] ${ev.code}: ${ev.message}`);
      }),
      ZKBrainRnSdk.onBrainData((d) => {
        setBrainData(d);
        setMetricHistory((prev) => ({
          'Signal Quality': [...prev['Signal Quality'], d.signal].slice(-MAX_HISTORY_POINTS),
          Attention: [...prev.Attention, d.attentionLevel].slice(-MAX_HISTORY_POINTS),
          Meditation: [...prev.Meditation, d.meditationDepth].slice(-MAX_HISTORY_POINTS),
          Delta: [...prev.Delta, d.delta].slice(-MAX_HISTORY_POINTS),
          Theta: [...prev.Theta, d.theta].slice(-MAX_HISTORY_POINTS),
          'Low Alpha': [...prev['Low Alpha'], d.lowAlpha].slice(-MAX_HISTORY_POINTS),
          'High Alpha': [...prev['High Alpha'], d.highAlpha].slice(-MAX_HISTORY_POINTS),
          'Low Beta': [...prev['Low Beta'], d.lowBeta].slice(-MAX_HISTORY_POINTS),
          'High Beta': [...prev['High Beta'], d.highBeta].slice(-MAX_HISTORY_POINTS),
          'Low Gamma': [...prev['Low Gamma'], d.lowGamma].slice(-MAX_HISTORY_POINTS),
          'Middle Gamma': [...prev['Middle Gamma'], d.middleGamma].slice(-MAX_HISTORY_POINTS),
        }));
      }),
      ZKBrainRnSdk.onRawBatch((ev) => {
        const batch = ev.samples ?? [];
        rawCounter.current += batch.length;
        setRawSamples((prev) => [...prev, ...batch].slice(-128));
      }),
      ZKBrainRnSdk.onMems((m) => {
        if (m.type === 'gravity') setMems((p) => ({ ...p, gx: m.x, gy: m.y, gz: m.z }));
        if (m.type === 'quaternion') setMems((p) => ({ ...p, q0: m.q0, q1: m.q1, q2: m.q2, q3: m.q3 }));
      }),
      ZKBrainRnSdk.onOta((p) => setOta(p)),
    ];

    const rateTimer = setInterval(() => {
      setSampleRate(rawCounter.current);
      rawCounter.current = 0;
    }, 1000);

    ZKBrainRnSdk.init(true)
      .then((ok) => appendLog(`[Native] ZKBrainManager.init() -> ${ok}`))
      .catch((e) => appendLog(`[Bridge] Native unavailable: ${String(e)}`));

    return () => {
      clearInterval(rateTimer);
      subs.forEach((s) => s?.remove());
    };
  }, []);

  const runStressCycle = async (addr: string, rounds = 5) => {
    if (!addr) return;
    stressAbort.current = false;
    let pass = 0;
    let fail = 0;
    setStressStatus({ running: true, round: 0, total: rounds, pass: 0, fail: 0 });
    for (let r = 1; r <= rounds && !stressAbort.current; r++) {
      appendLog(`[Stress] Round ${r}/${rounds} connecting ${addr}...`);
      ZKBrainRnSdk.connect(addr);
      await new Promise<void>((res) => setTimeout(() => res(), 6000));
      if (connStateRef.current === 'READY' || connStateRef.current === 'CONNECTED') pass++;
      else fail++;
      setStressStatus({ running: true, round: r, total: rounds, pass, fail });
      ZKBrainRnSdk.disconnect();
      await new Promise<void>((res) => setTimeout(() => res(), 2000));
    }
    setStressStatus((s) => ({ ...s, running: false }));
  };

  const toggleChartMetric = (metric: ChartMetricKey) => {
    setEnabledChartMetrics((prev) =>
      prev.includes(metric) ? prev.filter((m) => m !== metric) : [...prev, metric],
    );
  };

  return {
    connState,
    isScanning,
    devices,
    connectedDevice,
    brainData,
    rawSamples,
    enabledChartMetrics,
    metricHistory,
    toggleChartMetric,
    sampleRate,
    mems,
    ota,
    isLocalRec,
    selfCheck,
    stressStatus,
    logs,
    appendLog,
    startScan: async () => {
      const ok = await ensureBlePermissions();
      if (!ok) return;
      setDevices([]);
      ZKBrainRnSdk.startScan(10000, false);
    },
    stopScan: () => ZKBrainRnSdk.stopScan(),
    connect: (addr: string) => ZKBrainRnSdk.connect(addr),
    disconnect: () => ZKBrainRnSdk.disconnect(),
    writeAscii: (cmd: string) => { appendLog(`[TX >>] ${cmd}`); ZKBrainRnSdk.writeAscii(cmd); },
    toggleLocalRec: async () => {
      try {
        if (!isLocalRec) {
          await ZKBrainRnSdk.recordStart('eyes_open');
          setIsLocalRec(true);
          appendLog('[RecordManager] Started local recording');
        } else {
          const res = await ZKBrainRnSdk.recordFinish();
          setIsLocalRec(false);
          appendLog(`[RecordManager] Finished ZIP=${res.zipPath ?? 'N/A'}`);
        }
      } catch (e) {
        setIsLocalRec(false);
        appendLog(`[RecordManager] Error: ${String(e)}`);
      }
    },
    startOta: (addr: string, path: string) => ZKBrainRnSdk.startOtaUpgrade(addr, path),
    abortOta: () => ZKBrainRnSdk.abortOta(),
    runSelfCheck: async () => setSelfCheck(await ZKBrainRnSdk.runSelfCheck()),
    exportZip: async () => appendLog(`[Diag] Archive -> ${await ZKBrainRnSdk.exportDiagnosticArchive()}`),
    runStressCycle,
    stopStressCycle: () => { stressAbort.current = true; },
  };
}
