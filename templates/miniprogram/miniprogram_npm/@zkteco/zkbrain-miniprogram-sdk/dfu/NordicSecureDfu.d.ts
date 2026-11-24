import { FirmwarePackage, OtaProgress } from './types';
/**
 * 🌟 Nordic BLE DFU 纯 TypeScript 升级引擎 (支持 Secure DFU 0xFE59 与 Legacy DFU 0x1530)
 */
export declare class NordicSecureDfu {
    private deviceId;
    private firmware;
    private prn;
    private onProgress?;
    private serviceUuid;
    private controlCharUuid;
    private packetCharUuid;
    private isLegacy;
    private isAborted;
    private mtu;
    private chunkSize;
    private responseResolver;
    private responseRejecter;
    private responseTimer;
    constructor(deviceId: string, firmware: FirmwarePackage, options?: {
        prn?: number;
        onProgress?: (progress: OtaProgress) => void;
    });
    /**
     * 中止当前升级流程
     */
    abort(): void;
    /**
     * 执行完整的 DFU 升级流程
     */
    execute(): Promise<void>;
    private connectAndDiscover;
    private setupMtuAndNotify;
    private sendControlCommand;
    private handleControlResponse;
    private writePacketChunk;
    private setPacketReceiptNotification;
    /**
     * 写入 Command Object (Init Packet)
     */
    private writeCommandObject;
    /**
     * 写入 Data Objects (Firmware Image)
     */
    private writeDataObjects;
    private verifyChecksum;
    private executeObject;
    private reportProgress;
    private cleanTimer;
    private delay;
}
