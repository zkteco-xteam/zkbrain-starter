// app.ts
import { AppLang, getLang } from './utils/i18n';

App({
  globalData: {
    connectedDevice: null,
    sdkVersion: '1.0.1',
    lang: 'zh' as AppLang
  },
  onLaunch() {
    this.globalData.lang = getLang();
    console.log('[System] ZKBrain WeChat MiniProgram console launched successfully.');
  }
});
