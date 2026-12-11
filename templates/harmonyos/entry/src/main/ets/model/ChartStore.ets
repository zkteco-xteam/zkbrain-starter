export class ChartMetricConfig {
  key: string = '';
  zhLabel: string = '';
  enLabel: string = '';
  color: string = '#22D3EE';
  maxPoints: number = 60;
  hasFixedRange: boolean = false;
  fixedMin: number = 0;
  fixedMax: number = 100;

  constructor(
    key: string,
    zhLabel: string,
    enLabel: string,
    color: string,
    maxPoints: number,
    hasFixedRange: boolean = false,
    fixedMin: number = 0,
    fixedMax: number = 100
  ) {
    this.key = key;
    this.zhLabel = zhLabel;
    this.enLabel = enLabel;
    this.color = color;
    this.maxPoints = maxPoints;
    this.hasFixedRange = hasFixedRange;
    this.fixedMin = fixedMin;
    this.fixedMax = fixedMax;
  }
}

export const CHART_DATA_REV_KEY: string = 'chartDataRevision';
AppStorage.setOrCreate<number>(CHART_DATA_REV_KEY, 0);

export class ChartStore {
  static shared: ChartStore = new ChartStore();

  readonly configs: ChartMetricConfig[] = [
    new ChartMetricConfig('Raw EEG', '原始脑电', 'Raw EEG', '#22D3EE', 256, true, -2048, 2048),
    new ChartMetricConfig('Signal Quality', '信号质量', 'Signal Quality', '#F97316', 60, true, 0, 200),
    new ChartMetricConfig('Attention', '专注度', 'Attention', '#EF4444', 60, true, 0, 100),
    new ChartMetricConfig('Meditation', '放松度', 'Meditation', '#22C55E', 60, true, 0, 100),
    new ChartMetricConfig('Delta', 'Delta 波', 'Delta', '#3B82F6', 60, false),
    new ChartMetricConfig('Theta', 'Theta 波', 'Theta', '#8B5CF6', 60, false),
    new ChartMetricConfig('Low Alpha', '低 Alpha', 'Low Alpha', '#14B8A6', 60, false),
    new ChartMetricConfig('High Alpha', '高 Alpha', 'High Alpha', '#06B6D4', 60, false),
    new ChartMetricConfig('Low Beta', '低 Beta', 'Low Beta', '#EAB308', 60, false),
    new ChartMetricConfig('High Beta', '高 Beta', 'High Beta', '#F59E0B', 60, false),
    new ChartMetricConfig('Low Gamma', '低 Gamma', 'Low Gamma', '#EC4899', 60, false),
    new ChartMetricConfig('Middle Gamma', '中 Gamma', 'Middle Gamma', '#A855F7', 60, false)
  ];

  private enabledMap: Map<string, boolean> = new Map<string, boolean>();
  private historyMap: Map<string, number[]> = new Map<string, number[]>();

  private constructor() {
    for (let i = 0; i < this.configs.length; i++) {
      const cfg = this.configs[i];
      this.enabledMap.set(cfg.key, true);
      this.historyMap.set(cfg.key, []);
    }
  }

  isEnabled(key: string): boolean {
    const val = this.enabledMap.get(key);
    return val === undefined ? true : val;
  }

  setEnabled(key: string, enabled: boolean): void {
    this.enabledMap.set(key, enabled);
    this.bumpRevision();
  }

  toggle(key: string): boolean {
    const next = !this.isEnabled(key);
    this.enabledMap.set(key, next);
    this.bumpRevision();
    return next;
  }

  getEnabledConfigs(): ChartMetricConfig[] {
    const res: ChartMetricConfig[] = [];
    for (let i = 0; i < this.configs.length; i++) {
      if (this.isEnabled(this.configs[i].key)) {
        res.push(this.configs[i]);
      }
    }
    return res;
  }

  pushSample(key: string, value: number, bump: boolean = true): void {
    const arr = this.historyMap.get(key);
    if (!arr) return;
    let maxPts = 60;
    for (let i = 0; i < this.configs.length; i++) {
      if (this.configs[i].key === key) {
        maxPts = this.configs[i].maxPoints;
        break;
      }
    }
    arr.push(value);
    if (arr.length > maxPts) {
      arr.shift();
    }
    if (bump) {
      this.bumpRevision();
    }
  }

  pushRawBatch(batch: number[]): void {
    const arr = this.historyMap.get('Raw EEG');
    if (!arr || batch.length === 0) return;
    for (let i = 0; i < batch.length; i++) {
      arr.push(batch[i]);
    }
    if (arr.length > 256) {
      arr.splice(0, arr.length - 256);
    }
    this.bumpRevision();
  }

  getSamples(key: string): number[] {
    return this.historyMap.get(key) || [];
  }

  getLatest(key: string): number {
    const arr = this.historyMap.get(key);
    if (!arr || arr.length === 0) return 0;
    return arr[arr.length - 1];
  }

  bumpRevision(): void {
    const cur = AppStorage.get<number>(CHART_DATA_REV_KEY) || 0;
    AppStorage.setOrCreate<number>(CHART_DATA_REV_KEY, cur + 1);
  }
}
