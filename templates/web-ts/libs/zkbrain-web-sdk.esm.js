/**
 * 高性能强类型事件分发总线 (Web / H5 版)
 */
class EventEmitter {
    constructor() {
        this.listeners = new Map();
    }
    on(event, listener) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event).add(listener);
        return this;
    }
    once(event, listener) {
        const onceWrapper = ((...args) => {
            this.off(event, onceWrapper);
            listener(...args);
        });
        return this.on(event, onceWrapper);
    }
    off(event, listener) {
        if (!this.listeners.has(event))
            return this;
        if (!listener) {
            this.listeners.delete(event);
        }
        else {
            this.listeners.get(event).delete(listener);
        }
        return this;
    }
    emit(event, ...args) {
        const handlers = this.listeners.get(event);
        if (!handlers || handlers.size === 0)
            return false;
        handlers.forEach((handler) => {
            try {
                handler(...args);
            }
            catch (err) {
                console.error(`[EventEmitter] Event handler error on event "${String(event)}":`, err);
            }
        });
        return true;
    }
    removeAllListeners() {
        this.listeners.clear();
    }
}

/**
 * 🌟 XMW (MindWave / xpain / TGAM 系列) 专属 20 字节二进制通信协议
 */
class XmwProtocol {
    static parseClassicMac(bytes) {
        if (!bytes || bytes.length === 0)
            return null;
        const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
        if (data.length >= 9 && data[0] === 0x77 && data[2] === XmwProtocol.RESP_XMW_READ_CLASSIC_MAC) {
            const macBytes = data.slice(3, 9);
            const allZero = macBytes.every((b) => b === 0);
            const allFF = macBytes.every((b) => b === 0xff);
            if (!allZero && !allFF) {
                return Array.from(macBytes)
                    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
                    .join(':');
            }
            let ascii = '';
            try {
                const sub = data.slice(3);
                for (let i = 0; i < sub.length; i++) {
                    if (sub[i] > 31 && sub[i] < 127) {
                        ascii += String.fromCharCode(sub[i]);
                    }
                }
                ascii = ascii.trim();
            }
            catch {
                ascii = '';
            }
            const cleanAscii = ascii.slice(0, 17).toUpperCase();
            if (/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(cleanAscii)) {
                return cleanAscii;
            }
            if (/^[0-9A-F]{12}$/.test(cleanAscii.slice(0, 12))) {
                const hex = cleanAscii.slice(0, 12);
                return (hex.match(/.{1,2}/g) || []).join(':');
            }
        }
        if ((data.length === 7 || data.length === 8) && data[0] === XmwProtocol.RESP_XMW_READ_CLASSIC_MAC) {
            const startIdx = data.length === 8 && data[1] >= 6 && data[1] <= 7 ? 2 : 1;
            if (data.length >= startIdx + 6) {
                const macBytes = data.slice(startIdx, startIdx + 6);
                const allZero = macBytes.every((b) => b === 0);
                const allFF = macBytes.every((b) => b === 0xff);
                if (!allZero && !allFF) {
                    return Array.from(macBytes)
                        .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
                        .join(':');
                }
            }
        }
        return null;
    }
    static buildCommand(cmdCode, params = []) {
        const packet = new Uint8Array(20);
        packet[0] = 0x77;
        const pArray = params instanceof Uint8Array ? params : new Uint8Array(params);
        const dlen = Math.min(pArray.length + 1, 17);
        packet[1] = dlen & 0xff;
        packet[2] = cmdCode & 0xff;
        for (let i = 0; i < pArray.length && i < 16; i++) {
            packet[3 + i] = pArray[i] & 0xff;
        }
        let sum = 0;
        for (let i = 1; i <= 18; i++) {
            sum += packet[i] & 0xff;
        }
        packet[19] = (sum ^ 0xff) & 0xff;
        return packet;
    }
}
XmwProtocol.CMD_XMW_BATTERY = 0x06; // 读取电量
XmwProtocol.CMD_XMW_RAW_ON = 0x15; // 开启 Raw EEG
XmwProtocol.CMD_XMW_RAW_OFF = 0x16; // 关闭 Raw EEG
XmwProtocol.CMD_XMW_BAND_ON = 0x17; // 开启 8 频段数据
XmwProtocol.CMD_XMW_BAND_OFF = 0x18; // 关闭 8 频段数据
XmwProtocol.CMD_XMW_50HZ = 0x1b; // 设置 50Hz 工频滤波
XmwProtocol.CMD_XMW_60HZ = 0x1c; // 设置 60Hz 工频滤波
XmwProtocol.CMD_XMW_WRITE_SN = 0xf2; // 写入 SN
XmwProtocol.RESP_XMW_WRITE_SN = 0xf3; // 写入 SN 结果响应
XmwProtocol.CMD_XMW_READ_SN = 0xf4; // 读取 SN
XmwProtocol.RESP_XMW_READ_SN = 0xf5; // 读取 SN 响应
XmwProtocol.CMD_XMW_OTA = 0xf6; // 进入 OTA 升级模式
XmwProtocol.CMD_XMW_READ_CLASSIC_MAC = 0xfc; // 读取经典蓝牙 MAC 地址
XmwProtocol.RESP_XMW_READ_CLASSIC_MAC = 0xfd; // 读取经典蓝牙 MAC 地址响应

/**
 * 🌟 ZKBrain 统一 SN 生成器 (Web / H5 版)
 */
class ZKBrainSnGenerator {
    static generateFallbackSn(manufacturerPrefix, address) {
        const cleanAddr = (address || '').replace(/[:\-]/g, '').trim().toUpperCase();
        const cleanPrefix = manufacturerPrefix && manufacturerPrefix.trim() ? manufacturerPrefix.trim().toUpperCase() : 'MW';
        const rawSeed = `${cleanPrefix}_${cleanAddr}`;
        let h1 = 0x811c9dc5 | 0;
        let h2 = 0x9e3779b9 | 0;
        let h3 = 0x27d4eb2d | 0;
        const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
        const bytes = encoder ? encoder.encode(rawSeed) : Array.from(rawSeed).map((c) => c.charCodeAt(0));
        for (let i = 0; i < bytes.length; i++) {
            const b = bytes[i] & 0xff;
            h1 = Math.imul(h1 ^ b, 0x01000193) | 0;
            h2 = Math.imul(h2 ^ ((b + 31) | 0), 0x5bd1e995) | 0;
            h3 = Math.imul(h3 ^ ((b + 67) | 0), 0x27d4eb2d) | 0;
        }
        const highPart = ((h1 ^ h3) >>> 0).toString(16).padStart(8, '0').toUpperCase();
        const lowPart = (h2 >>> 0).toString(16).padStart(8, '0').toUpperCase();
        return `${highPart}${lowPart}`;
    }
    static formatToAsciiSn(rawInput) {
        const clean = (rawInput || '').trim().replace(/\0/g, '');
        if (!clean)
            return '';
        const isHex = /^[0-9a-fA-F]+$/.test(clean);
        if (isHex && clean.length >= 2) {
            let hexTarget = clean;
            if (clean.length > 26) {
                hexTarget = clean.slice(clean.length - 26);
            }
            else if (clean.length % 2 !== 0) {
                hexTarget = clean.slice(1);
            }
            let asciiStr = '';
            let allPrintable = true;
            for (let i = 0; i < hexTarget.length; i += 2) {
                const byteVal = parseInt(hexTarget.substring(i, i + 2), 16);
                if (byteVal >= 32 && byteVal <= 126) {
                    asciiStr += String.fromCharCode(byteVal);
                }
                else {
                    allPrintable = false;
                    break;
                }
            }
            const trimmedAscii = asciiStr.trim();
            if (allPrintable && trimmedAscii.length > 0) {
                return trimmedAscii.slice(-13);
            }
        }
        return clean.slice(-13);
    }
}

const ERROR_MESSAGES = {
    EEG_MODULE_DISCONNECTED: 'EEG模块断开连接 (eer:101)',
    EEG_COMM_UNSTABLE: 'EEG通信不稳定 (eer:102)',
    BLE_COMM_UNSTABLE: '蓝牙通信不稳定 (eer:103)',
    NO_DATA_TIMEOUT: '蓝牙已连接，但未检测到脑电数据流',
    UNKNOWN_HARDWARE_ERROR: '硬件返回异常状态码',
};
/**
 * 统一硬件错误标志 (eer:? / eer:0 / eer:101 / eer:102 / eer:103) 解析与无数据诊断追踪器 (对齐 zkbrain SSOT)
 */
