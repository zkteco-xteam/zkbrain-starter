/**
 * 检查当前浏览器环境是否支持 Web Bluetooth API
 */
export declare function isWebBluetoothSupported(): boolean;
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
 * 格式化 Web 蓝牙错误信息
 */
export declare function formatWebBleError(err: any): {
    code: number;
    message: string;
    originalError?: any;
};
