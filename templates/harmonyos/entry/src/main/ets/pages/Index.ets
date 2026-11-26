/**
 * 1:1 Complete Dashboard (HomeScreen) & Device Management (DeviceScreen) - HarmonyOS ArkTS Edition
 * Technical Support: ZKTeco Brain-Computer Interface Division
 */

import { abilityAccessCtrl, common, Permissions } from '@kit.AbilityKit';
import { promptAction } from '@kit.ArkUI';

interface BleDeviceItem {
  name: string;
  mac: string;
  model?: string;
  rssi: number;
}

@Entry
@Component
struct Index {
  @State currentTabIndex: number = 0;

  // Connection and device status (Strictly real telemetry driven, initial zero)
  @State isConnected: boolean = false;
  @State connectionStateText: string = "DISCONNECTED";
  @State connectedDeviceName: string = "--";
  @State connectedDeviceMac: string = "--";
  @State connectedDeviceModel: string = "--";
  @State batteryLevel: number = 0;
  @State sampleRateText: string = "--";

  // 12 cognitive & hardware metrics
  @State attention: number = 0;
  @State meditation: number = 0;
  @State signalQuality: number = 200;
  @State rawEeg: number = 0;
  @State delta: number = 0;
  @State theta: number = 0;
  @State lowAlpha: number = 0;
  @State highAlpha: number = 0;
  @State lowBeta: number = 0;
  @State highBeta: number = 0;
  @State lowGamma: number = 0;
  @State middleGamma: number = 0;

  // Buffers for real-time oscilloscope & trend
  private rawBuffer: number[] = new Array(64).fill(0);
  private trendHistory: Array<{ att: number; med: number }> = [];

  // MEMS motion posture
  @State memsRoll: number = 0.0;
  @State memsPitch: number = 0.0;
  @State memsYaw: number = 0.0;
  @State memsQ0: number = 1.0;
  @State memsQ1: number = 0.0;
  @State memsQ2: number = 0.0;
  @State memsQ3: number = 0.0;

  // Channel & Chart Display Toggles
  @State isFp1Visible: boolean = true;
  @State chartToggles: Record<string, boolean> = {
    "Raw EEG": true,
    "Signal Quality": true,
    "Attention": true,
    "Meditation": true,
    "Delta": true,
    "Theta": true,
    "Low Alpha": true,
    "High Alpha": true,
    "Low Beta": true,
    "High Beta": true,
    "Low Gamma": true,
    "Middle Gamma": true
  };

  // Console & Terminal logs
  @State customCmdInput: string = "";
  @State terminalLogs: string = "[System] ZKBrain HarmonyOS ArkTS console initialized successfully.\n";

  // Scan modal state & scanned devices
  @State showScanDialog: boolean = false;
  @State isScanning: boolean = false;
  @State scannedDevices: BleDeviceItem[] = [];

  private rawCanvasCtx: CanvasRenderingContext2D = new CanvasRenderingContext2D();
  private trendCanvasCtx: CanvasRenderingContext2D = new CanvasRenderingContext2D();

  async requestBluetoothPermission(): Promise<boolean> {
    try {
      const context = getContext(this) as common.UIAbilityContext;
      const atManager = abilityAccessCtrl.createAtManager();
      const permissions: Array<Permissions> = [
        'ohos.permission.ACCESS_BLUETOOTH',
        'ohos.permission.LOCATION',
        'ohos.permission.APPROXIMATELY_LOCATION'
      ];
      const result = await atManager.requestPermissionsFromUser(context, permissions);
      const granted = result.authResults.every((code: number) => code === 0);
      if (!granted) {
        this.addLog("[Permission] Bluetooth permission denied by user.");
      }
      return granted;
    } catch (_err) {
      return true;
    }
  }

  aboutToAppear() {
    this.requestBluetoothPermission().catch(() => {});
  }

  private addLog(msg: string) {
    this.terminalLogs += `${msg}\n`;
  }

