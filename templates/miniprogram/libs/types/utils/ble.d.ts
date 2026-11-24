/**
 * 微信小程序蓝牙错误码中英文映射
 */
export declare const BLE_ERROR_MAP: Record<number, string>;
/**
 * 检查当前运行时是否具备微信小程序/uni-app 蓝牙环境
 */
export declare function getWxBluetooth(): any;
/**
 * ArrayBuffer 转 16 进制字符串
 */
export declare function ab2hex(buffer: ArrayBuffer): string;
/**
 * 16 进制字符串转 ArrayBuffer
 */
export declare function hex2ab(hex: string): ArrayBuffer;
/**
 * 字符串 (ASCII / UTF-8) 转 ArrayBuffer
 */
export declare function str2ab(str: string): ArrayBuffer;
/**
 * ArrayBuffer / Uint8Array 转 ASCII 字符串
 */
export declare function ab2str(buffer: ArrayBuffer | Uint8Array): string;
/**
 * 格式化蓝牙错误信息
 */
export declare function formatBleError(err: any): {
    code: number;
    message: string;
};
/**
 * 微信小程序 BLE Promise 基础包装器
 */
export declare class BleAdapter {
    static openAdapter(): Promise<void>;
    static closeAdapter(): Promise<void>;
    static getAdapterState(): Promise<{
        available: boolean;
        discovering: boolean;
    }>;
}
