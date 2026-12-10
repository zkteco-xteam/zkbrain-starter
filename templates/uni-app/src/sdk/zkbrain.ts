/**
 * 三端合一统一客户端门面:
 * - App 端 (#ifdef APP-PLUS): 走 UTS 原生插件 (1:1 Android AAR & iOS XCFramework)
 * - 微信小程序 (#ifdef MP-WEIXIN): 走本仓官方混淆包 src/libs/zkbrain-mp-sdk.js
 * - Web / H5 (#ifdef H5): 走本仓官方混淆包 src/libs/zkbrain-web-sdk.js
 */

export interface BrainMetrics {
  signal: number;
  attentionLevel: number;
  meditationDepth: number;
  batteryCapacity: number;
  heartRateBPM: number;
  delta: number;
  theta: number;
  lowAlpha: number;
  highAlpha: number;
  lowBeta: number;
  highBeta: number;
  lowGamma: number;
  middleGamma: number;
}

export interface ScannedDev {
  name: string;
  address: string;
  rssi: number;
  sn?: string;
  rawSn?: string;
  otaSn?: string;
  model?: string;
  deviceVersion?: string;
}

type Listeners = {
  onState?: (ev: string, data: any) => void;
  onBrain?: (b: BrainMetrics) => void;
  onRawBatch?: (samples: number[]) => void;
  onOta?: (state: string, percent: number, message: string) => void;
};

// #ifdef MP-WEIXIN
// @ts-ignore
import MpSdk from '../libs/zkbrain-mp-sdk.js';
// #endif

// #ifdef H5
// @ts-ignore
import WebSdk from '../libs/zkbrain-web-sdk.js';
// #endif

// #ifdef APP-PLUS
// @ts-ignore
import * as UtsNative from '../uni_modules/zkbrain-sdk/utssdk/app-android/index.uts';
// #endif

class UniZKBrainAdapter {
  private listeners: Listeners = {};

  bindListeners(l: Listeners): void {
    this.listeners = l;
  }

  init(): boolean {
    // #ifdef APP-PLUS
    UtsNative.setCallbacks(
      (ev: string, json: string) => {
        try { this.listeners.onState?.(ev, JSON.parse(json)); } catch { this.listeners.onState?.(ev, json); }
      },
      (json: string) => {
        try { this.listeners.onBrain?.(JSON.parse(json)); } catch {}
      },
      (samples: number[]) => this.listeners.onRawBatch?.(samples),
      (st: string, pct: number, msg: string) => this.listeners.onOta?.(st, pct, msg)
    );
    return UtsNative.initSdk(true);
    // #endif

    // #ifdef MP-WEIXIN
    const mp = MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance();
    mp.init({});
    mp.on('deviceFound', (_dev: any, list: any[]) => this.listeners.onState?.('scannedDevices', list));
    mp.on('connectionStateChange', (st: string, dev?: any) => {
      this.listeners.onState?.('connState', { state: st });
      if (dev) this.listeners.onState?.('connectedDevice', dev);
    });
    mp.on('brainData', (b: BrainMetrics) => this.listeners.onBrain?.(b));
    mp.on('rawWave', (r: number) => this.listeners.onRawBatch?.([r]));
    return true;
    // #endif

    // #ifdef H5
    const web = WebSdk.zkBrainWeb || WebSdk.ZKBrainWebManager.getInstance();
    web.init({});
    web.on('connectionStateChange', (st: string, dev?: any) => {
      this.listeners.onState?.('connState', { state: st });
      if (dev) this.listeners.onState?.('connectedDevice', dev);
    });
    web.on('brainData', (b: BrainMetrics) => this.listeners.onBrain?.(b));
    web.on('rawWave', (r: number) => this.listeners.onRawBatch?.([r]));
    return true;
    // #endif

    // #ifndef APP-PLUS || MP-WEIXIN || H5
    return true;
    // #endif
  }

  startScan(timeoutMs = 10000): void {
    // #ifdef APP-PLUS
    UtsNative.startScan(timeoutMs);
    // #endif
    // #ifdef MP-WEIXIN
    (MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance()).startScan(timeoutMs);
    // #endif
    // #ifdef H5
    (WebSdk.zkBrainWeb || WebSdk.ZKBrainWebManager.getInstance()).requestDeviceAndConnect();
    // #endif
  }

  connect(address: string): void {
    // #ifdef APP-PLUS
    UtsNative.connect(address);
    // #endif
    // #ifdef MP-WEIXIN
    (MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance()).connect(address);
    // #endif
  }

  disconnect(): void {
    // #ifdef APP-PLUS
    UtsNative.disconnect();
    // #endif
    // #ifdef MP-WEIXIN
    (MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance()).disconnect();
    // #endif
    // #ifdef H5
    (WebSdk.zkBrainWeb || WebSdk.ZKBrainWebManager.getInstance()).disconnect();
    // #endif
  }

  writeAscii(cmd: string): void {
    // #ifdef APP-PLUS
    UtsNative.writeAscii(cmd);
    // #endif
    // #ifdef MP-WEIXIN
    (MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance()).sendAsciiCommand(cmd);
    // #endif
    // #ifdef H5
    (WebSdk.zkBrainWeb || WebSdk.ZKBrainWebManager.getInstance()).sendAsciiCommand(cmd);
    // #endif
  }

  runSelfCheck(): string {
    // #ifdef APP-PLUS
    return UtsNative.runSelfCheck();
    // #endif
    // #ifdef MP-WEIXIN
    return JSON.stringify((MpSdk.zkBrain || MpSdk.ZKBrainManager.getInstance()).runSelfCheck());
    // #endif
    // #ifdef H5
    return JSON.stringify((WebSdk.zkBrainWeb || WebSdk.ZKBrainWebManager.getInstance()).runSelfCheck());
    // #endif
    // #ifndef APP-PLUS || MP-WEIXIN || H5
    return '{}';
    // #endif
  }
}

export const zkBrainClient = new UniZKBrainAdapter();
