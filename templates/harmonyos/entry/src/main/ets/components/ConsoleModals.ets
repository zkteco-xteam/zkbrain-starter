import { ZKBrainDeviceModel } from '@zkteco/zkbrain-sdk';
import { t } from '../utils/I18n';

@Component
export struct BleScanModal {
  @StorageLink('appLang') lang: string = 'zh';
  @Prop isScanning: boolean = false;
  @Prop devices: ZKBrainDeviceModel[] = [];
  onClose: () => void = () => {};
  onRescan: () => void = () => {};
  onConnect: (device: ZKBrainDeviceModel) => void = () => {};

  build() {
    Column() {
      Column() {
        Row() {
          Text(t(this.lang, '搜索附近脑电设备', 'Search Nearby BCI Devices'))
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor('#1E293B')
          Blank()
          Text('X')
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor('#64748B')
            .padding(6)
            .onClick(() => this.onClose())
        }
        .width('100%')
        .margin({ bottom: 6 })

        Text(this.isScanning
          ? t(this.lang, '正在扫描附近的 BLE 脑电设备...', 'Scanning for nearby BLE BCI devices...')
          : t(this.lang, '扫描完成', 'Scan completed'))
          .fontSize(12)
          .fontColor('#64748B')
          .width('100%')
          .margin({ bottom: 10 })

        Scroll() {
          Column({ space: 8 }) {
            if (this.devices.length === 0) {
              Text(t(this.lang, '未发现脑电设备，请确认设备已开机。', 'No BCI devices found. Please ensure device is powered on.'))
                .fontSize(13)
                .fontColor('#94A3B8')
                .textAlign(TextAlign.Center)
                .width('100%')
                .padding({ top: 24, bottom: 24 })
            } else {
              ForEach(this.devices, (item: ZKBrainDeviceModel) => {
                Row() {
                  Column({ space: 3 }) {
                    Text(item.name || t(this.lang, 'ZKBrain 设备', 'ZKBrain Device'))
                      .fontSize(14)
                      .fontWeight(FontWeight.Bold)
                      .fontColor('#0F172A')
                    Text(`${item.address} | ${t(this.lang, '型号', 'Model')}: ${item.model || 'NRF52832'} | RSSI: ${item.rssi} dBm`)
                      .fontSize(11)
                      .fontColor('#64748B')
                      .maxLines(1)
                  }
                  .alignItems(HorizontalAlign.Start)
                  .layoutWeight(1)
                  .margin({ right: 8 })

                  Button(t(this.lang, '连接', 'Connect'))
                    .height(30)
                    .fontSize(12)
                    .backgroundColor('#16A34A')
                    .fontColor('#FFFFFF')
                    .borderRadius(6)
                    .onClick(() => this.onConnect(item))
                }
                .width('100%')
                .padding(10)
                .backgroundColor('#F8FAFC')
                .borderRadius(8)
              }, (item: ZKBrainDeviceModel) => `${item.address}_${this.lang}`)
            }
          }
          .width('100%')
        }
        .constraintSize({ maxHeight: 260 })
        .margin({ bottom: 12 })

        Button(this.isScanning ? t(this.lang, '扫描中...', 'Scanning...') : t(this.lang, '重新扫描', 'Rescan'))
          .width('100%')
          .height(38)
          .fontSize(13)
          .backgroundColor('#2563EB')
          .fontColor('#FFFFFF')
          .borderRadius(8)
          .onClick(() => this.onRescan())
      }
      .width('90%')
      .padding(16)
      .backgroundColor('#FFFFFF')
      .borderRadius(12)
    }
    .width('100%')
    .height('100%')
    .backgroundColor('rgba(0, 0, 0, 0.5)')
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
  }
}

@Component
export struct DfuUpgradeModal {
  @StorageLink('appLang') lang: string = 'zh';
  @Prop isConnected: boolean = false;
  @Prop deviceName: string = 'Not Connected';
  @Prop deviceMac: string = '--:--:--:--:--:--';
  @Prop deviceSn: string = '--';
  @Prop dfuDevices: ZKBrainDeviceModel[] = [];
  @Prop selectedDfuMac: string = '';
  @Prop selectedDfuName: string = '';
  @Prop fwPath: string = '/data/storage/el2/base/firmware.zip';
  @Prop otaState: string = 'IDLE';
  @Prop otaPercent: number = 0;
  @Prop otaSpeedKb: number = 0;
  @Prop otaMessage: string = '';
  @Prop isOtaBusy: boolean = false;
  onFwPathChange: (val: string) => void = () => {};
  onChooseFile: () => void = () => {};
  onSelectTarget: (mac: string, name: string) => void = () => {};
  onClose: () => void = () => {};
  onScanDfu: () => void = () => {};
  onStartNordicOta: () => void = () => {};
  onStartJlOta: () => void = () => {};
  onAbortOta: () => void = () => {};

