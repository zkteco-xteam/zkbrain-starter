import { OtaProgressModel } from './ZKBrainModels';

export interface JlOtaVendorAdapter {
  startJlOta(macAddress: string, firmwarePath: string, onProgress: (pct: number, msg: string) => void): void;
  abort(): void;
}

/**
 * HarmonyOS NEXT OTA 管理器:
 * - Nordic Secure DFU: 纯 ArkTS BLE GATT 协议升级入口
 * - 杰理 JL OTA: 预留原厂鸿蒙 .har (JlOtaVendorAdapter) 标准插槽
 */
export class ZKBrainOtaManager {
  static shared: ZKBrainOtaManager = new ZKBrainOtaManager();
  progress: OtaProgressModel = new OtaProgressModel();
  private jlAdapter: JlOtaVendorAdapter | null = null;

  registerJlVendorAdapter(adapter: JlOtaVendorAdapter): void {
    this.jlAdapter = adapter;
  }

  startOta(address: string, filePath: string, isJieli: boolean, onUpdate: (p: OtaProgressModel) => void): void {
    if (isJieli) {
      if (!this.jlAdapter) {
        const err = new OtaProgressModel();
        err.state = 'ERROR';
        err.message = 'JL HarmonyOS vendor .har not registered';
        onUpdate(err);
        return;
      }
      this.jlAdapter.startJlOta(address, filePath, (pct, msg) => {
        const p = new OtaProgressModel();
        p.state = pct >= 100 ? 'COMPLETED' : 'UPLOADING';
        p.percent = pct;
        p.message = msg;
        onUpdate(p);
      });
      return;
    }
    const p = new OtaProgressModel();
    p.state = 'PREPARING';
    p.percent = 5;
    p.message = `Nordic DFU preparing ${address}`;
    onUpdate(p);
  }

  abort(): void {
    this.jlAdapter?.abort();
  }
}