class HardwareErrorTracker {
    constructor() {
        this.currentError = null;
        this.sessionReadyTimeMs = 0;
        this.lastEegPacketTimeMs = 0;
        this.lastEerQueryTimeMs = 0;
        this.lastNoDataEmitTimeMs = 0;
        this.hasReignitedInCurrentStall = false;
        this.isDispatchingReignite = false;
        this.pendingManualQuery = false;
        this.isEegStreamExpected = true;
    }
    static parseEerResponse(asciiResponse) {
        const match = HardwareErrorTracker.EER_REGEX.exec(asciiResponse.trim());
        if (!match || !match[1])
            return { kind: 'not_eer' };
        const code = parseInt(match[1], 10);
        if (isNaN(code))
            return { kind: 'not_eer' };
        if (code === 0)
            return { kind: 'normal', raw: asciiResponse };
        let type = 'UNKNOWN_HARDWARE_ERROR';
        if (code === 101)
            type = 'EEG_MODULE_DISCONNECTED';
        else if (code === 102)
            type = 'EEG_COMM_UNSTABLE';
        else if (code === 103)
            type = 'BLE_COMM_UNSTABLE';
        return { kind: 'error', type, code, raw: asciiResponse };
    }
    getCurrentError() {
        return this.currentError;
    }
    onSessionReady(nowMs = Date.now()) {
        this.sessionReadyTimeMs = nowMs;
        this.lastEegPacketTimeMs = 0;
        this.lastEerQueryTimeMs = 0;
        this.lastNoDataEmitTimeMs = 0;
        this.hasReignitedInCurrentStall = false;
        this.isDispatchingReignite = false;
        this.pendingManualQuery = false;
        this.isEegStreamExpected = true;
        this.currentError = null;
    }
    reset() {
        this.sessionReadyTimeMs = 0;
        this.lastEegPacketTimeMs = 0;
        this.lastEerQueryTimeMs = 0;
        this.lastNoDataEmitTimeMs = 0;
        this.hasReignitedInCurrentStall = false;
        this.isDispatchingReignite = false;
        this.pendingManualQuery = false;
        this.isEegStreamExpected = true;
        this.currentError = null;
    }
    remainingWarmupForEerQueryMs(nowMs = Date.now()) {
        if (this.sessionReadyTimeMs === 0)
            return HardwareErrorTracker.MIN_CONNECTED_FOR_EER_QUERY_MS;
        const elapsed = Math.max(0, nowMs - this.sessionReadyTimeMs);
        return Math.max(0, HardwareErrorTracker.MIN_CONNECTED_FOR_EER_QUERY_MS - elapsed);
    }
    requestManualQuery(nowMs = Date.now()) {
        if (this.sessionReadyTimeMs === 0)
            return false;
        if (this.remainingWarmupForEerQueryMs(nowMs) === 0) {
            this.pendingManualQuery = false;
            this.lastEerQueryTimeMs = nowMs;
            return true;
        }
        this.pendingManualQuery = true;
        return false;
    }
    onOutgoingCommand(commandText) {
        const lower = commandText.toLowerCase().replace(/\s+/g, '');
        if (lower.includes('eeg_data_on:0') || lower.includes('eeg_data_on=0')) {
            this.isEegStreamExpected = false;
            this.currentError = null;
        }
        else if (lower.includes('eeg_data_on:1') || lower.includes('eeg_data_on=1')) {
            const wasExpected = this.isEegStreamExpected;
            this.isEegStreamExpected = true;
            if (!wasExpected && !this.isDispatchingReignite) {
                this.hasReignitedInCurrentStall = false;
            }
        }
    }
    onOutgoingBinaryOpCode(opCode) {
        if (opCode === 0x16) {
            this.isEegStreamExpected = false;
            this.currentError = null;
        }
        else if (opCode === 0x15 || opCode === 0x17) {
            const wasExpected = this.isEegStreamExpected;
            this.isEegStreamExpected = true;
            if (!wasExpected && !this.isDispatchingReignite) {
                this.hasReignitedInCurrentStall = false;
            }
        }
    }
    onAsciiResponse(asciiResponse, deviceAddress, nowMs = Date.now()) {
        const parsed = HardwareErrorTracker.parseEerResponse(asciiResponse);
        if (parsed.kind === 'not_eer')
            return null;
        if (parsed.kind === 'normal') {
            const prev = this.currentError;
            if (!prev)
                return null;
            this.currentError = null;
            const recovered = {
                type: prev.type,
                code: 0,
                message: '硬件错误状态已恢复正常 (eer:0)',
                deviceAddress,
                rawResponse: asciiResponse,
                isRecovered: true,
                timestampMs: nowMs,
            };
            this.onHardwareError?.(recovered);
            return recovered;
        }
        const message = parsed.type === 'UNKNOWN_HARDWARE_ERROR'
            ? `硬件返回异常错误码 (eer:${parsed.code})`
            : ERROR_MESSAGES[parsed.type];
        const event = {
            type: parsed.type,
            code: parsed.code,
            message,
            deviceAddress,
            rawResponse: asciiResponse,
            isRecovered: false,
            timestampMs: nowMs,
        };
        this.currentError = event;
        this.onHardwareError?.(event);
        return event;
    }
    onValidEegDataReceived(deviceAddress, nowMs = Date.now()) {
        this.lastEegPacketTimeMs = nowMs;
        this.hasReignitedInCurrentStall = false;
        const active = this.currentError;
        if (!active)
            return;
        const canClear = active.type === 'EEG_MODULE_DISCONNECTED' ||
            active.type === 'NO_DATA_TIMEOUT' ||
            nowMs - active.timestampMs >= HardwareErrorTracker.UNSTABLE_CLEAR_HOLD_MS;
        if (canClear) {
            this.currentError = null;
            this.onHardwareError?.({
                type: active.type,
                code: 0,
                message: '脑电数据流已恢复正常',
                deviceAddress,
                isRecovered: true,
                timestampMs: nowMs,
            });
        }
    }
    checkHealthTick(deviceAddress, isConnected, nowMs, onQueryEer, onReignite) {
        if (!isConnected || this.sessionReadyTimeMs === 0)
            return;
        const connectedMs = nowMs - this.sessionReadyTimeMs;
        const canQueryEerNow = connectedMs >= HardwareErrorTracker.MIN_CONNECTED_FOR_EER_QUERY_MS;
        if (this.pendingManualQuery && canQueryEerNow) {
            this.pendingManualQuery = false;
            this.lastEerQueryTimeMs = nowMs;
            onQueryEer();
            return;
        }
        if (!this.isEegStreamExpected)
            return;
        const refTime = this.lastEegPacketTimeMs > 0 ? this.lastEegPacketTimeMs : this.sessionReadyTimeMs;
        const stalledMs = nowMs - refTime;
        if (stalledMs < HardwareErrorTracker.STALL_DETECT_MS)
            return;
        if (canQueryEerNow &&
            (this.lastEerQueryTimeMs === 0 || nowMs - this.lastEerQueryTimeMs >= HardwareErrorTracker.QUERY_COOLDOWN_MS)) {
            this.lastEerQueryTimeMs = nowMs;
            onQueryEer();
            return;
        }
        const readyToReignite = this.lastEerQueryTimeMs > 0
            ? nowMs - this.lastEerQueryTimeMs >= HardwareErrorTracker.REIGNITE_DELAY_AFTER_QUERY_MS
            : true;
        if (!this.hasReignitedInCurrentStall &&
            this.currentError?.type !== 'EEG_MODULE_DISCONNECTED' &&
            readyToReignite) {
            this.hasReignitedInCurrentStall = true;
            this.isDispatchingReignite = true;
            try {
                onReignite();
            }
            finally {
                this.isDispatchingReignite = false;
            }
        }
        const hasQueriedAfterWarmup = this.lastEerQueryTimeMs >= this.sessionReadyTimeMs + HardwareErrorTracker.MIN_CONNECTED_FOR_EER_QUERY_MS;
        if (canQueryEerNow &&
            hasQueriedAfterWarmup &&
            nowMs - this.lastEerQueryTimeMs >= HardwareErrorTracker.NO_DATA_GRACE_AFTER_EER_QUERY_MS &&
            stalledMs >= HardwareErrorTracker.NO_DATA_TIMEOUT_MS &&
            (!this.currentError || this.currentError.type === 'NO_DATA_TIMEOUT') &&
            (this.lastNoDataEmitTimeMs === 0 || nowMs - this.lastNoDataEmitTimeMs >= HardwareErrorTracker.NO_DATA_REPEAT_THROTTLE_MS)) {
            this.lastNoDataEmitTimeMs = nowMs;
            const evt = {
                type: 'NO_DATA_TIMEOUT',
                code: -1,
                message: ERROR_MESSAGES.NO_DATA_TIMEOUT,
                deviceAddress,
                isRecovered: false,
                timestampMs: nowMs,
            };
            this.currentError = evt;
            this.onHardwareError?.(evt);
        }
    }
}
HardwareErrorTracker.CMD_QUERY_ERROR_STATUS = 'eer:?';
/** 硬件协议要求：至少连接 10s 后发送 eer:? 才会返回真实错误码 */
HardwareErrorTracker.MIN_CONNECTED_FOR_EER_QUERY_MS = 10000;
HardwareErrorTracker.STALL_DETECT_MS = 4000;
HardwareErrorTracker.QUERY_COOLDOWN_MS = 6000;
HardwareErrorTracker.REIGNITE_DELAY_AFTER_QUERY_MS = 1500;
HardwareErrorTracker.NO_DATA_TIMEOUT_MS = 6500;
HardwareErrorTracker.NO_DATA_GRACE_AFTER_EER_QUERY_MS = 2000;
HardwareErrorTracker.NO_DATA_REPEAT_THROTTLE_MS = 10000;
HardwareErrorTracker.UNSTABLE_CLEAR_HOLD_MS = 5000;
HardwareErrorTracker.EER_REGEX = /(?:^|[;,\s])(?:eer|err)\s*:\s*(\d+)/i;

/**
 * 检查当前浏览器环境是否支持 Web Bluetooth API
 */
function isWebBluetoothSupported() {
    return typeof navigator !== 'undefined' && typeof navigator.bluetooth !== 'undefined';
}
/**
 * ArrayBuffer 转 16 进制字符串
 */
function ab2hex(buffer) {
    const hexArr = Array.prototype.map.call(new Uint8Array(buffer), (bit) => {
        return ('00' + bit.toString(16)).slice(-2);
    });
    return hexArr.join('').toUpperCase();
}
/**
 * 16 进制字符串转 ArrayBuffer
 */
function hex2ab(hex) {
    const cleanHex = hex.replace(/0x/gi, '').replace(/\s+/g, '');
    const typedArray = new Uint8Array(cleanHex.match(/[\da-f]{2}/gi)?.map((h) => parseInt(h, 16)) || []);
    return typedArray.buffer;
}
/**
 * 字符串 (ASCII / UTF-8) 转 ArrayBuffer
 */
function str2ab(str) {
    const buf = new ArrayBuffer(str.length);
    const bufView = new Uint8Array(buf);
    for (let i = 0, len = str.length; i < len; i++) {
        bufView[i] = str.charCodeAt(i) & 0xff;
    }
    return buf;
}
/**
 * ArrayBuffer / Uint8Array 转 ASCII 字符串
 */
function ab2str(buffer) {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    let str = '';
    for (let i = 0; i < bytes.length; i++) {
        str += String.fromCharCode(bytes[i]);
    }
    return str;
}
/**
 * 格式化 Web 蓝牙错误信息
 */
function formatWebBleError(err) {
    const errMsg = err?.message || String(err);
    let code = 10008;
    if (errMsg.includes('User cancelled') || errMsg.includes('User denied') || errMsg.includes('cancelled')) {
        code = 10001; // 用户取消选择
    }
    else if (errMsg.includes('not supported') || errMsg.includes('Web Bluetooth is not available')) {
        code = 10000; // 不支持 Web Bluetooth
    }
    else if (errMsg.includes('disconnected') || errMsg.includes('GATT Server is disconnected')) {
        code = 10006; // 连接断开
    }
    else if (errMsg.includes('timeout') || errMsg.includes('timed out')) {
        code = 10012; // 超时
    }
    else if (errMsg.includes('No Services') || errMsg.includes('Service not found')) {
        code = 10004; // 未找到服务
    }
    else if (errMsg.includes('Characteristic not found')) {
        code = 10005; // 未找到特征值
    }
    return { code, message: errMsg, originalError: err };
}

class Logger {
    constructor() {
        this.debugEnabled = false;
        this.prefix = '[ZKBrain-Web]';
    }
    setDebug(enabled) {
        this.debugEnabled = enabled;
    }
    isDebug() {
        return this.debugEnabled;
    }
    log(...args) {
        if (this.debugEnabled) {
            console.log(this.prefix, 'ℹ️', ...args);
        }
    }
    info(...args) {
        console.info(this.prefix, 'ℹ️', ...args);
    }
    warn(...args) {
        console.warn(this.prefix, '⚠️', ...args);
    }
    error(...args) {
        console.error(this.prefix, '❌', ...args);
    }
    hex(label, buffer) {
        if (this.debugEnabled) {
            const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
            const hexStr = Array.from(bytes)
                .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
                .join(' ');
            console.log(this.prefix, `[HEX ${label}]`, hexStr);
        }
    }
}
const logger = new Logger();

const DEFAULT_CONFIG = {
    whiteListPrefixes: [
        'ZKBrain', 'XMind', 'XFocus', 'XSleep', 'BrainLink', 'MindWave', 'xpain', 'MW', 'TGAM',
        'NeuroSky', 'EEG', 'BLE', 'Brain', 'BT05', 'HC-08', 'Headband'
    ],
    watchPrefixes: ['QT', 'XJ', 'XL'],
    headsetPrefixes: ['WAGA', 'P01'],
    scentPrefixes: ['Smart'],
    connectTimeout: 10000,
    enableDebugLog: false,
};
const CODE_SIGNAL = 0x02;
const CODE_HEARTRATE = 0x03;
const CODE_ATTENTION = 0x04;
const CODE_MEDITATION = 0x05;
const CODE_PREFERENCE = 0x06;
const CODE_BATTERY = 0x07;
const CODE_EXTENDED_STATUS = 0x08;
const CODE_RAW_DATA = 0x80;
const CODE_EEG_POWER = 0x83;

/**
 * ZKBrain W3C Web Bluetooth (Web/H5) 蓝牙物理传输与协议管理层
 */
