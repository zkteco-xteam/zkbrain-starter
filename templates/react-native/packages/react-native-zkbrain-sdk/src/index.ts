import { NativeEventEmitter, NativeModules, EmitterSubscription } from 'react-native';

export interface ZKBrainDeviceDto {
  name: string;
  rssi: number;
  address: string;
  sn: string;
  rawSn?: string;
  otaSn?: string;
  targetOtaSn?: string;
  deviceVersion?: string;
  model: string;
  category: string;
  transportType?: string;
  manufacturer: string;
  isNeuroSky?: boolean;
  hasAudio?: boolean;
}

export interface MultiBrainEegDto {
  signal: number;
  attentionLevel: number;
  meditationDepth: number;
  batteryCapacity: number;
  heartRateBPM: number;
  temperature: number;
  delta: number;
  theta: number;
  lowAlpha: number;
  highAlpha: number;
  lowBeta: number;
  highBeta: number;
  lowGamma: number;
  middleGamma: number;
}

export interface OtaProgressDto {
  state: string;
  percent: number;
  message: string;
  speed: number;
  error?: string | null;
}

export interface SelfCheckReportDto {
  sdkVersion?: string;
  platform?: string;
  allPassed?: boolean;
  checks?: Array<{ name: string; passed: boolean; detail: string }>;
}

const nativeMod = NativeModules.ZKBrainRn;
const emitter = nativeMod ? new NativeEventEmitter(nativeMod) : null;

export class ZKBrainRnSdk {
  static async init(enableDebugLog = true): Promise<boolean> {
    if (!nativeMod?.init) return false;
    return nativeMod.init(enableDebugLog);
  }

  static startScan(timeoutMs = 10000, continuous = false): void {
    nativeMod?.startScan(timeoutMs, continuous);
  }

  static stopScan(): void {
    nativeMod?.stopScan();
  }

  static connect(address: string): void {
    nativeMod?.connect(address);
  }

  static disconnect(address?: string): void {
    nativeMod?.disconnect(address ?? null);
  }

  static sendConfigCommand(config: Record<string, string | number>): void {
    nativeMod?.sendConfigCommand(config);
  }

  static writeAscii(command: string, address?: string): void {
    nativeMod?.writeAscii(address ?? null, command);
  }

  static startScanDfu(timeoutMs = 15000, targetSn?: string): void {
    nativeMod?.startScanDfu(timeoutMs, targetSn ?? null);
  }

  static startOtaUpgrade(address: string, filePath: string, targetSn?: string): void {
    nativeMod?.startOtaUpgrade(address, filePath, targetSn ?? null);
  }

  static abortOta(): void {
    nativeMod?.abortOta();
  }

  static async runSelfCheck(): Promise<SelfCheckReportDto> {
    if (!nativeMod?.runSelfCheck) return { allPassed: false, checks: [] };
    return nativeMod.runSelfCheck();
  }

  static async exportDiagnosticArchive(outputPath?: string): Promise<string | null> {
    if (!nativeMod?.exportDiagnosticArchive) return null;
    return nativeMod.exportDiagnosticArchive(outputPath ?? null);
  }

  static async recordStart(condition = 'eyes_open'): Promise<void> {
    return nativeMod?.recordStart(condition);
  }

  static recordMarkTask(name = 'task', code = 61): void {
    nativeMod?.recordMarkTask(name, code);
  }

  static async recordFinish(): Promise<Record<string, any>> {
    return nativeMod?.recordFinish() ?? {};
  }

  static async cloudStart(userId: string, scene = 'focus'): Promise<string> {
    return nativeMod?.cloudStart(userId, scene) ?? '';
  }

  static async cloudFinishAndUpload(): Promise<Record<string, any>> {
    return nativeMod?.cloudFinishAndUpload() ?? {};
  }

  static async cloudListPending(): Promise<Array<Record<string, any>>> {
    return nativeMod?.cloudListPending() ?? [];
  }

  static async cloudSyncAllPending(): Promise<number> {
    return nativeMod?.cloudSyncAllPending() ?? 0;
  }

  static onState(cb: (ev: Record<string, any>) => void): EmitterSubscription | undefined {
    return emitter?.addListener('zkbrainState', cb);
  }

  static onBrainData(cb: (data: MultiBrainEegDto) => void): EmitterSubscription | undefined {
    return emitter?.addListener('zkbrainBrain', cb);
  }

  static onRawBatch(cb: (ev: { samples: number[] }) => void): EmitterSubscription | undefined {
    return emitter?.addListener('zkbrainRawBatch', cb);
  }

  static onMems(cb: (ev: Record<string, any>) => void): EmitterSubscription | undefined {
    return emitter?.addListener('zkbrainMems', cb);
  }

  static onOta(cb: (ev: OtaProgressDto) => void): EmitterSubscription | undefined {
    return emitter?.addListener('zkbrainOta', cb);
  }
}
