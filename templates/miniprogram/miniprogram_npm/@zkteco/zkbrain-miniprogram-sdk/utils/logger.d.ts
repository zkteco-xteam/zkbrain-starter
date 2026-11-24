/**
 * SDK 统一日志记录器（支持生产静默与调试脱敏）
 */
declare class Logger {
    private debugEnabled;
    private readonly prefix;
    setDebug(enabled: boolean): void;
    info(message: string, ...args: any[]): void;
    warn(message: string, ...args: any[]): void;
    error(message: string, ...args: any[]): void;
    debug(message: string, ...args: any[]): void;
}
export declare const logger: Logger;
export {};