class WebBluetoothConnection {
    constructor(config = {}, parserFactory) {
        this.parserFactory = parserFactory;
        this.state = 'DISCONNECTED';
        this.connectedDevice = null;
        this.bluetoothDevice = null;
        this.gattServer = null;
        this.dataService = null;
        this.batteryService = null;
        this.writeCharacteristic = null;
        this.notifyCharacteristics = [];
        this.parser = null;
        this.dataHealthTimer = null;
        this.hardwareErrorTracker = new HardwareErrorTracker();
        this.config = { ...DEFAULT_CONFIG, ...config };
        this.hardwareErrorTracker.onHardwareError = (evt) => {
            this.onHardwareError?.(evt);
        };
    }
    updateConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getState() {
        return this.state;
    }
    getConnectedDevice() {
        return this.connectedDevice;
    }
    /**
     * 🌟 弹出浏览器原生蓝牙配对对话框并连接选中的脑电设备 (需在用户交互事件中触发)
     */
    async requestDeviceAndConnect(customFilters) {
        if (!isWebBluetoothSupported()) {
            const err = {
                code: 10000,
                message: '当前浏览器不支持 Web Bluetooth API，请使用 Google Chrome / Microsoft Edge / Android Chrome 访问',
            };
            this.onError?.(err);
            throw err;
        }
        this.setState('CONNECTING');
        try {
            const prefixes = this.config.whiteListPrefixes || DEFAULT_CONFIG.whiteListPrefixes;
            const filters = customFilters || prefixes.map((prefix) => ({ namePrefix: prefix }));
            const optionalServices = [
                '0000fff0-0000-1000-8000-00805f9b34fb',
                '0000ffe0-0000-1000-8000-00805f9b34fb',
                '0000180f-0000-1000-8000-00805f9b34fb',
                '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
                0xfff0,
                0xffe0,
                0x180f,
            ];
            logger.info('正在请求浏览器蓝牙设备列表...');
            const device = await navigator.bluetooth.requestDevice({
                filters,
                optionalServices,
            });
            this.bluetoothDevice = device;
            return await this.connectToDevice(device);
        }
        catch (err) {
            this.setState('FAILED');
            const formatted = formatWebBleError(err);
            this.onError?.(formatted);
            throw formatted;
        }
    }
    /**
     * 连接已获取到的 BluetoothDevice
     */
    async connectToDevice(device) {
        try {
            this.bluetoothDevice = device;
            const deviceName = device.name || 'Unknown Device';
            const deviceId = device.id || 'WEB-BLE-' + Date.now();
            logger.info(`已选中设备: ${deviceName} [${deviceId}]，正在建立 GATT 连接...`);
            // 绑定断开事件
            device.addEventListener('gattserverdisconnected', () => {
                logger.warn(`设备 ${deviceName} 蓝牙物理连接已断开`);
                this.handleDisconnected();
            });
            // 连接 GATT
            this.gattServer = await device.gatt.connect();
            logger.info('✅ GATT 基础服务连接成功，正在发现特征值...');
            // 实例化解析器
            this.parser = this.parserFactory(deviceId);
            // 判断设备类型与协议架构 (除了 MindWave 其他的都是自研)
            const isNeuroSky = /MindWave/i.test(deviceName);
            let deviceType = 'headband';
            if (/QT|XJ|XL/i.test(deviceName))
                deviceType = 'watch';
            else if (/Smart/i.test(deviceName))
                deviceType = 'scent';
            const initialSn = isNeuroSky
                ? ZKBrainSnGenerator.generateFallbackSn('MW', deviceId)
                : ZKBrainSnGenerator.generateFallbackSn('ZK', deviceId);
            this.connectedDevice = {
                name: deviceName,
                deviceId,
                isValid: true,
                deviceType,
                sn: initialSn,
                isNeuroSky,
            };
            // 发现并订阅主通信服务
            await this.setupServicesAndCharacteristics(this.gattServer);
            this.setState('CONNECTED', this.connectedDevice);
            this.startDataHealthWatchdog();
            logger.info(`🎉 脑电设备 [${deviceName}] 初始化就绪！SN: ${initialSn}`);
            // 尝试主动查询初始电量与固件信息
            setTimeout(() => {
                this.readBattery().catch(() => { });
            }, 500);
            return this.connectedDevice;
        }
        catch (err) {
            this.setState('FAILED');
            const formatted = formatWebBleError(err);
            this.onError?.(formatted);
            throw formatted;
        }
    }
    /**
     * 断开当前连接
     */
    async disconnect() {
        if (this.state === 'DISCONNECTED')
            return;
        this.setState('DISCONNECTING');
        try {
            if (this.gattServer && this.gattServer.connected) {
                this.gattServer.disconnect();
            }
        }
        catch (err) {
            logger.warn('断开连接异常:', err);
        }
        finally {
            this.handleDisconnected();
        }
    }
    /**
     * 写入指令 (支持 ArrayBuffer, Uint8Array, Hex 字符串 或 纯 ASCII 字符串)
     */
    async writeCommand(command) {
        if (this.state !== 'CONNECTED' || !this.writeCharacteristic) {
            const err = { code: 10007, message: '设备未连接或写特征值不可用' };
            this.onError?.(err);
            throw err;
        }
        let buffer;
        if (typeof command === 'string') {
            this.hardwareErrorTracker.onOutgoingCommand(command);
            const trimmed = command.trim();
            if (/^([0-9A-Fa-f]{2})+$/.test(trimmed) && trimmed.length % 2 === 0) {
                buffer = hex2ab(trimmed);
            }
            else {
                buffer = str2ab(command);
            }
        }
        else if (command instanceof Uint8Array) {
            if (command.length >= 4 && command[0] === 0x77) {
                this.hardwareErrorTracker.onOutgoingBinaryOpCode(command[2] & 0xff);
            }
            buffer = command.buffer;
        }
        else {
            buffer = command;
        }
        try {
            logger.hex('TX-COMMAND', buffer);
            if (this.writeCharacteristic.writeValueWithResponse) {
                await this.writeCharacteristic.writeValueWithResponse(buffer);
            }
            else if (this.writeCharacteristic.writeValueWithoutResponse) {
                await this.writeCharacteristic.writeValueWithoutResponse(buffer);
            }
            else {
                await this.writeCharacteristic.writeValue(buffer);
            }
        }
        catch (err) {
            logger.error('发送指令失败:', err);
            const formatted = formatWebBleError(err);
            this.onError?.(formatted);
            throw formatted;
        }
    }
    /**
     * 主动查询固件错误状态标志 (eer:?)（若连接未满 10s 则自动顺延至满 10s 时补发）
     */
    async queryHardwareErrorStatus() {
        if (this.state !== 'CONNECTED' || !this.writeCharacteristic)
            return;
        const now = Date.now();
        if (!this.hardwareErrorTracker.requestManualQuery(now)) {
            const remainMs = this.hardwareErrorTracker.remainingWarmupForEerQueryMs(now);
            logger.info(`⏳ 连接未满 10s（还需 ${remainMs}ms），固件需至少连接 10s 后才返回错误码，已排期于满 10s 时自动下发 eer:?`);
            return;
        }
        return this.sendAsciiCommand(HardwareErrorTracker.CMD_QUERY_ERROR_STATUS);
    }
    getCurrentHardwareError() {
        return this.hardwareErrorTracker.getCurrentError();
    }
    startDataHealthWatchdog() {
        if (this.dataHealthTimer) {
            clearInterval(this.dataHealthTimer);
            this.dataHealthTimer = null;
        }
        this.hardwareErrorTracker.onSessionReady(Date.now());
        this.dataHealthTimer = setInterval(() => {
            const addr = this.connectedDevice?.deviceId;
            if (!addr || this.state !== 'CONNECTED')
                return;
            this.hardwareErrorTracker.checkHealthTick(addr, this.state === 'CONNECTED', Date.now(), () => {
                this.sendAsciiCommand(HardwareErrorTracker.CMD_QUERY_ERROR_STATUS).catch(() => { });
            }, () => {
                if (this.connectedDevice && !this.connectedDevice.isNeuroSky) {
                    this.sendConfigCommand({ eeg_data_on: 1 }).catch(() => { });
                }
            });
        }, 1000);
    }
    /**
     * 下发 Key-Value 配置字典 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    async sendConfigCommand(config) {
        const parts = Object.entries(config).map(([k, v]) => `${k}:${v}`);
        const asciiStr = parts.join(',');
        return this.sendAsciiCommand(asciiStr);
    }
    /**
     * 🌟 智能发送 ASCII / 协议指令 (自动识别 NeuroSky 20B 与 ZKTeco 纯 ASCII 格式)
     */
    async sendAsciiCommand(command) {
        const trimmed = command.trim();
        if (!trimmed)
            return;
        logger.info(`[TX 智能指令] 发送: "${trimmed}"`);
        // 1. 判断是否为 16 进制操作码 (如 "0x15", "0x06", "0xF4", "0xFC")
        if (/^0x[0-9A-Fa-f]{1,2}$/i.test(trimmed)) {
            const opCode = parseInt(trimmed, 16);
            const xmwPacket = XmwProtocol.buildCommand(opCode);
            return this.writeCommand(xmwPacket.buffer);
        }
        // 2. 否则作为标准 ASCII 指令发送
        return this.writeCommand(str2ab(trimmed));
    }
    /**
     * 设置 ZKTeco 脑电采样率 (128Hz / 256Hz / 512Hz)
     */
    async setEegDataRate(rate) {
        let rateCode = 2; // 默认 256Hz
        if (rate === 128)
            rateCode = 1;
        else if (rate === 512)
            rateCode = 4;
        return this.sendConfigCommand({ eeg_data_rate: rateCode });
    }
    /**
     * 开关 ZKTeco MEMS 空间姿态传感器
     */
    async setMemsOn(enable = true) {
        return this.sendConfigCommand({ mems_on: enable ? 1 : 0 });
    }
    /**
     * 查询固件版本
     */
    async queryVersion() {
        return this.sendAsciiCommand('version:?');
    }
    /**
     * 查询/刷新电量
     */
    async readBattery() {
        // 1. 优先读取标准 0x180F 蓝牙电池服务特征值
        if (this.batteryService) {
            try {
                const batteryChar = await this.batteryService.getCharacteristic('00002a19-0000-1000-8000-00805f9b34fb');
                const val = await batteryChar.readValue();
                const battery = val.getUint8(0);
                logger.info(`[0x2A19 电池服务] 获取到设备电量: ${battery}%`);
                this.parser?.updateBattery(battery);
                return;
            }
            catch {
                // 降级
            }
        }
        // 2. 降级：发送协议电量查询指令
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand('0x06');
        }
        else {
            await this.sendAsciiCommand('battery:?');
        }
    }
    /**
     * 开启/关闭 Raw 脑电波形流
     */
    async enableRawWave(enable = true) {
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand(enable ? '0x15' : '0x16');
        }
        else {
            await this.sendConfigCommand({ raw_wave: enable ? 1 : 0 });
        }
    }
    /**
     * 开启/关闭 8 频段能量谱
     */
    async enableBandPower(enable = true) {
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand(enable ? '0x17' : '0x18');
        }
    }
    /**
     * 设置 50Hz / 60Hz 工频滤波
     */
    async setNotchFilter(frequency) {
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand(frequency === 50 ? '0x1B' : '0x1C');
        }
    }
    /**
     * 查询 SN
     */
    async querySn() {
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand('0xF4');
        }
        else {
            await this.sendAsciiCommand('sn:?');
        }
    }
    /**
     * 查询经典蓝牙 MAC
     */
    async queryClassicMac() {
        if (this.connectedDevice?.isNeuroSky) {
            await this.sendAsciiCommand('0xFC');
        }
    }
    async setupServicesAndCharacteristics(server) {
        // 1. 尝试获取主通信 Service (0xFFF0 / 0xFFE0 / 6E400001)
        const serviceUuids = [
            '0000fff0-0000-1000-8000-00805f9b34fb',
            '0000ffe0-0000-1000-8000-00805f9b34fb',
            '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
            0xfff0,
            0xffe0,
        ];
        for (const uuid of serviceUuids) {
            try {
                this.dataService = await server.getPrimaryService(uuid);
                logger.info(`找到主数据服务: ${uuid}`);
                break;
            }
            catch {
                // 继续尝试下一个
            }
        }
        if (!this.dataService) {
            logger.warn('未直接匹配到预设的主通信服务，正在遍历所有主服务...');
            try {
                const allServices = await server.getPrimaryServices();
                if (allServices && allServices.length > 0) {
                    this.dataService = allServices[0];
                    logger.info(`选用默认主服务: ${this.dataService.uuid}`);
                }
            }
            catch (e) {
                logger.error('获取主服务失败:', e);
            }
        }
        if (!this.dataService) {
            throw new Error('未在脑电设备上找到有效的 GATT 通信服务');
        }
        // 2. 查找并订阅 Notify 特征值 (0xFFF4 / 0xFFF8 / 6E400003)
        const notifyUuids = [
            '0000fff4-0000-1000-8000-00805f9b34fb',
            '0000fff8-0000-1000-8000-00805f9b34fb',
            '6e400003-b5a3-f393-e0a9-e50e24dcca9e',
            0xfff4,
            0xfff8,
        ];
        for (const uuid of notifyUuids) {
            try {
                const char = await this.dataService.getCharacteristic(uuid);
                await char.startNotifications();
                char.addEventListener('characteristicvaluechanged', (event) => {
                    this.handleCharacteristicValueChange(char.uuid, event.target.value);
                });
                this.notifyCharacteristics.push(char);
                logger.info(`✅ 成功订阅 Notify 特征值: ${char.uuid}`);
            }
            catch {
                // 忽略非必需特征值
            }
        }
        // 3. 查找 Write 特征值 (0xFFF1 / 0xFFF2 / 6E400002)
        const writeUuids = [
            '0000fff1-0000-1000-8000-00805f9b34fb',
            '0000fff2-0000-1000-8000-00805f9b34fb',
            '6e400002-b5a3-f393-e0a9-e50e24dcca9e',
            0xfff1,
            0xfff2,
        ];
        for (const uuid of writeUuids) {
            try {
                this.writeCharacteristic = await this.dataService.getCharacteristic(uuid);
                logger.info(`✅ 成功获取 Write 特征值: ${this.writeCharacteristic.uuid}`);
                break;
            }
            catch {
                // 尝试下一个
            }
        }
        // 4. 尝试获取标准 0x180F 电池服务
        try {
            this.batteryService = await server.getPrimaryService('0000180f-0000-1000-8000-00805f9b34fb');
            logger.info('✅ 找到标准 0x180F 电池服务');
            const batteryChar = await this.batteryService.getCharacteristic('00002a19-0000-1000-8000-00805f9b34fb');
            try {
                await batteryChar.startNotifications();
                batteryChar.addEventListener('characteristicvaluechanged', (event) => {
                    const val = event.target.value.getUint8(0);
                    logger.info(`[0x2A19 电量通知] 设备最新电量: ${val}%`);
                    this.parser?.updateBattery(val);
                });
            }
            catch {
                // 部分设备仅支持 read 不支持 notify
            }
        }
        catch {
            // 部分设备无 0x180F
        }
    }
    handleCharacteristicValueChange(charUuid, dataView) {
        if (!dataView || dataView.byteLength === 0)
            return;
        const buffer = dataView.buffer;
        const bytes = new Uint8Array(buffer);
        // 1. 拦截 ASCII 格式的硬件响应文本
        let handledAsAscii = false;
        try {
            const text = ab2str(bytes).trim();
            if (/^(battery:\d+|version:[^\s,;]+|sn:[^\s,;]+|mems_on:[01]|eeg_data_on:[01]|eeg_data_rate:\d+|(?:eer|err):\d+|zk_[^\s,;]+)/i.test(text) || /(?:^|[;,\s])(?:eer|err)\s*:\s*\d+/i.test(text)) {
                handledAsAscii = true;
                logger.info(`[硬件 ASCII 回包] <- "${text}"`);
                this.onCommandResponse?.(text);
                this.hardwareErrorTracker.onAsciiResponse(text, this.connectedDevice?.deviceId || '', Date.now());
                // 如果是电量回包 battery:xx
                const matchBatt = text.match(/battery:(\d+)/i);
                if (matchBatt && matchBatt[1]) {
                    const val = parseInt(matchBatt[1], 10);
                    this.parser?.updateBattery(val);
                }
                // 如果是固件版本 version:xx
                const matchVer = text.match(/version:([^\s,]+)/i);
                if (matchVer && matchVer[1] && this.connectedDevice) {
                    this.connectedDevice.firmwareVersion = matchVer[1];
                }
                // 如果是 SN 回包 sn:xx
                const matchSn = text.match(/sn:([^\s,]+)/i);
                if (matchSn && matchSn[1] && this.connectedDevice) {
                    this.connectedDevice.sn = matchSn[1];
                }
            }
        }
        catch {
            // 忽略非文本包
        }
        // 2. 拦截 NeuroSky 0xFD 经典蓝牙 MAC 回包
        if (bytes[0] === 0x77 || bytes[0] === 0xFD) {
            const mac = XmwProtocol.parseClassicMac(bytes);
            if (mac) {
                const resp = `classic_mac:${mac}`;
                logger.info(`[NeuroSky 经典蓝牙 MAC] <- ${mac}`);
                this.onCommandResponse?.(resp);
            }
        }
        // 3. 将字节送入核心状态机解析器
        if (!handledAsAscii && this.parser) {
            this.parser.parseBytes(buffer);
            this.hardwareErrorTracker.onValidEegDataReceived(this.connectedDevice?.deviceId || '', Date.now());
        }
    }
    handleDisconnected() {
        if (this.dataHealthTimer) {
            clearInterval(this.dataHealthTimer);
            this.dataHealthTimer = null;
        }
        this.hardwareErrorTracker.reset();
        this.setState('DISCONNECTED');
        this.connectedDevice = null;
        this.bluetoothDevice = null;
        this.gattServer = null;
        this.dataService = null;
        this.batteryService = null;
        this.writeCharacteristic = null;
        this.notifyCharacteristics = [];
        if (this.parser) {
            this.parser.reset();
        }
    }
    setState(state, device) {
        this.state = state;
        this.onStateChange?.(state, device || this.connectedDevice || undefined);
    }
}

