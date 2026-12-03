export interface ZKBrainAdvPayload {
    manufacturerId: string;
    sn: string;
    rawSnHex: string;
    isProvisioningDevice: boolean;
    isBound: boolean;
    protocolVersion: number;
}
/**
 * 17 字节厂商自定义 BLE 广播载荷解析器 (1:1 对齐 KMP / 小程序端 ZKBrainAdvParser)
 */
export declare class ZKBrainAdvParser {
    static parseManufacturerData(bytes: Uint8Array): ZKBrainAdvPayload | null;
}
