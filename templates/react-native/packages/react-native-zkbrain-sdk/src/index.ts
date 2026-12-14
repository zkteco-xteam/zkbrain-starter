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

  static cloudConfigClient(
    baseUrl = 'https://brainscape.zktecoiot.com',
    clientKey: string,
    clientSecret: string,
  ): void {
    nativeMod?.cloudConfigClient(baseUrl, clientKey, clientSecret);
  }

  static cloudConfigClientWithToken(
    baseUrl = 'https://brainscape.zktecoiot.com',
    token: string,
    signatureSecret: string,
    expiresInSeconds = 7200,
  ): void {
    nativeMod?.cloudConfigClientWithToken(baseUrl, token, signatureSecret, expiresInSeconds);
  }

  static cloudSetExternalToken(
    token: string,
    signatureSecret: string,
    expiresInSeconds = 7200,
    baseUrl = 'https://brainscape.zktecoiot.com',
  ): void {
    nativeMod?.cloudSetExternalToken(token, signatureSecret, expiresInSeconds, baseUrl);
  }

  static async cloudHasBaseline(userId: string): Promise<boolean> {
    return (await nativeMod?.cloudHasBaseline(userId)) ?? false;
  }

  static async cloudStartBaseline(userId: string, sn?: string): Promise<string> {
    return (await nativeMod?.cloudStartBaseline(userId, sn ?? null)) ?? '';
  }

  static async cloudFinishBaselineAndUpload(pollUntilEnabled = false): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFinishBaselineAndUpload(pollUntilEnabled)) ?? {};
  }

  static async cloudFetchUserBaselines(
    userId: string,
    limit = 100,
    offset = 0,
  ): Promise<Array<Record<string, any>>> {
    return (await nativeMod?.cloudFetchUserBaselines(userId, limit, offset)) ?? [];
  }

  static async cloudStart(
    userId: string,
    scene = 'focus',
    taskType = 'freestyle',
    sn?: string,
    sampleRate = 256,
  ): Promise<string> {
    return (await nativeMod?.cloudStart(userId, scene, taskType, sn ?? null, sampleRate)) ?? '';
  }

  static async cloudFinishAndUpload(
    language = 'cn',
    pollResult = false,
  ): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFinishAndUpload(language, pollResult)) ?? {};
  }

  static async cloudCancel(): Promise<void> {
    await nativeMod?.cloudCancel();
  }

  static cloudMarkEvent(eventName: string, eventCode: number): void {
    nativeMod?.cloudMarkEvent(eventName, eventCode);
  }

  static async cloudStartAnalysis(
    sessionId: string,
    language = 'cn',
  ): Promise<Record<string, any>> {
    return (await nativeMod?.cloudStartAnalysis(sessionId, language)) ?? {};
  }

  static async cloudFetchSessionHistory(
    page = 1,
    pageSize = 20,
  ): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFetchSessionHistory(page, pageSize)) ?? {};
  }

  static async cloudFetchUserSessionHistory(
    userId: string,
    limit = 100,
    offset = 0,
  ): Promise<Array<Record<string, any>>> {
    return (await nativeMod?.cloudFetchUserSessionHistory(userId, limit, offset)) ?? [];
  }

  static async cloudFetchSessionDetail(sessionId: string): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFetchSessionDetail(sessionId)) ?? {};
  }

  static async cloudFetchReportPresign(sessionId: string): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFetchReportPresign(sessionId)) ?? {};
  }

  static async cloudPollReportPresign(sessionId: string): Promise<Record<string, any>> {
    return (await nativeMod?.cloudPollReportPresign(sessionId)) ?? {};
  }

  static async cloudListPending(): Promise<Array<Record<string, any>>> {
    return (await nativeMod?.cloudListPending()) ?? [];
  }

  static async cloudSyncAllPending(): Promise<number> {
    return (await nativeMod?.cloudSyncAllPending()) ?? 0;
  }

  static async cloudRetryPending(sessionId: string): Promise<Record<string, any>> {
    return (await nativeMod?.cloudRetryPending(sessionId)) ?? {};
  }

  static async cloudDeletePending(sessionId: string): Promise<void> {
    await nativeMod?.cloudDeletePending(sessionId);
  }

  static async cloudListPendingBaselines(): Promise<Array<Record<string, any>>> {
    return (await nativeMod?.cloudListPendingBaselines()) ?? [];
  }

  static async cloudSyncAllPendingBaselines(): Promise<number> {
    return (await nativeMod?.cloudSyncAllPendingBaselines()) ?? 0;
  }

  static async cloudRegisterDevice(
    sn: string,
    name?: string,
    userId = '',
  ): Promise<Record<string, any>> {
    return (await nativeMod?.cloudRegisterDevice(sn, name ?? null, userId)) ?? {};
  }

  static async cloudFetchDeviceBySn(sn: string): Promise<Record<string, any>> {
    return (await nativeMod?.cloudFetchDeviceBySn(sn)) ?? {};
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
