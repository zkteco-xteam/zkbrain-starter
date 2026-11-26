import { FirmwarePackage, OtaProgress } from './types';
/**
 * 🌟 Nordic BLE DFU 纯 TypeScript 升级引擎 (支持 Secure DFU 0xFE59 与 Legacy DFU 0x1530)
 */
export declare class NordicSecureDfu {
    private deviceId;
    private firmware;
    private prn;
    private packetDelayMs;
    private retryCount;
    private onProgress?;
    private serviceUuid;
    private controlCharUuid;
    private packetCharUuid;
    private buttonlessCharUuid;
    private isLegacy;
    private isAborted;
    private mtu;
    private chunkSize;
    private responseResolver;
    private responseRejecter;
    private responseTimer;
    private onValueChangeCallback;
    constructor(deviceId: string, firmware: FirmwarePackage, options?: {
        prn?: number;
        packetDelayMs?: number;
        retryCount?: number;
        onProgress?: (progress: OtaProgress) => void;
    });
    /**
     * 引导辅助方法：向 Buttonless DFU 特征值 (8EC90003/8EC90004) 写入 0x01 请求设备切入 Bootloader 模式
     */
    static triggerButtonlessDfu(deviceId: string, serviceUuid?: string, buttonlessCharUuid?: string): Promise<void>;
    /**
     * 实例引导方法：若当前已连接并检测到 buttonlessCharUuid，则直接下发 0x01
     */
    triggerButtonlessDfu(): Promise<void>;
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
    private doSendControlCommandOnce;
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
    private cleanup;
    private delay;
}
