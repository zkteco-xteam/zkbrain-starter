import { abilityAccessCtrl, common } from '@kit.AbilityKit';
import { picker } from '@kit.CoreFileKit';
import { router } from '@kit.ArkUI';
import {
  MemsPoseModel,
  MultiBrainEegModel,
  OtaProgressModel,
  ZKBrainBleManager,
  ZKBrainDeviceModel,
  ZKBrainManager
} from '@zkteco/zkbrain-sdk';
import { SpectrumTableCard } from '../components/SpectrumTableCard';
import { BleScanModal, DfuUpgradeModal } from '../components/ConsoleModals';
import { ChartStore } from '../model/ChartStore';
import { t, toggleAppLang } from '../utils/I18n';

class ChartToggleItem {
  key: string = '';
  zhLabel: string = '';
  enLabel: string = '';
  checked: boolean = false;

  constructor(key: string, zhLabel: string, enLabel: string, checked: boolean) {
    this.key = key;
    this.zhLabel = zhLabel;
    this.enLabel = enLabel;
    this.checked = checked;
  }
}

@Entry
@Component
struct Index {
  @StorageLink('appLang') lang: string = 'en';
  @State connState: string = 'DISCONNECTED';
  @State connectedDev: ZKBrainDeviceModel | null = null;
  @State scannedDevices: ZKBrainDeviceModel[] = [];
  @State isScanning: boolean = false;
  @State brain: MultiBrainEegModel = new MultiBrainEegModel();
  @State attention: number = 0;
  @State meditation: number = 0;
  @State signalQuality: number = 200;
  @State batteryLevel: number = 0;
  @State deltaVal: number = 0;
  @State thetaVal: number = 0;
  @State lowAlphaVal: number = 0;
  @State highAlphaVal: number = 0;
  @State lowBetaVal: number = 0;
  @State highBetaVal: number = 0;
  @State lowGammaVal: number = 0;
  @State middleGammaVal: number = 0;
  @State mems: MemsPoseModel = new MemsPoseModel();
  @State rawEeg: number = 0;
  @State rawSamples: number[] = [];
  @State isFp1Checked: boolean = true;
  @State chartToggles: ChartToggleItem[] = [
    new ChartToggleItem('Raw EEG', '原始脑电', 'Raw EEG', true),
    new ChartToggleItem('Signal Quality', '信号质量', 'Signal Quality', true),
    new ChartToggleItem('Attention', '专注度', 'Attention', true),
    new ChartToggleItem('Meditation', '放松度', 'Meditation', true),
    new ChartToggleItem('Delta', 'Delta 波', 'Delta', true),
    new ChartToggleItem('Theta', 'Theta 波', 'Theta', true),
    new ChartToggleItem('Low Alpha', '低 Alpha', 'Low Alpha', true),
    new ChartToggleItem('High Alpha', '高 Alpha', 'High Alpha', true),
    new ChartToggleItem('Low Beta', '低 Beta', 'Low Beta', true),
    new ChartToggleItem('High Beta', '高 Beta', 'High Beta', true),
    new ChartToggleItem('Low Gamma', '低 Gamma', 'Low Gamma', true),
    new ChartToggleItem('Middle Gamma', '中 Gamma', 'Middle Gamma', true)
  ];
  @State customCmdInput: string = 'mems_on:1';
  @State commandLogs: string = '[System] ZKBrain HarmonyOS Console ready.';
  @State showScanModal: boolean = false;
  @State showDfuModal: boolean = false;
  @State dfuDevices: ZKBrainDeviceModel[] = [];
  @State selectedDfuMac: string = '';
  @State selectedDfuName: string = '';
  @State fwPath: string = '/data/storage/el2/base/firmware.zip';
  @State otaState: string = 'IDLE';
  @State otaPercent: number = 0;
  @State otaSpeedKb: number = 0;
  @State otaMessage: string = '';
  @State isOtaBusy: boolean = false;

