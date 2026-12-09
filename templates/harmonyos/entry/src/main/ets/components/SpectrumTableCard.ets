import { t } from '../utils/I18n';

@Component
struct SpectrumCell {
  @Prop label: string = '';
  @Prop value: string = '0';
  bgColor: string = '#FFE4E1';
  isLast: boolean = false;

  build() {
    Column({ space: 3 }) {
      Text(this.label)
        .fontSize(11)
        .fontWeight(FontWeight.Bold)
        .fontColor('#334155')
        .maxLines(1)
      Text(this.value)
        .fontSize(13)
        .fontFamily('monospace')
        .fontWeight(FontWeight.Bold)
        .fontColor('#0F172A')
        .maxLines(1)
    }
    .layoutWeight(1)
    .padding({ top: 9, bottom: 9, left: 4, right: 4 })
    .backgroundColor(this.bgColor)
    .border({ width: { right: this.isLast ? 0 : 1 }, color: '#CBD5E1' })
    .alignItems(HorizontalAlign.Center)
  }
}

@Component
export struct SpectrumTableCard {
  @StorageLink('appLang') lang: string = 'zh';
  @Prop deviceMac: string = '--:--:--:--:--:--';
  @Prop attention: number = 0;
  @Prop meditation: number = 0;
  @Prop signalQuality: number = 200;
  @Prop rawEeg: number = 0;
  @Prop delta: number = 0;
  @Prop theta: number = 0;
  @Prop lowAlpha: number = 0;
  @Prop highAlpha: number = 0;
  @Prop lowBeta: number = 0;
  @Prop highBeta: number = 0;
  @Prop lowGamma: number = 0;
  @Prop middleGamma: number = 0;

  build() {
    Column() {
      Text(`${t(this.lang, '设备 MAC', 'Device MAC')}: ${this.deviceMac}`)
        .width('100%')
        .textAlign(TextAlign.Center)
        .fontFamily('monospace')
        .fontSize(12)
        .fontWeight(FontWeight.Bold)
        .fontColor('#FFFFFF')
        .backgroundColor('#1E293B')
        .padding({ top: 8, bottom: 8 })
        .borderRadius(6)
        .margin({ bottom: 8 })

      Column() {
        Row() {
          SpectrumCell({ label: t(this.lang, '专注度', 'Attention'), value: `${this.attention}`, bgColor: '#FFE4E1', isLast: false })
          SpectrumCell({ label: t(this.lang, '放松度', 'Meditation'), value: `${this.meditation}`, bgColor: '#FFE4E1', isLast: false })
          SpectrumCell({ label: t(this.lang, '信号质量', 'Quality'), value: `${this.signalQuality}`, bgColor: '#FFE4E1', isLast: true })
        }
        .width('100%')
        .border({ width: { bottom: 1 }, color: '#CBD5E1' })

        Row() {
          SpectrumCell({ label: t(this.lang, '原始脑电', 'Raw EEG'), value: `${this.rawEeg}`, bgColor: '#FFE4E1', isLast: false })
          SpectrumCell({ label: t(this.lang, 'Delta 波', 'Delta'), value: `${this.delta}`, bgColor: '#E0FFFF', isLast: false })
          SpectrumCell({ label: t(this.lang, 'Theta 波', 'Theta'), value: `${this.theta}`, bgColor: '#E0FFFF', isLast: true })
        }
        .width('100%')
        .border({ width: { bottom: 1 }, color: '#CBD5E1' })

        Row() {
          SpectrumCell({ label: t(this.lang, '低 Alpha', 'Low Alpha'), value: `${this.lowAlpha}`, bgColor: '#E0FFFF', isLast: false })
          SpectrumCell({ label: t(this.lang, '高 Alpha', 'High Alpha'), value: `${this.highAlpha}`, bgColor: '#E0FFFF', isLast: false })
          SpectrumCell({ label: t(this.lang, '低 Beta', 'Low Beta'), value: `${this.lowBeta}`, bgColor: '#F0E68C', isLast: true })
        }
        .width('100%')
        .border({ width: { bottom: 1 }, color: '#CBD5E1' })

        Row() {
          SpectrumCell({ label: t(this.lang, '高 Beta', 'High Beta'), value: `${this.highBeta}`, bgColor: '#F0E68C', isLast: false })
          SpectrumCell({ label: t(this.lang, '低 Gamma', 'Low Gamma'), value: `${this.lowGamma}`, bgColor: '#F0E68C', isLast: false })
          SpectrumCell({ label: t(this.lang, '中 Gamma', 'Mid Gamma'), value: `${this.middleGamma}`, bgColor: '#F0E68C', isLast: true })
        }
        .width('100%')
      }
      .width('100%')
      .border({ width: 1, color: '#CBD5E1' })
      .borderRadius(4)
      .clip(true)
    }
    .width('100%')
    .padding(14)
    .backgroundColor('#FFFFFF')
    .borderRadius(12)
  }
}