  build() {
    Column() {
      Column({ space: 10 }) {
        Row() {
          Text(t(this.lang, 'DFU 固件升级', 'DFU Firmware Upgrade'))
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor('#1E293B')
          Blank()
          Text('X')
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor('#64748B')
            .padding(6)
            .onClick(() => this.onClose())
        }
        .width('100%')

        Row({ space: 8 }) {
          TextInput({
            text: this.fwPath,
            placeholder: t(this.lang, '选择或输入 .zip / .bin 路径', 'Select or enter .zip / .bin path')
          })
            .layoutWeight(1)
            .height(36)
            .fontSize(11)
            .backgroundColor('#F8FAFC')
            .border({ width: 1, color: '#E2E8F0' })
            .borderRadius(8)
            .onChange((v: string) => this.onFwPathChange(v))
          Button(t(this.lang, '选择固件', 'Select .zip/.bin'))
            .height(36)
            .fontSize(11)
            .backgroundColor('#16A34A')
            .fontColor('#FFFFFF')
            .borderRadius(8)
            .enabled(!this.isOtaBusy)
            .onClick(() => this.onChooseFile())
        }.width('100%')

        Text(`${t(this.lang, '目标设备', 'Target')}: ${this.selectedDfuName || (this.isConnected ? this.deviceName : t(this.lang, '无', 'None'))} (${this.selectedDfuMac || (this.isConnected ? this.deviceMac : '--')})`)
          .fontSize(11)
          .fontColor('#64748B')
          .width('100%')

        Scroll() {
          Column({ space: 6 }) {
            if (this.isConnected) {
              Row() {
                Column({ space: 2 }) {
                  Text(`${this.deviceName} (${t(this.lang, '已连接', 'Connected')})`)
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#0F172A')
                  Text(`${this.deviceMac} | SN: ${this.deviceSn}`)
                    .fontSize(10)
                    .fontColor('#64748B')
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                Text(this.selectedDfuMac === this.deviceMac
                  ? t(this.lang, '已选', 'Selected')
                  : t(this.lang, '使用', 'Use'))
                  .fontSize(12)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#2563EB')
              }
              .width('100%')
              .padding(8)
              .backgroundColor('#F8FAFC')
              .borderRadius(8)
              .onClick(() => this.onSelectTarget(this.deviceMac, this.deviceName))
            }

            ForEach(this.dfuDevices, (item: ZKBrainDeviceModel) => {
              Row() {
                Column({ space: 2 }) {
                  Text(item.name || 'DfuTarg')
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#0F172A')
                  Text(`${item.address} | SN: ${item.sn || '--'} | RSSI: ${item.rssi} dBm`)
                    .fontSize(10)
                    .fontColor('#64748B')
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                Text(this.selectedDfuMac === item.address
                  ? t(this.lang, '已选', 'Selected')
                  : t(this.lang, '选择', 'Select'))
                  .fontSize(12)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#2563EB')
              }
              .width('100%')
              .padding(8)
              .backgroundColor('#F8FAFC')
              .borderRadius(8)
              .onClick(() => this.onSelectTarget(item.address, item.name))
            }, (item: ZKBrainDeviceModel) => `${item.address}_${this.selectedDfuMac === item.address}_${this.lang}`)

            if (this.dfuDevices.length === 0 && !this.isConnected) {
              Text(t(this.lang, '未发现 DFU 设备，请点击“扫描 DFU”搜索。', "No DFU devices found. Tap 'Scan DFU' to search."))
                .fontSize(12)
                .fontColor('#94A3B8')
                .textAlign(TextAlign.Center)
                .width('100%')
                .padding({ top: 14, bottom: 14 })
            }
          }.width('100%')
        }
        .constraintSize({ maxHeight: 150 })
        .width('100%')

        Column({ space: 6 }) {
          Row() {
            Text(`[${this.otaState}] ${this.otaPercent}%`)
              .fontSize(12)
              .fontWeight(FontWeight.Bold)
              .fontColor('#1E293B')
            Blank()
            if (this.otaSpeedKb > 0) {
              Text(`${this.otaSpeedKb.toFixed(1)} KB/s`)
                .fontSize(12)
                .fontWeight(FontWeight.Bold)
                .fontColor('#E65100')
            }
          }.width('100%')

          Progress({ value: this.otaPercent, total: 100, type: ProgressType.Linear })
            .width('100%')
            .color('#E65100')
            .backgroundColor('#E2E8F0')
            .style({ strokeWidth: 6 })

          Text(this.otaMessage || t(this.lang, '就绪，支持 Nordic Secure DFU (.zip / .bin)。', 'Ready for Nordic Secure DFU (.zip / .bin).'))
            .fontSize(11)
            .fontColor('#475569')
            .width('100%')
        }
        .width('100%')
        .padding(10)
        .backgroundColor('#F1F5F9')
        .borderRadius(8)

        if (this.isOtaBusy) {
          Button(t(this.lang, '中止 OTA', 'Abort OTA'))
            .width('100%')
            .height(38)
            .fontSize(13)
            .fontWeight(FontWeight.Bold)
            .backgroundColor('#FEE2E2')
            .fontColor('#DC2626')
            .borderRadius(8)
            .onClick(() => this.onAbortOta())
        } else {
          Row({ space: 8 }) {
            Button(t(this.lang, '扫描 DFU', 'Scan DFU'))
              .layoutWeight(1)
              .height(36)
              .fontSize(12)
              .backgroundColor('#2563EB')
              .fontColor('#FFFFFF')
              .borderRadius(8)
              .onClick(() => this.onScanDfu())
            Button(t(this.lang, '开始 OTA', 'Start OTA'))
              .layoutWeight(1)
              .height(36)
              .fontSize(12)
              .fontWeight(FontWeight.Bold)
              .backgroundColor('#E65100')
              .fontColor('#FFFFFF')
              .borderRadius(8)
              .onClick(() => this.onStartNordicOta())
            Button(t(this.lang, '杰理 OTA', 'JL OTA'))
              .layoutWeight(1)
              .height(36)
              .fontSize(12)
              .backgroundColor('#7C3AED')
              .fontColor('#FFFFFF')
              .borderRadius(8)
              .onClick(() => this.onStartJlOta())
          }
          .width('100%')
        }
      }
      .width('92%')
      .padding(16)
      .backgroundColor('#FFFFFF')
      .borderRadius(12)
    }
    .width('100%')
    .height('100%')
    .backgroundColor('rgba(0, 0, 0, 0.5)')
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
  }
}
