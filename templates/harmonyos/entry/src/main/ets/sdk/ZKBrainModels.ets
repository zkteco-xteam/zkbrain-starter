// 1:1 shared1 Strong-Typed ArkTS SDK Data Models

export class BrainWavesModel {
  delta: number = 0;
  theta: number = 0;
  lowAlpha: number = 0;
  highAlpha: number = 0;
  lowBeta: number = 0;
  highBeta: number = 0;
  lowGamma: number = 0;
  middleGamma: number = 0;
}

export class MultiBrainEegModel {
  signal: number = 200;
  attentionLevel: number = 0;
  meditationDepth: number = 0;
  batteryCapacity: number = 0;
  heartRateBPM: number = 0;
  temperature: number = 0;
  waves: BrainWavesModel = new BrainWavesModel();
}

export class ZKBrainDeviceModel {
  name: string = '';
  address: string = '';
  rssi: number = -100;
  sn: string = '';
  model: string = '';
  category: string = 'ZK_BRAIN_EEG';
  isNeuroSky: boolean = false;
}

export class MemsPoseModel {
  gx: number = 0;
  gy: number = 0;
  gz: number = 0;
  q0: number = 1;
  q1: number = 0;
  q2: number = 0;
  q3: number = 0;
}

export class OtaProgressModel {
  state: string = 'IDLE';
  percent: number = 0;
  message: string = '';
}

export class DiagnosticCheckModel {
  name: string = '';
  passed: boolean = true;
  detail: string = '';
}

export class SelfCheckReportModel {
  sdkVersion: string = '1.2.0';
  platform: string = 'HarmonyOS';
  allPassed: boolean = true;
  checks: DiagnosticCheckModel[] = [];
}

export class PendingCloudSessionModel {
  sessionId: string = '';
  userId: string = '';
  sn: string = '';
  scene: string = 'focus';
  fileSizeBytes: number = 0;
  retryCount: number = 0;
  createdAt: number = 0;
}