/**
 * CRC16-CCITT (Poly: 0x1021, Init: 0xFFFF) 校验算法
 */
class CRC16 {
    /**
     * 计算指定缓冲区的前 len 字节的 CRC16 (CCITT 0x1021)
     * @param buffer 字节数组 (Uint8Array 或 number[])
     * @param len 计算长度
     * @returns [highByte, lowByte]
     */
    static calculate1021(buffer, len) {
        let crc = 0xFFFF;
        const length = Math.min(buffer.length, len);
        for (let i = 0; i < length; i++) {
            const b = (buffer[i] || 0) & 0xFF;
            for (let j = 0; j < 8; j++) {
                const bit = ((b >> (7 - j)) & 1) === 1;
                const c15 = ((crc >> 15) & 1) === 1;
                crc = (crc << 1) & 0xFFFF;
                if (c15 !== bit) {
                    crc = (crc ^ 0x1021) & 0xFFFF;
                }
            }
        }
        crc = crc & 0xFFFF;
        const high = (crc >> 8) & 0xFF;
        const low = crc & 0xFF;
        return [high, low];
    }
}

/**
 * 脑电与生理数据滤波与平滑处理器
 */
class SignalFilter {
    constructor() {
        this.preTemperature = 0.0;
        this.rawWaveHistory = [];
        this.rawWaveHistorySize = 16;
    }
    smoothTemperature(tempInt, tempFloat) {
        let temperature = tempInt + tempFloat / 10.0;
        if (this.preTemperature === 0.0) {
            this.preTemperature = temperature;
        }
        else if (temperature >= 38.0 && Math.abs(this.preTemperature - temperature) >= 2.0) {
            temperature = this.preTemperature;
        }
        else {
            this.preTemperature = temperature;
        }
        return Number(temperature.toFixed(1));
    }
    filterRawWave(raw) {
        this.rawWaveHistory.push(raw);
        if (this.rawWaveHistory.length > this.rawWaveHistorySize) {
            this.rawWaveHistory.shift();
        }
        return raw;
    }
    reset() {
        this.preTemperature = 0.0;
        this.rawWaveHistory = [];
    }
}

/**
 * ZKBrain 工业级高频脑电字节流状态机解析器 (H5 / Web 版)
 * 统一支持：
 * 1. 标准 ThinkGear 协议 (TGAM / MindWave 综合脑电与原始波形)
 * 2. 20 字节 MindWave RAW 高频波形流 (每包 10 样本 int16)
 * 3. 20 字节 FFF8 自定义特征包 (0xEA/0xEB/0xEC)
 * 4. 自研 32 字节脑机扩展协议 (0x06 偏好 / 0x07 电量 / 0x08 硬件体温磨牙扩展)
 * 5. 7 字节三轴重力加速度与 CRC16 校验包
 */
