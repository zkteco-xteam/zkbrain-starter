import { FirmwarePackage, OtaProgress } from './types';
export declare const SECURE_DFU_SERVICE_UUID = "0000fe59-0000-1000-8000-00805f9b34fb";
export declare const SECURE_DFU_CONTROL_CHAR_UUID = "8ec90001-f315-4f60-9fb0-d4440b2e0f16";
export declare const SECURE_DFU_PACKET_CHAR_UUID = "8ec90002-f315-4f60-9fb0-d4440b2e0f16";
export declare const SECURE_DFU_BUTTONLESS_CHAR_UUID = "8ec90003-f315-4f60-9fb0-d4440b2e0f16";
export declare const SECURE_DFU_BUTTONLESS_BONDED_CHAR_UUID = "8ec90004-f315-4f60-9fb0-d4440b2e0f16";
export declare const LEGACY_DFU_SERVICE_UUID = "00001530-1212-efde-1523-785feabcd123";
export declare const LEGACY_DFU_CONTROL_CHAR_UUID = "00001531-1212-efde-1523-785feabcd123";
export declare const LEGACY_DFU_PACKET_CHAR_UUID = "00001532-1212-efde-1523-785feabcd123";
/**
 * 🌟 Web Bluetooth 交互式 Nordic Secure DFU 客户端引擎
 *
 * 🌟 核心技术边界与两阶段升级流程规范说明：
 * 1. 【用户手势约束 (User Gesture)】：
 *    依据 W3C Web Bluetooth 规范，出于用户隐私安全，navigator.bluetooth.requestDevice()
 *    必须由明确的用户点击/按键手势（User Gesture）直接同步触发，网页后台脚本无法无感自动扫描连接新外设。
 * 2. 【Bootloader 断连迁移机制】：
 *    Nordic 芯片在 Application 模式下接收引导指令（如 0x01 或 0xF6）后，将复位重启进入 Bootloader 模式。
 *    重启会导致当前的物理 GATT 连接立即被底层断开（触发 gattserverdisconnected 事件）。
 *    在 Bootloader 模式下，设备广播名变更为 "DfuTarg"（部分固件甚至 MAC+1），原蓝牙句柄彻底失效。
 * 3. 【两阶段交互式升级设计 (Two-Stage Interaction)】：
 *    - 阶段 1 (引导就绪)：在应用连接状态下调用 triggerButtonlessDfu() 下发切入指令，提示设备正在重启；
 *    - 阶段 2 (二次手势连接传输)：设备断连后，页面弹出二次确认窗口（如“设备已进入升级模式，请点击确认连接”），
 *      用户点击按钮触发 requestDevice({ filters: [{ services: [SECURE_DFU_SERVICE_UUID] }] }) 选取 DfuTarg 设备，
 *      获取新的 BluetoothDevice 句柄后传入本类执行 execute() 固件传输。
 * 4. 【分包流控与 MTU 防拥塞】：
 *    Web Bluetooth API 未开放类似 Android 的 requestMtu() 接口，为确保跨平台兼容性，
 *    分包大小保守设定为 20 字节，包间加入 15ms 微延时流控 (packetDelayMs)，避免桌面驱动层缓冲区溢出。
 */
export declare class NordicSecureDfu {
    private device;
    private server;
    private firmware;
    private prn;
    private packetDelayMs;
    private retryCount;
    private onProgress?;
    private serviceUuid;
    private controlChar;
    private packetChar;
    private buttonlessChar;
    private isLegacy;
    private isAborted;
    private chunkSize;
    private responseResolver;
    private responseRejecter;
    private responseTimer;
    private onValueChangedHandler;
    constructor(device: any, firmware: FirmwarePackage, options?: {
        prn?: number;
        packetDelayMs?: number;
        retryCount?: number;
        onProgress?: (progress: OtaProgress) => void;
    });
    /**
     * 中止当前升级流程
     */
    abort(): void;
    /**
     * 引导辅助方法：向已连接设备的 Buttonless 特征值写入 0x01 请求设备切入 Bootloader
     */
    static triggerButtonlessDfu(serverOrDevice: any, serviceUuid?: string, buttonlessCharUuid?: string): Promise<void>;
    /**
     * 执行完整的 Web Bluetooth DFU 升级流程
     */
    execute(): Promise<void>;
    private connectAndDiscover;
    private setupControlChannel;
    private handleControlResponse;
    private sendControlCommand;
    private writePacketChunk;
    private setPacketReceiptNotification;
    private writeCommandObject;
    private writeDataObjects;
    private verifyChecksum;
    private executeObject;
    private reportProgress;
    private cleanTimer;
    private cleanup;
    private delay;
}
