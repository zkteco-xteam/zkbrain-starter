import { router } from '@kit.ArkUI';
import { CHART_DATA_REV_KEY, ChartMetricConfig, ChartStore } from '../model/ChartStore';
import { t, toggleAppLang } from '../utils/I18n';

@Entry
@Component
struct ChartsPage {
  @StorageLink('appLang') lang: string = 'en';
  @StorageLink(CHART_DATA_REV_KEY) dataRev: number = 0;

  private buildPolylinePoints(cfg: ChartMetricConfig, width: number, height: number): Array<[number, number]> {
    const data = ChartStore.shared.getSamples(cfg.key);
    if (data.length < 2) {
      return [];
    }
    let minV = cfg.fixedMin;
    let maxV = cfg.fixedMax;
    if (!cfg.hasFixedRange) {
      minV = 0;
      maxV = 10;
      for (let i = 0; i < data.length; i++) {
        if (data[i] > maxV) maxV = data[i];
      }
    }
    const span = Math.max(1, maxV - minV);
    const step = width / Math.max(1, data.length - 1);
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < data.length; i++) {
      const norm = (data[i] - minV) / span;
      const y = Math.max(6, Math.min(height - 6, height - 6 - norm * (height - 12)));
      pts.push([i * step, y]);
    }
    return pts;
  }

  build() {
    Column() {
      // Top Navigation Bar
      Row({ space: 8 }) {
        Text(t(this.lang, '< 返回', '< Back'))
          .fontSize(13)
          .fontWeight(FontWeight.Medium)
          .fontColor('#93C5FD')
          .padding({ right: 8, top: 4, bottom: 4 })
          .onClick(() => { router.back(); })

        Text(t(this.lang, '实时脑电图表', 'Live EEG Charts'))
          .fontSize(16)
          .fontWeight(FontWeight.Bold)
          .fontColor('#FFFFFF')

        Blank()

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
          // Header summary card
          Column({ space: 4 }) {
            Text(t(this.lang, '实时脑电指标图表', 'Live EEG Metric Charts'))
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor('#0F172A')
              .width('100%')
            Text(t(this.lang, '与控制台“图表显示设置”12 项开关实时同步', 'Synchronized in real time with the 12 Chart Display Settings toggles'))
              .fontSize(11)
              .fontColor('#64748B')
              .width('100%')
          }
          .width('100%')
          .padding(14)
          .backgroundColor('#FFFFFF')
          .borderRadius(12)

          if (ChartStore.shared.getEnabledConfigs().length === 0) {
            Column() {
              Text(t(this.lang, '未勾选任何图表指标，请返回控制台开启。', 'No metrics enabled. Enable metrics in Console -> Chart Display Settings.'))
                .fontSize(13)
                .fontColor('#64748B')
                .textAlign(TextAlign.Center)
            }
            .width('100%')
            .padding(28)
            .backgroundColor('#FFFFFF')
            .borderRadius(12)
          } else {
            ForEach(ChartStore.shared.getEnabledConfigs(), (cfg: ChartMetricConfig) => {
              Column({ space: 8 }) {
                Row() {
                  Row({ space: 6 }) {
                    Circle({ width: 10, height: 10 })
                      .fill(cfg.color)
                    Text(t(this.lang, cfg.zhLabel, cfg.enLabel))
                      .fontSize(14)
                      .fontWeight(FontWeight.Bold)
                      .fontColor('#0F172A')
                  }
                  Blank()
                  Text(`${t(this.lang, '当前', 'Latest')}: ${ChartStore.shared.getLatest(cfg.key)} | ${ChartStore.shared.getSamples(cfg.key).length} ${t(this.lang, '点', 'pts')}`)
                    .fontSize(11)
                    .fontColor('#475569')
                }
                .width('100%')

                Stack({ alignContent: Alignment.TopStart }) {
                  // Subtle grid lines
                  Column() {
                    Divider().color('rgba(148, 163, 184, 0.18)').strokeWidth(1)
                    Divider().color('rgba(148, 163, 184, 0.18)').strokeWidth(1)
                    Divider().color('rgba(148, 163, 184, 0.18)').strokeWidth(1)
                  }
                  .width('100%')
                  .height(110)
                  .justifyContent(FlexAlign.SpaceEvenly)

                  if (ChartStore.shared.getSamples(cfg.key).length >= 2) {
                    Polyline({ width: 310, height: 110 })
                      .points(this.buildPolylinePoints(cfg, 310, 110))
                      .fillOpacity(0)
                      .stroke(cfg.color)
                      .strokeWidth(2)
                      .strokeLineJoin(LineJoinStyle.Round)
                      .strokeLineCap(LineCapStyle.Round)
                  }
                }
                .width('100%')
                .height(110)
                .backgroundColor('#090F1D')
                .borderRadius(8)
                .clip(true)
              }
              .width('100%')
              .padding(14)
              .backgroundColor('#FFFFFF')
              .borderRadius(12)
            }, (cfg: ChartMetricConfig) => `${cfg.key}_${this.dataRev}_${this.lang}`)
          }
        }
        .padding({ left: 12, right: 12, top: 12, bottom: 24 })
      }
      .layoutWeight(1)
      .backgroundColor('#F1F5F9')
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F1F5F9')
  }
}