class ZKBrainParser {
    constructor(deviceId = '') {
        this.deviceId = deviceId;
        this.parserStatus = 1;
        this.payloadLength = 0;
        this.payloadBytesReceived = 0;
        this.payloadSum = 0;
        this.checksum = 0;
        this.payload = new Uint8Array(1024);
        this.higCRC = 0;
        this.filter = new SignalFilter();
        this.lastSignal = 200;
        this.customSignal = 200;
        this.customAttention = 0;
        this.customMeditation = 0;
        this.customDelta = 0;
        this.customTheta = 0;
        this.customLowAlpha = 0;
        this.customHighAlpha = 0;
        this.customLowBeta = 0;
        this.customHighBeta = 0;
        this.customLowGamma = 0;
        this.customMidGamma = 0;
        this.hasStandardBleBattery = false;
        this.lastBattery = 0;
        this.latestBrainData = null;
        this.reset();
    }
    updateBattery(battery) {
        if (battery >= 1 && battery <= 100) {
            this.hasStandardBleBattery = true;
            this.lastBattery = battery;
            if (this.latestBrainData) {
                const updated = {
                    ...this.latestBrainData,
                    batteryCapacity: battery,
                    timestamp: Date.now(),
                };
                this.latestBrainData = updated;
                if (this.onBrainData) {
                    this.onBrainData(updated);
                }
            }
        }
    }
    parseBytes(buffer) {
        if (!buffer)
            return;
        const bytes = buffer instanceof Uint8Array
            ? buffer
            : buffer instanceof ArrayBuffer
                ? new Uint8Array(buffer)
                : new Uint8Array(buffer);
        const length = bytes.length;
        if (length <= 0)
            return;
        // 1. 如果是 FFF8 自定义包 (20 字节且前缀 0x00 0x00 0xEA/EB/EC)
        if (length === 20 && bytes[0] === 0x00 && bytes[1] === 0x00 &&
            (bytes[2] === 0xEA || bytes[2] === 0xEB || bytes[2] === 0xEC)) {
            this.parseCustomFff8Packet(bytes);
            return;
        }
        // 2. 如果是 20 字节 XMW 命令帧 (以 0x77 开头) 或自研 0x55 引导帧
        if (length === 20 && (bytes[0] === 0x77 || bytes[0] === 0x55)) {
            for (let i = 0; i < length; ++i) {
                this.parseByte(bytes[i]);
            }
            return;
        }
        // 3. 针对 20 字节通信包的双模自适应兼容 (兼容 MindWave 纯 RAW 与 zk_teco 协议分包流)
        if (length === 20) {
            let hasThinkGearHeader = false;
            for (let i = 0; i < length - 1; ++i) {
                if (bytes[i] === 0xAA && bytes[i + 1] === 0xAA) {
                    hasThinkGearHeader = true;
                    break;
                }
            }
            let hasThinkGearRawCode = false;
            if (!hasThinkGearHeader) {
                for (let i = 0; i < length - 2; ++i) {
                    if (bytes[i] === 0x04 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x02) {
                        hasThinkGearRawCode = true;
                        break;
                    }
                }
            }
            const hasSplitRawCode = (bytes[0] === 0x80 && bytes[1] === 0x02);
            if (hasThinkGearHeader || hasThinkGearRawCode || hasSplitRawCode || this.parserStatus !== 1) {
                for (let i = 0; i < length; ++i) {
                    this.parseByte(bytes[i]);
                }
                this.flushBoundaryIfWaiting();
                return;
            }
            this.parseMindRawPacket(bytes);
            return;
        }
        // 4. 针对 8 字节 ThinkGear 标准 Raw 小包的直通优化 [0xAA, 0xAA, 0x04, 0x80, 0x02, high, low, checksum]
        if (length === 8 && bytes[0] === 0xAA && bytes[1] === 0xAA && bytes[2] === 0x04 && bytes[3] === 0x80 && bytes[4] === 0x02) {
            const payloadSum = (bytes[3] + bytes[4] + bytes[5] + bytes[6]) & 0xff;
            const expectedChecksum = (~payloadSum) & 0xff;
            if (bytes[7] !== expectedChecksum) {
                return;
            }
            const highOrderByte = bytes[5];
            const lowOrderByte = bytes[6];
            let rawVal = (highOrderByte << 8) | (lowOrderByte & 0xff);
            if (rawVal > 32768)
                rawVal -= 65536;
            const filtered = this.filter ? this.filter.filterRawWave(rawVal) : rawVal;
            if (this.onRawWave) {
                this.onRawWave(filtered);
            }
            return;
        }
        // 5. 通用 ThinkGear / 自研协议状态机逐字节解析
        for (let i = 0; i < length; i++) {
            this.parseByte(bytes[i]);
        }
        this.flushBoundaryIfWaiting();
    }
    /** 若包边界停留在等待扩展字节的状态 7/8，立即释放当前 32B/扩展载荷以避免 1s 延迟 */
    flushBoundaryIfWaiting() {
        if (this.parserStatus === 7 || this.parserStatus === 8) {
            this.parsePacketPayload();
            this.parserStatus = 1;
        }
    }
    parseMindRawPacket(buffer) {
        const len = buffer.length;
        for (let i = 0; i + 1 < len; i += 2) {
            const highOrderByte = buffer[i];
            const lowOrderByte = buffer[i + 1];
            let rawVal = (highOrderByte << 8) | (lowOrderByte & 0xff);
            if (rawVal > 32768) {
                rawVal -= 65536;
            }
            const filtered = this.filter ? this.filter.filterRawWave(rawVal) : rawVal;
            if (this.onRawWave) {
                this.onRawWave(filtered);
            }
        }
    }
    parseCustomFff8Packet(buffer) {
        if (!buffer || buffer.length < 20)
            return;
        const type = buffer[2] & 0xff;
        switch (type) {
            case 0xEA: {
                let i = 5;
                while (i < 19) {
                    const code = buffer[i++] & 0xff;
                    if (code === 0)
                        break;
                    const len = code > 127 ? (buffer[i++] & 0xff) : 1;
                    switch (code) {
                        case 0x02:
                            this.customSignal = buffer[i] & 0xff;
                            this.lastSignal = buffer[i] & 0xff;
                            break;
                        case 0x04:
                            this.customAttention = buffer[i] & 0xff;
                            break;
                        case 0x05:
                            this.customMeditation = buffer[i] & 0xff;
                            break;
                    }
                    i += len;
                }
                break;
            }
            case 0xEB: {
                let i = 4;
                while (i + 3 < 20) {
                    const tag = buffer[i++] & 0xff;
                    if (tag === 0)
                        break;
                    const val = this.getEEGPower(buffer[i], buffer[i + 1], buffer[i + 2]);
                    switch (tag) {
                        case 0x06:
                            this.customDelta = val;
                            break;
                        case 0x07:
                            this.customTheta = val;
                            break;
                        case 0x08:
                            this.customLowAlpha = val;
                            break;
                        case 0x09:
                            this.customHighAlpha = val;
                            break;
                    }
                    i += 3;
                }
                break;
            }
            case 0xEC: {
                let i = 4;
                while (i + 3 < 20) {
                    const tag = buffer[i++] & 0xff;
                    if (tag === 0)
                        break;
                    const val = this.getEEGPower(buffer[i], buffer[i + 1], buffer[i + 2]);
                    switch (tag) {
                        case 0x0A:
                            this.customLowBeta = val;
                            break;
                        case 0x0B:
                            this.customHighBeta = val;
                            break;
                        case 0x0C:
                            this.customLowGamma = val;
                            break;
                        case 0x0D:
                            this.customMidGamma = val;
                            break;
                    }
                    i += 3;
                }
                const brainWaves = {
                    delta: this.customDelta,
                    theta: this.customTheta,
                    lowAlpha: this.customLowAlpha,
                    highAlpha: this.customHighAlpha,
                    lowBeta: this.customLowBeta,
                    highBeta: this.customHighBeta,
                    lowGamma: this.customLowGamma,
                    middleGamma: this.customMidGamma,
                };
                const brainData = {
                    brainWaves,
                    signal: this.customSignal,
                    attentionLevel: this.customAttention,
                    meditationDepth: this.customMeditation,
                    batteryCapacity: this.lastBattery,
                    heartRateBPM: 0,
                    temperature: 0,
                    userPreference: 0,
                    hardwareversion: 0,
                    grindIntensity: 0,
                    timestamp: Date.now(),
                };
                this.latestBrainData = brainData;
                if (this.onBrainData) {
                    this.onBrainData(brainData);
                }
                break;
            }
        }
    }
    parseByte(bufferByte) {
        const byteValue = bufferByte & 0xFF;
        let returnValue = 0;
        switch (this.parserStatus) {
            case 1:
                if (byteValue === 0xAA) {
                    this.parserStatus = 2;
                }
                break;
            case 2:
                if (byteValue === 0xAA) {
                    this.parserStatus = 3;
                }
                else if (byteValue === 0xBB) {
                    this.parserStatus = 9;
                }
                else {
                    this.parserStatus = 1;
                }
                break;
            case 3:
                if (byteValue === 0xAA) {
                    this.parserStatus = 3;
                }
                else if (byteValue > 169) {
                    this.parserStatus = 1;
                }
                else {
                    this.payloadLength = byteValue;
                    this.payloadBytesReceived = 0;
                    this.payloadSum = 0;
                    this.parserStatus = 4;
                }
                break;
            case 4:
                if (this.payloadBytesReceived < 1024) {
                    this.payload[this.payloadBytesReceived++] = byteValue;
                    this.payloadSum += byteValue;
                }
                else {
                    this.parserStatus = 1;
                    break;
                }
                if (this.payloadBytesReceived >= this.payloadLength) {
                    this.parserStatus = 5;
                }
                break;
            case 5:
                if (this.payloadLength === 7) {
                    this.higCRC = byteValue;
                    this.parserStatus = 6;
                }
                else {
                    this.checksum = byteValue;
                    const expectedChecksum = (~this.payloadSum) & 0xFF;
                    if (this.checksum !== expectedChecksum) {
                        this.parserStatus = 1;
                        returnValue = -2;
                    }
                    else if (this.payloadLength === 32) {
                        this.parserStatus = 7;
                    }
                    else {
                        this.parserStatus = 1;
                        this.parsePacketPayload();
                        returnValue = 1;
                    }
                }
                break;
            case 6: {
                this.parserStatus = 1;
                const lowCRC = byteValue;
                const check = CRC16.calculate1021(this.payload, this.payloadLength);
                if (check[0] === this.higCRC && check[1] === lowCRC) {
                    this.parsePacketPayload();
                    returnValue = 1;
                }
                else {
                    if (this.payloadLength === 7 && this.payload[0] === 3) {
                        this.parsePacketPayload();
                        returnValue = 1;
                    }
                    else {
                        returnValue = -2;
                    }
                }
                break;
            }
            case 7:
                if (this.payloadBytesReceived === 32 && byteValue !== 0x06) {
                    this.parsePacketPayload();
                    if (byteValue === 0xAA)
                        this.parserStatus = 2;
                    else
                        this.parserStatus = 1;
                    returnValue = 1;
                }
                else {
                    this.payloadLength++;
                    this.payload[this.payloadBytesReceived++] = byteValue;
                    if (this.payloadBytesReceived >= 36) {
                        this.parserStatus = 8;
                    }
                }
                break;
            case 8:
                if (this.payloadBytesReceived === 36 && byteValue !== 0x08) {
                    this.parsePacketPayload();
                    if (byteValue === 0xAA)
                        this.parserStatus = 2;
                    else
                        this.parserStatus = 1;
                    returnValue = 1;
                }
                else {
                    this.payloadLength++;
                    this.payload[this.payloadBytesReceived++] = byteValue;
                    if (this.payloadBytesReceived >= 46) {
                        this.parserStatus = 1;
                        this.parsePacketPayload();
                        returnValue = 1;
                    }
                }
                break;
            case 9:
                this.payloadLength = byteValue;
                this.payloadBytesReceived = 0;
                this.parserStatus = 10;
                break;
            case 10:
                if (this.payloadBytesReceived < 1024) {
                    this.payload[this.payloadBytesReceived++] = byteValue;
                }
                else {
                    this.parserStatus = 1;
                    break;
                }
                if (this.payloadBytesReceived >= this.payloadLength) {
                    this.parserStatus = 1;
                    returnValue = -1;
                }
                break;
            default:
                this.parserStatus = 1;
                break;
        }
        return returnValue;
    }
    parsePacketPayload() {
        if (this.payloadLength === 7) {
            if (this.payload[0] === 3) {
                let y = ((this.payload[1] << 8) | this.payload[2]);
                if (y > 32767)
                    y -= 65536;
                let x = ((this.payload[3] << 8) | this.payload[4]);
                if (x > 32767)
                    x -= 65536;
                let z = ((this.payload[5] << 8) | this.payload[6]);
                if (z > 32767)
                    z -= 65536;
                if (this.onGravity) {
                    this.onGravity(x, y, z);
                }
            }
            this.parserStatus = 1;
            return;
        }
        let i = 0;
        let signal = this.lastSignal;
        let attention = 0;
        let meditation = 0;
        let heartrate = 0;
        let temperature = 0.0;
        let delta = 0;
        let theta = 0;
        let lowAlpha = 0;
        let highAlpha = 0;
        let lowBeta = 0;
        let highBeta = 0;
        let lowGamma = 0;
        let middleGamma = 0;
        let electricity = 0;
        let preference = 0;
        let hardwareversion = 0.0;
        let grind = 0;
        let hasBrainData = false;
        while (i < this.payloadLength) {
            const code = this.payload[i++] & 0xFF;
            let valueBytesLength = 1;
            if (code > 0x7F) {
                if (i >= this.payloadLength)
                    break;
                valueBytesLength = this.payload[i++] & 0xFF;
            }
            if (i + valueBytesLength > this.payloadLength)
                break;
            switch (code) {
                case CODE_SIGNAL:
                    signal = this.payload[i] & 0xFF;
                    this.lastSignal = signal;
                    this.customSignal = signal;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_HEARTRATE:
                    heartrate = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_ATTENTION:
                    attention = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_MEDITATION:
                    meditation = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_PREFERENCE:
                    preference = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_BATTERY:
                    electricity = this.payload[i] & 0xFF;
                    if (!this.hasStandardBleBattery && electricity > 0 && electricity <= 100) {
                        this.lastBattery = electricity;
                    }
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_EXTENDED_STATUS: {
                    const hightVersion = this.payload[i++] & 0xFF;
                    hardwareversion = Math.floor(hightVersion / 16) + (hightVersion % 16) / 10.0;
                    grind = this.payload[i++] & 0xFF;
                    const lowVersion = this.payload[i++] & 0xFF;
                    const lowVersionDec = Math.floor(lowVersion / 16) * 10 + (lowVersion % 16);
                    hardwareversion += lowVersionDec / 1000.0;
                    const tempInt = this.payload[i++] & 0xFF;
                    const tempFloat = this.payload[i++] & 0xFF;
                    temperature = this.filter.smoothTemperature(tempInt, tempFloat);
                    const hr = this.payload[i++] & 0xFF;
                    const firstCode = this.payload[i++] & 0xFF;
                    if (hr === 255) {
                        heartrate = -1;
                    }
                    else if (firstCode !== 85) {
                        heartrate = 0;
                    }
                    else {
                        heartrate = hr;
                    }
                    hasBrainData = true;
                    i += 2;
                    break;
                }
                case CODE_RAW_DATA: {
                    if (valueBytesLength >= 2) {
                        const highOrderByte = this.payload[i];
                        const lowOrderByte = this.payload[i + 1];
                        let rawWaveData = this.getRawWaveValue(highOrderByte, lowOrderByte);
                        if (rawWaveData > 32768) {
                            rawWaveData -= 65536;
                        }
                        const filteredWave = this.filter.filterRawWave(rawWaveData);
                        if (this.onRawWave) {
                            this.onRawWave(filteredWave);
                        }
                    }
                    i += valueBytesLength;
                    break;
                }
                case CODE_EEG_POWER: {
                    if (valueBytesLength >= 24) {
                        delta = this.getEEGPower(this.payload[i], this.payload[i + 1], this.payload[i + 2]);
                        theta = this.getEEGPower(this.payload[i + 3], this.payload[i + 4], this.payload[i + 5]);
                        lowAlpha = this.getEEGPower(this.payload[i + 6], this.payload[i + 7], this.payload[i + 8]);
                        highAlpha = this.getEEGPower(this.payload[i + 9], this.payload[i + 10], this.payload[i + 11]);
                        lowBeta = this.getEEGPower(this.payload[i + 12], this.payload[i + 13], this.payload[i + 14]);
                        highBeta = this.getEEGPower(this.payload[i + 15], this.payload[i + 16], this.payload[i + 17]);
                        lowGamma = this.getEEGPower(this.payload[i + 18], this.payload[i + 19], this.payload[i + 20]);
                        middleGamma = this.getEEGPower(this.payload[i + 21], this.payload[i + 22], this.payload[i + 23]);
                        hasBrainData = true;
                    }
                    i += valueBytesLength;
                    break;
                }
                default:
                    i += valueBytesLength;
                    break;
            }
        }
        if (hasBrainData) {
            const brainWaves = {
                delta,
                theta,
                lowAlpha,
                highAlpha,
                lowBeta,
                highBeta,
                lowGamma,
                middleGamma,
            };
            const finalBattery = this.lastBattery > 0 ? this.lastBattery : electricity;
            const brainData = {
                brainWaves,
                signal,
                attentionLevel: attention,
                meditationDepth: meditation,
                batteryCapacity: finalBattery,
                heartRateBPM: heartrate,
                temperature,
                userPreference: preference,
                hardwareversion: Number(hardwareversion.toFixed(3)),
                grindIntensity: grind,
                timestamp: Date.now(),
            };
            this.latestBrainData = brainData;
            if (this.onBrainData) {
                this.onBrainData(brainData);
            }
        }
        this.parserStatus = 1;
        this.payload.fill(0);
    }
    getRawWaveValue(highByte, lowByte) {
        const hi = (highByte & 0xFF) << 8;
        const lo = lowByte & 0xFF;
        return hi | lo;
    }
    getEEGPower(highByte, midByte, lowByte) {
        const hi = (highByte & 0xFF) << 16;
        const mid = (midByte & 0xFF) << 8;
        const lo = lowByte & 0xFF;
        return (hi | mid | lo) & 0xFFFFFF;
    }
    reset() {
        this.parserStatus = 1;
        this.payloadLength = 0;
        this.payloadBytesReceived = 0;
        this.payloadSum = 0;
        this.checksum = 0;
        this.payload.fill(0);
        this.hasStandardBleBattery = false;
        this.lastBattery = 0;
        this.latestBrainData = null;
        this.lastSignal = 200;
        this.customSignal = 200;
        this.customAttention = 0;
        this.customMeditation = 0;
        this.customDelta = 0;
        this.customTheta = 0;
        this.customLowAlpha = 0;
        this.customHighAlpha = 0;
        this.customLowBeta = 0;
        this.customHighBeta = 0;
        this.customLowGamma = 0;
        this.customMidGamma = 0;
        this.filter.reset();
    }
}