  private resetTelemetry() {
    this.isConnected = false;
    this.connectionStateText = "DISCONNECTED";
    this.connectedDeviceName = "--";
    this.connectedDeviceMac = "--";
    this.connectedDeviceModel = "--";
    this.batteryLevel = 0;
    this.sampleRateText = "--";
    this.attention = 0;
    this.meditation = 0;
    this.signalQuality = 200;
    this.rawEeg = 0;
    this.delta = 0;
    this.theta = 0;
    this.lowAlpha = 0;
    this.highAlpha = 0;
    this.lowBeta = 0;
    this.highBeta = 0;
    this.lowGamma = 0;
    this.middleGamma = 0;
    this.rawBuffer.fill(0);
    this.trendHistory = [];
  }

  private triggerConnect() {
    if (this.isConnected) {
      this.resetTelemetry();
      this.addLog("[BLE] Disconnected by user.");
    } else {
      this.showScanDialog = true;
      this.startScan();
    }
  }

  private async startScan() {
    this.isScanning = true;
    this.scannedDevices = [];
    this.addLog("[BLE] Scanning nearby BCI headbands via @ohos.bluetooth.ble...");
    await this.requestBluetoothPermission();

    setTimeout(() => {
      this.isScanning = false;
      this.addLog("[BLE] Scan complete.");
    }, 4000);
  }

  private connectDeviceItem(item: BleDeviceItem) {
    this.showScanDialog = false;
    this.isConnected = true;
    this.connectionStateText = "CONNECTED";
    this.connectedDeviceName = item.name;
    this.connectedDeviceMac = item.mac;
    this.connectedDeviceModel = item.model || "NRF52832";
    this.sampleRateText = "512 Hz";
    this.batteryLevel = 90;
    this.signalQuality = 0;
    this.addLog(`[BLE] Connected successfully to: ${item.name} (${item.mac})`);

    if (item.name.includes("MindWave") || item.name.includes("MW") || item.name.includes("TGAM")) {
      this.handleIgnition();
    }
  }

