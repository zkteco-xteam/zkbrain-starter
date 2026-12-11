import { AppLang, getChartLabel, getDict, getLang, toggleLang } from '../../utils/i18n';

interface MetricSpec {
  id: string;
  key: string;
  color: string;
  fixedMin?: number;
  fixedMax?: number;
}

const METRIC_SPECS: MetricSpec[] = [
  { id: 'raw_eeg', key: 'Raw EEG', color: '#22d3ee', fixedMin: -2048, fixedMax: 2048 },
  { id: 'signal_quality', key: 'Signal Quality', color: '#f97316', fixedMin: 0, fixedMax: 200 },
  { id: 'attention', key: 'Attention', color: '#ef4444', fixedMin: 0, fixedMax: 100 },
  { id: 'meditation', key: 'Meditation', color: '#22c55e', fixedMin: 0, fixedMax: 100 },
  { id: 'delta', key: 'Delta', color: '#3b82f6' },
  { id: 'theta', key: 'Theta', color: '#8b5cf6' },
  { id: 'low_alpha', key: 'Low Alpha', color: '#14b8a6' },
  { id: 'high_alpha', key: 'High Alpha', color: '#06b6d4' },
  { id: 'low_beta', key: 'Low Beta', color: '#eab308' },
  { id: 'high_beta', key: 'High Beta', color: '#f59e0b' },
  { id: 'low_gamma', key: 'Low Gamma', color: '#ec4899' },
  { id: 'middle_gamma', key: 'Middle Gamma', color: '#a855f7' }
];

const initialLang: AppLang = getLang();

Page({
  data: {
    lang: initialLang as AppLang,
    i18n: getDict(initialLang),
    enabledCharts: [] as Array<{
      id: string;
      key: string;
      label: string;
      color: string;
      latest: number;
      count: number;
    }>
  },

  refreshTimer: -1 as any,
  canvasMap: {} as Record<string, { canvas: any; ctx: any; width: number; height: number }>,

  onShow() {
    this.syncSettingsAndLang();
    this.startRefreshLoop();
  },

  onHide() {
    this.stopRefreshLoop();
  },

  onUnload() {
    this.stopRefreshLoop();
  },

  toggleLanguage() {
    const next = toggleLang(this.data.lang);
    this.setData({ lang: next, i18n: getDict(next) });
    wx.setNavigationBarTitle({ title: getDict(next).navChartsTitle });
    this.syncSettingsAndLang();
  },

  loadChartSettings(): Record<string, boolean> {
    const app = getApp<{ globalData: { chartDisplaySettings?: Record<string, boolean> } }>();
    if (app?.globalData?.chartDisplaySettings) {
      return app.globalData.chartDisplaySettings;
    }
    try {
      const saved = wx.getStorageSync('zk_chart_settings');
      if (saved && typeof saved === 'object') return saved;
    } catch (_e) {
      // ignore storage read error
    }
    const allOn: Record<string, boolean> = {};
    METRIC_SPECS.forEach((m) => { allOn[m.key] = true; });
    return allOn;
  },

  getChartHistory(): Record<string, number[]> {
    const app = getApp<{ globalData: { chartHistory?: Record<string, number[]> } }>();
    return app?.globalData?.chartHistory || {};
  },

  syncSettingsAndLang() {
    const lang = getLang();
    const dict = getDict(lang);
    const settings = this.loadChartSettings();
    const history = this.getChartHistory();

    const enabledCharts = METRIC_SPECS
      .filter((m) => settings[m.key] !== false)
      .map((m) => {
        const arr = history[m.key] || [];
        return {
          id: m.id,
          key: m.key,
          label: getChartLabel(lang, m.key),
          color: m.color,
          latest: arr.length > 0 ? arr[arr.length - 1] : 0,
          count: arr.length
        };
      });

    this.canvasMap = {};
    this.setData({ lang, i18n: dict, enabledCharts }, () => {
      wx.setNavigationBarTitle({ title: dict.navChartsTitle });
      this.initCanvases();
    });
  },

  initCanvases() {
    const query = wx.createSelectorQuery();
    this.data.enabledCharts.forEach((item) => {
      query.select(`#chart-${item.id}`).fields({ node: true, size: true });
    });
    query.exec((res: any[]) => {
      if (!Array.isArray(res)) return;
      const dpr = wx.getSystemInfoSync().pixelRatio || 1;
      res.forEach((entry, idx) => {
        const item = this.data.enabledCharts[idx];
        if (!entry || !entry.node || !item) return;
        const canvas = entry.node;
        const ctx = canvas.getContext('2d');
        const width = entry.width || 300;
        const height = entry.height || 110;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        this.canvasMap[item.id] = { canvas, ctx, width, height };
      });
      this.redrawAll();
    });
  },

  startRefreshLoop() {
    this.stopRefreshLoop();
    this.refreshTimer = setInterval(() => {
      this.redrawAll();
    }, 250);
  },

  stopRefreshLoop() {
    if (this.refreshTimer !== -1) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = -1;
    }
  },

  redrawAll() {
    const history = this.getChartHistory();
    const updates: Record<string, any> = {};
    let hasMetaUpdate = false;

    this.data.enabledCharts.forEach((item, idx) => {
      const spec = METRIC_SPECS.find((m) => m.id === item.id);
      if (!spec) return;
      const data = history[item.key] || [];
      const latest = data.length > 0 ? data[data.length - 1] : 0;
      if (latest !== item.latest || data.length !== item.count) {
        updates[`enabledCharts[${idx}].latest`] = latest;
        updates[`enabledCharts[${idx}].count`] = data.length;
        hasMetaUpdate = true;
      }

      const target = this.canvasMap[item.id];
      if (!target) return;
      const { ctx, width: w, height: h } = target;

      ctx.fillStyle = '#090f1d';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(148,163,184,0.16)';
      ctx.lineWidth = 1;
      for (let g = 1; g <= 3; g++) {
        const gy = (h / 4) * g;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      if (data.length < 2) return;

      let minV = spec.fixedMin;
      let maxV = spec.fixedMax;
      if (minV === undefined || maxV === undefined) {
        minV = 0;
        maxV = Math.max(10, ...data);
      }
      const span = Math.max(1, maxV - minV);

      ctx.strokeStyle = spec.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      const step = w / Math.max(1, data.length - 1);
      for (let i = 0; i < data.length; i++) {
        const norm = (data[i] - minV) / span;
        const y = Math.max(6, Math.min(h - 6, h - 6 - norm * (h - 12)));
        if (i === 0) ctx.moveTo(0, y);
        else ctx.lineTo(i * step, y);
      }
      ctx.stroke();
    });

    if (hasMetaUpdate) {
      this.setData(updates);
    }
  }
});