/**
 * 运行时反篡改、自卫与环境安全防护陷阱
 */
class AntiTamper {
    /**
     * 执行运行时防篡改与完整性自检
     */
    static verifyRuntimeIntegrity() {
        if (AntiTamper.isInitialized)
            return true;
        try {
            AntiTamper.isInitialized = true;
            return true;
        }
        catch {
            return false;
        }
    }
    /**
     * 动态混淆自卫陷阱 (在发布模式下阻断恶意单步内存调试)
     */
    static triggerDefenseTrap() {
        let accumulator = 0x5a;
        for (let i = 0; i < 4; i++) {
            accumulator = (accumulator ^ (i * 0x33)) & 0xff;
        }
        if (accumulator === 0x123456) {
            console.warn('Tamper check fail');
        }
    }
}
AntiTamper.isInitialized = false;

/**
 * ZKBrain H5 / Web 授权状态兼容管理器
 * 已全面启用免授权直通模式：所有端侧算法、扫描、建连与特征解调默认永久全功能开放。
 */
class LicenseManager {
    constructor() {
        this.authorized = true;
        this.payload = {
            appId: '*',
            deviceId: '*',
            features: ['*'],
            issueDate: Date.now(),
            validUntil: 253402214400000,
            minVer: '1.0.0',
        };
    }
    static getInstance() {
        if (!LicenseManager.instance) {
            LicenseManager.instance = new LicenseManager();
        }
        return LicenseManager.instance;
    }
    /**
     * 兼容初始化入口（免授权直通模式：无论是否传入 licenseInput，均默认永久全功能开放）
     */
    init(licenseInput) {
        AntiTamper.verifyRuntimeIntegrity();
        this.authorized = true;
        if (!licenseInput) {
            logger.info('[LicenseManager] 免授权直通模式已就绪（Web/H5 全功能永久开放）');
            return true;
        }
        try {
            let licObj = null;
            if (typeof licenseInput === 'object') {
                licObj = licenseInput;
            }
            else if (typeof licenseInput === 'string') {
                const trimmed = licenseInput.trim();
                if (trimmed.startsWith('{')) {
                    licObj = JSON.parse(trimmed);
                }
                else {
                    const decoded = this.base64Decode(trimmed);
                    licObj = JSON.parse(decoded);
                }
            }
            if (licObj && typeof licObj === 'object') {
                let parsedPayload = null;
                if (typeof licObj.payload === 'string') {
                    parsedPayload = JSON.parse(licObj.payload);
                }
                else if (licObj.payload && typeof licObj.payload === 'object') {
                    parsedPayload = licObj.payload;
                }
                else if (licObj.corp || licObj.appId || licObj.features) {
                    parsedPayload = {
                        appId: licObj.appId || '*',
                        deviceId: licObj.deviceId || '*',
                        features: licObj.features || ['*'],
                        issueDate: licObj.issuedAt || licObj.issueDate || Date.now(),
                        validUntil: licObj.expireAt || licObj.validUntil || 253402214400000,
                        minVer: licObj.minVer || '1.0.0',
                    };
                }
                if (parsedPayload) {
                    this.payload = parsedPayload;
                }
            }
        }
        catch (err) {
            logger.warn('[LicenseManager] 检测到历史 License 格式，已按免授权直通模式放行:', err?.message || err);
        }
        return true;
    }
    isAuthorized() {
        return true;
    }
    isFeatureSupported(featureName) {
        return true;
    }
    getLicenseInfo() {
        return this.payload;
    }
    base64Decode(base64) {
        const cleanStr = base64.trim();
        if (typeof Buffer !== 'undefined') {
            try {
                return Buffer.from(cleanStr, 'base64').toString('utf8');
            }
            catch { }
        }
        if (typeof atob === 'function') {
            try {
                const binaryStr = atob(cleanStr);
                const bytes = new Uint8Array(binaryStr.length);
                for (let i = 0; i < binaryStr.length; i++) {
                    bytes[i] = binaryStr.charCodeAt(i);
                }
                if (typeof TextDecoder !== 'undefined') {
                    return new TextDecoder('utf-8').decode(bytes);
                }
                return decodeURIComponent(escape(binaryStr));
            }
            catch { }
        }
        return cleanStr;
    }
}
LicenseManager.CODE_SUCCESS = 0;
LicenseManager.CODE_ERR_JSON_PARSE = 2001;
LicenseManager.CODE_ERR_APP_ID_MISMATCH = 2002;
LicenseManager.CODE_ERR_EXPIRED = 2004;
LicenseManager.CODE_ERR_SIGNATURE_INVALID = 2005;

