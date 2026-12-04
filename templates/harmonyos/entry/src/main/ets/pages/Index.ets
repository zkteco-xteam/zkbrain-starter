import { abilityAccessCtrl, common } from '@kit.AbilityKit';
import {
  MultiBrainEegModel,
  OtaProgressModel,
  ZKBrainDeviceModel
} from '../sdk/ZKBrainModels';
import { ZKBrainManager } from '../sdk/ZKBrainManager';

class MetricTile {
  label: string = '';
  val: string = '0';
  constructor(label: string, val: string) {
    this.label = label;
    this.val = val;
  }
}

@Entry
@Component
struct Index {
  @State connState: string = 'DISCONNECTED';
  @State connectedDev: ZKBrainDeviceModel | null = null;
  @State devices: ZKBrainDeviceModel[] = [];
  @State brain: MultiBrainEegModel = new MultiBrainEegModel();
  @State rawSamples: number[] = [];
  @State sampleRate: number = 0;
  @State activeTab: number = 0;
  @State waveGain: number = 1.0;
  @State cmdInput: string = 'eeg_data_on:1,eeg_data_rate:2,mems_on:1';
  @State isLocalRec: boolean = false;
  @State isCloudRec: boolean = false;
  @State userId: string = 'harmony_user_01';
  @State fwPath: string = '/data/storage/el2/base/firmware.zip';
  @State ota: OtaProgressModel = new OtaProgressModel();
  @State logs: string[] = ['[System] ZKBrain HarmonyOS 1:1 SDK ready.'];