  private canvasSettings: RenderingContextSettings = new RenderingContextSettings(true);
  private canvasCtx: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.canvasSettings);
  private scanUiTimer: number = -1;

  aboutToAppear(): void {
    const mgr = ZKBrainManager.shared;
    mgr.onStateChanged = (st: string, list: ZKBrainDeviceModel[], dev: ZKBrainDeviceModel | null) => {
      this.connState = st;
      this.connectedDev = dev;
      this.scannedDevices = list.slice();
    };
    mgr.onBrainData = (d: MultiBrainEegModel) => {
      this.brain = d;
      this.attention = d.attentionLevel;
      this.meditation = d.meditationDepth;
      this.signalQuality = d.signal;
      this.batteryLevel = d.batteryCapacity;
      this.deltaVal = d.waves.delta;
      this.thetaVal = d.waves.theta;
      this.lowAlphaVal = d.waves.lowAlpha;
      this.highAlphaVal = d.waves.highAlpha;
      this.lowBetaVal = d.waves.lowBeta;
      this.highBetaVal = d.waves.highBeta;
      this.lowGammaVal = d.waves.lowGamma;
      this.middleGammaVal = d.waves.middleGamma;
      ChartStore.shared.pushSample('Signal Quality', d.signal, false);
      ChartStore.shared.pushSample('Attention', d.attentionLevel, false);
      ChartStore.shared.pushSample('Meditation', d.meditationDepth, false);
      ChartStore.shared.pushSample('Delta', d.waves.delta, false);
      ChartStore.shared.pushSample('Theta', d.waves.theta, false);
      ChartStore.shared.pushSample('Low Alpha', d.waves.lowAlpha, false);
      ChartStore.shared.pushSample('High Alpha', d.waves.highAlpha, false);
      ChartStore.shared.pushSample('Low Beta', d.waves.lowBeta, false);
      ChartStore.shared.pushSample('High Beta', d.waves.highBeta, false);
      ChartStore.shared.pushSample('Low Gamma', d.waves.lowGamma, false);
      ChartStore.shared.pushSample('Middle Gamma', d.waves.middleGamma, true);
    };
    mgr.onMemsPose = (p: MemsPoseModel) => {
      this.mems = p;
    };
    mgr.onRawBatch = (batch: number[]) => {
      if (batch.length > 0) {
        this.rawEeg = batch[batch.length - 1];
      }
      ChartStore.shared.pushRawBatch(batch);
      const merged = this.rawSamples.concat(batch);
      this.rawSamples = merged.length > 160 ? merged.slice(merged.length - 160) : merged;
      this.drawWaveform();
    };
    mgr.onLog = (m: string) => this.appendLog(m);
    mgr.otaManager.onDfuDevices = (list: ZKBrainDeviceModel[]) => {
      this.dfuDevices = list.slice();
    };
    mgr.init();
    this.requestPermissions();
  }

  private async pickFirmwareFile(): Promise<void> {
    try {
      const ctx = getContext(this) as common.UIAbilityContext;
      const docPicker = new picker.DocumentViewPicker(ctx);
      const opts = new picker.DocumentSelectOptions();
      opts.maxSelectNumber = 1;
      opts.fileSuffixFilters = ['.zip', '.bin'];
      const uris = await docPicker.select(opts);
      if (uris && uris.length > 0) {
        this.fwPath = uris[0];
        this.appendLog(`[DFU] Selected firmware: ${this.fwPath}`);
      }
    } catch (e) {
      this.appendLog(`[DFU] File picker failed: ${JSON.stringify(e)}`);
    }
  }

  private getSandboxCacheDir(): string {
    try {
      const ctx = getContext(this) as common.UIAbilityContext;
      return ctx.cacheDir;
    } catch {
      return '/data/storage/el2/base/cache';
    }
  }

  private async requestPermissions(): Promise<void> {
    try {
      const ctx = getContext(this) as common.UIAbilityContext;
      const atMgr = abilityAccessCtrl.createAtManager();
      await atMgr.requestPermissionsFromUser(ctx, ['ohos.permission.ACCESS_BLUETOOTH']);
    } catch {}
  }

  private isConnected(): boolean {
    return this.connState === 'CONNECTED' || this.connState === 'READY';
  }

  private connectionStatusText(): string {
    if (this.connState === 'READY' || this.connState === 'CONNECTED') {
      return t(this.lang, '已连接', 'Connected');
    }
    if (this.connState === 'CONNECTING') {
      return t(this.lang, '连接中...', 'Connecting...');
    }
    return t(this.lang, '未连接', 'Disconnected');
  }

  private isChartEnabled(key: string): boolean {
    for (let i = 0; i < this.chartToggles.length; i++) {
      if (this.chartToggles[i].key === key) return this.chartToggles[i].checked;
    }
    return false;
  }

  private toggleChartItem(key: string): void {
    const next: ChartToggleItem[] = [];
    for (let i = 0; i < this.chartToggles.length; i++) {
      const item = this.chartToggles[i];
      const nextChecked = item.key === key ? !item.checked : item.checked;
      if (item.key === key) {
        ChartStore.shared.setEnabled(key, nextChecked);
      }
      next.push(new ChartToggleItem(item.key, item.zhLabel, item.enLabel, nextChecked));
    }
    this.chartToggles = next;
  }

  private appendLog(msg: string): void {
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const lines = `[${ts}] ${msg}\n${this.commandLogs}`.split('\n');
    this.commandLogs = lines.slice(0, 40).join('\n');
  }

  private sendAsciiCmd(cmd: string): void {
    this.appendLog(`[TX >>] ${cmd}`);
    ZKBrainManager.shared.sendAscii(cmd);
  }

  private sendXmwCmd(label: string, cmdCode: number): void {
    this.appendLog(`[TX XMW 20B] ${label}`);
    ZKBrainManager.shared.sendBytes(ZKBrainBleManager.buildXmwCommand(cmdCode));
  }

  private clearScanUiTimer(): void {
    if (this.scanUiTimer >= 0) {
      clearTimeout(this.scanUiTimer);
      this.scanUiTimer = -1;
    }
  }

  private async startBleScan(): Promise<void> {
    this.clearScanUiTimer();
    await this.requestPermissions();
    this.isScanning = true;
    ZKBrainManager.shared.startScan(10000);
    this.scanUiTimer = setTimeout(() => {
      this.isScanning = false;
      this.scanUiTimer = -1;
    }, 10000);
  }

  private drawWaveform(): void {
    const w = 320;
    const h = 110;
    this.canvasCtx.fillStyle = '#090F1D';
    this.canvasCtx.fillRect(0, 0, w, h);
    if (this.rawSamples.length < 2) return;
    this.canvasCtx.strokeStyle = '#22D3EE';
    this.canvasCtx.lineWidth = 1.6;
    this.canvasCtx.beginPath();
    const step = w / (this.rawSamples.length - 1);
    const mid = h / 2;
    for (let i = 0; i < this.rawSamples.length; i++) {
      const y = Math.max(4, Math.min(h - 4, mid - (this.rawSamples[i] / 2048) * (h * 0.42)));
      if (i === 0) this.canvasCtx.moveTo(0, y);
      else this.canvasCtx.lineTo(i * step, y);
    }
    this.canvasCtx.stroke();
  }

  @Builder
  private chipBadge(label: string, bg: string, fg: string, border: string) {
    Text(label)
      .fontSize(10)
      .fontWeight(FontWeight.Medium)
      .fontColor(fg)
      .backgroundColor(bg)
      .border({ width: 1, color: border })
      .borderRadius(4)
      .padding({ left: 8, right: 8, top: 4, bottom: 4 })
      .margin({ right: 6, bottom: 6 })
  }

  @Builder
  private actionChipButton(label: string, bg: string, fg: string, border: string, onTap: () => void) {
    Text(label)
      .fontSize(11)
      .fontWeight(FontWeight.Medium)
      .fontColor(fg)
      .backgroundColor(bg)
      .border({ width: 1, color: border })
      .borderRadius(6)
      .padding({ left: 10, right: 10, top: 7, bottom: 7 })
      .margin({ right: 6, bottom: 6 })
      .onClick(() => onTap())
  }

  build() {
    Stack() {
      Column() {
        // App Navigation Bar (1:1 MiniProgram #0f172a window bar)
        Row({ space: 8 }) {
          Text(t(this.lang, 'ZKBrain 脑机控制台', 'ZKBrain BCI Console'))
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor('#FFFFFF')
          Blank()
          Text('HarmonyOS')
            .fontSize(11)
            .fontColor('#94A3B8')
          Text(this.lang === 'zh' ? 'EN' : '中文')
            .fontSize(11)
            .fontWeight(FontWeight.Bold)
            .fontColor('#E2E8F0')
            .backgroundColor('#1E293B')
            .border({ width: 1, color: '#475569' })
            .borderRadius(14)
            .padding({ left: 10, right: 10, top: 4, bottom: 4 })
            .onClick(() => {
              this.lang = toggleAppLang(this.lang);
            })
        }
        .width('100%')
        .height(48)
        .padding({ left: 16, right: 16 })
        .backgroundColor('#0F172A')

        Scroll() {
          Column({ space: 12 }) {
            // Section 1: Header Actions
            Row() {
              Text(t(this.lang, '设备管理', 'Device Management'))
                .fontSize(16)
                .fontWeight(FontWeight.Bold)
                .fontColor('#0F172A')
              Blank()
              Row({ space: 6 }) {
                Text(t(this.lang, '搜索', 'Search'))
                  .fontSize(11)
                  .fontColor('#FFFFFF')
                  .backgroundColor('#2563EB')
                  .borderRadius(6)
                  .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                  .onClick(() => {
                    this.showScanModal = true;
                    this.startBleScan();
                  })
                Text('DFU')
                  .fontSize(11)
                  .fontColor('#FFFFFF')
                  .backgroundColor('#475569')
                  .borderRadius(6)
                  .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                  .onClick(() => { this.showDfuModal = true; })
                Text(t(this.lang, '图表', 'Charts'))
                  .fontSize(11)
                  .fontColor('#FFFFFF')
                  .backgroundColor('#0D9488')
                  .borderRadius(6)
                  .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                  .onClick(() => { router.pushUrl({ url: 'pages/ChartsPage' }); })
                Text(t(this.lang, '云录制', 'Cloud'))
                  .fontSize(11)
                  .fontColor('#FFFFFF')
                  .backgroundColor('#2563EB')
                  .borderRadius(6)
                  .padding({ left: 8, right: 8, top: 6, bottom: 6 })
                  .onClick(() => { router.pushUrl({ url: 'pages/CloudPage' }); })
                Text(t(this.lang, '已授权', 'Authorized'))
                  .fontSize(10)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#16A34A')
                  .backgroundColor('#DCFCE7')
                  .border({ width: 1, color: '#86EFAC' })
                  .borderRadius(4)
                  .padding({ left: 6, right: 6, top: 4, bottom: 4 })
              }
            }
            .width('100%')

            // Section 2: Unified Device Status Card
            Column() {
              Row() {
                Row({ space: 6 }) {
                  Circle({ width: 10, height: 10 })
                    .fill(this.isConnected() ? '#22C55E' : '#EF4444')
                  Text(this.connectionStatusText())
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(this.isConnected() ? '#16A34A' : '#DC2626')
                }
                Blank()
                Row({ space: 4 }) {
                  Text(t(this.lang, '电量', 'BAT'))
                    .fontSize(10)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#16A34A')
                  Text(`${this.batteryLevel}%`)
                    .fontSize(12)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#16A34A')
                }
                .backgroundColor('#DCFCE7')
                .border({ width: 1, color: '#86EFAC' })
                .borderRadius(12)
                .padding({ left: 8, right: 8, top: 3, bottom: 3 })
              }
              .width('100%')

              Text(this.connectedDev ? this.connectedDev.name : t(this.lang, '未连接设备', 'No Device Connected'))
                .fontSize(18)
                .fontWeight(FontWeight.Bold)
                .fontColor('#0F172A')
                .width('100%')
                .margin({ top: 8 })

              Text(`MAC: ${this.connectedDev ? this.connectedDev.address : '--:--:--:--:--:--'}  |  ${t(this.lang, '型号', 'Model')}: ${this.connectedDev && this.connectedDev.model.length > 0 ? this.connectedDev.model : 'NRF52832'}  |  SN: ${this.connectedDev && this.connectedDev.sn.length > 0 ? this.connectedDev.sn : '--'}`)
                .fontSize(11)
                .fontColor('#64748B')
                .width('100%')
                .margin({ top: 4, bottom: 8 })

              Flex({ wrap: FlexWrap.Wrap }) {
                this.chipBadge(t(this.lang, 'ZKBrain 核心', 'ZKBrain Core'), 'rgba(2, 132, 199, 0.12)', '#0284C7', 'rgba(2, 132, 199, 0.4)')
                this.chipBadge(t(this.lang, '单通道 (FP1)', 'Single-Ch (FP1)'), 'rgba(13, 148, 136, 0.12)', '#0D9488', 'rgba(13, 148, 136, 0.4)')
                this.chipBadge('ASCII + MEMS', 'rgba(124, 58, 237, 0.12)', '#7C3AED', 'rgba(124, 58, 237, 0.4)')
                this.chipBadge(`${t(this.lang, '型号', 'Model')}: ${this.connectedDev && this.connectedDev.model.length > 0 ? this.connectedDev.model : 'NRF52832'}`, 'rgba(2, 132, 199, 0.12)', '#0284C7', 'rgba(2, 132, 199, 0.4)')
              }
              .width('100%')
              .margin({ bottom: 6 })

              Button(this.isConnected() ? t(this.lang, '断开连接', 'Disconnect') : t(this.lang, '扫描并连接', 'Scan & Connect'))
                .width('100%')
                .height(40)
                .fontSize(14)
                .fontWeight(FontWeight.Bold)
                .fontColor('#FFFFFF')
                .backgroundColor(this.isConnected() ? '#DC2626' : '#2563EB')
                .borderRadius(8)
                .onClick(() => {
                  if (this.isConnected()) {
                    ZKBrainManager.shared.disconnect();
                  } else {
                    this.showScanModal = true;
                    this.startBleScan();
                  }
                })
            }
            .width('100%')
            .padding(14)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)

            // Section 3: Channel Settings Card
            Column({ space: 8 }) {
              Text(t(this.lang, '通道设置', 'Channel Settings'))
                .fontSize(15)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1E293B')
                .width('100%')
              Row({ space: 18 }) {
                Row({ space: 6 }) {
                  Checkbox({ name: 'fp1' })
                    .select(this.isFp1Checked)
                    .selectedColor('#2563EB')
                    .width(18)
                    .height(18)
                    .onChange((val: boolean) => { this.isFp1Checked = val; })
                  Text(t(this.lang, '左前额 (FP1)', 'Left (FP1)')).fontSize(13).fontColor('#0F172A')
                }
                Row({ space: 6 }) {
                  Checkbox({ name: 'fp2' })
                    .select(false)
                    .enabled(false)
                    .width(18)
                    .height(18)
                  Text(t(this.lang, '右前额 (FP2) [不支持]', 'Right (FP2) [Unsupported]')).fontSize(13).fontColor('#94A3B8')
                }
              }.width('100%')
            }
            .width('100%')
            .padding(14)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)

            // Section 4: Chart Display Settings Card
            Column({ space: 8 }) {
              Text(t(this.lang, '图表显示设置', 'Chart Display Settings'))
                .fontSize(15)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1E293B')
                .width('100%')

              Flex({ wrap: FlexWrap.Wrap }) {
                ForEach(this.chartToggles, (item: ChartToggleItem) => {
                  Text(t(this.lang, item.zhLabel, item.enLabel))
                    .fontSize(11)
                    .fontColor(item.checked ? '#FFFFFF' : '#334155')
                    .backgroundColor(item.checked ? '#2563EB' : '#F1F5F9')
                    .border({ width: 1, color: item.checked ? '#2563EB' : '#E2E8F0' })
                    .borderRadius(6)
                    .padding({ left: 10, right: 10, top: 5, bottom: 5 })
                    .margin({ right: 6, bottom: 6 })
                    .onClick(() => this.toggleChartItem(item.key))
                }, (item: ChartToggleItem) => `${item.key}_${item.checked}_${this.lang}`)
              }.width('100%')

              if (this.isChartEnabled('Raw EEG')) {
                Canvas(this.canvasCtx)
                  .width('100%')
                  .height(110)
                  .borderRadius(8)
                  .backgroundColor('#090F1D')
              }
            }
            .width('100%')
            .padding(14)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)

            // Section 5: NeuroSky / MindWave Protocol Console
            Column({ space: 6 }) {
              Text(t(this.lang, 'NeuroSky / MindWave 协议控制台', 'NeuroSky / MindWave Protocol Console'))
                .fontSize(15)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1E293B')
                .width('100%')
              Text(t(this.lang, '支持 20 字节二进制点火帧、陷波滤波与电量遥测', 'Supports 20-byte binary ignition frame, notch filter, and battery telemetry'))
                .fontSize(11)
                .fontColor('#64748B')
                .width('100%')
                .margin({ bottom: 4 })

              Flex({ wrap: FlexWrap.Wrap }) {
                this.actionChipButton(t(this.lang, '点火 (0x15/17)', 'Ignition (0x15/17)'), 'rgba(22, 163, 74, 0.12)', '#16A34A', 'rgba(22, 163, 74, 0.4)', () => {
                  this.sendXmwCmd('Ignition Raw ON (0x15)', 0x15);
                  setTimeout(() => { this.sendXmwCmd('Ignition Band ON (0x17)', 0x17); }, 150);
                })
                this.actionChipButton(t(this.lang, '停止 (0x16/18)', 'Stop (0x16/18)'), 'rgba(220, 38, 38, 0.12)', '#DC2626', 'rgba(220, 38, 38, 0.4)', () => {
                  this.sendXmwCmd('Stop Raw OFF (0x16)', 0x16);
                  setTimeout(() => { this.sendXmwCmd('Stop Band OFF (0x18)', 0x18); }, 150);
                })
                this.actionChipButton(t(this.lang, '50Hz 陷波 (0x1B)', '50Hz Notch (0x1B)'), 'rgba(71, 85, 105, 0.1)', '#475569', 'rgba(71, 85, 105, 0.3)', () => {
                  this.sendXmwCmd('50Hz Notch (0x1B)', 0x1B);
                })
                this.actionChipButton(t(this.lang, '60Hz 陷波 (0x1C)', '60Hz Notch (0x1C)'), 'rgba(71, 85, 105, 0.1)', '#475569', 'rgba(71, 85, 105, 0.3)', () => {
                  this.sendXmwCmd('60Hz Notch (0x1C)', 0x1C);
                })
              }.width('100%')
            }
            .width('100%')
            .padding(14)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)

            // Section 6: ZKBrain Proprietary Device Console
            Column({ space: 8 }) {
              Text(t(this.lang, 'ZKBrain 自研设备控制台', 'ZKBrain Proprietary Device Console'))
                .fontSize(15)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1E293B')
                .width('100%')
              Text(t(this.lang, '支持 ASCII 指令控制、MEMS 姿态感知、采样率切换与终端监视', 'Supports ASCII control, MEMS posture sensing, sample rate switching and terminal monitor'))
                .fontSize(11)
                .fontColor('#64748B')
                .width('100%')

              Flex({ wrap: FlexWrap.Wrap }) {
                this.actionChipButton(t(this.lang, '版本', 'Version'), 'rgba(2, 132, 199, 0.12)', '#0284C7', 'rgba(2, 132, 199, 0.4)', () => this.sendAsciiCmd('version:?'))
                this.actionChipButton(t(this.lang, '开启 EEG', 'Start EEG'), 'rgba(22, 163, 74, 0.12)', '#16A34A', 'rgba(22, 163, 74, 0.4)', () => this.sendAsciiCmd('eeg_data_on:1'))
                this.actionChipButton(t(this.lang, '停止 EEG', 'Stop EEG'), 'rgba(220, 38, 38, 0.12)', '#DC2626', 'rgba(220, 38, 38, 0.4)', () => this.sendAsciiCmd('eeg_data_on:0'))
                this.actionChipButton(t(this.lang, '开启频段', 'Start Band'), 'rgba(22, 163, 74, 0.12)', '#16A34A', 'rgba(22, 163, 74, 0.4)', () => this.sendAsciiCmd('eeg_band_on:1'))
                this.actionChipButton(t(this.lang, '停止频段', 'Stop Band'), 'rgba(220, 38, 38, 0.12)', '#DC2626', 'rgba(220, 38, 38, 0.4)', () => this.sendAsciiCmd('eeg_band_on:0'))
                this.actionChipButton(t(this.lang, '256Hz 采样', '256Hz Rate'), 'rgba(71, 85, 105, 0.1)', '#475569', 'rgba(71, 85, 105, 0.3)', () => this.sendAsciiCmd('eeg_data_rate:2'))
                this.actionChipButton(t(this.lang, '512Hz 采样', '512Hz Rate'), 'rgba(71, 85, 105, 0.1)', '#475569', 'rgba(71, 85, 105, 0.3)', () => this.sendAsciiCmd('eeg_data_rate:1'))
                this.actionChipButton(t(this.lang, '开启 MEMS', 'Start MEMS'), 'rgba(13, 148, 136, 0.12)', '#0D9488', 'rgba(13, 148, 136, 0.4)', () => this.sendAsciiCmd('mems_on:1'))
                this.actionChipButton(t(this.lang, '停止 MEMS', 'Stop MEMS'), 'rgba(71, 85, 105, 0.1)', '#475569', 'rgba(71, 85, 105, 0.3)', () => this.sendAsciiCmd('mems_on:0'))
                this.actionChipButton(t(this.lang, 'DFU 扫描', 'DFU Scan'), 'rgba(124, 58, 237, 0.12)', '#7C3AED', 'rgba(124, 58, 237, 0.4)', () => { this.showDfuModal = true; })
              }.width('100%')

              // MEMS Posture Box
              Column({ space: 4 }) {
                Text(t(this.lang, '实时 MEMS 姿态（欧拉角与四元数）', 'Realtime MEMS Posture (Euler & Quaternion)'))
                  .fontSize(12)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#334155')
                  .width('100%')
                Text(`${t(this.lang, '欧拉角', 'Euler')}:  Roll: ${this.mems.gx.toFixed(1)}  Pitch: ${this.mems.gy.toFixed(1)}  Yaw: ${this.mems.gz.toFixed(1)}`)
                  .fontSize(11)
                  .fontFamily('monospace')
                  .fontColor('#1E293B')
                  .width('100%')
                Text(`${t(this.lang, '四元数', 'Quat')}:   Q0: ${this.mems.q0.toFixed(2)}  Q1: ${this.mems.q1.toFixed(2)}  Q2: ${this.mems.q2.toFixed(2)}  Q3: ${this.mems.q3.toFixed(2)}`)
                  .fontSize(11)
                  .fontFamily('monospace')
                  .fontColor('#64748B')
                  .width('100%')
              }
              .width('100%')
              .padding(10)
              .backgroundColor('#F8FAFC')
              .border({ width: 1, color: '#E2E8F0' })
              .borderRadius(8)

              // Custom ASCII Command Row
              Row({ space: 8 }) {
                TextInput({
                  text: this.customCmdInput,
                  placeholder: t(this.lang, '自定义指令（如 mems_on:1）', 'Custom command (e.g. mems_on:1)')
                })
                  .layoutWeight(1)
                  .height(36)
                  .fontSize(12)
                  .backgroundColor('#F8FAFC')
                  .border({ width: 1, color: '#CBD5E1' })
                  .borderRadius(6)
                  .onChange((v: string) => { this.customCmdInput = v; })
                Button(t(this.lang, '发送', 'Send'))
                  .height(36)
                  .fontSize(12)
                  .backgroundColor('#2563EB')
                  .fontColor('#FFFFFF')
                  .borderRadius(6)
                  .onClick(() => {
                    if (this.customCmdInput.trim().length > 0) {
                      this.sendAsciiCmd(this.customCmdInput.trim());
                    }
                  })
              }.width('100%')

              // Terminal Monitor
              Column({ space: 6 }) {
                Row() {
                  Text(t(this.lang, '终端监视器：', 'Terminal Monitor:'))
                    .fontSize(11)
                    .fontColor('#94A3B8')
                  Blank()
                  Text(t(this.lang, '清空', 'Clear'))
                    .fontSize(11)
                    .fontColor('#38BDF8')
                    .onClick(() => { this.commandLogs = ''; })
                }.width('100%')

                Scroll() {
                  Text(this.commandLogs)
                    .fontSize(10)
                    .fontFamily('monospace')
                    .fontColor('#4ADE80')
                    .width('100%')
                }
                .height(100)
                .width('100%')
              }
              .width('100%')
              .padding(10)
              .backgroundColor('#0F172A')
              .borderRadius(8)
            }
            .width('100%')
            .padding(14)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)

            // Section 7: Spectrum Data Table (DeviceShowTable 4x3)
            SpectrumTableCard({
              deviceMac: this.connectedDev ? this.connectedDev.address : '--:--:--:--:--:--',
              attention: this.attention,
              meditation: this.meditation,
              signalQuality: this.signalQuality,
              rawEeg: this.rawEeg,
              delta: this.deltaVal,
              theta: this.thetaVal,
              lowAlpha: this.lowAlphaVal,
              highAlpha: this.highAlphaVal,
              lowBeta: this.lowBetaVal,
              highBeta: this.highBetaVal,
              lowGamma: this.lowGammaVal,
              middleGamma: this.middleGammaVal
            })
          }
          .padding(12)
        }
        .layoutWeight(1)
        .backgroundColor('#F1F5F9')
      }
      .width('100%')
      .height('100%')
      .backgroundColor('#F1F5F9')

      // Section 8: Bluetooth Scan Modal
      if (this.showScanModal) {
        BleScanModal({
          isScanning: this.isScanning,
          devices: this.scannedDevices,
          onClose: () => {
            this.clearScanUiTimer();
            this.showScanModal = false;
            ZKBrainManager.shared.stopScan();
            this.isScanning = false;
          },
          onRescan: () => { this.startBleScan(); },
          onConnect: (device: ZKBrainDeviceModel) => {
            this.clearScanUiTimer();
            this.showScanModal = false;
            this.isScanning = false;
            ZKBrainManager.shared.connect(device);
          }
        })
      }

      // Section 9: DFU Firmware Upgrade Modal
      if (this.showDfuModal) {
        DfuUpgradeModal({
          isConnected: this.isConnected(),
          deviceName: this.connectedDev ? this.connectedDev.name : t(this.lang, '未连接', 'Not Connected'),
          deviceMac: this.connectedDev ? this.connectedDev.address : '--:--:--:--:--:--',
          deviceSn: this.connectedDev && this.connectedDev.sn.length > 0 ? this.connectedDev.sn : '--',
          dfuDevices: this.dfuDevices,
          selectedDfuMac: this.selectedDfuMac,
          selectedDfuName: this.selectedDfuName,
          fwPath: this.fwPath,
          otaState: this.otaState,
          otaPercent: this.otaPercent,
          otaSpeedKb: this.otaSpeedKb,
          otaMessage: this.otaMessage,
          isOtaBusy: this.isOtaBusy,
          onFwPathChange: (val: string) => { this.fwPath = val; },
          onChooseFile: () => { this.pickFirmwareFile(); },
          onSelectTarget: (mac: string, name: string) => {
            this.selectedDfuMac = mac;
            this.selectedDfuName = name;
          },
          onClose: () => {
            ZKBrainManager.shared.otaManager.stopScanDfu();
            this.showDfuModal = false;
          },
          onScanDfu: () => {
            this.appendLog('[DFU] Scanning nearby DFU bootloader peripherals (0xFE59)...');
            const sn = this.connectedDev ? this.connectedDev.sn : '';
            ZKBrainManager.shared.otaManager.startScanDfu(15000, sn);
          },
          onStartNordicOta: () => {
            const addr = this.selectedDfuMac || (this.connectedDev ? this.connectedDev.address : '');
            if (addr.length === 0) {
              this.otaState = 'ERROR';
              this.otaMessage = t(this.lang, '请先选择已连接或扫描到的 DFU 设备。', 'Please select a connected or scanned DFU device first.');
              return;
            }
            const sn = this.connectedDev ? this.connectedDev.sn : '';
            const isNeuro = this.connectedDev ? this.connectedDev.isNeuroSky : false;
            if (this.isConnected() && this.connectedDev && this.connectedDev.address === addr) {
              ZKBrainManager.shared.disconnect();
            }
            this.isOtaBusy = true;
            ZKBrainManager.shared.otaManager.startOta(
              addr,
              this.fwPath,
              false,
              (p: OtaProgressModel) => {
                this.otaState = p.state;
                this.otaPercent = p.percent;
                this.otaSpeedKb = p.speedKb;
                this.otaMessage = p.message;
                if (p.state === 'COMPLETED' || p.state === 'ERROR') {
                  this.isOtaBusy = false;
                }
              },
              this.getSandboxCacheDir(),
              sn,
              isNeuro
            );
          },
          onStartJlOta: () => {
            const addr = this.selectedDfuMac || (this.connectedDev ? this.connectedDev.address : '');
            this.isOtaBusy = true;
            ZKBrainManager.shared.otaManager.startOta(addr, this.fwPath, true, (p: OtaProgressModel) => {
              this.otaState = p.state;
              this.otaPercent = p.percent;
              this.otaSpeedKb = p.speedKb;
              this.otaMessage = p.message;
              if (p.state === 'COMPLETED' || p.state === 'ERROR') {
                this.isOtaBusy = false;
              }
            });
          },
          onAbortOta: () => {
            ZKBrainManager.shared.otaManager.abort();
            this.isOtaBusy = false;
          }
        })
      }
    }
    .width('100%')
    .height('100%')
  }
}