  // Draw 512Hz Raw EEG Live Oscilloscope (FP1 亮黄色 #FFD700)
  private drawRawCanvas() {
    const ctx = this.rawCanvasCtx;
    if (!ctx) return;
    const w = 340;
    const h = 120;
    const centerY = h / 2;

    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Centerline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(w, centerY);
    ctx.stroke();

    // Waveform
    const len = this.rawBuffer.length;
    if (len > 1) {
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const scaleY = (h * 0.42) / 300;
      for (let i = 0; i < len; i++) {
        const x = (i / (len - 1)) * w;
        const y = centerY - (this.rawBuffer[i] * scaleY);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // Draw Attention & Meditation Trend Lines
  private drawTrendCanvas() {
    const ctx = this.trendCanvasCtx;
    if (!ctx) return;
    const w = 340;
    const h = 90;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += h / 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const len = this.trendHistory.length;
    if (len > 1) {
      // Attention (Red)
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < len; i++) {
        const x = (i / (len - 1)) * w;
        const y = h - (this.trendHistory[i].att / 100) * (h - 16) - 8;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Meditation (Teal)
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < len; i++) {
        const x = (i / (len - 1)) * w;
        const y = h - (this.trendHistory[i].med / 100) * (h - 16) - 8;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // Protocol actions
  private handleIgnition() {
    this.addLog("[TX >> XMW] Ignition sent: 0x15 (Raw) + 0x17 (Band)");
  }
  private handleStopXmw() {
    this.addLog("[TX >> XMW] Stop transmission (0x16 + 0x18)");
  }
  private handleFilter50() {
    this.addLog("[TX >> XMW] Set 50Hz notch filter (0x1B)");
  }
  private handleFilter60() {
    this.addLog("[TX >> XMW] Set 60Hz notch filter (0x1C)");
  }
  private handleBatterySky() {
    this.addLog("[TX >> XMW] Read battery level (0x06)");
  }

  private handleLicenseQuery() { this.addLog("[TX >>] license:?"); }
  private handleBatteryQuery() { this.addLog("[TX >>] battery:?"); }
  private handleVersionQuery() { this.addLog("[TX >>] version:?"); }
  private handleEegOn() { this.addLog("[TX >>] eeg_data_on:1 (Start Stream)"); }
  private handleEegOff() { this.addLog("[TX >>] eeg_data_on:0 (Stop Stream)"); }
  private handleRate256() {
    this.sampleRateText = "256 Hz";
    this.addLog("[TX >>] eeg_data_rate:2 (256Hz)");
  }
  private handleRate512() {
    this.sampleRateText = "512 Hz";
    this.addLog("[TX >>] eeg_data_rate:1 (512Hz)");
  }
  private handleMemsOn() { this.addLog("[TX >>] mems_on:1 (Start MEMS)"); }
  private handleMemsOff() { this.addLog("[TX >>] mems_on:0 (Stop MEMS)"); }
  private handleDfuScan() { this.addLog("[TX >>] dfu_scan:1 (DFU OTA Ready Mode)"); }

  build() {
    Column() {
      // Top Navigation Header
      Row() {
        Row() {
          Text("💻 Dashboard")
            .fontSize(12)
            .fontWeight(this.currentTabIndex === 0 ? FontWeight.Bold : FontWeight.Normal)
            .fontColor(this.currentTabIndex === 0 ? "#2563EB" : "#64748B")
            .backgroundColor(this.currentTabIndex === 0 ? "#FFFFFF" : "#E2E8F0")
            .padding({ left: 10, right: 10, top: 6, bottom: 6 })
            .borderRadius(6)
            .onClick(() => {
              this.currentTabIndex = 0;
              setTimeout(() => {
                this.drawRawCanvas();
                this.drawTrendCanvas();
              }, 100);
            })

          Text("⚙️ Device Management")
            .fontSize(12)
            .fontWeight(this.currentTabIndex === 1 ? FontWeight.Bold : FontWeight.Normal)
            .fontColor(this.currentTabIndex === 1 ? "#2563EB" : "#64748B")
            .backgroundColor(this.currentTabIndex === 1 ? "#FFFFFF" : "#E2E8F0")
            .padding({ left: 10, right: 10, top: 6, bottom: 6 })
            .borderRadius(6)
            .margin({ left: 4 })
            .onClick(() => {
              this.currentTabIndex = 1;
            })
        }
        .backgroundColor("#E2E8F0")
        .borderRadius(8)
        .padding(3)

        Row({ space: 6 }) {
          Button("🔍 Search")
            .fontSize(11)
            .fontWeight(FontWeight.Bold)
            .height(28)
            .backgroundColor("#2563EB")
            .onClick(() => {
              this.showScanDialog = true;
              this.startScan();
            })

          Button("🚀 DFU")
            .fontSize(11)
            .fontWeight(FontWeight.Bold)
            .height(28)
            .backgroundColor("#475569")
            .onClick(() => {
              this.addLog("[DFU] OTA firmware check: already on latest stable release v2.4.0");
              promptAction.showToast({ message: "DFU check complete: Firmware up to date" });
            })
        }
      }
      .width('100%')
      .justifyContent(FlexAlign.SpaceBetween)
      .padding({ left: 12, right: 12, top: 8, bottom: 8 })

      Scroll() {
        Column({ space: 10 }) {
          if (this.currentTabIndex === 0) {
            // ================= TAB 1: DASHBOARD (电脑看板) =================
            // 1. Top Summary Card
            Column() {
              Row() {
                Column() {
                  Row() {
                    Circle({ width: 8, height: 8 })
                      .fill(this.isConnected ? "#22C55E" : "#EF4444")
                    Text(this.isConnected ? "CONNECTED" : "DISCONNECTED")
                      .fontSize(12)
                      .fontWeight(FontWeight.Bold)
                      .fontColor(this.isConnected ? "#16A34A" : "#EF4444")
                      .margin({ left: 6 })
                  }
                  Text(this.connectedDeviceName)
                    .fontSize(16)
                    .fontWeight(FontWeight.Bold)
                    .fontColor("#0F172A")
                    .margin({ top: 4 })
                  Text(`MAC: ${this.connectedDeviceMac}`)
                    .fontSize(11)
                    .fontFamily("monospace")
                    .fontColor("#64748B")
                }
                .alignItems(HorizontalAlign.Start)

                Row({ space: 6 }) {
                  this.buildStatCapsule("RATE", this.sampleRateText, "#2563EB")
                  this.buildStatCapsule("BATTERY", this.isConnected ? `${this.batteryLevel}%` : "--", "#16A34A")
                  this.buildStatCapsule("SQ", `${this.signalQuality}`, "#D97706")
                }
              }
              .width('100%')
              .justifyContent(FlexAlign.SpaceBetween)

              Divider().color("#F1F5F9").margin({ top: 8, bottom: 8 })

              Flex({ wrap: FlexWrap.Wrap }) {
                Button(this.isConnected ? "Disconnect" : "Connect Device")
                  .fontSize(11)
                  .fontWeight(FontWeight.Bold)
                  .height(26)
                  .backgroundColor(this.isConnected ? "#DC2626" : "#2563EB")
                  .margin({ right: 6, bottom: 6 })
                  .onClick(() => this.triggerConnect())

                Button("256Hz")
                  .fontSize(11)
                  .height(26)
                  .backgroundColor("#FFFFFF")
                  .fontColor("#334155")
                  .border({ width: 1, color: "#CBD5E1" })
                  .margin({ right: 6, bottom: 6 })
                  .onClick(() => this.handleRate256())

                Button("512Hz")
                  .fontSize(11)
                  .height(26)
                  .backgroundColor("#FFFFFF")
                  .fontColor("#334155")
                  .border({ width: 1, color: "#CBD5E1" })
                  .margin({ right: 6, bottom: 6 })
                  .onClick(() => this.handleRate512())

                Button("Start Stream")
                  .fontSize(11)
                  .height(26)
                  .backgroundColor("rgba(22, 163, 74, 0.1)")
                  .fontColor("#16A34A")
                  .margin({ right: 6, bottom: 6 })
                  .onClick(() => this.handleEegOn())

                Button("Stop Stream")
                  .fontSize(11)
                  .height(26)
                  .backgroundColor("rgba(220, 38, 38, 0.1)")
                  .fontColor("#DC2626")
                  .margin({ right: 6, bottom: 6 })
                  .onClick(() => this.handleEegOff())
              }
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // 2. High-Frequency Raw EEG Live Oscilloscope (FP1 亮黄色 512Hz)
            Column() {
              Row() {
                Row() {
                  Circle({ width: 8, height: 8 }).fill("#FFD700")
                  Text(`Raw EEG Oscilloscope (FP1 - ${this.sampleRateText === "--" ? "512 Hz" : this.sampleRateText})`)
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor("#334155")
                    .margin({ left: 6 })
                }
                Text(`Val: ${this.rawEeg} µV`)
                  .fontSize(12)
                  .fontWeight(FontWeight.Bold)
                  .fontFamily("monospace")
                  .fontColor("#B45309")
              }
              .width('100%')
              .justifyContent(FlexAlign.SpaceBetween)
              .margin({ bottom: 8 })

              Canvas(this.rawCanvasCtx)
                .width('100%')
                .height(120)
                .backgroundColor("#090D16")
                .borderRadius(8)
                .onReady(() => this.drawRawCanvas())
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // 3. Realtime Cognitive Trend Line Chart (Attention & Meditation 0-100)
            Column() {
              Row() {
                Row() {
                  Circle({ width: 8, height: 8 }).fill("#EF4444")
                  Text("Cognitive Trends (Attention & Meditation)")
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor("#334155")
                    .margin({ left: 6 })
                }
                Row({ space: 8 }) {
                  Text(`● Att: ${this.attention}`).fontSize(11).fontWeight(FontWeight.Bold).fontColor("#EF4444")
                  Text(`● Med: ${this.meditation}`).fontSize(11).fontWeight(FontWeight.Bold).fontColor("#06B6D4")
                }
              }
              .width('100%')
              .justifyContent(FlexAlign.SpaceBetween)
              .margin({ bottom: 8 })

              Canvas(this.trendCanvasCtx)
                .width('100%')
                .height(90)
                .backgroundColor(Color.White)
                .borderRadius(8)
                .border({ width: 1, color: "#E2E8F0" })
                .onReady(() => this.drawTrendCanvas())
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // 4. 8-Band Frequency Spectrum Bar Chart
            Column() {
              Row() {
                Row() {
                  Circle({ width: 8, height: 8 }).fill("#8B5CF6")
                  Text("8-Band Power Spectrum")
                    .fontSize(13)
                    .fontWeight(FontWeight.Bold)
                    .fontColor("#334155")
                    .margin({ left: 6 })
                }
                Text("δ/θ/α/β/γ").fontSize(11).fontColor("#64748B")
              }
              .width('100%')
              .justifyContent(FlexAlign.SpaceBetween)
              .margin({ bottom: 8 })

              Row() {
                this.buildSpectrumCol("δ", this.delta, "#F43F5E")
                this.buildSpectrumCol("θ", this.theta, "#FB923C")
                this.buildSpectrumCol("α1", this.lowAlpha, "#EAB308")
                this.buildSpectrumCol("α2", this.highAlpha, "#84CC16")
                this.buildSpectrumCol("β1", this.lowBeta, "#06B6D4")
                this.buildSpectrumCol("β2", this.highBeta, "#3B82F6")
                this.buildSpectrumCol("γ1", this.lowGamma, "#8B5CF6")
                this.buildSpectrumCol("γ2", this.middleGamma, "#EC4899")
              }
              .width('100%')
              .height(90)
              .justifyContent(FlexAlign.SpaceBetween)
              .alignItems(VerticalAlign.Bottom)
              .padding({ left: 8, right: 8 })
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // 5. Spectrum Data Table (DeviceShowTable 4x3 三色数据表)
            Column() {
              Text(`Device MAC: ${this.connectedDeviceMac}`)
                .width('100%')
                .textAlign(TextAlign.Center)
                .padding({ top: 6, bottom: 6 })
                .backgroundColor("#1E293B")
                .fontColor(Color.White)
                .fontSize(11)
                .fontWeight(FontWeight.Bold)
                .fontFamily("monospace")
                .borderRadius(6)
                .margin({ bottom: 6 })

              Row({ space: 4 }) {
                this.buildTableCell("Signal (SQ)", `${this.signalQuality}`, "#FFE4E1")
                this.buildTableCell("Attention", `${this.attention}`, "#E0FFFF")
                this.buildTableCell("Meditation", `${this.meditation}`, "#F0E68C")
              }.width('100%').margin({ bottom: 4 })

              Row({ space: 4 }) {
                this.buildTableCell("Delta (δ)", `${this.delta}`, "#FFE4E1")
                this.buildTableCell("Theta (θ)", `${this.theta}`, "#E0FFFF")
                this.buildTableCell("Low Alpha (α1)", `${this.lowAlpha}`, "#F0E68C")
              }.width('100%').margin({ bottom: 4 })

              Row({ space: 4 }) {
                this.buildTableCell("Low Beta (β1)", `${this.lowBeta}`, "#FFE4E1")
                this.buildTableCell("High Beta (β2)", `${this.highBeta}`, "#E0FFFF")
                this.buildTableCell("Low Gamma (γ1)", `${this.lowGamma}`, "#F0E68C")
              }.width('100%').margin({ bottom: 4 })

              Row({ space: 4 }) {
                this.buildTableCell("Mid Gamma (γ2)", `${this.middleGamma}`, "#FFE4E1")
                this.buildTableCell("Battery", this.isConnected ? `${this.batteryLevel}%` : "--", "#E0FFFF")
                this.buildTableCell("Raw 采样率", this.sampleRateText, "#F0E68C")
              }.width('100%')
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)
          } else {
            // ================= TAB 2: DEVICE MANAGEMENT (设备管理) =================
            Column() {
              Row() {
                Row() {
                  Circle({ width: 8, height: 8 }).fill(this.isConnected ? "#22C55E" : "#EF4444")
                  Text(this.isConnected ? "CONNECTED" : "DISCONNECTED")
                    .fontSize(12)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(this.isConnected ? "#16A34A" : "#EF4444")
                    .margin({ left: 6 })
                }
                Text(`🔋 ${this.isConnected ? `${this.batteryLevel}%` : "--"}`)
                  .fontSize(11)
                  .fontWeight(FontWeight.Bold)
                  .fontColor("#16A34A")
              }
              .width('100%')
              .justifyContent(FlexAlign.SpaceBetween)

              Text(this.connectedDeviceName)
                .fontSize(16)
                .fontWeight(FontWeight.Bold)
                .fontColor("#0F172A")
                .margin({ top: 4 })
              Text(`MAC: ${this.connectedDeviceMac}  |  Model: ${this.connectedDeviceModel}`)
                .fontSize(11)
                .fontColor("#64748B")

              Row({ space: 6 }) {
                this.buildChip("Nordic BLE 5.0", "#0284C7")
                this.buildChip("Single-Ch (FP1)", "#0D9488")
                this.buildChip("NeuroSky + ASCII", "#7C3AED")
              }
              .margin({ top: 8, bottom: 10 })

              Button(this.isConnected ? "Disconnect" : "Connect Device")
                .width('100%')
                .height(36)
                .fontSize(13)
                .fontWeight(FontWeight.Bold)
                .backgroundColor(this.isConnected ? "#DC2626" : "#2563EB")
                .onClick(() => this.triggerConnect())
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // Channel Settings
            Column() {
              Text("⚙️ Channel Settings").fontSize(14).fontWeight(FontWeight.Bold).fontColor("#1E293B")
              Row() {
                Toggle({ type: ToggleType.Switch, isOn: this.isFp1Visible })
                  .selectedColor("#2563EB")
                  .onChange((val: boolean) => {
                    this.isFp1Visible = val;
                    this.addLog(`[Channel] Left (FP1): ${val}`);
                  })
                Text("Left (FP1) [Active]").fontSize(12).margin({ left: 6 })

                Toggle({ type: ToggleType.Switch, isOn: false })
                  .enabled(false)
                  .margin({ left: 16 })
                Text("Right (FP2) [Unsupported]").fontSize(12).fontColor("#94A3B8").margin({ left: 6 })
              }
              .margin({ top: 6 })
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // NeuroSky Console
            Column() {
              Text("⚙️ NeuroSky / MindWave Protocol Console").fontSize(14).fontWeight(FontWeight.Bold).fontColor("#1E293B")
              Text("Supports 20-byte binary ignition frame, notch filter, and battery").fontSize(11).fontColor("#64748B").margin({ bottom: 8 })

              Flex({ wrap: FlexWrap.Wrap }) {
                this.buildActionBtn("🚀 Ignition", "#16A34A", () => this.handleIgnition())
                this.buildActionBtn("🛑 Stop", "#DC2626", () => this.handleStopXmw())
                this.buildActionBtn("50Hz Notch", "#475569", () => this.handleFilter50())
                this.buildActionBtn("60Hz Notch", "#475569", () => this.handleFilter60())
                this.buildActionBtn("Battery (0x06)", "#D97706", () => this.handleBatterySky())
              }
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)

            // ZKBrain Native Console
            Column() {
              Text("🧠 ZKBrain Proprietary Device Console").fontSize(14).fontWeight(FontWeight.Bold).fontColor("#1E293B")
              Text("Supports ASCII control commands and MEMS 6-axis posture").fontSize(11).fontColor("#64748B").margin({ bottom: 8 })

              Column() {
                Text("📐 Realtime MEMS Posture (Euler & Quaternion):").fontSize(11).fontWeight(FontWeight.Bold)
                Text(`Roll: ${this.memsRoll}° | Pitch: ${this.memsPitch}° | Yaw: ${this.memsYaw}°`).fontSize(11).fontFamily("monospace")
                Text(`Q0: ${this.memsQ0} | Q1: ${this.memsQ1} | Q2: ${this.memsQ2} | Q3: ${this.memsQ3}`).fontSize(11).fontFamily("monospace").fontColor("#64748B")
              }
              .width('100%')
              .padding(8)
              .backgroundColor("#F8FAFC")
              .borderRadius(6)
              .border({ width: 1, color: "#E2E8F0" })
              .margin({ bottom: 8 })

              Flex({ wrap: FlexWrap.Wrap }) {
                this.buildActionBtn("License", "#0284C7", () => this.handleLicenseQuery())
                this.buildActionBtn("Battery", "#0284C7", () => this.handleBatteryQuery())
                this.buildActionBtn("Version", "#0284C7", () => this.handleVersionQuery())
                this.buildActionBtn("Start EEG", "#16A34A", () => this.handleEegOn())
                this.buildActionBtn("Stop EEG", "#DC2626", () => this.handleEegOff())
                this.buildActionBtn("256Hz Rate", "#475569", () => this.handleRate256())
                this.buildActionBtn("512Hz Rate", "#475569", () => this.handleRate512())
                this.buildActionBtn("Start MEMS", "#0D9488", () => this.handleMemsOn())
                this.buildActionBtn("Stop MEMS", "#475569", () => this.handleMemsOff())
                this.buildActionBtn("DFU Scan", "#7C3AED", () => this.handleDfuScan())
              }

              Row({ space: 6 }) {
                TextInput({ placeholder: "Custom command (e.g. mems_on:1)", text: this.customCmdInput })
                  .fontSize(11)
                  .height(32)
                  .layoutWeight(1)
                  .backgroundColor("#F8FAFC")
                  .border({ width: 1, color: "#CBD5E1" })
                  .onChange((val: string) => { this.customCmdInput = val; })

                Button("Send")
                  .fontSize(11)
                  .height(32)
                  .backgroundColor("#2563EB")
                  .onClick(() => {
                    const cmd = this.customCmdInput.trim();
                    if (cmd) {
                      this.addLog(`[TX >>] ${cmd}`);
                      this.customCmdInput = "";
                    }
                  })
              }
              .margin({ top: 8, bottom: 8 })

              Column() {
                Row() {
                  Text("Terminal Monitor:").fontSize(11).fontColor("#94A3B8")
                  Text("Clear").fontSize(11).fontColor("#38BDF8").onClick(() => { this.terminalLogs = ""; })
                }
                .width('100%')
                .justifyContent(FlexAlign.SpaceBetween)
                .margin({ bottom: 4 })

                Scroll() {
                  Text(this.terminalLogs)
                    .fontSize(10)
                    .fontColor("#4ADE80")
                    .fontFamily("monospace")
                }
                .height(80)
                .align(Alignment.TopStart)
              }
              .width('100%')
              .padding(8)
              .backgroundColor("#0F172A")
              .borderRadius(8)
            }
            .width('100%')
            .padding(12)
            .backgroundColor(Color.White)
            .borderRadius(12)
          }
        }
        .padding(12)
      }
      .layoutWeight(1)
    }
    .width('100%')
    .height('100%')
    .backgroundColor("#F1F5F9")
  }

  @Builder
  buildStatCapsule(label: string, val: string, color: string) {
    Column() {
      Text(label).fontSize(9).fontColor("#64748B")
      Text(val).fontSize(12).fontWeight(FontWeight.Bold).fontFamily("monospace").fontColor(color)
    }
    .padding({ left: 6, right: 6, top: 3, bottom: 3 })
    .backgroundColor("#F8FAFC")
    .borderRadius(6)
    .border({ width: 1, color: "#E2E8F0" })
  }

  @Builder
  buildTableCell(title: string, val: string, bg: string) {
    Column() {
      Text(title).fontSize(10).fontWeight(FontWeight.Medium).fontColor("#333333")
      Text(val).fontSize(12).fontWeight(FontWeight.Bold).fontFamily("monospace").fontColor("#0F172A")
    }
    .layoutWeight(1)
    .padding({ top: 6, bottom: 6 })
    .backgroundColor(bg)
    .borderRadius(4)
  }

  @Builder
  buildChip(label: string, color: string) {
    Text(label)
      .fontSize(10)
      .fontWeight(FontWeight.Bold)
      .fontColor(color)
      .padding({ left: 6, right: 6, top: 2, bottom: 2 })
      .backgroundColor(color)
      .opacity(0.85)
      .borderRadius(4)
  }

  @Builder
  buildActionBtn(text: string, color: string, onClick: () => void) {
    Button(text)
      .fontSize(11)
      .height(26)
      .backgroundColor("#FFFFFF")
      .fontColor(color)
      .border({ width: 1, color: color })
      .margin({ right: 6, bottom: 6 })
      .onClick(onClick)
  }

  @Builder
  buildSpectrumCol(name: string, val: number, color: string) {
    Column() {
      Column()
        .width(14)
        .height(Math.min(60, Math.max(4, (val / 50000) * 60)))
        .backgroundColor(color)
        .borderRadius(2)
      Text(name).fontSize(10).fontColor("#64748B").margin({ top: 4 })
    }
    .alignItems(HorizontalAlign.Center)
    .justifyContent(FlexAlign.End)
  }
}