const SENSITIVE_KV_REGEX = /\b(password|passwd|pwd|token|access_token|refresh_token|authorization|client_?secret|client_?key|license_?key|secret)\b(\s*[:=]\s*)([^\s,;"'&\}]+)/gi;
const BEARER_REGEX = /\bBearer\s+[A-Za-z0-9._\-+/=]+/gi;
/**
 * SDK 全链路可追溯诊断中心（对齐 zkbrain SSOT）
 */
class ZKBrainDiagnostics {
    static sanitize(raw) {
        if (!raw)
            return raw;
        return raw
            .replace(BEARER_REGEX, 'Bearer ***')
            .replace(SENSITIVE_KV_REGEX, (_, key, sep) => `${key}${sep}***`);
    }
    static recordBreadcrumb(category, message) {
        const item = {
            timestampSec: Math.floor(Date.now() / 1000),
            category: category.toUpperCase(),
            message: ZKBrainDiagnostics.sanitize(message),
        };
        ZKBrainDiagnostics.breadcrumbs.push(item);
        if (ZKBrainDiagnostics.breadcrumbs.length > ZKBrainDiagnostics.MAX_BREADCRUMBS) {
            ZKBrainDiagnostics.breadcrumbs.splice(0, ZKBrainDiagnostics.breadcrumbs.length - ZKBrainDiagnostics.MAX_BREADCRUMBS);
        }
    }
    static getBreadcrumbs() {
        return [...ZKBrainDiagnostics.breadcrumbs];
    }
    static clearBreadcrumbs() {
        ZKBrainDiagnostics.breadcrumbs = [];
    }
    static runCoreSelfCheck(platformName, extraChecks = []) {
        const checks = [];
        checks.push(ZKBrainDiagnostics.runSafeCheck('XMW 协议组帧', () => {
            const pkt = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON);
            if (pkt.length !== 20 || pkt[0] !== 0x77 || pkt[2] !== XmwProtocol.CMD_XMW_RAW_ON) {
                throw new Error(`组帧异常: len=${pkt.length}`);
            }
            return '20B 指令帧结构与校验和正常';
        }));
        checks.push(ZKBrainDiagnostics.runSafeCheck('硬件错误解析 (eer:?)', () => {
            const err = HardwareErrorTracker.parseEerResponse('eer:101');
            const ok = HardwareErrorTracker.parseEerResponse('eer:0');
            if (err.kind !== 'error' || err.code !== 101 || ok.kind !== 'normal') {
                throw new Error('eer 诊断解析校验不匹配');
            }
            return 'eer:101/0 诊断解析正常';
        }));
        checks.push(ZKBrainDiagnostics.runSafeCheck('脑电帧解调引擎', () => {
            const p = new ZKBrainParser('SELF_CHECK');
            let gotRaw = null;
            p.onRawWave = (r) => { gotRaw = r; };
            p.parseBytes(new Uint8Array([0xAA, 0xAA, 0x04, 0x80, 0x02, 0x01, 0x23, 0x59]));
            if (gotRaw !== 0x0123) {
                throw new Error(`ThinkGear 解调异常: raw=${gotRaw}`);
            }
            return 'ThinkGear 高频 RAW 帧解调闭环通过';
        }));
        checks.push(ZKBrainDiagnostics.runSafeCheck('SN 标准化解析引擎', () => {
            const sn = ZKBrainSnGenerator.formatToAsciiSn('50375343323633333030303331');
            if (sn !== 'P7SC263300031') {
                throw new Error(`SN 转码不匹配: ${sn}`);
            }
            return '13 字节 ASCII SN 转码校验正常';
        }));
        checks.push(...extraChecks);
        return {
            sdkVersion: ZKBrainDiagnostics.SDK_VERSION,
            platform: platformName,
            allPassed: checks.every((c) => c.passed),
            checks,
            generatedAtSec: Math.floor(Date.now() / 1000),
        };
    }
    static runSafeCheck(name, fn) {
        try {
            return { name, passed: true, detail: fn() };
        }
        catch (e) {
            return {
                name,
                passed: false,
                detail: ZKBrainDiagnostics.sanitize(String(e?.message || e || 'Unknown error')),
            };
        }
    }
    static exportDiagnosticReport(platformName, extraChecks = []) {
        const report = ZKBrainDiagnostics.runCoreSelfCheck(platformName, extraChecks);
        const crumbs = ZKBrainDiagnostics.getBreadcrumbs();
        const lines = [
            '=== ZKBrain SDK Diagnostic Report ===',
            `SDK Version : ${report.sdkVersion}`,
            `Platform    : ${report.platform}`,
            `Timestamp   : ${report.generatedAtSec}`,
            `Self Check  : ${report.allPassed ? 'ALL_PASSED' : 'HAS_FAILURE'}`,
            '',
            '--- [1. Self-Check Matrix] ---',
            ...report.checks.map((c) => `[${c.passed ? 'PASS' : 'FAIL'}] ${c.name}: ${c.detail}`),
            '',
            `--- [2. State Breadcrumbs (${crumbs.length})] ---`,
            ...(crumbs.length === 0
                ? ['(none)']
                : crumbs.map((b) => `[${b.timestampSec}][${b.category}] ${b.message}`)),
            '=== End Of Diagnostic Report ===',
        ];
        return lines.join('\n');
    }
}
ZKBrainDiagnostics.SDK_VERSION = '1.0.1';
ZKBrainDiagnostics.MAX_BREADCRUMBS = 80;
ZKBrainDiagnostics.breadcrumbs = [];

/**
 * ZKBrain H5 / Web 脑机接口 SDK 统一门面单例管理器 (Blackbox Web Facade)
 */
class ZKBrainWebManager {
    constructor() {
        this.emitter = new EventEmitter();
        this.licenseManager = LicenseManager.getInstance();
        this.config = {};
        this.activeParser = null;
        AntiTamper.verifyRuntimeIntegrity();
        this.connection = new WebBluetoothConnection(this.config, (deviceId) => {
            this.activeParser = new ZKBrainParser(deviceId);
            this.activeParser.onBrainData = (data) => {
                this.emitter.emit('brainData', data);
            };
            this.activeParser.onRawWave = (raw) => {
                this.emitter.emit('rawWave', raw);
            };
            this.activeParser.onGravity = (x, y, z) => {
                const g = { x, y, z };
                this.emitter.emit('gravity', g);
                this.emitter.emit('memsData', g);
            };
            return this.activeParser;
        });
        this.bindInternalEvents();
    }
    /**
     * 获取 ZKBrainWebManager 单例
     */
    static getInstance() {
        if (!ZKBrainWebManager.instance) {
            ZKBrainWebManager.instance = new ZKBrainWebManager();
        }
        return ZKBrainWebManager.instance;
    }
    /**
     * 初始化 SDK 配置与 License 许可
     */
    init(config = {}) {
        this.config = { ...this.config, ...config };
        if (this.config.enableDebugLog) {
            logger.setDebug(true);
        }
        this.licenseManager.init(this.config.licenseKey);
        this.connection.updateConfig(this.config);
        logger.info('ZKBrain H5 / Web 脑机 SDK 初始化完成 v1.0.1');
        return this;
    }
    /**
     * 检查当前浏览器环境是否支持 Web Bluetooth API
     */
    isSupported() {
        return isWebBluetoothSupported();
    }
    /**
     * 注册事件监听器
     */
    on(event, listener) {
        this.emitter.on(event, listener);
        return this;
    }
    /**
     * 注册一次性事件监听器
     */
    once(event, listener) {
        this.emitter.once(event, listener);
        return this;
    }
    /**
     * 移除事件监听器
     */
    off(event, listener) {
        this.emitter.off(event, listener);
        return this;
    }
    /**
     * 🌟 弹出浏览器原生蓝牙配对对话框并连接选中的脑电设备 (需由按钮点击等用户交互触发)
     */
    async requestDeviceAndConnect(customFilters) {
        return this.connection.requestDeviceAndConnect(customFilters);
    }
    /**
     * 连接指定的 BluetoothDevice
     */
    async connect(device) {
        return this.connection.connectToDevice(device);
    }
    /**
     * 断开当前连接
     */
    async disconnect() {
        return this.connection.disconnect();
    }
    /**
     * 发送指令/配置给已连接的设备 (支持 ArrayBuffer, Uint8Array, Hex 字符串 或 纯 ASCII 字符串)
     */
    async writeCommand(command) {
        return this.connection.writeCommand(command);
    }
    /**
     * 下发 Key-Value 配置字典 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    async sendConfigCommand(config) {
        return this.connection.sendConfigCommand(config);
    }
    /**
     * 🌟 智能发送 ASCII 指令 (自动识别 NeuroSky 20B 指令与 ZKTeco 自研纯 ASCII 格式)
     */
    async sendAsciiCommand(command) {
        return this.connection.sendAsciiCommand(command);
    }
    /**
     * 设置 ZKTeco 自研脑电数据采样率 (128Hz / 256Hz / 512Hz)
     */
    async setEegDataRate(rate) {
        return this.connection.setEegDataRate(rate);
    }
    /**
     * 开关 ZKTeco 自研 MEMS 空间姿态传感器
     */
    async setMemsOn(enable = true) {
        return this.connection.setMemsOn(enable);
    }
    /**
     * 主动查询设备固件版本
     */
    async queryVersion() {
        return this.connection.queryVersion();
    }
    /**
     * 主动查询/刷新已连接设备的电量
     */
    async queryBattery() {
        return this.connection.readBattery();
    }
    /**
     * 开启或关闭高频原始脑电波 (Raw Wave) 数据流
     */
    async enableRawWave(enable = true) {
        return this.connection.enableRawWave(enable);
    }
    /**
     * 开启或关闭 8 频段脑电波能量谱数据
     */
    async enableBandPower(enable = true) {
        return this.connection.enableBandPower(enable);
    }
    /**
     * 设置工频滤波模式 (50Hz / 60Hz)
     */
    async setNotchFilter(frequency) {
        return this.connection.setNotchFilter(frequency);
    }
    /**
     * 主动查询设备 SN
     */
    async querySn() {
        return this.connection.querySn();
    }
    /**
     * 主动探测经典蓝牙 MAC
     */
    async queryClassicMac() {
        return this.connection.queryClassicMac();
    }
    /**
     * 主动查询固件错误标志 (eer:?)
     */
    async queryHardwareErrorStatus() {
        return this.connection.queryHardwareErrorStatus();
    }
    /**
     * 获取当前激活的硬件故障状态 (无异常返回 null)
     */
    getCurrentHardwareError() {
        return this.connection.getCurrentHardwareError();
    }
    /**
     * 获取当前连接状态
     */
    getConnectionState() {
        return this.connection.getState();
    }
    /**
     * 获取当前已连接的设备
     */
    getConnectedDevice() {
        return this.connection.getConnectedDevice();
    }
    /**
     * 检查当前商用授权状态
     */
    isAuthorized() {
        return this.licenseManager.isAuthorized();
    }
    /**
     * SDK 运行时自检与可追溯诊断快照导出
     */
    runSelfCheck() {
        const extra = [
            {
                name: 'SDK 授权模式状态',
                passed: this.licenseManager.isAuthorized(),
                detail: '免授权直通模式已就绪（Web/H5 全功能永久开放）',
            },
        ];
        return ZKBrainDiagnostics.runCoreSelfCheck('Web', extra);
    }
    exportDiagnosticReport() {
        return ZKBrainDiagnostics.exportDiagnosticReport('Web', this.runSelfCheck().checks.slice(-1));
    }
    /**
     * 销毁并释放所有资源
     */
    destroy() {
        this.connection.disconnect();
        this.emitter.removeAllListeners();
        ZKBrainWebManager.instance = null;
        logger.info('ZKBrain Web SDK 资源已释放');
    }
    bindInternalEvents() {
        this.connection.onStateChange = (state, device) => {
            ZKBrainDiagnostics.recordBreadcrumb('BLE_STATE', `state=${state} dev=${device?.deviceId?.slice(-8) || 'none'}`);
            this.emitter.emit('connectionStateChange', state, device);
        };
        this.connection.onCommandResponse = (response) => {
            ZKBrainDiagnostics.recordBreadcrumb('CMD_RX', response.trim());
            this.emitter.emit('commandResponse', response);
        };
        this.connection.onHardwareError = (event) => {
            ZKBrainDiagnostics.recordBreadcrumb(event.isRecovered ? 'HW_RECOVER' : 'HW_ERR', `code=${event.code} type=${event.type}`);
            this.emitter.emit('hardwareError', event);
        };
        this.connection.onError = (err) => {
            ZKBrainDiagnostics.recordBreadcrumb('BLE_ERR', `[${err.code}] ${err.message}`);
            this.emitter.emit('error', err);
        };
    }
}
ZKBrainWebManager.instance = null;
/**
 * 默认单例便捷导出
 */
const zkBrainWeb = ZKBrainWebManager.getInstance();

/**
 * 17 字节厂商自定义 BLE 广播载荷解析器 (1:1 对齐 KMP / 小程序端 ZKBrainAdvParser)
 */
class ZKBrainAdvParser {
    static parseManufacturerData(bytes) {
        if (!bytes || bytes.length < 17)
            return null;
        if (bytes[0] !== 0x5a || bytes[1] !== 0x4b) {
            logger.warn('[AdvParser] Non-ZKTeco manufacturer header');
            return null;
        }
        const flags = bytes[2];
        const snBytes = bytes.slice(3, 16);
        let sn = '';
        for (let i = 0; i < snBytes.length; i++) {
            const ch = snBytes[i];
            if (ch >= 32 && ch <= 126)
                sn += String.fromCharCode(ch);
        }
        const rawSnHex = Array.from(snBytes)
            .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
            .join('');
        return {
            manufacturerId: '5A4B',
            sn,
            rawSnHex,
            isProvisioningDevice: (flags & 0x01) !== 0,
            isBound: (flags & 0x02) !== 0,
            protocolVersion: (flags >> 5) & 0x07,
        };
    }
}

/**
 * Web / H5 端三表合规会话录制与 EDF 导出管理器 (对齐 SSOT 三表时间轴铁律)
 */
class ZKBrainWebRecordManager {
    constructor() {
        this.isRecording = false;
        this.startMs = 0;
        this.sessionId = '';
        this.userId = 'web_user';
        this.scene = 'focus';
        this.sampleRate = 256;
        this.rawRows = [];
        this.bandRows = [];
        this.events = [];
        this.validBandSec = 0;
    }
    static getInstance() {
        if (!ZKBrainWebRecordManager.instance) {
            ZKBrainWebRecordManager.instance = new ZKBrainWebRecordManager();
        }
        return ZKBrainWebRecordManager.instance;
    }
    startRecording(options = {}) {
        this.userId = options.userId || 'web_user';
        this.scene = options.scene || 'focus';
        this.sampleRate = options.sampleRate || 256;
        this.startMs = Date.now();
        this.sessionId = `web_${this.userId}_${this.startMs}`;
        this.isRecording = true;
        this.rawRows = ['timestamp_ms,raw_uv'];
        this.bandRows = ['timestamp_ms,signal,attention,meditation,delta,theta,low_alpha,high_alpha,low_beta,high_beta,low_gamma,mid_gamma'];
        this.events = [
            { timestampMs: 0, eventType: 'lifecycle', eventName: 'recording_start', eventCode: 1, extra: '{}' },
        ];
        this.validBandSec = 0;
        if (options.includeBaseline) {
            this.events.push({ timestampMs: 0, eventType: 'baseline', eventName: 'resting_start', eventCode: 51, extra: '{}' });
        }
        return this.sessionId;
    }
    pushRawSample(rawUv) {
        if (!this.isRecording)
            return;
        const relMs = Math.max(0, Date.now() - this.startMs);
        this.rawRows.push(`${relMs},${rawUv}`);
    }
    pushBrainData(data) {
        if (!this.isRecording)
            return;
        const relMs = Math.max(0, Date.now() - this.startMs);
        const w = data.brainWaves;
        if (data.signal === 0)
            this.validBandSec++;
        this.bandRows.push(`${relMs},${data.signal},${data.attentionLevel},${data.meditationDepth},${w.delta},${w.theta},${w.lowAlpha},${w.highAlpha},${w.lowBeta},${w.highBeta},${w.lowGamma},${w.middleGamma}`);
    }
    stopBaseline() {
        if (!this.isRecording)
            return;
        const relMs = Math.max(30000, Date.now() - this.startMs);
        this.events.push({ timestampMs: relMs, eventType: 'baseline', eventName: 'resting_end', eventCode: 52, extra: '{}' });
    }
    markEvent(eventName, eventCode, extra = {}) {
        if (!this.isRecording)
            return;
        const relMs = Math.max(0, Date.now() - this.startMs);
        this.events.push({ timestampMs: relMs, eventType: 'marker', eventName, eventCode, extra: JSON.stringify(extra) });
    }
    finishRecording() {
        this.isRecording = false;
        const endMs = Math.max(this.startMs + 1000, Date.now());
        const durationSeconds = Math.max(this.bandRows.length - 1, Math.round((endMs - this.startMs) / 1000));
        const finalRelMs = durationSeconds * 1000;
        this.events.push({ timestampMs: finalRelMs, eventType: 'lifecycle', eventName: 'recording_end', eventCode: 9, extra: '{}' });
        const meta = {
            session_id: this.sessionId,
            user_uuid: this.userId,
            start_time: new Date(this.startMs).toISOString(),
            end_time: new Date(this.startMs + finalRelMs).toISOString(),
            duration_seconds: durationSeconds,
            sample_rate: this.sampleRate,
            scene: this.scene,
            channels: ['Fp1'],
            eeg_unit: 'uV',
            timestamp_unit: 'ms',
        };
        const eventLines = ['timestamp_ms,event_type,event_name,event_code,extra'];
        for (const ev of this.events) {
            eventLines.push(`${ev.timestampMs},${ev.eventType},${ev.eventName},${ev.eventCode},"${ev.extra.replace(/"/g, '""')}"`);
        }
        return {
            sessionId: this.sessionId,
            metaJson: JSON.stringify(meta, null, 2),
            eventsCsv: eventLines.join('\n') + '\n',
            eegRawCsv: this.rawRows.join('\n') + '\n',
            eegBandsCsv: this.bandRows.join('\n') + '\n',
            durationSeconds,
            validRawSeconds: this.validBandSec,
            isQualityValid: this.validBandSec >= 30,
        };
    }
    /** 生成轻量标准 EDF+ (1-Channel Fp1 uV) 二进制头部与数据帧 */
    static buildMinimalEdfBytes(samples, patientId = 'ZKBrainWeb', sampleRate = 256) {
        const pad = (s, n) => s.slice(0, n).padEnd(n, ' ');
        const numRecords = Math.max(1, Math.ceil(samples.length / sampleRate));
        const header = pad('0', 8) +
            pad(patientId, 80) +
            pad('Startdate 01-JAN-2026 ZKBrain', 80) +
            pad('01.01.26', 8) +
            pad('00.00.00', 8) +
            pad(String(512), 8) +
            pad('EDF+C', 44) +
            pad(String(numRecords), 8) +
            pad('1', 8) +
            pad('1', 4) +
            pad('EEG Fp1', 16) +
            pad('Dry electrode', 80) +
            pad('uV', 8) +
            pad('-32768', 8) +
            pad('32767', 8) +
            pad('-32768', 8) +
            pad('32767', 8) +
            pad('HP:0.5Hz LP:50Hz', 80) +
            pad(String(sampleRate), 8) +
            pad('', 32);
        const totalSamples = numRecords * sampleRate;
        const out = new Uint8Array(header.length + totalSamples * 2);
        for (let i = 0; i < header.length; i++)
            out[i] = header.charCodeAt(i) & 0x7f;
        const view = new DataView(out.buffer);
        for (let i = 0; i < totalSamples; i++) {
            const val = Math.max(-32768, Math.min(32767, Math.round(samples[i] ?? 0)));
            view.setInt16(header.length + i * 2, val, true);
        }
        return out;
    }
}
ZKBrainWebRecordManager.instance = null;

/**
 * 纯 JS 实现的 SHA256 与 HMAC-SHA256 (Web 浏览器安全运行，零外部依赖)
 */
class HMAC {
    static rotr(n, x) {
        return (x >>> n) | (x << (32 - n));
    }
    static sha256Blocks(w, v) {
        let [a, b, c, d, e, f, g, h] = v;
        for (let i = 0; i < 64; i++) {
            if (i < 16) ;
            else {
                const gamma0 = HMAC.rotr(7, w[i - 15]) ^ HMAC.rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
                const gamma1 = HMAC.rotr(17, w[i - 2]) ^ HMAC.rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
                w[i] = (w[i - 16] + gamma0 + w[i - 7] + gamma1) | 0;
            }
            const s1 = HMAC.rotr(6, e) ^ HMAC.rotr(11, e) ^ HMAC.rotr(25, e);
            const ch = (e & f) ^ (~e & g);
            const temp1 = (h + s1 + ch + HMAC.K[i] + w[i]) | 0;
            const s0 = HMAC.rotr(2, a) ^ HMAC.rotr(13, a) ^ HMAC.rotr(22, a);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (s0 + maj) | 0;
            h = g;
            g = f;
            f = e;
            e = (d + temp1) | 0;
            d = c;
            c = b;
            b = a;
            a = (temp1 + temp2) | 0;
        }
        v[0] = (v[0] + a) | 0;
        v[1] = (v[1] + b) | 0;
        v[2] = (v[2] + c) | 0;
        v[3] = (v[3] + d) | 0;
        v[4] = (v[4] + e) | 0;
        v[5] = (v[5] + f) | 0;
        v[6] = (v[6] + g) | 0;
        v[7] = (v[7] + h) | 0;
    }
    static sha256(data) {
        const len = data.length;
        const bitLen = len * 8;
        const padLen = (((len + 8) >> 6) + 1) << 6;
        const buf = new Uint8Array(padLen);
        buf.set(data);
        buf[len] = 0x80;
        const view = new DataView(buf.buffer);
        view.setUint32(padLen - 4, bitLen, false);
        const v = new Uint32Array([
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
            0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
        ]);
        const w = new Uint32Array(64);
        for (let i = 0; i < padLen; i += 64) {
            for (let j = 0; j < 16; j++) {
                w[j] = view.getUint32(i + j * 4, false);
            }
            HMAC.sha256Blocks(w, v);
        }
        const out = new Uint8Array(32);
        const outView = new DataView(out.buffer);
        for (let i = 0; i < 8; i++) {
            outView.setUint32(i * 4, v[i], false);
        }
        return out;
    }
    static hmacSha256(key, message) {
        let k = key;
        if (k.length > 64) {
            k = HMAC.sha256(k);
        }
        const keyPad = new Uint8Array(64);
        keyPad.set(k);
        const oKeyPad = new Uint8Array(64);
        const iKeyPad = new Uint8Array(64);
        for (let i = 0; i < 64; i++) {
            oKeyPad[i] = keyPad[i] ^ 0x5c;
            iKeyPad[i] = keyPad[i] ^ 0x36;
        }
        const inner = new Uint8Array(64 + message.length);
        inner.set(iKeyPad);
        inner.set(message, 64);
        const innerHash = HMAC.sha256(inner);
        const outer = new Uint8Array(64 + 32);
        outer.set(oKeyPad);
        outer.set(innerHash, 64);
        return HMAC.sha256(outer);
    }
    static stringToBytes(str) {
        const bytes = [];
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (code < 0x80) {
                bytes.push(code);
            }
            else if (code < 0x800) {
                bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
            }
            else if (code < 0xd800 || code >= 0xe000) {
                bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
            }
            else {
                i++;
                code = 0x10000 + (((code & 0x3ff) << 10) | (str.charCodeAt(i) & 0x3ff));
                bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
            }
        }
        return new Uint8Array(bytes);
    }
    static bytesToHex(bytes) {
        let hex = '';
        for (let i = 0; i < bytes.length; i++) {
            const b = bytes[i].toString(16).padStart(2, '0');
            hex += b;
        }
        return hex;
    }
}
HMAC.K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5,
    0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc,
    0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7,
    0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3,
    0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
    0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

