// app.ts
import { AppLang, getLang } from './utils/i18n';

const DEFAULT_CHART_SETTINGS: Record<string, boolean> = {
  'Raw EEG': true,
  'Signal Quality': true,
  'Attention': true,
  'Meditation': true,
  'Delta': true,
  'Theta': true,
  'Low Alpha': true,
  'High Alpha': true,
  'Low Beta': true,
  'High Beta': true,
  'Low Gamma': true,
  'Middle Gamma': true
};

function loadChartSettings(): Record<string, boolean> {
  try {
    const saved = wx.getStorageSync('zk_chart_settings');
    if (saved && typeof saved === 'object') {
      return { ...DEFAULT_CHART_SETTINGS, ...saved };
    }
  } catch (_e) {
    // ignore storage read error
  }
  return { ...DEFAULT_CHART_SETTINGS };
}

App({
  globalData: {
    connectedDevice: null,
    sdkVersion: '1.0.1',
    lang: 'en' as AppLang,
    chartDisplaySettings: { ...DEFAULT_CHART_SETTINGS } as Record<string, boolean>,
    chartHistory: {
      'Raw EEG': [] as number[],
      'Signal Quality': [] as number[],
      'Attention': [] as number[],
      'Meditation': [] as number[],
      'Delta': [] as number[],
      'Theta': [] as number[],
      'Low Alpha': [] as number[],
      'High Alpha': [] as number[],
      'Low Beta': [] as number[],
      'High Beta': [] as number[],
      'Low Gamma': [] as number[],
      'Middle Gamma': [] as number[]
    } as Record<string, number[]>
  },
  onLaunch() {
    this.globalData.lang = getLang();
    this.globalData.chartDisplaySettings = loadChartSettings();
    console.log('[System] ZKBrain WeChat MiniProgram console launched successfully.');
  }
});
