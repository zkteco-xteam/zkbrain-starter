import { useEffect, useRef, useState } from 'react';
import {
  ZKBrainRnSdk,
  ZKBrainDeviceDto,
  MultiBrainEegDto,
  OtaProgressDto,
  SelfCheckReportDto,
} from '@zkteco/react-native-zkbrain-sdk';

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
  const [sampleRate, setSampleRate] = useState(0);
  const [mems, setMems] = useState({ gx: 0, gy: 0, gz: 0, q0: 1, q1: 0, q2: 0, q3: 0 });
  const [ota, setOta] = useState<OtaProgressDto>({ state: 'IDLE', percent: 0, message: '', speed: 0 });
  const [isLocalRec, setIsLocalRec] = useState(false);
  const [isCloudRec, setIsCloudRec] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [selfCheck, setSelfCheck] = useState<SelfCheckReportDto | null>(null);
  const [stressStatus, setStressStatus] = useState({ running: false, round: 0, total: 5, pass: 0, fail: 0 });
  const [logs, setLogs] = useState<string[]>(['[System] ZKBrain RN 1:1 Native SDK initialized.']);

  const rawCounter = useRef(0);
  const stressAbort = useRef(false);

  const appendLog = (line: string) =>
    setLogs((prev) => [line, ...prev].slice(0, 60));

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
      ZKBrainRnSdk.onBrainData((d) => setBrainData(d)),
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
      await new Promise((res) => setTimeout(res, 6000));
      if (connState === 'READY' || connState === 'CONNECTED') pass++;
      else fail++;
      setStressStatus({ running: true, round: r, total: rounds, pass, fail });
      ZKBrainRnSdk.disconnect();
      await new Promise((res) => setTimeout(res, 2000));
    }
    setStressStatus((s) => ({ ...s, running: false }));
  };

  return {
    connState,
    isScanning,
    devices,
    connectedDevice,
    brainData,
    rawSamples,
    sampleRate,
    mems,
    ota,
    isLocalRec,
    isCloudRec,
    pendingCount,
    selfCheck,
    stressStatus,
    logs,
    appendLog,
    startScan: () => { setDevices([]); ZKBrainRnSdk.startScan(10000, false); },
    stopScan: () => ZKBrainRnSdk.stopScan(),
    connect: (addr: string) => ZKBrainRnSdk.connect(addr),
    disconnect: () => ZKBrainRnSdk.disconnect(),
    writeAscii: (cmd: string) => { appendLog(`[TX >>] ${cmd}`); ZKBrainRnSdk.writeAscii(cmd); },
    toggleLocalRec: async () => {
      if (!isLocalRec) {
        await ZKBrainRnSdk.recordStart('eyes_open');
        setIsLocalRec(true);
        appendLog('[RecordManager] Started local recording');
      } else {
        const res = await ZKBrainRnSdk.recordFinish();
        setIsLocalRec(false);
        appendLog(`[RecordManager] Finished ZIP=${res.zipPath ?? 'N/A'}`);
      }
    },
    toggleCloudRec: async (userId: string) => {
      if (!isCloudRec) {
        const sid = await ZKBrainRnSdk.cloudStart(userId, 'focus');
        setIsCloudRec(true);
        appendLog(`[CloudRecord] Started session=${sid}`);
      } else {
        const res = await ZKBrainRnSdk.cloudFinishAndUpload();
        setIsCloudRec(false);
        appendLog(`[CloudRecord] Upload=${res.uploadSuccess} offline=${res.isOfflineSession}`);
      }
    },
    syncPending: async () => {
      const list = await ZKBrainRnSdk.cloudListPending();
      setPendingCount(list.length);
      const synced = await ZKBrainRnSdk.cloudSyncAllPending();
      appendLog(`[CloudRecord] Pending=${list.length}, Synced=${synced}`);
    },
    startOta: (addr: string, path: string) => ZKBrainRnSdk.startOtaUpgrade(addr, path),
    abortOta: () => ZKBrainRnSdk.abortOta(),
    runSelfCheck: async () => setSelfCheck(await ZKBrainRnSdk.runSelfCheck()),
    exportZip: async () => appendLog(`[Diag] Archive -> ${await ZKBrainRnSdk.exportDiagnosticArchive()}`),
    runStressCycle,
    stopStressCycle: () => { stressAbort.current = true; },
  };
}
