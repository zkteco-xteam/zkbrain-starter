export declare const DEFAULT_CONFIG: {
    whiteListPrefixes: string[];
    jieliBrainPrefixes: string[];
    audioBciPrefixes: string[];
    watchPrefixes: string[];
    headsetPrefixes: string[];
    scentPrefixes: string[];
    serviceUuid: string;
    readUuid: string;
    writeUuid: string;
    connectTimeout: number;
    enableDebugLog: boolean;
    autoReconnect: boolean;
    autoEnableRawWave: boolean;
};
export declare const NOTIFY_CHAR_UUID_PATTERNS: string[];
export declare const WRITE_CHAR_UUID_PATTERNS: string[];
export declare const PROTOCOL_SYNC_BYTE_1 = 170;
export declare const PROTOCOL_SYNC_BYTE_2 = 170;
export declare const PROTOCOL_SYNC_EXT_BYTE_2 = 187;
export declare const CODE_SIGNAL = 2;
export declare const CODE_HEARTRATE = 3;
export declare const CODE_ATTENTION = 4;
export declare const CODE_MEDITATION = 5;
export declare const CODE_PREFERENCE = 6;
export declare const CODE_BATTERY = 7;
export declare const CODE_EXTENDED_STATUS = 8;
export declare const CODE_RAW_DATA = 128;
export declare const CODE_EEG_POWER = 131;
export interface ParserCallbacks {
    onBrainData: (data: any) => void;
    onRawWave: (rawWave: number) => void;
}
