import { ble } from '@kit.ConnectivityKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { ZKBrainDeviceModel } from './ZKBrainModels';
import { ZKBrainParser } from './ZKBrainParser';

const NUS_SERVICE = '6E400001-B5A3-F393-E0A9-E50E24DCCA9E';
const NUS_WRITE_CHAR = '6E400002-B5A3-F393-E0A9-E50E24DCCA9E';
const NUS_NOTIFY_CHAR = '6E400003-B5A3-F393-E0A9-E50E24DCCA9E';
const BAS_SERVICE = '0000180F-0000-1000-8000-00805F9B34FB';
const BAS_BATTERY_CHAR = '00002A19-0000-1000-8000-00805F9B34FB';
const DIS_SERVICE = '0000180A-0000-1000-8000-00805F9B34FB';
const DIS_MODEL_CHAR = '00002A24-0000-1000-8000-00805F9B34FB';
const DIS_SERIAL_CHAR = '00002A25-0000-1000-8000-00805F9B34FB';

/**
 * HarmonyOS NEXT BLE 通信与自愈状态机 (1:1 对齐协议分流、标准电量 0x2A19、DIS SN 与厂商广播提取)。
 */
export class ZKBrainBleManager {
  private client: ble.GattClientDevice | null = null;
  private isSilentReconnecting: boolean = false;
  private scanTimer: number = -1;
  private discoveredMap: Map<string, ZKBrainDeviceModel> = new Map();

  onScanResult?: (devices: ZKBrainDeviceModel[]) => void;
  onStateChange?: (state: string, device: ZKBrainDeviceModel | null) => void;
  onPacket?: (bytes: Uint8Array) => void;
  onBattery?: (battery: number) => void;
  onDeviceUpdated?: (device: ZKBrainDeviceModel) => void;
  onLog?: (msg: string) => void;

  startScan(timeoutMs: number = 10000): void {
    this.discoveredMap.clear();
    try {
      ble.on('BLEDeviceFind', (results: ble.ScanResult[]) => {
        for (const item of results) {
          const name = item.deviceName || 'Unknown';
          if (this.matchesPrefix(name)) {
            const dev = new ZKBrainDeviceModel();
            dev.name = name;
            dev.address = item.deviceId;
            dev.rssi = item.rssi;
            dev.isNeuroSky = name.toLowerCase().includes('mindwave');
            if (item.data && item.data.byteLength > 0) {
              const advSn = ZKBrainParser.extractAdvSn(new Uint8Array(item.data));
              if (advSn.length > 0) {
                dev.sn = advSn;
              }
            }
            this.discoveredMap.set(dev.address, dev);
          }
        }
        this.onScanResult?.(Array.from(this.discoveredMap.values()));
      });
      ble.startBLEScan(null, { interval: 0, dutyMode: ble.ScanDuty.SCAN_MODE_LOW_LATENCY });
      this.onLog?.('[BLE] HarmonyOS scan started.');
      this.scanTimer = setTimeout(() => this.stopScan(), timeoutMs);
    } catch (e) {
      const err = e as BusinessError;
      this.onLog?.(`[BLE] Scan error ${err.code}: ${err.message}`);
    }
  }

  stopScan(): void {
    if (this.scanTimer >= 0) {
      clearTimeout(this.scanTimer);
      this.scanTimer = -1;
    }
    try {
      ble.off('BLEDeviceFind');
      ble.stopBLEScan();
    } catch {}
  }

  connect(device: ZKBrainDeviceModel): void {
    this.stopScan();
    this.onStateChange?.('CONNECTING', device);
    try {
      this.client = ble.createGattClientDevice(device.address);
      this.client.on('BLEConnectionStateChange', (st: ble.BLEConnectionChangeState) => {
        if (st.state === 2) {
          this.isSilentReconnecting = false;
          this.onStateChange?.('CONNECTED', device);
          this.setupNotifications(device);
        } else if (st.state === 0) {
          if (!this.isSilentReconnecting) {
            this.onStateChange?.('DISCONNECTED', null);
          }
        }
      });
      this.client.connect();
    } catch (e) {
      this.onLog?.(`[BLE] Connect failed: ${JSON.stringify(e)}`);
      this.onStateChange?.('DISCONNECTED', null);
    }
  }

  private async setupNotifications(device: ZKBrainDeviceModel): Promise<void> {
    if (!this.client) return;
    try {
      this.client.on('BLECharacteristicChange', (charChange: ble.BLECharacteristic) => {
        const bytes = new Uint8Array(charChange.characteristicValue);
        const charUuid = charChange.characteristicUuid.toUpperCase();
        if (charUuid.includes('2A19') && bytes.length > 0) {
          const bat = bytes[0] & 0xFF;
          this.onBattery?.(bat);
          return;
        }
        if (this.handleAsciiTelemetry(bytes, device)) {
          return;
        }
        this.onPacket?.(bytes);
      });

      const notifyChar: ble.BLECharacteristic = {
        serviceUuid: NUS_SERVICE,
        characteristicUuid: NUS_NOTIFY_CHAR,
        characteristicValue: new ArrayBuffer(0),
        descriptors: [],
      };
      await this.client.setCharacteristicChangeNotification(notifyChar, true);

      // 读取标准电池服务 (0x2A19) 与设备信息 (0x2A24 / 0x2A25)
      await this.readStandardMetadata(device);

      this.onStateChange?.('READY', device);

      // 协议分流点火包
      if (device.isNeuroSky) {
        this.writeBytes(new Uint8Array([0x15]));
        this.writeBytes(new Uint8Array([0x17]));
      } else {
        this.writeString('eeg_data_on:1,eeg_data_rate:2,mems_on:1;\n');
      }
    } catch (e) {
      this.onLog?.(`[BLE] Notify setup failed: ${JSON.stringify(e)}`);
    }
  }