  private rawCount: number = 0;
  private canvasSettings: RenderingContextSettings = new RenderingContextSettings(true);
  private canvasCtx: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.canvasSettings);

  aboutToAppear(): void {
    const mgr = ZKBrainManager.shared;
    mgr.onStateChanged = (st, list, dev) => {
      this.connState = st;
      this.connectedDev = dev;
      this.devices = list.slice();
    };
    mgr.onBrainData = (d) => { this.brain = d; };
    mgr.onRawBatch = (batch) => {
      this.rawCount += batch.length;
      const merged = this.rawSamples.concat(batch);
      this.rawSamples = merged.length > 160 ? merged.slice(merged.length - 160) : merged;
      this.drawWaveform();
    };
    mgr.onLog = (m) => this.appendLog(m);
    mgr.init();
    setInterval(() => {
      this.sampleRate = this.rawCount;
      this.rawCount = 0;
    }, 1000);
    this.requestPermissions();
  }

  private async requestPermissions(): Promise<void> {
    try {
      const ctx = getContext(this) as common.UIAbilityContext;
      const atMgr = abilityAccessCtrl.createAtManager();
      await atMgr.requestPermissionsFromUser(ctx, ['ohos.permission.ACCESS_BLUETOOTH']);
    } catch {}
  }

  private appendLog(msg: string): void {
    const next = [msg].concat(this.logs);
    this.logs = next.length > 40 ? next.slice(0, 40) : next;
  }

  private drawWaveform(): void {
    const w = 320;
    const h = 140;
    this.canvasCtx.fillStyle = '#090F1D';
    this.canvasCtx.fillRect(0, 0, w, h);
    if (this.rawSamples.length < 2) return;
    this.canvasCtx.strokeStyle = '#22D3EE';
    this.canvasCtx.lineWidth = 1.6;
    this.canvasCtx.beginPath();
    const step = w / (this.rawSamples.length - 1);
    const mid = h / 2;
    for (let i = 0; i < this.rawSamples.length; i++) {
      const y = Math.max(4, Math.min(h - 4, mid - (this.rawSamples[i] / 2048) * (h * 0.42) * this.waveGain));
      if (i === 0) this.canvasCtx.moveTo(0, y);
      else this.canvasCtx.lineTo(i * step, y);
    }
    this.canvasCtx.stroke();
  }

  private metricTiles(): MetricTile[] {
    return [
      new MetricTile('Attention', `${this.brain.attentionLevel}`),
      new MetricTile('Meditation', `${this.brain.meditationDepth}`),
      new MetricTile('Signal', `${this.brain.signal}`),
      new MetricTile('Rate(Hz)', `${this.sampleRate}`),
      new MetricTile('Battery', `${this.brain.batteryCapacity}%`),
      new MetricTile('HR', `${this.brain.heartRateBPM}`),
      new MetricTile('Delta', `${this.brain.waves.delta}`),
      new MetricTile('Theta', `${this.brain.waves.theta}`),
      new MetricTile('LowAlpha', `${this.brain.waves.lowAlpha}`),
    ];
  }

  build() {
    Column() {
      Row() {
        Column() {
          Text('ZKBrain HarmonyOS 1:1').fontSize(16).fontWeight(FontWeight.Bold).fontColor('#F8FAFC')
          Text(`${this.connState} • ${this.sampleRate} Hz • SN:${this.connectedDev && this.connectedDev.sn.length > 0 ? this.connectedDev.sn : '--'}`).fontSize(11).fontColor('#38BDF8')
        }.alignItems(HorizontalAlign.Start)
        Blank()
        Button('Scan').height(32).onClick(() => ZKBrainManager.shared.startScan(10000))
        Button('Disc').height(32).margin({ left: 6 }).backgroundColor('#DC2626')
          .onClick(() => ZKBrainManager.shared.disconnect())
      }.width('100%').padding(12).backgroundColor('#0F172A')

      Tabs({ index: this.activeTab }) {
        TabContent() {
          Scroll() {
            Column({ space: 8 }) {
              ForEach(this.devices.slice(0, 5), (d: ZKBrainDeviceModel) => {
                Row() {
                  Column() {
                    Text(`${d.name} (${d.rssi} dBm)`).fontColor('#F8FAFC').fontSize(13)
                    Text(`${d.address}${d.sn.length > 0 ? ' • SN:' + d.sn : ''}`).fontColor('#94A3B8').fontSize(11)
                  }.alignItems(HorizontalAlign.Start)
                  Blank()
                  Button('Connect').height(28).onClick(() => ZKBrainManager.shared.connect(d))
                }.width('100%').padding(10).backgroundColor('#1E293B').borderRadius(10)
              })
              Grid() {
                ForEach(this.metricTiles(), (tile: MetricTile) => {
                  GridItem() {
                    Column() {
                      Text(tile.label).fontColor('#94A3B8').fontSize(11)
                      Text(tile.val).fontColor('#38BDF8').fontSize(15).fontWeight(FontWeight.Bold)
                    }.width('100%').padding(8).backgroundColor('#1E293B').borderRadius(8)
                  }
                })
              }.columnsTemplate('1fr 1fr 1fr').columnsGap(8).rowsGap(8).height(210)
              Row({ space: 8 }) {
                TextInput({ text: this.cmdInput }).layoutWeight(1).backgroundColor('#1E293B').fontColor('#F8FAFC')
                  .onChange((v) => { this.cmdInput = v; })
                Button('Send').onClick(() => {
                  this.appendLog(`[TX >>] ${this.cmdInput}`);
                  ZKBrainManager.shared.sendAscii(this.cmdInput);
                })
              }
            }.padding(12)
          }
        }.tabBar('Device')

        TabContent() {
          Column({ space: 10 }) {
            Row({ space: 8 }) {
              Text('Real-Time EEG Raw').fontColor('#F8FAFC').fontWeight(FontWeight.Bold)
              Blank()
              Button('-').height(28).onClick(() => { this.waveGain = Math.max(0.25, this.waveGain * 0.7); })
              Text(`${this.waveGain.toFixed(1)}x`).fontColor('#94A3B8')
              Button('+').height(28).onClick(() => { this.waveGain = Math.min(4.0, this.waveGain * 1.4); })
            }.width('100%')
            Canvas(this.canvasCtx).width('100%').height(150).borderRadius(10)
            Text(`Delta:${this.brain.waves.delta} Theta:${this.brain.waves.theta} L-Alpha:${this.brain.waves.lowAlpha}`)
              .fontColor('#CBD5E1').fontSize(12)
          }.padding(12).width('100%').height('100%')
        }.tabBar('Wave')

        TabContent() {
          Column({ space: 12 }) {
            Column({ space: 6 }) {
              Text('System A: RecordManager (Account + REST API)').fontColor('#F8FAFC').fontWeight(FontWeight.Bold)
              Button(this.isLocalRec ? 'Finish Local Record' : 'Start Local Record').onClick(() => {
                if (!this.isLocalRec) {
                  ZKBrainManager.shared.recordManager.startRecording();
                  this.isLocalRec = true;
                  this.appendLog('[RecordManager] Started local session');
                } else {
                  const zip = ZKBrainManager.shared.recordManager.finishRecording();
                  this.isLocalRec = false;
                  this.appendLog(`[RecordManager] Finished -> ${zip}`);
                }
              })
            }.width('100%').padding(12).backgroundColor('#1E293B').borderRadius(10)

            Column({ space: 6 }) {
              Text('System B: CloudRecordManager (S3 + Offline Queue)').fontColor('#F8FAFC').fontWeight(FontWeight.Bold)
              TextInput({ text: this.userId }).backgroundColor('#0F172A').fontColor('#F8FAFC')
                .onChange((v) => { this.userId = v; })
              Row({ space: 8 }) {
                Button(this.isCloudRec ? 'Finish & Upload' : 'Start Cloud Record').onClick(async () => {
                  if (!this.isCloudRec) {
                    const sid = ZKBrainManager.shared.cloudRecordManager.startRecording(this.userId);
                    this.isCloudRec = true;
                    this.appendLog(`[CloudRecord] Started ${sid}`);
                  } else {
                    const ok = await ZKBrainManager.shared.cloudRecordManager.finishRecordingAndUpload();
                    this.isCloudRec = false;
                    this.appendLog(`[CloudRecord] Uploaded=${ok}`);
                  }
                })
                Button('Sync Pending').onClick(async () => {
                  const n = await ZKBrainManager.shared.cloudRecordManager.syncAllPendingSessions();
                  this.appendLog(`[CloudRecord] Synced ${n} pending`);
                })
              }
            }.width('100%').padding(12).backgroundColor('#1E293B').borderRadius(10)
          }.padding(12).width('100%').height('100%')
        }.tabBar('Record')

        TabContent() {
          Column({ space: 10 }) {
            TextInput({ text: this.fwPath }).backgroundColor('#1E293B').fontColor('#F8FAFC')
              .onChange((v) => { this.fwPath = v; })
            Text(`OTA: ${this.ota.state} (${this.ota.percent}%) ${this.ota.message}`).fontColor('#94A3B8').fontSize(12)
            Row({ space: 8 }) {
              Button('Nordic DFU').onClick(() => {
                const addr = ZKBrainManager.shared.connectedDevice?.address ?? '00:00:00:00:00:00';
                ZKBrainManager.shared.otaManager.startOta(addr, this.fwPath, false, (p) => { this.ota = p; });
              })
              Button('JL OTA').onClick(() => {
                const addr = ZKBrainManager.shared.connectedDevice?.address ?? '00:00:00:00:00:00';
                ZKBrainManager.shared.otaManager.startOta(addr, this.fwPath, true, (p) => { this.ota = p; });
              })
            }
          }.padding(12).width('100%').height('100%')
        }.tabBar('OTA')

        TabContent() {
          Column({ space: 8 }) {
            Button('Run SDK Self-Check').onClick(() => {
              const r = ZKBrainManager.shared.runSelfCheck();
              this.appendLog(`[SelfCheck] allPassed=${r.allPassed} checks=${r.checks.length}`);
            })
            Scroll() {
              Text(this.logs.join('\n')).fontColor('#4ADE80').fontSize(11).width('100%')
            }.layoutWeight(1).backgroundColor('#090F1D').padding(10).borderRadius(8)
          }.padding(12).width('100%').height('100%')
        }.tabBar('Diag')
      }.layoutWeight(1).backgroundColor('#0F172A').onChange((i) => { this.activeTab = i; })
    }.width('100%').height('100%').backgroundColor('#0F172A')
  }
}
