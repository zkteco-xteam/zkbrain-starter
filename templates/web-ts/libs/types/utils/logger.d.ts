declare class Logger {
    private debugEnabled;
    private prefix;
    setDebug(enabled: boolean): void;
    isDebug(): boolean;
    log(...args: any[]): void;
    info(...args: any[]): void;
    warn(...args: any[]): void;
    error(...args: any[]): void;
    hex(label: string, buffer: ArrayBuffer | Uint8Array): void;
}
export declare const logger: Logger;
export {};