  private async readStandardMetadata(device: ZKBrainDeviceModel): Promise<void> {
    if (!this.client) return;
    try {
      const batVal = await this.client.readCharacteristicValue({
        serviceUuid: BAS_SERVICE,
        characteristicUuid: BAS_BATTERY_CHAR,
        characteristicValue: new ArrayBuffer(0),
        descriptors: [],
      });
      const bArr = new Uint8Array(batVal.characteristicValue);
      if (bArr.length > 0) {
        this.onBattery?.(bArr[0] & 0xFF);
      }
      try {
        await this.client.setCharacteristicChangeNotification({
          serviceUuid: BAS_SERVICE,
          characteristicUuid: BAS_BATTERY_CHAR,
          characteristicValue: new ArrayBuffer(0),
          descriptors: [],
        }, true);
      } catch {}
    } catch {}

    try {
      const modelVal = await this.client.readCharacteristicValue({
        serviceUuid: DIS_SERVICE,
        characteristicUuid: DIS_MODEL_CHAR,
        characteristicValue: new ArrayBuffer(0),
        descriptors: [],
      });
      const mText = this.bytesToAscii(new Uint8Array(modelVal.characteristicValue)).trim();
      if (mText.length > 0) device.model = mText;
    } catch {}

    try {
      const snVal = await this.client.readCharacteristicValue({
        serviceUuid: DIS_SERVICE,
        characteristicUuid: DIS_SERIAL_CHAR,
        characteristicValue: new ArrayBuffer(0),
        descriptors: [],
      });
      const sText = this.bytesToAscii(new Uint8Array(snVal.characteristicValue)).trim();
      if (sText.length > 0) device.sn = sText;
    } catch {}

    this.onDeviceUpdated?.(device);
  }

  private handleAsciiTelemetry(bytes: Uint8Array, device: ZKBrainDeviceModel): boolean {
    if (bytes.length < 4 || bytes[0] === 0xAA || bytes[0] === 0x55 || bytes[0] === 0x77) return false;
    for (let i = 0; i < bytes.length; i++) {
      const v = bytes[i] & 0xFF;
      if (!((v >= 32 && v <= 126) || v === 10 || v === 13 || v === 0)) return false;
    }
    const text = this.bytesToAscii(bytes).trim();
    const lower = text.toLowerCase();
    if (lower.startsWith('battery:')) {
      const bat = parseInt(text.substring(text.indexOf(':') + 1).trim(), 10);
      if (!isNaN(bat)) this.onBattery?.(bat);
      return true;
    }
    if (lower.startsWith('sn:')) {
      const snStr = text.substring(text.indexOf(':') + 1).trim();
      if (snStr.length > 0) {
        device.sn = snStr;
        this.onDeviceUpdated?.(device);
      }
      return true;
    }
    return false;
  }

  private bytesToAscii(bytes: Uint8Array): string {
    let s = '';
    for (let i = 0; i < bytes.length; i++) {
      const c = bytes[i] & 0xFF;
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s;
  }

  writeString(ascii: string): void {
    const buf = new Uint8Array(ascii.length);
    for (let i = 0; i < ascii.length; i++) buf[i] = ascii.charCodeAt(i) & 0xFF;
    this.writeBytes(buf);
  }

  writeBytes(data: Uint8Array): void {
    if (!this.client) return;
    const c: ble.BLECharacteristic = {
      serviceUuid: NUS_SERVICE,
      characteristicUuid: NUS_WRITE_CHAR,
      characteristicValue: data.buffer.slice(0),
      descriptors: [],
    };
    this.client.writeCharacteristicValue(c, ble.GattWriteType.WRITE_NO_RESPONSE);
  }

  disconnect(): void {
    this.isSilentReconnecting = false;
    try {
      this.client?.disconnect();
      this.client?.close();
    } catch {}
    this.client = null;
    this.onStateChange?.('DISCONNECTED', null);
  }

  private matchesPrefix(name: string): boolean {
    const prefixes = ['ZKBrain', 'XMind', 'XFocus', 'XSleep', 'BrainLink', 'MindWave', 'MW', 'TGAM', 'XM', 'XF'];
    const lower = name.toLowerCase();
    for (const p of prefixes) {
      if (lower.startsWith(p.toLowerCase())) return true;
    }
    return false;
  }
}