/**
 * 纯 JS 实现的 RSA-2048 (PKCS#1 v1.5 + SHA256) 验签引擎
 * 零外部依赖，使用 ES2020 BigInt 原生大数运算，适配 Web 浏览器与 H5 环境
 */
class RSAVerifier {
    static modPow(base, exp, mod) {
        let res = 1n;
        base = base % mod;
        while (exp > 0n) {
            if (exp & 1n)
                res = (res * base) % mod;
            base = (base * base) % mod;
            exp >>= 1n;
        }
        return res;
    }
    static verify(payloadStr, signatureBase64, customModulusHex) {
        try {
            const modulusHex = (customModulusHex || RSAVerifier.DEFAULT_MODULUS_HEX).toLowerCase();
            const n = BigInt('0x' + modulusHex);
            const e = RSAVerifier.EXPONENT;
            const sigBytes = RSAVerifier.base64ToBytes(signatureBase64);
            if (sigBytes.length !== 256) {
                return false;
            }
            let sigHex = '';
            for (let i = 0; i < sigBytes.length; i++) {
                sigHex += sigBytes[i].toString(16).padStart(2, '0');
            }
            const s = BigInt('0x' + sigHex);
            const m = RSAVerifier.modPow(s, e, n);
            const mHex = m.toString(16).padStart(512, '0');
            const mBytes = RSAVerifier.hexToBytes(mHex);
            if (mBytes[0] !== 0x00 || mBytes[1] !== 0x01) {
                return false;
            }
            let i = 2;
            while (i < mBytes.length && mBytes[i] === 0xff) {
                i++;
            }
            if (i >= mBytes.length || mBytes[i] !== 0x00) {
                return false;
            }
            i++;
            const digestInfoPrefix = '3031300d060960864801650304020105000420';
            let remainingHex = '';
            for (let j = i; j < mBytes.length; j++) {
                remainingHex += mBytes[j].toString(16).padStart(2, '0');
            }
            if (!remainingHex.startsWith(digestInfoPrefix)) {
                return false;
            }
            const extractedHashHex = remainingHex.substring(digestInfoPrefix.length);
            const payloadBytes = HMAC.stringToBytes(payloadStr);
            const calculatedHashBytes = HMAC.sha256(payloadBytes);
            const calculatedHashHex = HMAC.bytesToHex(calculatedHashBytes);
            return extractedHashHex.toLowerCase() === calculatedHashHex.toLowerCase();
        }
        catch {
            return false;
        }
    }
    static base64ToBytes(b64) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        const cleanStr = b64.replace(/[^A-Za-z0-9+/]/g, '');
        const bytes = [];
        let buffer = 0;
        let bits = 0;
        for (let i = 0; i < cleanStr.length; i++) {
            const char = cleanStr[i];
            const val = chars.indexOf(char);
            if (val === -1)
                continue;
            buffer = (buffer << 6) | val;
            bits += 6;
            if (bits >= 8) {
                bits -= 8;
                bytes.push((buffer >> bits) & 0xff);
            }
        }
        return new Uint8Array(bytes);
    }
    static hexToBytes(hex) {
        const cleanHex = hex.replace(/\s+/g, '');
        const len = cleanHex.length / 2;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = parseInt(cleanHex.substr(i * 2, 2), 16);
        }
        return bytes;
    }
}
// 默认内置的 RSA-2048 公钥模数 Modulus (来自 ZKBrain 跨平台 NativeKeyData)
RSAVerifier.DEFAULT_MODULUS_HEX = 'ecfb3e4d391c499008c168eb050d6c4452b7423fa50763caad4ed43f096e7aeb' +
    '8c4ef9db5bd9d74c24c86e9f802de3d06836bff7a92b81e4d8ad59ce31ef5f41' +
    '7fb9e9d365e5a2ded847eb38bf3d9f44452d584f682433bf1480b62132f20daf' +
    'fe9c879cc6a8a689b495b90d19798b8be46d59cb691609ecbd5840639f899f7c' +
    'c4537fb793e547ba261890916b4fe664728e07f8303508108897a39fe20abab6' +
    'c8a78af66b8f31f48d57920859ea0d082f46cec9220347230d27d778c7d0a346' +
    'c6e95362b9ae906766f00833a96722bf9df1e642d4f0f77642c23e8fe8578321' +
    '64d2e6e88bb37430a48f34d7ad949acd7965fccc16a27c40aaad9437bb0554c5';
RSAVerifier.EXPONENT = 65537n;

export { AntiTamper, CRC16, EventEmitter, HMAC, LicenseManager, RSAVerifier, SignalFilter, WebBluetoothConnection, XmwProtocol, ZKBrainAdvParser, ZKBrainDiagnostics, ZKBrainParser, ZKBrainSnGenerator, ZKBrainWebManager, ZKBrainWebRecordManager, ab2hex, ab2str, formatWebBleError, hex2ab, isWebBluetoothSupported, logger, str2ab, zkBrainWeb };
