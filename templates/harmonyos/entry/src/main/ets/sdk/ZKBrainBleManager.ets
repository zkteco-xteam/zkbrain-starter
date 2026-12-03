import { ble } from '@kit.ConnectivityKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { ZKBrainDeviceModel } from './ZKBrainModels';

const NUS_SERVICE = '6E400001-B5A3-F393-E0A9-E50E24DCCA9E';
const NUS_WRITE_CHAR = '6E400002-B5A3-F393-E0A9-E50E24DCCA9E';
const NUS_NOTIFY_CHAR = '6E400003-B5A3-F393-E0A9-E50E24DCCA9E';

/**
 * HarmonyOS NEXT BLE 通信与自愈状态机 (1:1 对齐协议分流与看门狗准则)。
 */
export class ZKBrainBleManager {
  private client: ble.GattClientDevice | null = null;
  private isSilentReconnecting: boolean = false;
  private scanTimer: number = -1;
  private discoveredMap: Map<string, ZKBrainDeviceModel> = new Map();

  onScanResult?: (devices: ZKBrainDeviceModel[]) => void;
  onStateChange?: (state: string, device: ZKBrainDeviceModel | null) => void;
  onPacket?: (bytes: Uint8Array) => void;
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
        this.onPacket?.(bytes);
      });
      const notifyChar: ble.BLECharacteristic = {
        serviceUuid: NUS_SERVICE,
        characteristicUuid: NUS_NOTIFY_CHAR,
        characteristicValue: new ArrayBuffer(0),
        descriptors: [],
      };
      await this.client.setCharacteristicChangeNotification(notifyChar, true);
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
