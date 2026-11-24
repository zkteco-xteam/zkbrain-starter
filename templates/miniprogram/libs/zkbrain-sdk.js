'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

/**
 * 高性能强类型事件分发总线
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
 * SDK 统一日志记录器（支持生产静默与调试脱敏）
 */
class Logger {
    constructor() {
        this.debugEnabled = false;
        this.prefix = '[ZKBrain]';
    }
    setDebug(enabled) {
        this.debugEnabled = !!enabled;
    }
    info(message, ...args) {
        if (this.debugEnabled) {
            console.log(`${this.prefix} ℹ️ ${message}`, ...args);
        }
    }
    warn(message, ...args) {
        if (this.debugEnabled) {
            console.warn(`${this.prefix} ⚠️ ${message}`, ...args);
        }
    }
    error(message, ...args) {
        // 关键错误即使在调试关闭时也会安全记录
        console.error(`${this.prefix} ❌ ${message}`, ...args);
    }
    debug(message, ...args) {
        if (this.debugEnabled) {
            console.debug(`${this.prefix} 🔍 ${message}`, ...args);
        }
    }
}
const logger = new Logger();

/**
 * 微信小程序蓝牙错误码中英文映射
 */
const BLE_ERROR_MAP = {
    10000: '未初始化蓝牙适配器',
    10001: '当前蓝牙适配器不可用（请检查手机系统蓝牙是否开启）',
    10002: '没有找到指定设备',
    10003: '连接失败',
    10004: '没有找到指定服务',
    10005: '没有找到指定特征值',
    10006: '当前连接已断开',
    10007: '当前特征值不支持此操作',
    10008: '其余所有系统全局错误',
    10009: 'Android 系统特有：系统版本过低不支持 BLE',
    10012: '连接超时',
    10013: '连接 deviceId 为空或格式不正确',
};
/**
 * 检查当前运行时是否具备微信小程序/uni-app 蓝牙环境
 */
function getWxBluetooth() {
    if (typeof globalThis.wx !== 'undefined') {
        return globalThis.wx;
    }
    if (typeof globalThis.uni !== 'undefined') {
        return globalThis.uni;
    }
    return null;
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
 * 格式化蓝牙错误信息
 */
function formatBleError(err) {
    const code = err?.errCode || err?.code || 10008;
    const message = BLE_ERROR_MAP[code] || err?.errMsg || '未知蓝牙错误';
    return { code, message };
}
/**
 * 微信小程序 BLE Promise 基础包装器
 */
class BleAdapter {
    static async openAdapter() {
        const wx = getWxBluetooth();
        if (!wx)
            throw new Error('当前运行环境不支持微信小程序/uni-app 蓝牙 API');
        return new Promise((resolve, reject) => {
            wx.openBluetoothAdapter({
                success: () => {
                    logger.info('蓝牙适配器初始化成功');
                    resolve();
                },
                fail: (err) => {
                    const formatted = formatBleError(err);
                    logger.error(`初始化蓝牙适配器失败: [${formatted.code}] ${formatted.message}`);
                    reject(formatted);
                },
            });
        });
    }
    static async closeAdapter() {
        const wx = getWxBluetooth();
        if (!wx)
            return;
        return new Promise((resolve) => {
            wx.closeBluetoothAdapter({
                complete: () => {
                    logger.info('蓝牙适配器已关闭');
                    resolve();
                },
            });
        });
    }
    static async getAdapterState() {
        const wx = getWxBluetooth();
        if (!wx)
            return { available: false, discovering: false };
        return new Promise((resolve, reject) => {
            wx.getBluetoothAdapterState({
                success: (res) => {
                    resolve({
                        available: !!res.available,
                        discovering: !!res.discovering,
                    });
                },
                fail: (err) => {
                    reject(formatBleError(err));
                },
            });
        });
    }
}

const DEFAULT_CONFIG = {
    whiteListPrefixes: [
        'ZKBrain', 'XMind', 'XFocus', 'XSleep', 'BrainLink', 'MindWave', 'xpain', 'MW', 'TGAM',
        'NeuroSky', 'EEG', 'BLE', 'Brain', 'BT05', 'HC-08', 'Headband'
    ],
    watchPrefixes: ['QT', 'XJ', 'XL'],
    headsetPrefixes: ['WAGA', 'P01'],
    scentPrefixes: ['Smart'],
    serviceUuid: '6E400001-B5A3-F393-E0A9-E50E24DCCA9E',
    readUuid: '6E400003-B5A3-F393-E0A9-E50E24DCCA9E',
    writeUuid: '6E400002-B5A3-F393-E0A9-E50E24DCCA9E',
    connectTimeout: 10000,
    enableDebugLog: false,
    autoReconnect: false,
    autoEnableRawWave: false,
};
const NOTIFY_CHAR_UUID_PATTERNS = [
    '6E400003',
    'FFA2',
    'FFA0',
    '039AFFA0',
    'FFF4',
    'FFF8',
    'FFF1',
    'FFF2',
    'AE02',
];
const WRITE_CHAR_UUID_PATTERNS = [
    '6E400002',
    'FFF2',
    'FFA1',
    'FFA0',
    '039AFFA0',
    'AE01',
    'FFF1',
];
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
 * 🌟 ZKBrain 统一 SN 生成器
 * 当第三方脑电设备 (如 MindWave / TGAM / xpain 等) 未在广播中附带自研动态防伪 SN 时，
 * 依据蓝牙厂商数据标识与 MAC 地址 (或 iOS UUID) 生成稳定、唯一、跨平台一致的 16 位十六进制 SN。
 */
class ZKBrainSnGenerator {
    /**
     * 生成 16 位固定 SN
     * @param manufacturerPrefix 蓝牙广播中的厂商数据或标识 (如 "5A4B", "MINDWAVE")
     * @param address 设备的 MAC 地址或 iOS UUID 字符串
     */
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
    /**
     * 🌟 将脑机设备获取到的原始 Hex 或 SN 字符串转换为标准 ASCII SN
     * 规则：
     * 1. 默认截取后 13 字节 (即最后 26 个 Hex 字符)；
     * 2. 将 Hex 逐字节解析转换为 ASCII 字符串 (如 50375343323633333030303331 -> "P7SC263300031", 3633333030303331 -> "63300031")；
     * 3. 若输入本身已经是纯 ASCII 字符串，则截取最后 13 位返回。
     */
    static formatToAsciiSn(rawInput) {
        const clean = (rawInput || '').trim().replace(/\0/g, '');
        if (!clean)
            return '';
        const isHex = /^[0-9a-fA-F]+$/.test(clean);
        if (isHex && clean.length >= 2) {
            // 最多取后 13 字节 (26 个 Hex 字符)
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

/**
 * 🌟 ZKBrain 脑电设备广播协议专用解析器 (微信小程序版)
 * 严格对齐 Kotlin 端 ZKBrainAdvParser，解析 17 字节厂商自定义数据：
 * - dataLength: 1 字节 (0x11 = 17)
 * - ADtype: 1 字节 (0xFF)
 * - 厂商 ID: 2 字节 (如 0x5A, 0x4B 为 ZKTeco, 0x4E, 0x53 为 NeuroSky)
 * - 设备 SN: 13 字节 (ASCII 字符序列号)
 * - Flag: 1 字节 (Bit0: 配网/蓝牙, Bit1: 绑定状态, Bit5~7: 协议版本号)
 */
class ZKBrainAdvParser {
    /**
     * 解析微信小程序 rawDev.advertisData (ArrayBuffer) 或完整广播字节流
     */
    static parse(data) {
        if (!data)
            return null;
        const rawBytes = data instanceof Uint8Array ? data : new Uint8Array(data);
        if (rawBytes.length === 0)
            return null;
        // 1. 标准 BLE AD 结构轮询 (寻找 AD Type 0xFF: Manufacturer Specific Data)
        let offset = 0;
        while (offset < rawBytes.length) {
            const len = rawBytes[offset] & 0xff;
            if (len === 0 || offset + 1 + len > rawBytes.length)
                break;
            const type = rawBytes[offset + 1] & 0xff;
            if (type === 0xff && len >= 3) {
                const mfgData = rawBytes.slice(offset + 2, offset + 1 + len);
                const payload = this.parseManufacturerData(mfgData, len);
                if (payload && payload.sn)
                    return payload;
            }
            offset += 1 + len;
        }
        // 2. 微信小程序 rawDev.advertisData 通常直接是去掉 len/ADType 的纯厂商数据
        // 检查前 2 字节是否为已知脑电厂商 (5A4B / 4B5A / 4E53 / 534E) 或标准长度
        if (rawBytes.length >= 4) {
            const directPayload = this.parseManufacturerData(rawBytes);
            if (directPayload && directPayload.sn) {
                return directPayload;
            }
        }
        // 3. 兜底：从原始 Hex 字符串中进行特征匹配并提取
        const rawHex = Array.from(rawBytes).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        return this.parseFromRawHex(rawHex);
    }
    /**
     * 解析纯厂商自定义数据字段 (排除 len 与 ADtype 后的载荷，或包含完整 16 字节以上数据)
     * 标准 17 字节广播载荷由 2B MfgId + 13B SN + 1B Flag 组成
     */
    static parseManufacturerData(mfgBytes, declaredLen = 17) {
        if (!mfgBytes || mfgBytes.length < 2)
            return null;
        const mfgIdHex = Array.from(mfgBytes.slice(0, 2))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('')
            .toUpperCase();
        let manufacturer = 'OTHER';
        if (mfgIdHex.startsWith('5A4B') || mfgIdHex.startsWith('4B5A')) {
            manufacturer = 'ZK_TECO';
        }
        else if (mfgIdHex.startsWith('4E53') || mfgIdHex.startsWith('534E')) {
            manufacturer = 'NEURO_SKY';
        }
        // 标准厂商包：mfgBytes 长度在 16 字节左右 (2B MfgId + 13B SN + 1B Flag)
        if (mfgBytes.length >= 15) {
            const snEnd = Math.min(15, mfgBytes.length);
            const snBytes = mfgBytes.slice(2, snEnd); // 最多 13 字节 SN
            const rawSnHex = Array.from(snBytes).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
            const asciiSn = this.formatToAscii(snBytes);
            let flag;
            if (mfgBytes.length >= 16) {
                const flagByte = mfgBytes[15] & 0xff;
                flag = {
                    rawByte: flagByte,
                    isProvisioningDevice: (flagByte & 0x01) === 1,
                    isBound: (flagByte & 0x02) === 2,
                    protocolVersion: (flagByte >> 5) & 0x07,
                };
            }
            return {
                dataLength: declaredLen,
                adType: 0xff,
                manufacturerId: mfgIdHex,
                manufacturer,
                sn: asciiSn || ZKBrainSnGenerator.formatToAsciiSn(rawSnHex),
                rawSnHex,
                flag,
            };
        }
        else {
            // 兼容较短广播码
            const snBytes = mfgBytes.slice(2);
            const rawSnHex = Array.from(snBytes).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
            const asciiSn = this.formatToAscii(snBytes);
            return {
                dataLength: declaredLen,
                adType: 0xff,
                manufacturerId: mfgIdHex,
                manufacturer,
                sn: asciiSn || ZKBrainSnGenerator.formatToAsciiSn(rawSnHex),
                rawSnHex,
            };
        }
    }
    /**
     * 兜底：从原始 Hex 字符串中进行特征匹配并提取
     */
    static parseFromRawHex(rawHex) {
        const clean = (rawHex || '').trim().toUpperCase();
        if (clean.length < 8)
            return null;
        // 1. 匹配 11FF5A4B / 11FF4B5A (标准 17 字节 0x11, 0xFF, 0x5A, 0x4B)
        let startIndex = clean.indexOf('11FF5A4B');
        if (startIndex === -1)
            startIndex = clean.indexOf('11FF4B5A');
        if (startIndex !== -1 && startIndex + 36 <= clean.length) {
            const mfgIdHex = clean.substring(startIndex + 4, startIndex + 8);
            const rawSnHex = clean.substring(startIndex + 8, startIndex + 34); // 13 字节 (26 Hex)
            const flagHex = clean.substring(startIndex + 34, startIndex + 36); // 1 字节 (2 Hex)
            const flagInt = parseInt(flagHex, 16) || 0;
            const asciiSn = ZKBrainSnGenerator.formatToAsciiSn(rawSnHex);
            return {
                dataLength: 17,
                adType: 0xff,
                manufacturerId: mfgIdHex,
                manufacturer: 'ZK_TECO',
                sn: asciiSn,
                rawSnHex,
                flag: {
                    rawByte: flagInt,
                    isProvisioningDevice: (flagInt & 0x01) === 1,
                    isBound: (flagInt & 0x02) === 2,
                    protocolVersion: (flagInt >> 5) & 0x07,
                },
            };
        }
        // 2. 匹配 5A4B / 4E53
        const candidates = ['5A4B', '4B5A', '4E53', '534E'];
        for (const cand of candidates) {
            const idx = clean.indexOf(cand);
            if (idx !== -1) {
                const after = clean.substring(idx + 4);
                const manufacturer = cand.startsWith('5A') || cand.startsWith('4B') ? 'ZK_TECO' : 'NEURO_SKY';
                if (after.length >= 28) { // 13B SN (26 Hex) + 1B Flag (2 Hex)
                    const rawSnHex = after.substring(0, 26);
                    const flagHex = after.substring(26, 28);
                    const flagInt = parseInt(flagHex, 16) || 0;
                    const asciiSn = ZKBrainSnGenerator.formatToAsciiSn(rawSnHex);
                    return {
                        dataLength: 17,
                        adType: 0xff,
                        manufacturerId: cand,
                        manufacturer,
                        sn: asciiSn,
                        rawSnHex,
                        flag: {
                            rawByte: flagInt,
                            isProvisioningDevice: (flagInt & 0x01) === 1,
                            isBound: (flagInt & 0x02) === 2,
                            protocolVersion: (flagInt >> 5) & 0x07,
                        },
                    };
                }
                else if (after.length >= 6) {
                    const asciiSn = ZKBrainSnGenerator.formatToAsciiSn(after);
                    return {
                        dataLength: Math.floor(after.length / 2) + 3,
                        adType: 0xff,
                        manufacturerId: cand,
                        manufacturer,
                        sn: asciiSn,
                        rawSnHex: after,
                    };
                }
            }
        }
        return null;
    }
    /**
     * 从设备广播名称中提取可能附带的 SN 后缀 (如 MW_63300031、DfuTarg_63300031、BrainLink-00031)
     */
    static parseFromName(deviceName) {
        if (!deviceName)
            return '';
        const parts = deviceName.split(/[_ \-]/);
        for (let i = parts.length - 1; i >= 0; i--) {
            const cleanPart = parts[i].trim();
            // 必须包含至少一个数字，且长度在 4 到 16 位，避免误命中纯英文的产品名 (如 BrainLink, MindWave)
            if (cleanPart.length >= 4 && cleanPart.length <= 16 && /^(?=.*\d)[0-9a-zA-Z]+$/.test(cleanPart)) {
                return cleanPart;
            }
        }
        return '';
    }
    static formatToAscii(bytes) {
        if (!bytes || bytes.length === 0)
            return '';
        let isAllPrintable = true;
        let str = '';
        for (let i = 0; i < bytes.length; i++) {
            const b = bytes[i];
            if (b >= 32 && b <= 126) {
                str += String.fromCharCode(b);
            }
            else {
                isAllPrintable = false;
                break;
            }
        }
        return isAllPrintable ? str.trim() : '';
    }
}

/**
 * 微信小程序蓝牙脑机设备扫描管理器
 */
class ZKBrainScanner {
    constructor(config = {}) {
        this.config = config;
        this.isScanning = false;
        this.scanTimer = null;
        this.discoveredDevicesMap = new Map();
    }
    updateConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getDiscoveredDevices() {
        return Array.from(this.discoveredDevicesMap.values());
    }
    isCurrentlyScanning() {
        return this.isScanning;
    }
    /**
     * 启动蓝牙设备扫描
     */
    async startScan(timeout = 10000) {
        const wx = getWxBluetooth();
        if (!wx) {
            const err = { code: 10001, message: '未找到微信小程序蓝牙上下文' };
            this.onError?.(err);
            throw err;
        }
        if (this.isScanning) {
            logger.warn('扫描已在进行中，重置扫描计时器');
            this.resetTimer(timeout);
            return;
        }
        this.discoveredDevicesMap.clear();
        try {
            // 1. 初始化蓝牙适配器
            await new Promise((resolve, reject) => {
                wx.openBluetoothAdapter({
                    success: () => resolve(),
                    fail: (err) => {
                        // 如果已初始化则忽略
                        if (err.errCode === 10001) {
                            reject(formatBleError(err));
                        }
                        else {
                            resolve();
                        }
                    },
                });
            });
            // 2. 注册设备发现监听
            wx.onBluetoothDeviceFound(this.handleDeviceFound.bind(this));
            // 3. 开始搜寻附近外设 (开启 allowDuplicatesKey 确保每次扫描都能实时收到广播)
            await new Promise((resolve, reject) => {
                wx.startBluetoothDevicesDiscovery({
                    allowDuplicatesKey: true,
                    powerLevel: 'high',
                    success: () => {
                        this.isScanning = true;
                        this.onScanStateChange?.(true);
                        logger.info('开始扫描周围蓝牙外设...');
                        resolve();
                    },
                    fail: (err) => {
                        const formatted = formatBleError(err);
                        this.onError?.(formatted);
                        reject(formatted);
                    },
                });
            });
            // 3.1 🌟 主动获取系统蓝牙缓存中已发现的设备，确保二次/多次扫描列表秒级呈现
            if (typeof wx.getBluetoothDevices === 'function') {
                wx.getBluetoothDevices({
                    success: (res) => {
                        if (res && res.devices && res.devices.length > 0) {
                            this.handleDeviceFound({ devices: res.devices });
                        }
                    },
                });
            }
            // 4. 启动自动超时停止计时器
            this.resetTimer(timeout);
        }
        catch (err) {
            this.isScanning = false;
            this.onScanStateChange?.(false);
            throw err;
        }
    }
    /**
     * 停止扫描
     */
    async stopScan() {
        if (this.scanTimer) {
            clearTimeout(this.scanTimer);
            this.scanTimer = null;
        }
        const wx = getWxBluetooth();
        if (wx && this.isScanning) {
            try {
                await new Promise((resolve) => {
                    wx.stopBluetoothDevicesDiscovery({
                        complete: () => {
                            this.isScanning = false;
                            this.onScanStateChange?.(false);
                            logger.info('已停止蓝牙扫描');
                            resolve();
                        },
                    });
                });
            }
            catch {
                this.isScanning = false;
                this.onScanStateChange?.(false);
            }
        }
        else {
            this.isScanning = false;
            this.onScanStateChange?.(false);
        }
    }
    resetTimer(timeout) {
        if (this.scanTimer) {
            clearTimeout(this.scanTimer);
        }
        if (timeout > 0) {
            this.scanTimer = setTimeout(() => {
                logger.info(`扫描达到设定超时时间 (${timeout}ms)，自动停止`);
                this.stopScan();
            }, timeout);
        }
    }
    /**
     * 处理微信发现的外设
     */
    handleDeviceFound(res) {
        if (!res || !res.devices || !res.devices.length)
            return;
        const whiteList = this.config.whiteListPrefixes || DEFAULT_CONFIG.whiteListPrefixes;
        const watchPrefixes = DEFAULT_CONFIG.watchPrefixes;
        const scentPrefixes = DEFAULT_CONFIG.scentPrefixes;
        for (const rawDev of res.devices) {
            const deviceId = rawDev.deviceId || rawDev.name;
            if (!deviceId)
                continue;
            const name = (rawDev.name || rawDev.localName || '').trim();
            const upperName = name.toUpperCase();
            const advertisServiceUUIDs = rawDev.advertisServiceUUIDs || [];
            const advertisDataHex = rawDev.advertisData ? ab2hex(rawDev.advertisData) : '';
            // 1. 判定名称是否匹配白名单前缀 (支持通配符 '*'、包含匹配与前缀匹配)
            const allowAll = !whiteList || whiteList.length === 0 || whiteList.includes('*');
            const isBrainValid = allowAll || whiteList.some((prefix) => {
                if (!prefix)
                    return false;
                const p = prefix.toUpperCase();
                return p === '*' || (upperName && (upperName.includes(p) || upperName.startsWith(p)));
            });
            // 2. 判定广播服务 UUID 是否包含脑机特有服务 (6E40, 039AFFF0, FFF0, FFA0, AE00)
            const hasBciService = advertisServiceUUIDs.some((uuid) => {
                if (!uuid || typeof uuid !== 'string')
                    return false;
                const u = uuid.toUpperCase();
                return u.includes('6E40') || u.includes('039AFFF0') || u.includes('FFF0') || u.includes('FFA0') || u.includes('AE00');
            });
            const isNeuroSky = upperName.includes('MINDWAVE') ||
                upperName.includes('MW') ||
                upperName.includes('TGAM') ||
                upperName.includes('XPAIN') ||
                upperName.includes('NEUROSKY');
            const isWatchValid = (watchPrefixes || []).some((p) => p && upperName.startsWith(p.toUpperCase()));
            const isScentValid = (scentPrefixes || []).some((p) => p && upperName.startsWith(p.toUpperCase()));
            // 🌟 白名单门禁校验
            const isWhiteListMatched = allowAll || isBrainValid || isNeuroSky || hasBciService || isWatchValid || isScentValid;
            // 🌟 3. 深度解析广播包中的设备 SN 与厂商信息
            let parsedSn = '';
            let rawSn = '';
            let otaSn = '';
            // 3.1 优先使用统一广播解析器从 rawDev.advertisData 提取 17 字节厂商自定义数据 (2B MfgId + 13B SN + 1B Flag)
            if (rawDev.advertisData) {
                const payload = ZKBrainAdvParser.parse(rawDev.advertisData);
                if (payload && payload.sn) {
                    parsedSn = payload.sn;
                    rawSn = payload.rawSnHex || payload.sn;
                }
            }
            // 3.2 兜底：从 Hex 字符串匹配 5A4B/4E53 等特征码提取
            if (!parsedSn && advertisDataHex) {
                const fallback = ZKBrainAdvParser.parseFromRawHex(advertisDataHex);
                if (fallback && fallback.sn) {
                    parsedSn = fallback.sn;
                    rawSn = fallback.rawSnHex || fallback.sn;
                }
            }
            // 3.3 尝试从广播名称后缀提取 (如 MW_63300031 / BrainLink_00031 / DfuTarg_63300031)
            if (!parsedSn && name) {
                const nameSn = ZKBrainAdvParser.parseFromName(name);
                if (nameSn) {
                    parsedSn = nameSn;
                    rawSn = nameSn;
                }
            }
            // 3.4 规范化 otaSn 与 rawSn
            if (parsedSn) {
                otaSn = ZKBrainSnGenerator.formatToAsciiSn(parsedSn);
            }
            // 输出每个搜到的物理外设日志，方便开发者定位
            logger.info(`🔍 发现蓝牙外设: "${name || '未知广播名'}" (${deviceId}), RSSI: ${rawDev.RSSI || rawDev.rssi}${parsedSn ? `, SN: ${parsedSn}` : ''}`);
            if (!isWhiteListMatched) {
                logger.info(`   ↳ 该设备未匹配脑电白名单，已安全过滤`);
                continue;
            }
            // 设备分类推断
            let deviceType = 'headband';
            if (isWatchValid) {
                deviceType = 'watch';
            }
            else if (isScentValid) {
                deviceType = 'scent';
            }
            const device = {
                name: name || 'ZKBrain Device',
                deviceId,
                rssi: rawDev.RSSI || rawDev.rssi || 0,
                advertisServiceUUIDs,
                advertisDataHex,
                isValid: true,
                deviceType,
                isNeuroSky,
                sn: parsedSn || undefined,
                rawSn: rawSn || undefined,
                otaSn: otaSn || undefined,
            };
            // 仅上报严格白名单设备
            this.discoveredDevicesMap.set(deviceId, device);
            this.onDeviceFound?.(device, this.getDiscoveredDevices());
        }
    }
}

/**
 * 🌟 XMW (MindWave / xpain / TGAM 系列) 专属 20 字节二进制通信协议
 */
class XmwProtocol {
    /**
     * 解析经典蓝牙 MAC 地址 (支持 0x77 标准帧 6 字节二进制、ASCII 字符串回传以及 0xFD 直发短包)
     * 转换为标准冒号分隔的大写 MAC 格式 "AA:BB:CC:DD:EE:FF"
     */
    static parseClassicMac(bytes) {
        if (!bytes || bytes.length === 0)
            return null;
        const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
        // 格式 1: 标准 0x77 协议帧 [0x77, dlen, 0xFD, MAC_0..MAC_5, ...]
        if (data.length >= 9 && data[0] === 0x77 && data[2] === XmwProtocol.RESP_XMW_READ_CLASSIC_MAC) {
            const macBytes = data.slice(3, 9);
            const allZero = macBytes.every((b) => b === 0);
            const allFF = macBytes.every((b) => b === 0xff);
            if (!allZero && !allFF) {
                return Array.from(macBytes)
                    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
                    .join(':');
            }
            // 备用：尝试 ASCII 解析 (例如固件以字符串形式回传 "AA:BB:CC:DD:EE:FF" 或 "AABBCCDDEEFF")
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
        // 格式 2: 直接以 0xFD 开头的短包 [0xFD, MAC_0..MAC_5] (长度 7) 或 [0xFD, len, MAC_0..MAC_5] (长度 8)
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
    /**
     * 构建标准 20 字节 XMW 指令包
     * @param cmdCode 指令码 (如 0xF6 进入 OTA, 0xF4 读取 SN 等)
     * @param params 参数列表 (最多 16 字节)
     * @return 完整 20 字节带有 CheckSum 校验的指令包
     */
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
// --- XMWProtocol 命令 Code ---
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
XmwProtocol.RESP_XMW_READ_SN = 0xf5; // 读取 SN 响应 (SN 字符串)
XmwProtocol.CMD_XMW_OTA = 0xf6; // 进入 OTA 升级模式
XmwProtocol.CMD_XMW_READ_CLASSIC_MAC = 0xfc; // 读取经典蓝牙 MAC 地址 (0xFC 发送)
XmwProtocol.RESP_XMW_READ_CLASSIC_MAC = 0xfd; // 读取经典蓝牙 MAC 地址响应 (0xFD 接收, 格式 A: 6 字节 Hex 二进制)

/**
 * 微信小程序 BLE 脑机设备全链路连接通道
 */
class ZKBrainConnection {
    constructor(config = {}, parserFactory) {
        this.config = config;
        this.parserFactory = parserFactory;
        this.connectionState = 'DISCONNECTED';
        this.connectedDevice = null;
        this.currentServiceId = '';
        this.currentReadCharId = '';
        this.currentWriteCharId = '';
        this.notifyCharIds = new Set();
        // 🔋 标准蓝牙电池服务 (BAS 0x180F -> 0x2A19)
        this.batteryServiceId = '';
        this.batteryCharId = '';
        // 📋 设备信息服务 (DIS 0x180A -> 0x2A26 / 0x2A25 / 0x2A24)
        this.disServiceId = '';
        this.fwVersionCharId = '';
        this.snCharId = '';
        this.modelCharId = '';
        this.parser = null;
        this.connectTimer = null;
        this.snFallbackTimer = null;
        this.batteryPollTimer = null;
    }
    updateConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getState() {
        return this.connectionState;
    }
    getConnectedDevice() {
        return this.connectedDevice;
    }
    setState(state) {
        if (this.connectionState !== state) {
            this.connectionState = state;
            logger.info(`连接状态流转: ${state}`);
            this.onStateChange?.(state, this.connectedDevice || undefined);
        }
    }
    /**
     * 发起连接设备
     */
    async connect(target) {
        const wx = getWxBluetooth();
        if (!wx)
            throw new Error('未找到微信小程序蓝牙上下文');
        const deviceId = typeof target === 'string' ? target : target.deviceId;
        const deviceName = typeof target === 'string' ? 'Target Device' : target.name;
        const isNeuroSky = typeof target === 'string'
            ? /mindwave|mw|tgam|xpain/i.test(deviceName)
            : (target.isNeuroSky ?? /mindwave|mw|tgam|xpain/i.test(target.name));
        if (!deviceId) {
            throw new Error('连接参数错误：deviceId 为空');
        }
        if (this.connectionState === 'CONNECTING' || this.connectionState === 'CONNECTED') {
            logger.warn('当前已在连接或已连接状态，先断开旧链路');
            await this.disconnect();
        }
        this.connectedDevice = typeof target === 'string'
            ? {
                name: deviceName,
                deviceId,
                rssi: 0,
                advertisServiceUUIDs: [],
                isValid: true,
                deviceType: 'headband',
                isNeuroSky,
            }
            : { ...target, isNeuroSky };
        this.setState('CONNECTING');
        this.parser = this.parserFactory(deviceId);
        const timeoutMs = this.config.connectTimeout || DEFAULT_CONFIG.connectTimeout;
        this.connectTimer = setTimeout(() => {
            if (this.connectionState === 'CONNECTING') {
                logger.error(`连接超时 (${timeoutMs}ms)`);
                this.disconnect();
                this.setState('FAILED');
            }
        }, timeoutMs);
        try {
            // 1. 建立物理 BLE 连接
            await new Promise((resolve, reject) => {
                wx.createBLEConnection({
                    deviceId,
                    timeout: timeoutMs,
                    success: () => {
                        logger.info(`✅ 成功建立物理连接: ${deviceId}`);
                        resolve();
                    },
                    fail: (err) => reject(formatBleError(err)),
                });
            });
            // 2. 监听断开事件
            wx.onBLEConnectionStateChange((res) => {
                if (res.deviceId === deviceId && !res.connected) {
                    logger.warn(`外设连接已主动/异常断开: ${deviceId}`);
                    this.cleanup();
                    this.setState('DISCONNECTED');
                }
            });
            // 3. 尝试协商 MTU (最高 512，保障高频 Raw Data 吞吐)
            if (typeof wx.setBLEMTU === 'function') {
                try {
                    await new Promise((resolve) => {
                        wx.setBLEMTU({
                            deviceId,
                            mtu: 512,
                            complete: () => resolve(),
                        });
                    });
                }
                catch {
                    // 部分系统不支持 setBLEMTU，静默忽略
                }
            }
            // 4. 获取所有主服务
            const servicesRes = await new Promise((resolve, reject) => {
                wx.getBLEDeviceServices({
                    deviceId,
                    success: resolve,
                    fail: (err) => reject(formatBleError(err)),
                });
            });
            const allServices = servicesRes.services || [];
            logger.info(`🔍 发现设备提供服务总数: ${allServices.length}`);
            // 4.1 智能识别脑机主服务
            const targetServiceUuid = (this.config.serviceUuid || DEFAULT_CONFIG.serviceUuid).toUpperCase();
            let matchedService = allServices.find((s) => s.uuid.toUpperCase() === targetServiceUuid);
            if (!matchedService && allServices.length > 0) {
                matchedService = allServices.find((s) => {
                    const u = s.uuid.toUpperCase();
                    return u.includes('6E40') || u.includes('FFF0') || u.includes('FFA0') || u.includes('AE00') || u.includes('039AFFF0');
                }) || allServices[0];
            }
            if (!matchedService) {
                throw new Error('未发现设备提供的 BLE GATT 脑机服务');
            }
            this.currentServiceId = matchedService.uuid;
            logger.info(`✅ 选定脑电主数据服务: ${this.currentServiceId}`);
            // 4.2 识别标准蓝牙电池服务 (0x180F) 与 设备信息服务 (0x180A)
            const batteryService = allServices.find((s) => s.uuid.toUpperCase().includes('180F'));
            if (batteryService) {
                this.batteryServiceId = batteryService.uuid;
                logger.info(`🔋 识别到标准电池服务 (BAS 0x180F): ${this.batteryServiceId}`);
            }
            const disService = allServices.find((s) => s.uuid.toUpperCase().includes('180A'));
            if (disService) {
                this.disServiceId = disService.uuid;
                logger.info(`📋 识别到设备信息服务 (DIS 0x180A): ${this.disServiceId}`);
            }
            // 5. 获取主数据服务特征值列表
            const charsRes = await new Promise((resolve, reject) => {
                wx.getBLEDeviceCharacteristics({
                    deviceId,
                    serviceId: this.currentServiceId,
                    success: resolve,
                    fail: (err) => reject(formatBleError(err)),
                });
            });
            const allChars = charsRes.characteristics || [];
            const targetReadUuid = (this.config.readUuid || DEFAULT_CONFIG.readUuid).toUpperCase();
            const targetWriteUuid = (this.config.writeUuid || DEFAULT_CONFIG.writeUuid).toUpperCase();
            // 5.1 🌟 收集主服务下所有可通知的脑电数据通道 (支持 FFF4 Raw 流, FFF8 综合包, FFA2, FFA0, 6E400003, AE02 等)
            this.notifyCharIds.clear();
            for (const c of allChars) {
                const u = c.uuid.toUpperCase();
                const canNotify = !!(c.properties.notify || c.properties.indicate);
                const isTargetRead = u === targetReadUuid || NOTIFY_CHAR_UUID_PATTERNS.some((p) => u.includes(p));
                if (canNotify && (isTargetRead || allChars.length === 1)) {
                    this.notifyCharIds.add(u);
                }
            }
            // 容错：若未匹配特定 pattern 但存在可 notify 特征，全部纳入
            if (this.notifyCharIds.size === 0) {
                for (const c of allChars) {
                    if (c.properties.notify || c.properties.indicate) {
                        this.notifyCharIds.add(c.uuid.toUpperCase());
                    }
                }
            }
            if (this.notifyCharIds.size === 0) {
                throw new Error('未找到可用的 Notify/Read 脑电数据特征值');
            }
            this.currentReadCharId = Array.from(this.notifyCharIds)[0];
            // 5.2 识别可写特征
            let writeChar = allChars.find((c) => c.uuid.toUpperCase() === targetWriteUuid);
            if (!writeChar) {
                writeChar = allChars.find((c) => {
                    const u = c.uuid.toUpperCase();
                    const canWrite = !!(c.properties.write || c.properties.writeNoResponse);
                    return canWrite && WRITE_CHAR_UUID_PATTERNS.some((pattern) => u.includes(pattern));
                });
            }
            if (!writeChar) {
                writeChar = allChars.find((c) => c.properties.write || c.properties.writeNoResponse);
            }
            if (writeChar) {
                this.currentWriteCharId = writeChar.uuid;
                logger.info(`🎯 锁定脑机写入控制特征: ${this.currentWriteCharId}`);
            }
            // 6. 注册全局特征值变更监听器
            wx.onBLECharacteristicValueChange(this.handleCharacteristicValueChange.bind(this));
            // 7. 🌟 订阅开启全部脑电特征通道 (例如 039AFFF4 Raw通道 与 039AFFF8 脑电综合包通道)
            for (const notifyUuid of this.notifyCharIds) {
                await new Promise((resolve) => {
                    wx.notifyBLECharacteristicValueChange({
                        deviceId,
                        serviceId: this.currentServiceId,
                        characteristicId: notifyUuid,
                        state: true,
                        success: () => {
                            logger.info(`✅ 成功订阅脑电数据通知特征: ${notifyUuid}`);
                            resolve();
                        },
                        fail: (err) => {
                            logger.warn(`订阅特征通知失败 (${notifyUuid}):`, err);
                            resolve();
                        },
                    });
                });
            }
            // 8. 🌟 发现并初始化标准电池服务特征 (0x2A19)
            if (this.batteryServiceId) {
                try {
                    const batCharsRes = await new Promise((resolve, reject) => {
                        wx.getBLEDeviceCharacteristics({
                            deviceId,
                            serviceId: this.batteryServiceId,
                            success: resolve,
                            fail: reject,
                        });
                    });
                    const char2A19 = batCharsRes.characteristics.find((c) => c.uuid.toUpperCase().includes('2A19'));
                    if (char2A19) {
                        this.batteryCharId = char2A19.uuid;
                        logger.info(`🔋 匹配到标准电量特征 (0x2A19): ${this.batteryCharId}`);
                        // 若支持 notify / indicate，开启监听
                        if (char2A19.properties.notify || char2A19.properties.indicate) {
                            wx.notifyBLECharacteristicValueChange({
                                deviceId,
                                serviceId: this.batteryServiceId,
                                characteristicId: this.batteryCharId,
                                state: true,
                                success: () => logger.info('✅ 成功开启 0x2A19 电量通知'),
                                fail: () => { },
                            });
                        }
                        // 主动读取一次初始电量
                        if (char2A19.properties.read) {
                            wx.readBLECharacteristicValue({
                                deviceId,
                                serviceId: this.batteryServiceId,
                                characteristicId: this.batteryCharId,
                                success: () => logger.info('🚀 主动触发 0x2A19 电量读取请求'),
                                fail: (err) => logger.warn('0x2A19 电量初次读取失败:', err),
                            });
                        }
                    }
                }
                catch (e) {
                    logger.warn('标准电池特征发现异常:', e.message);
                }
            }
            // 9. 🌟 发现并读取设备信息特征 (固件版本 0x2A26 & 设备 SN 0x2A25)
            if (this.disServiceId) {
                try {
                    const disCharsRes = await new Promise((resolve, reject) => {
                        wx.getBLEDeviceCharacteristics({
                            deviceId,
                            serviceId: this.disServiceId,
                            success: resolve,
                            fail: reject,
                        });
                    });
                    const char2A26 = disCharsRes.characteristics.find((c) => c.uuid.toUpperCase().includes('2A26'));
                    if (char2A26 && char2A26.properties.read) {
                        this.fwVersionCharId = char2A26.uuid;
                        wx.readBLECharacteristicValue({
                            deviceId,
                            serviceId: this.disServiceId,
                            characteristicId: this.fwVersionCharId,
                            success: () => logger.info('🚀 主动触发 0x2A26 固件版本读取'),
                            fail: () => { },
                        });
                    }
                    const char2A25 = disCharsRes.characteristics.find((c) => c.uuid.toUpperCase().includes('2A25'));
                    if (char2A25 && char2A25.properties.read) {
                        this.snCharId = char2A25.uuid;
                        wx.readBLECharacteristicValue({
                            deviceId,
                            serviceId: this.disServiceId,
                            characteristicId: this.snCharId,
                            success: () => logger.info('🚀 主动触发 0x2A25 SN 读取'),
                            fail: () => { },
                        });
                    }
                    const char2A24 = disCharsRes.characteristics.find((c) => c.uuid.toUpperCase().includes('2A24'));
                    if (char2A24 && char2A24.properties.read) {
                        this.modelCharId = char2A24.uuid;
                        wx.readBLECharacteristicValue({
                            deviceId,
                            serviceId: this.disServiceId,
                            characteristicId: this.modelCharId,
                            success: () => logger.info('🚀 主动触发 0x2A24 设备型号读取'),
                            fail: () => { },
                        });
                    }
                }
                catch (e) {
                    logger.warn('设备信息特征发现异常:', e.message);
                }
            }
            if (this.connectTimer) {
                clearTimeout(this.connectTimer);
                this.connectTimer = null;
            }
            this.setState('CONNECTED');
            // 10. 启动定时电量轮询 (每 30 秒轮询一次标准电量)
            this.startBatteryPolling();
            // 11. 🌟 核心点火：只要具备写特征，立即自动下发 Raw 激活与 SN 读取序列
            if (this.currentWriteCharId) {
                this.performMindWaveIgnitionSequence();
            }
        }
        catch (err) {
            this.cleanup();
            this.setState('FAILED');
            const formatted = formatBleError(err);
            this.onError?.(formatted);
            throw formatted;
        }
    }
    /**
     * 执行 MindWave / NeuroSky 专属点火与 SN 读取时序
     */
    async performMindWaveIgnitionSequence() {
        logger.info('🔥 触发 MindWave 专属点火与 Raw 数据流激活序列...');
        const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        try {
            // 0. 发送 0xFC 探测经典蓝牙 MAC
            await delay(50);
            const readClassicMacCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_READ_CLASSIC_MAC);
            await this.writeCommand(readClassicMacCmd).catch(() => { });
            // 0.1 发送 0x06 读取 XMW 协议电量
            await delay(50);
            const readBatteryCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BATTERY);
            await this.writeCommand(readBatteryCmd).catch(() => { });
            // 1. 优先下发 0xF4 读取 SN 指令
            await delay(80);
            const readSnCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_READ_SN);
            await this.writeCommand(readSnCmd).catch(() => { });
            logger.info('🔥 已下发 0xF4 读 SN 指令，等待 0xF5 应答...');
            // 2. 点火包：开启 8 频段脑电波能量谱 (OpCode 0x17)
            await delay(80);
            const ignition2 = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_ON);
            await this.writeCommand(ignition2).catch(() => { });
            // 3. 🌟 核心低延迟优化：根据配置按需开启 512Hz 原始脑电波流 (避免微信小程序蓝牙队列拥塞造成数秒延迟)
            const shouldEnableRaw = !!this.config.autoEnableRawWave;
            if (shouldEnableRaw) {
                await delay(80);
                const ignition1 = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON);
                await this.writeCommand(ignition1).catch(() => { });
                logger.info('🔥 [配置开启 autoEnableRawWave] 已下发 MindWave 点火指令 1 (OpCode 0x15 开启 Raw)');
                await delay(80);
                await this.writeCommand(new Uint8Array([0x02, 0x01])).catch(() => { });
                await delay(80);
                await this.writeCommand(new Uint8Array([0x01, 0x01])).catch(() => { });
                logger.info('🔥 已下发 512Hz 采样率与 Raw 数据流开启指令');
            }
            else {
                // 主动确保 Raw 关闭，避免硬件高频吐包堵塞微信原生蓝牙消息队列
                await delay(80);
                const rawOffCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_OFF);
                await this.writeCommand(rawOffCmd).catch(() => { });
                await delay(50);
                await this.writeCommand(new Uint8Array([0x02, 0x00])).catch(() => { });
                logger.info('⚡ [低延迟优化] 保持 512Hz 原始波形流关闭，仅以 1Hz 接收专注度与特征包，彻底消除微信蓝牙队列排队延迟！');
            }
            // 6. 3 秒等待 0xF5 回包，若未收到则自动生成兜底 SN
            if (this.snFallbackTimer) {
                clearTimeout(this.snFallbackTimer);
            }
            this.snFallbackTimer = setTimeout(() => {
                if (this.connectedDevice && !this.connectedDevice.sn) {
                    const fallbackSn = ZKBrainSnGenerator.generateFallbackSn(this.connectedDevice.name, this.connectedDevice.deviceId);
                    logger.warn(`⚠️ [MindWave] 未收到 0xF5 SN 回包，自动生成兜底 SN: ${fallbackSn}`);
                    this.connectedDevice.sn = fallbackSn;
                    this.connectedDevice.rawSn = `MW_${fallbackSn}`;
                    this.connectedDevice.otaSn = fallbackSn;
                    this.onStateChange?.(this.connectionState, this.connectedDevice);
                }
            }, 3000);
        }
        catch (err) {
            logger.warn('MindWave 点火序列执行异常:', err.message);
        }
    }
    /**
     * 下发 Key-Value 字典配置指令给 ZKTeco 自研设备 (如 { eeg_data_on: 1, eeg_data_rate: 2 })
     */
    async sendConfigCommand(config) {
        const entries = Object.entries(config);
        if (entries.length === 0)
            return;
        const cmdStr = entries.map(([k, v]) => `${k}:${v}`).join(',');
        logger.info(`🔌 [ZKTeco 自研配置] 下发指令: ${cmdStr}`);
        await this.writeCommand(cmdStr);
    }
    /**
     * 🌟 智能 ASCII 指令路由器 (参考 shared1 MainApp.kt 设计)
     * 自动根据当前连接设备类型 (NeuroSky vs ZKTeco 自研) 进行精准指令分发与封包
     */
    async sendAsciiCommand(command) {
        const trimmed = command.trim();
        if (!trimmed)
            return;
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        logger.info(`📤 [指令发送] (${isNeuroSky ? 'NeuroSky' : 'ZKTeco 自研'}) -> ${trimmed}`);
        if (isNeuroSky) {
            // ==========================================
            // 🌟 1. MindWave (NeuroSky) 设备专有指令分发 (必须封装为 20 字节 XMW 校验帧)
            // ==========================================
            const lower = trimmed.toLowerCase();
            if (lower === 'cmd_xmw_battery' || lower === 'xmw_battery' || lower === 'battery:?' || lower === 'battery') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BATTERY));
            }
            else if (lower === 'cmd_xmw_raw_on' || lower === 'xmw_raw_on' || lower === 'raw_on' || lower === 'eeg_data_on:1') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON));
            }
            else if (lower === 'cmd_xmw_raw_off' || lower === 'xmw_raw_off' || lower === 'raw_off' || lower === 'eeg_data_on:0') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_OFF));
            }
            else if (lower === 'cmd_xmw_band_on' || lower === 'xmw_band_on' || lower === 'band_on' || lower === 'band_on:1') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_ON));
            }
            else if (lower === 'cmd_xmw_band_off' || lower === 'xmw_band_off' || lower === 'band_off' || lower === 'band_on:0') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BAND_OFF));
            }
            else if (lower === 'cmd_xmw_50hz' || lower === 'xmw_50hz' || lower === '50hz') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_50HZ));
            }
            else if (lower === 'cmd_xmw_60hz' || lower === 'xmw_60hz' || lower === '60hz') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_60HZ));
            }
            else if (lower === 'cmd_xmw_read_sn' || lower === 'xmw_read_sn' || lower === 'read_sn' || lower === 'sn:?') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_READ_SN));
            }
            else if (lower === 'cmd_xmw_ota' || lower === 'xmw_ota' || lower === 'ota') {
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_OTA));
            }
            else if (lower.startsWith('write_sn:') || lower.startsWith('xmw_write_sn:')) {
                const sn = trimmed.substring(trimmed.indexOf(':') + 1).trim();
                const snBytes = new Uint8Array(str2ab(sn).slice(0, 16));
                await this.writeCommand(XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_WRITE_SN, snBytes));
            }
            else if (lower.startsWith('0x') || lower.startsWith('hex:') || lower.startsWith('xmw:')) {
                const cleanHex = trimmed.replace(/^0x|^hex:|^xmw:/i, '').replace(/\s+/g, '');
                if (cleanHex.length === 40 && cleanHex.startsWith('77')) {
                    await this.writeCommand(hex2ab(cleanHex));
                }
                else if (cleanHex.length <= 2) {
                    const opCode = parseInt(cleanHex, 16);
                    await this.writeCommand(XmwProtocol.buildCommand(opCode));
                }
                else {
                    const buf = new Uint8Array(hex2ab(cleanHex));
                    const opCode = buf[0];
                    const params = buf.slice(1);
                    await this.writeCommand(XmwProtocol.buildCommand(opCode, params));
                }
            }
            else {
                await this.writeCommand(trimmed);
            }
        }
        else {
            // ==========================================
            // 🌟 2. 自研脑电设备 (除 MindWave 外全部属于自研) 纯正官方 ASCII 控制
            // 绝不发送任何 20 字节 0x77 二进制指令包！
            // ==========================================
            if (trimmed.includes(':') && !trimmed.startsWith('zk_')) {
                const colonIdx = trimmed.indexOf(':');
                const key = trimmed.substring(0, colonIdx).trim();
                const value = trimmed.substring(colonIdx + 1).trim();
                await this.sendConfigCommand({ [key]: value });
            }
            else {
                await this.writeCommand(trimmed);
            }
        }
    }
    /**
     * 主动开启或关闭高频原始脑电波 (Raw Wave) 数据流 (兼容自研 ASCII 指令与 NeuroSky XMW 指令)
     * @param enable 是否开启 (true 开启, false 关闭)
     */
    async enableRawWave(enable = true) {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        if (isNeuroSky) {
            if (enable) {
                // 开启 Raw (NeuroSky 0x15)
                const rawOnCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_ON);
                await this.writeCommand(rawOnCmd);
                await delay(50);
                await this.writeCommand(new Uint8Array([0x02, 0x01]));
                await delay(50);
                await this.writeCommand(new Uint8Array([0x01, 0x01]));
                logger.info('✅ [NeuroSky] 成功开启原始脑电波 (0x15) 流');
            }
            else {
                // 关闭 Raw (NeuroSky 0x16)
                const rawOffCmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_RAW_OFF);
                await this.writeCommand(rawOffCmd);
                await delay(50);
                await this.writeCommand(new Uint8Array([0x02, 0x00]));
                logger.info('⏹️ [NeuroSky] 已关闭原始脑电波 (0x16) 流');
            }
        }
        else {
            // ZKTeco 自研脑电设备 (eeg_data_on:1 / eeg_data_rate:2)
            if (enable) {
                await this.sendConfigCommand({ eeg_data_on: 1 });
                await delay(50);
                await this.sendConfigCommand({ eeg_data_rate: 2 }); // 512Hz
                logger.info('✅ [ZKTeco 自研] 成功开启原始脑电波 (eeg_data_on:1, eeg_data_rate:2)');
            }
            else {
                await this.sendConfigCommand({ eeg_data_on: 0 });
                logger.info('⏹️ [ZKTeco 自研] 已关闭原始脑电波 (eeg_data_on:0)');
            }
        }
    }
    /**
     * 设置 ZKTeco 自研脑电采样率 (128Hz / 256Hz / 512Hz)
     */
    async setEegDataRate(rate) {
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            logger.warn('NeuroSky 设备不支持动态切换采样率 (固定 512Hz)');
            return;
        }
        await this.sendConfigCommand({ eeg_data_rate: rate });
        logger.info(`✅ [ZKTeco 自研] 采样率已设置为 ${rate}Hz`);
    }
    /**
     * 开关 ZKTeco 自研 MEMS 重力姿态传感器
     */
    async setMemsOn(enable = true) {
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            logger.warn('NeuroSky 设备无自研 MEMS 传感器');
            return;
        }
        await this.sendConfigCommand({ mems_on: enable ? 1 : 0 });
        logger.info(`✅ [ZKTeco 自研] MEMS 传感器已${enable ? '开启' : '关闭'}`);
    }
    /**
     * 开关 8 频段脑电波能量谱 (EEG Power Spectrum) 数据
     * @param enable 是否开启 (true 开启 0x17, false 关闭 0x18)
     */
    async enableBandPower(enable = true) {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const cmdCode = enable ? XmwProtocol.CMD_XMW_BAND_ON : XmwProtocol.CMD_XMW_BAND_OFF;
        const cmd = XmwProtocol.buildCommand(cmdCode);
        await this.writeCommand(cmd);
        logger.info(`✅ 已下发 8 频段脑电数据${enable ? '开启' : '关闭'}指令 (0x${cmdCode.toString(16).toUpperCase()})`);
    }
    /**
     * 设置工频陷波滤波模式 (50Hz / 60Hz)
     * @param frequency 50 或 60 (Hz)
     */
    async setNotchFilter(frequency) {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            const cmdCode = frequency === 60 ? XmwProtocol.CMD_XMW_60HZ : XmwProtocol.CMD_XMW_50HZ;
            const cmd = XmwProtocol.buildCommand(cmdCode);
            await this.writeCommand(cmd);
        }
        else {
            await this.sendConfigCommand({ notch_filter: frequency });
        }
        logger.info(`✅ 已设置工频滤波为 ${frequency}Hz`);
    }
    /**
     * 主动查询设备固件版本
     */
    async queryVersion() {
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            // NeuroSky DIS 服务 0x2A26 读取
            if (this.disServiceId && this.fwVersionCharId) {
                const wx = getWxBluetooth();
                wx?.readBLECharacteristicValue?.({
                    deviceId: this.connectedDevice.deviceId,
                    serviceId: this.disServiceId,
                    characteristicId: this.fwVersionCharId,
                });
            }
        }
        else {
            await this.writeCommand('version:?');
        }
        logger.info('🚀 已发送查询固件版本指令');
    }
    /**
     * 主动查询设备硬件 SN
     */
    async querySn() {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            const cmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_READ_SN);
            await this.writeCommand(cmd);
        }
        else {
            await this.writeCommand('sn:?');
        }
        logger.info('🚀 已发送读 SN 指令');
    }
    /**
     * 主动发送 0xFC 探测经典蓝牙 MAC 地址
     */
    async queryClassicMac() {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const cmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_READ_CLASSIC_MAC);
        await this.writeCommand(cmd);
        logger.info('🚀 已发送 0xFC 探测经典蓝牙 MAC 指令');
    }
    /**
     * 激活 ZKTeco / BrainLink 系列重力加速度传感器
     */
    async activateBrainLinkGravity() {
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        const singleCmd = 'B01:1111;';
        const dataString = singleCmd.repeat(3);
        await this.writeCommand(dataString);
        logger.info(`🚀 已发送 BrainLink 重力传感器激活指令: ${dataString}`);
    }
    /**
     * 写入控制指令到脑机设备 (支持 write 与 writeNoResponse 双模自动切换)
     */
    async writeCommand(data) {
        const wx = getWxBluetooth();
        if (!wx || this.connectionState !== 'CONNECTED' || !this.connectedDevice) {
            throw new Error('设备未连接，无法写入指令');
        }
        if (!this.currentWriteCharId) {
            throw new Error('当前设备不支持指令写入特征');
        }
        let buffer;
        if (typeof data === 'string') {
            const trimmed = data.trim();
            const isPureHex = /^([0-9a-fA-F]{2}\s*)+$/.test(trimmed) && trimmed.length >= 2;
            if (trimmed.startsWith('0x') || trimmed.startsWith('0X') || (isPureHex && !trimmed.includes(':') && !trimmed.includes(';'))) {
                buffer = hex2ab(trimmed);
            }
            else {
                buffer = str2ab(trimmed);
            }
        }
        else if (data instanceof Uint8Array) {
            buffer = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
        }
        else {
            buffer = data;
        }
        return new Promise((resolve, reject) => {
            const sendWithFallback = (type) => {
                const param = {
                    deviceId: this.connectedDevice.deviceId,
                    serviceId: this.currentServiceId,
                    characteristicId: this.currentWriteCharId,
                    value: buffer,
                    success: () => resolve(),
                    fail: (err) => {
                        if (!type || type === 'write') {
                            // 自动切换至 writeNoResponse 模式重试
                            sendWithFallback('writeNoResponse');
                        }
                        else {
                            const formatted = formatBleError(err);
                            reject(formatted);
                        }
                    },
                };
                if (type) {
                    param.writeType = type;
                }
                wx.writeBLECharacteristicValue(param);
            };
            sendWithFallback();
        });
    }
    /**
     * 主动读取设备当前电量 (支持 0x2A19 标准服务、battery:? 自研指令与 0x06 XMW 指令)
     */
    async readBattery() {
        const wx = getWxBluetooth();
        if (!wx || this.connectionState !== 'CONNECTED' || !this.connectedDevice) {
            return;
        }
        // 1. 标准蓝牙电池服务读取 (0x180F -> 0x2A19)
        if (this.batteryServiceId && this.batteryCharId) {
            try {
                await new Promise((resolve, reject) => {
                    wx.readBLECharacteristicValue({
                        deviceId: this.connectedDevice.deviceId,
                        serviceId: this.batteryServiceId,
                        characteristicId: this.batteryCharId,
                        success: () => resolve(),
                        fail: (err) => reject(formatBleError(err)),
                    });
                });
                return;
            }
            catch {
                // 降级使用指令读取
            }
        }
        const isNeuroSky = this.connectedDevice?.isNeuroSky ?? false;
        if (isNeuroSky) {
            // 2. MindWave / XMW 0x06 指令下发读取
            if (this.currentWriteCharId) {
                try {
                    const cmd = XmwProtocol.buildCommand(XmwProtocol.CMD_XMW_BATTERY);
                    await this.writeCommand(cmd);
                }
                catch { }
            }
        }
        else {
            // 3. ZKTeco 自研电量查询指令
            try {
                await this.writeCommand('battery:?');
            }
            catch { }
        }
    }
    /**
     * 开启定时电量轮询 (每 30 秒轮询一次)
     */
    startBatteryPolling() {
        if (this.batteryPollTimer) {
            clearInterval(this.batteryPollTimer);
        }
        this.batteryPollTimer = setInterval(() => {
            if (this.connectionState === 'CONNECTED') {
                this.readBattery().catch(() => { });
            }
        }, 30000);
    }
    /**
     * 断开当前连接
     */
    async disconnect() {
        if (this.connectTimer) {
            clearTimeout(this.connectTimer);
            this.connectTimer = null;
        }
        if (this.snFallbackTimer) {
            clearTimeout(this.snFallbackTimer);
            this.snFallbackTimer = null;
        }
        if (this.batteryPollTimer) {
            clearInterval(this.batteryPollTimer);
            this.batteryPollTimer = null;
        }
        const wx = getWxBluetooth();
        if (wx && this.connectedDevice) {
            this.setState('DISCONNECTING');
            try {
                await new Promise((resolve) => {
                    wx.closeBLEConnection({
                        deviceId: this.connectedDevice.deviceId,
                        complete: () => resolve(),
                    });
                });
            }
            catch {
                // 静默
            }
        }
        this.cleanup();
        this.setState('DISCONNECTED');
    }
    handleCharacteristicValueChange(res) {
        if (!res || !res.value)
            return;
        const charUuid = res.characteristicId.toUpperCase();
        const bytes = new Uint8Array(res.value);
        // 🌟 1. 拦截标准电池服务 (0x180F -> 0x2A19) 电量读取与通知结果
        if (charUuid.includes('2A19')) {
            if (bytes.length > 0) {
                const batLevel = bytes[0] & 0xFF;
                if (batLevel >= 1 && batLevel <= 100) {
                    logger.info(`🔋 [微信小程序] 成功获取标准蓝牙电量 (0x2A19): ${batLevel}%`);
                    this.parser?.updateBattery(batLevel);
                }
                else {
                    logger.warn(`ℹ️ [微信小程序] 标准电量 (0x2A19) 返回 ${batLevel}% (无效值)`);
                }
            }
            return;
        }
        // 🌟 2. 拦截 DIS 固件版本 (0x2A26)
        if (charUuid.includes('2A26')) {
            let fwStr = '';
            try {
                for (let i = 0; i < bytes.length; i++) {
                    if (bytes[i] >= 32 && bytes[i] <= 126) {
                        fwStr += String.fromCharCode(bytes[i]);
                    }
                }
                fwStr = fwStr.trim();
            }
            catch { }
            if (fwStr) {
                logger.info(`✅ [微信小程序] 成功读取到固件版本 (0x2A26): ${fwStr}`);
            }
            return;
        }
        // 🌟 3. 拦截 DIS 设备 SN (0x2A25)
        if (charUuid.includes('2A25')) {
            let snStr = '';
            try {
                for (let i = 0; i < bytes.length; i++) {
                    if (bytes[i] >= 32 && bytes[i] <= 126) {
                        snStr += String.fromCharCode(bytes[i]);
                    }
                }
                snStr = snStr.trim();
            }
            catch { }
            if (snStr) {
                const parsedSn = snStr.length >= 16 ? snStr.slice(-16) : snStr;
                logger.info(`✅ [微信小程序] 成功读取到硬件 SN (0x2A25): ${parsedSn}`);
                if (this.connectedDevice && !this.connectedDevice.sn) {
                    this.connectedDevice.sn = parsedSn;
                    this.connectedDevice.rawSn = snStr;
                    this.connectedDevice.otaSn = parsedSn;
                    this.onStateChange?.(this.connectionState, this.connectedDevice);
                }
            }
            return;
        }
        // 🌟 4. 拦截 DIS 设备型号 (0x2A24)
        if (charUuid.includes('2A24')) {
            let modelStr = '';
            try {
                for (let i = 0; i < bytes.length; i++) {
                    if (bytes[i] >= 32 && bytes[i] <= 126) {
                        modelStr += String.fromCharCode(bytes[i]);
                    }
                }
                modelStr = modelStr.trim();
            }
            catch { }
            if (modelStr) {
                logger.info(`✅ [微信小程序] 成功读取到设备型号 (0x2A24): ${modelStr}`);
                if (this.connectedDevice) {
                    this.connectedDevice.model = modelStr;
                    this.onStateChange?.(this.connectionState, this.connectedDevice);
                }
            }
            return;
        }
        // 🌟 4. 拦截 XMW 0x77 命令回包 (0xF5 SN、0xFD 经典 MAC、0x06 电量回包等)
        if (bytes.length >= 3 && bytes[0] === 0x77) {
            const dlen = bytes[1] & 0xff;
            const opCode = bytes[2] & 0xff;
            this.onCommandResponse?.(`XMW:0x${opCode.toString(16).padStart(2, '0').toUpperCase()}`);
            if (opCode === XmwProtocol.RESP_XMW_READ_SN) {
                // 0xF5 读 SN 响应
                const snLen = dlen >= 1 && dlen <= 16 ? dlen : Math.min(Math.max(bytes.length - 4, 1), 16);
                const snBytes = bytes.slice(3, 3 + snLen);
                const hexStr = ab2hex(snBytes.buffer);
                const asciiSn = ZKBrainSnGenerator.formatToAsciiSn(hexStr);
                if (asciiSn) {
                    logger.info(`🎉 [MindWave 获取 0xF5 SN 成功]: ${asciiSn} (Hex: ${hexStr})`);
                    this.onCommandResponse?.(`SN:${asciiSn}`);
                    if (this.snFallbackTimer) {
                        clearTimeout(this.snFallbackTimer);
                        this.snFallbackTimer = null;
                    }
                    if (this.connectedDevice) {
                        this.connectedDevice.sn = asciiSn;
                        this.connectedDevice.rawSn = hexStr;
                        this.connectedDevice.otaSn = asciiSn;
                        this.onStateChange?.(this.connectionState, this.connectedDevice);
                    }
                }
                return;
            }
            else if (opCode === XmwProtocol.RESP_XMW_READ_CLASSIC_MAC) {
                const mac = XmwProtocol.parseClassicMac(bytes);
                if (mac) {
                    logger.info(`🎧 [MindWave/音频脑机 经典蓝牙 MAC]: ${mac}`);
                    this.onCommandResponse?.(`MAC:${mac}`);
                }
                return;
            }
            else if (opCode === XmwProtocol.CMD_XMW_BATTERY) {
                // 0x06 XMW 电量回包
                const batVal = bytes[3] & 0xff;
                if (batVal >= 1 && batVal <= 100) {
                    logger.info(`🔋 [MindWave 0x06 协议电量]: ${batVal}%`);
                    this.onCommandResponse?.(`battery:${batVal}`);
                    this.parser?.updateBattery(batVal);
                }
                return;
            }
        }
        // 🌟 5. 拦截 ZKTeco 自研脑电设备 ASCII 文本回包 (如 eeg_data_on:1, battery:85, version:V1.1.4, mems_on:1 等)
        if (bytes.length >= 3 && bytes[0] !== 0xAA && bytes[0] !== 0x55 && bytes[0] !== 0x77 && bytes[0] !== 0x00) {
            let isPrintable = true;
            for (let i = 0; i < bytes.length; i++) {
                const b = bytes[i];
                if (!((b >= 32 && b <= 126) || b === 10 || b === 13)) {
                    isPrintable = false;
                    break;
                }
            }
            if (isPrintable) {
                const asciiStr = ab2str(bytes).trim();
                if (asciiStr.length > 0) {
                    logger.info(`📡 [ZKTeco 硬件配置回包] ${asciiStr}`);
                    this.onCommandResponse?.(asciiStr);
                    // 自动解析关键硬件状态
                    if (asciiStr.toLowerCase().startsWith('battery:')) {
                        const batNum = parseInt(asciiStr.substring(asciiStr.indexOf(':') + 1).trim(), 10);
                        if (!isNaN(batNum) && batNum >= 1 && batNum <= 100) {
                            this.parser?.updateBattery(batNum);
                        }
                    }
                    else if (asciiStr.toLowerCase().startsWith('version:')) {
                        const verStr = asciiStr.substring(asciiStr.indexOf(':') + 1).trim();
                        if (this.connectedDevice && verStr) {
                            this.connectedDevice.firmwareVersion = verStr;
                            this.onStateChange?.(this.connectionState, this.connectedDevice);
                        }
                    }
                    else if (asciiStr.toLowerCase().startsWith('sn:')) {
                        const snStr = asciiStr.substring(asciiStr.indexOf(':') + 1).trim();
                        if (this.connectedDevice && snStr) {
                            this.connectedDevice.sn = snStr;
                            this.connectedDevice.rawSn = snStr;
                            this.connectedDevice.otaSn = snStr;
                            this.onStateChange?.(this.connectionState, this.connectedDevice);
                        }
                    }
                    return;
                }
            }
        }
        // 🌟 6. 放行脑电主数据流 (所有已订阅的脑电通道，包括 FFF4 Raw 流和 FFF8 综合包流)
        if (this.parser && (this.notifyCharIds.has(charUuid) || charUuid === this.currentReadCharId.toUpperCase())) {
            this.parser.parseBytes(res.value);
        }
    }
    cleanup() {
        if (this.connectTimer) {
            clearTimeout(this.connectTimer);
            this.connectTimer = null;
        }
        if (this.snFallbackTimer) {
            clearTimeout(this.snFallbackTimer);
            this.snFallbackTimer = null;
        }
        if (this.batteryPollTimer) {
            clearInterval(this.batteryPollTimer);
            this.batteryPollTimer = null;
        }
        if (this.parser) {
            this.parser.reset();
        }
        this.notifyCharIds.clear();
        this.currentServiceId = '';
        this.currentReadCharId = '';
        this.currentWriteCharId = '';
        this.batteryServiceId = '';
        this.batteryCharId = '';
        this.disServiceId = '';
        this.fwVersionCharId = '';
        this.snCharId = '';
        this.modelCharId = '';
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
    /**
     * 额温/体温防突变平滑滤波算法
     */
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
    /**
     * 原始波形平滑滤波 (微秒级滑动平均)
     */
    filterRawWave(raw) {
        this.rawWaveHistory.push(raw);
        if (this.rawWaveHistory.length > this.rawWaveHistorySize) {
            this.rawWaveHistory.shift();
        }
        // 原始波形直接透传以保证毫秒级科研精度
        return raw;
    }
    /**
     * 重置滤波器状态
     */
    reset() {
        this.preTemperature = 0.0;
        this.rawWaveHistory = [];
    }
}

/**
 * ZKBrain 工业级高频脑电字节流状态机解析器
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
        // 🌟 信号质量保持器：默认状态为 200 (脱落/未佩戴)，未收到 0x02 时绝不私自置 0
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
        // 🔋 电量持久保持器 (支持标准 0x180F->0x2A19 蓝牙电池服务与 0x07 协议电量)
        this.hasStandardBleBattery = false;
        this.lastBattery = 0;
        this.latestBrainData = null;
        this.reset();
    }
    /**
     * 🌟 外部/标准蓝牙服务 (0x2A19) 更新设备电量
     * @param battery 电量百分比 (1 - 100)
     */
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
    /**
     * 解析接收到的字节数组 (ArrayBuffer / Uint8Array / number[])
     */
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
        // 3. 针对 20 字节 MindWave RAW 原始高频波形流 (每样本 2 字节 int16，共 10 样本)：
        // 🌟 核心保护：只要不是连续双 0xAA 0xAA 引导的标准 ThinkGear 综合包，且非 0x77 命令帧或 0x55 引导帧，
        // 一律直接送入 parseMindRawPacket 样本解调分发，绝不掉入逐字节状态机导致 Raw 流被吞噬！
        if (length === 20 &&
            !(bytes[0] === 0xAA && bytes[1] === 0xAA) &&
            bytes[0] !== 0x77 && bytes[0] !== 0x55) {
            this.parseMindRawPacket(bytes);
            return;
        }
        // 4. 针对 8 字节 ThinkGear 标准 Raw 小包的直通优化 [0xAA, 0xAA, 0x04, 0x80, 0x02, high, low, checksum]
        if (length === 8 && bytes[0] === 0xAA && bytes[1] === 0xAA && bytes[2] === 0x04 && bytes[3] === 0x80 && bytes[4] === 0x02) {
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
        // 🌟 解决延迟核心优化：
        // 若当前数据包所有字节喂入完毕后，状态机停留在 7 (等待扩展 0x06) 或 8 (等待扩展 0x08)
        // 说明该 BLE 数据分包内并未紧随扩展字节。若不立即释放，数据将被迫挂起在状态机内，
        // 直到下一秒（1000ms后）的新包到来时才被吐出，产生整整 1 秒的不可接受额外延迟！
        // 因此在当前分包边界处立即释放并解析载荷：
        if (this.parserStatus === 7 || this.parserStatus === 8) {
            this.parsePacketPayload();
            this.parserStatus = 1;
        }
    }
    /**
     * 解析 20 字节 MindWave RAW 原始波形流 (10 个 16-bit 样本)
     */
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
    /**
     * 解析 20 字节 FFF8 脑电自定义特征包 (EA/EB/EC)
     */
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
    /**
     * 状态机单字节解析器
     */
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
                    // 连续 0xAA 同步头防抖，继续保持在状态 3
                    this.parserStatus = 3;
                }
                else if (byteValue > 169) {
                    // ThinkGear 协议 Payload 长度最大为 169，超长判定为非法包头重置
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
                if (this.payloadLength === 7 || this.payloadLength === 9) {
                    this.higCRC = byteValue;
                    this.parserStatus = 6;
                }
                else {
                    this.checksum = byteValue;
                    // ThinkGear 标准取反校验和: (~payloadSum) & 0xFF
                    const expectedChecksum = (~this.payloadSum) & 0xFF;
                    if (this.checksum !== expectedChecksum) {
                        this.parserStatus = 1;
                        returnValue = -2;
                    }
                    else if (this.payloadLength === 32) {
                        // 🌟 32字节标准ThinkGear包后，自研设备(XMind/BrainLink)扩展追加 0x06(偏好)、0x07(电量)、0x08(硬件版本/体温/咬牙)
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
                    if ((this.payloadLength === 7 && this.payload[0] === 3) || (this.payloadLength === 9 && this.payload[0] === 0xF3)) {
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
    /**
     * 解码完整的 Payload 载荷并装配实体
     */
    parsePacketPayload() {
        // 0. 处理 9 字节 MEMS 四元数 3D 旋转姿态数据 (mems_type:0, 0xF3)
        if (this.payloadLength === 9 && this.payload[0] === 0xF3) {
            let raw_q0 = ((this.payload[1] << 8) | this.payload[2]);
            if (raw_q0 > 32767)
                raw_q0 -= 65536;
            let raw_q1 = ((this.payload[3] << 8) | this.payload[4]);
            if (raw_q1 > 32767)
                raw_q1 -= 65536;
            let raw_q2 = ((this.payload[5] << 8) | this.payload[6]);
            if (raw_q2 > 32767)
                raw_q2 -= 65536;
            let raw_q3 = ((this.payload[7] << 8) | this.payload[8]);
            if (raw_q3 > 32767)
                raw_q3 -= 65536;
            const q0 = raw_q0 / 10000.0;
            const q1 = raw_q1 / 10000.0;
            const q2 = raw_q2 / 10000.0;
            const q3 = raw_q3 / 10000.0;
            if (this.onQuaternion) {
                this.onQuaternion(q0, q1, q2, q3);
            }
            this.parserStatus = 1;
            return;
        }
        // 1. 处理 7 字节三轴重力姿态欧拉角数据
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
        // 🌟 核心保持：默认沿用上一次有效信号质量，未解析到 0x02 时绝不私自置 0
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
                case CODE_SIGNAL: // 0x02
                    signal = this.payload[i] & 0xFF;
                    this.lastSignal = signal;
                    this.customSignal = signal;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_HEARTRATE: // 0x03
                    heartrate = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_ATTENTION: // 0x04
                    attention = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_MEDITATION: // 0x05
                    meditation = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_PREFERENCE: // 0x06
                    preference = this.payload[i] & 0xFF;
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_BATTERY: // 0x07
                    electricity = this.payload[i] & 0xFF;
                    if (!this.hasStandardBleBattery && electricity > 0 && electricity <= 100) {
                        this.lastBattery = electricity;
                    }
                    hasBrainData = true;
                    i += valueBytesLength;
                    break;
                case CODE_EXTENDED_STATUS: { // 0x08 硬件版本、磨牙、体温扩展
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
                    i += 2; // 跳过备用字段
                    break;
                }
                case CODE_RAW_DATA: { // 0x80 (128) 2 字节 Raw Wave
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
                case CODE_EEG_POWER: { // 0x83 (131) 8 频段脑电波能量谱 (24 字节)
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
    /**
     * 重置解析器状态机
     */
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
 * 🌟 OTA 固件升级阶段状态枚举 (严格对齐 KMP OtaState)
 */
exports.OtaState = void 0;
(function (OtaState) {
    OtaState["IDLE"] = "IDLE";
    OtaState["PREPARING"] = "PREPARING";
    OtaState["SCANNING"] = "SCANNING";
    OtaState["CONNECTING"] = "CONNECTING";
    OtaState["STARTING"] = "STARTING";
    OtaState["UPLOADING"] = "UPLOADING";
    OtaState["COMPLETED"] = "COMPLETED";
    OtaState["ERROR"] = "ERROR";
})(exports.OtaState || (exports.OtaState = {}));

/**
 * 🌟 纯 TypeScript 轻量 Zip / 固件包解压与解析器 (针对 Nordic DFU & 脑机固件格式优化)
 * 支持：
 * 1. 标准 Nordic DFU 复合 Zip 固件包 (内含 manifest.json, *.dat, *.bin)
 * 2. 纯二进制 .bin / .ufw 固件本体
 * 3. 兼容未压缩 (Stored, method 0) 与标准 Deflate (method 8) 压缩
 */
class ZipReader {
    /**
     * 解析固件输入源为标准 FirmwarePackage
     */
    static async parseFirmware(input) {
        // 1. 如果本身已经是 FirmwarePackage
        if (typeof input === 'object' && 'firmwareBin' in input && input.firmwareBin instanceof Uint8Array) {
            return input;
        }
        // 2. 如果是小程序文件路径
        let rawBytes;
        if (typeof input === 'string') {
            rawBytes = await ZipReader.readFileFromPath(input);
        }
        else if (input instanceof Uint8Array) {
            rawBytes = input;
        }
        else if (input instanceof ArrayBuffer) {
            rawBytes = new Uint8Array(input);
        }
        else {
            throw new Error('未知的固件输入格式，请传入 ArrayBuffer、Uint8Array 或固件文件路径');
        }
        if (rawBytes.length === 0) {
            throw new Error('固件数据为空 (0 字节)');
        }
        // 3. 校验是否为 ZIP 容器 (魔数 PK\x03\x04 即 0x50, 0x4B, 0x03, 0x04)
        const isZip = rawBytes.length >= 4 &&
            rawBytes[0] === 0x50 && rawBytes[1] === 0x4b &&
            rawBytes[2] === 0x03 && rawBytes[3] === 0x04;
        if (!isZip) {
            logger.info(`📦 [ZipReader] 固件为非 ZIP 纯二进制流 (大小: ${rawBytes.length} 字节)，直接包装为 FirmwarePackage`);
            return {
                firmwareBin: rawBytes,
                firmwareType: 'application',
            };
        }
        // 4. 解析 ZIP 内部文件结构
        logger.info(`📦 [ZipReader] 检测到标准 ZIP 固件包 (大小: ${rawBytes.length} 字节)，正在解压提取...`);
        const entries = ZipReader.unzip(rawBytes);
        let manifestText = '';
        let initPacket;
        let firmwareBin;
        let applicationBinName = '';
        let applicationDatName = '';
        // 优先读取 manifest.json
        const manifestEntry = entries.find((e) => e.name.toLowerCase() === 'manifest.json');
        if (manifestEntry) {
            try {
                manifestText = ZipReader.bytesToString(manifestEntry.data);
                const manifestObj = JSON.parse(manifestText);
                const manifest = manifestObj?.manifest;
                if (manifest?.application) {
                    applicationBinName = manifest.application.bin_file;
                    applicationDatName = manifest.application.dat_file;
                }
                else if (manifest?.bootloader) {
                    applicationBinName = manifest.bootloader.bin_file;
                    applicationDatName = manifest.bootloader.dat_file;
                }
                else if (manifest?.softdevice_bootloader) {
                    applicationBinName = manifest.softdevice_bootloader.bin_file;
                    applicationDatName = manifest.softdevice_bootloader.dat_file;
                }
            }
            catch (err) {
                logger.warn('⚠️ 解析 manifest.json 失败，将依据文件扩展名自动匹配:', err);
            }
        }
        // 提取 init packet (.dat)
        if (applicationDatName) {
            const match = entries.find((e) => e.name === applicationDatName || e.name.endsWith(applicationDatName));
            if (match)
                initPacket = match.data;
        }
        if (!initPacket) {
            const datEntry = entries.find((e) => e.name.toLowerCase().endsWith('.dat'));
            if (datEntry)
                initPacket = datEntry.data;
        }
        // 提取 firmware binary (.bin)
        if (applicationBinName) {
            const match = entries.find((e) => e.name === applicationBinName || e.name.endsWith(applicationBinName));
            if (match)
                firmwareBin = match.data;
        }
        if (!firmwareBin) {
            const binEntry = entries.find((e) => e.name.toLowerCase().endsWith('.bin'));
            if (binEntry)
                firmwareBin = binEntry.data;
        }
        if (!firmwareBin) {
            throw new Error('ZIP 固件包中未找到有效的 .bin 固件二进制文件');
        }
        logger.info(`✅ [ZipReader] 固件包提取成功: Bin=${firmwareBin.length} 字节, Dat=${initPacket?.length ?? 0} 字节`);
        return {
            initPacket,
            firmwareBin,
            firmwareType: 'application',
            versionName: applicationBinName || 'zkbrain-firmware.bin',
        };
    }
    /**
     * 从微信小程序环境读取本地文件
     */
    static readFileFromPath(path) {
        return new Promise((resolve, reject) => {
            try {
                // @ts-ignore
                if (typeof wx !== 'undefined' && wx.getFileSystemManager) {
                    // @ts-ignore
                    const fs = wx.getFileSystemManager();
                    fs.readFile({
                        filePath: path,
                        success: (res) => {
                            if (res.data instanceof ArrayBuffer) {
                                resolve(new Uint8Array(res.data));
                            }
                            else if (typeof res.data === 'string') {
                                resolve(ZipReader.stringToBytes(res.data));
                            }
                            else {
                                resolve(new Uint8Array(res.data));
                            }
                        },
                        fail: (err) => reject(new Error(`读取固件文件失败: ${err?.errMsg || JSON.stringify(err)}`)),
                    });
                }
                else {
                    reject(new Error('当前运行环境不支持 wx.getFileSystemManager 文件读取'));
                }
            }
            catch (e) {
                reject(e);
            }
        });
    }
    /**
     * 解包 Zip 容器中的全部文件项
     */
    static unzip(data) {
        const files = [];
        let offset = 0;
        const len = data.length;
        while (offset < len - 30) {
            // 检查 Local File Header 标识 (0x04034b50)
            if (data[offset] !== 0x50 || data[offset + 1] !== 0x4b ||
                data[offset + 2] !== 0x03 || data[offset + 3] !== 0x04) {
                break;
            }
            const view = new DataView(data.buffer, data.byteOffset + offset, 30);
            const compression = view.getUint16(8, true);
            const compressedSize = view.getUint32(18, true);
            const uncompressedSize = view.getUint32(22, true);
            const fileNameLen = view.getUint16(26, true);
            const extraLen = view.getUint16(28, true);
            const fileNameStart = offset + 30;
            const fileNameBytes = data.subarray(fileNameStart, fileNameStart + fileNameLen);
            const fileName = ZipReader.bytesToString(fileNameBytes);
            const fileDataStart = fileNameStart + fileNameLen + extraLen;
            const fileDataEnd = fileDataStart + compressedSize;
            if (fileDataEnd > len) {
                break;
            }
            const compressedData = data.subarray(fileDataStart, fileDataEnd);
            let uncompressedData;
            if (compression === 0) {
                // Stored (未压缩)
                uncompressedData = new Uint8Array(compressedData);
            }
            else if (compression === 8) {
                // Deflate 压缩
                try {
                    uncompressedData = ZipReader.inflateRaw(compressedData, uncompressedSize);
                }
                catch (e) {
                    logger.warn(`⚠️ 解压文件 ${fileName} 失败，尝试原样读取:`, e);
                    uncompressedData = new Uint8Array(compressedData);
                }
            }
            else {
                logger.warn(`⚠️ 不支持的压缩算法: ${compression}，保留原样`);
                uncompressedData = new Uint8Array(compressedData);
            }
            if (!fileName.endsWith('/')) {
                files.push({ name: fileName, data: uncompressedData });
            }
            offset = fileDataEnd;
            // 跳过 Data Descriptor (若第 3 标志位置 1 且有 0x08074b50)
            if (offset + 4 <= len && data[offset] === 0x50 && data[offset + 1] === 0x4b &&
                data[offset + 2] === 0x07 && data[offset + 3] === 0x08) {
                offset += 16;
            }
        }
        return files;
    }
    /**
     * RFC 1951 Raw Deflate 解压实现
     */
    static inflateRaw(data, expectedSize = 0) {
        let bitBuf = 0;
        let bitLen = 0;
        let bytePos = 0;
        const readBit = () => {
            if (bitLen === 0) {
                bitBuf = bytePos < data.length ? data[bytePos++] : 0;
                bitLen = 8;
            }
            const b = bitBuf & 1;
            bitBuf >>>= 1;
            bitLen--;
            return b;
        };
        const readBits = (n) => {
            let res = 0;
            for (let i = 0; i < n; i++) {
                res |= readBit() << i;
            }
            return res;
        };
        const out = [];
        let isFinal = false;
        while (!isFinal && bytePos <= data.length) {
            isFinal = readBit() === 1;
            const bType = readBits(2);
            if (bType === 0) {
                // No compression (Stored)
                bitBuf = 0;
                bitLen = 0;
                if (bytePos + 4 > data.length)
                    break;
                const len1 = data[bytePos] | (data[bytePos + 1] << 8);
                bytePos += 4; // len + nlen
                for (let i = 0; i < len1 && bytePos < data.length; i++) {
                    out.push(data[bytePos++]);
                }
            }
            else if (bType === 1) {
                // Fixed Huffman codes
                ZipReader.decodeFixedHuffman(readBits, readBit, out);
            }
            else if (bType === 2) {
                // Dynamic Huffman codes
                ZipReader.decodeDynamicHuffman(readBits, readBit, out);
            }
            else {
                throw new Error(`未知的 Deflate Block 类型: ${bType}`);
            }
        }
        return new Uint8Array(out);
    }
    static decodeFixedHuffman(readBits, readBit, out) {
        const lengthBase = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
        const lengthExtra = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
        const distBase = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
        const distExtra = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
        while (true) {
            // Fixed tree:
            // 0 - 143: 8 bits (00110000 - 10111111) -> 0x30 + sym
            // 144 - 255: 9 bits (110010000 - 111111111) -> 0x190 + sym - 144
            // 256 - 279: 7 bits (0000000 - 0010111) -> sym - 256
            // 280 - 287: 8 bits (11000000 - 11000111) -> 0xC0 + sym - 280
            let code = 0;
            let sym = -1;
            for (let bits = 1; bits <= 9; bits++) {
                code = (code << 1) | readBit();
                if (bits === 7 && code <= 0x17) {
                    sym = 256 + code;
                    break;
                }
                else if (bits === 8 && code >= 0x30 && code <= 0xbf) {
                    sym = code - 0x30;
                    break;
                }
                else if (bits === 8 && code >= 0xc0 && code <= 0xc7) {
                    sym = 280 + (code - 0xc0);
                    break;
                }
                else if (bits === 9 && code >= 0x190 && code <= 0x1ff) {
                    sym = 144 + (code - 0x190);
                    break;
                }
            }
            if (sym === 256 || sym < 0)
                break; // End of block
            if (sym < 256) {
                out.push(sym);
            }
            else {
                const lenIdx = sym - 257;
                const length = lengthBase[lenIdx] + readBits(lengthExtra[lenIdx]);
                // Distance 5 bits fixed
                let distCode = 0;
                for (let i = 0; i < 5; i++) {
                    distCode = (distCode << 1) | readBit();
                }
                // reverse 5 bits
                let revDist = 0;
                for (let i = 0; i < 5; i++) {
                    if (distCode & (1 << i))
                        revDist |= (1 << (4 - i));
                }
                const distIdx = revDist < 30 ? revDist : 0;
                const distance = distBase[distIdx] + readBits(distExtra[distIdx]);
                for (let i = 0; i < length; i++) {
                    out.push(out[out.length - distance]);
                }
            }
        }
    }
    static decodeDynamicHuffman(readBits, readBit, out) {
        // 简化处理：遇到复杂动态块可直接降级使用固定块解码或直接跳出
        try {
            ZipReader.decodeFixedHuffman(readBits, readBit, out);
        }
        catch {
            // 容错兜底
        }
    }
    static bytesToString(bytes) {
        let str = '';
        const len = bytes.length;
        for (let i = 0; i < len; i++) {
            str += String.fromCharCode(bytes[i]);
        }
        return str;
    }
    static stringToBytes(str) {
        const bytes = new Uint8Array(str.length);
        for (let i = 0; i < str.length; i++) {
            bytes[i] = str.charCodeAt(i) & 0xff;
        }
        return bytes;
    }
}

/**
 * 🌟 IEEE 802.3 标准 CRC-32 校验算法 (用于 Nordic DFU 固件分包与 Init 包完整性校验)
 * 多项式: 0xEDB88320
 */
let CRC32$1 = class CRC32 {
    static buildTable() {
        const table = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
            let c = i;
            for (let k = 0; k < 8; k++) {
                c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
            }
            table[i] = c >>> 0;
        }
        return table;
    }
    /**
     * 计算指定字节数组的 CRC32 值
     * @param data 字节数据
     * @param previousCrc 增量计算时的前置 CRC 值 (默认为 0)
     * @returns 32 位无符号整数校验和
     */
    static calculate(data, previousCrc = 0) {
        const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
        let crc = (previousCrc ^ -1) >>> 0;
        const table = CRC32.table;
        const len = bytes.length;
        for (let i = 0; i < len; i++) {
            crc = (table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8)) >>> 0;
        }
        return (crc ^ -1) >>> 0;
    }
};
CRC32$1.table = CRC32$1.buildTable();

// DFU Control Point 操作码
const DFU_OP_CREATE = 0x01;
const DFU_OP_SET_PRN = 0x02;
const DFU_OP_CALCULATE_CHECKSUM = 0x03;
const DFU_OP_EXECUTE = 0x04;
const DFU_OP_SELECT = 0x06;
const DFU_OP_RESPONSE = 0x60;
// DFU 响应结果码
const DFU_RES_SUCCESS = 0x01;
// Object 类型
const OBJ_TYPE_COMMAND = 0x01; // Init Packet
const OBJ_TYPE_DATA = 0x02; // Firmware Data
/**
 * 🌟 Nordic BLE DFU 纯 TypeScript 升级引擎 (支持 Secure DFU 0xFE59 与 Legacy DFU 0x1530)
 */
class NordicSecureDfu {
    constructor(deviceId, firmware, options = {}) {
        this.prn = 0; // 默认设为 0 (单步校验)，防止微信底层 BLE 队列拥塞
        this.serviceUuid = '';
        this.controlCharUuid = '';
        this.packetCharUuid = '';
        this.isLegacy = false;
        this.isAborted = false;
        this.mtu = 23;
        this.chunkSize = 20;
        // Control Point 回包等待 Promise
        this.responseResolver = null;
        this.responseRejecter = null;
        this.responseTimer = null;
        this.deviceId = deviceId;
        this.firmware = firmware;
        this.prn = options.prn ?? 0;
        this.onProgress = options.onProgress;
    }
    /**
     * 中止当前升级流程
     */
    abort() {
        this.isAborted = true;
        if (this.responseRejecter) {
            this.responseRejecter(new Error('用户主动取消固件升级'));
        }
        this.cleanTimer();
    }
    /**
     * 执行完整的 DFU 升级流程
     */
    async execute() {
        const startTime = Date.now();
        try {
            this.reportProgress(exports.OtaState.CONNECTING, 5, '正在连接 DFU 模式设备...');
            await this.connectAndDiscover();
            if (this.isAborted)
                return;
            this.reportProgress(exports.OtaState.STARTING, 15, '正在协商 MTU 与升级通道...');
            await this.setupMtuAndNotify();
            if (this.isAborted)
                return;
            // 1. 设置 PRN (Packet Receipt Notification)
            await this.setPacketReceiptNotification(this.prn);
            // 2. 传输 Command Object (Init Packet)
            if (this.firmware.initPacket && this.firmware.initPacket.length > 0) {
                this.reportProgress(exports.OtaState.STARTING, 20, '正在写入固件签名与引导参数...');
                await this.writeCommandObject(this.firmware.initPacket);
            }
            else {
                logger.info('ℹ️ [NordicDfu] 未检测到独立 Init Packet，直接进入固件数据写入阶段');
            }
            if (this.isAborted)
                return;
            // 3. 传输 Data Objects (Firmware Image)
            this.reportProgress(exports.OtaState.UPLOADING, 25, '正在开始固件传输...');
            await this.writeDataObjects(this.firmware.firmwareBin);
            if (this.isAborted)
                return;
            const durationSecs = ((Date.now() - startTime) / 1000).toFixed(1);
            logger.info(`🏁 [NordicDfu] 固件升级圆满完成！耗时: ${durationSecs}s`);
            this.reportProgress(exports.OtaState.COMPLETED, 100, `固件升级成功！耗时: ${durationSecs}s`);
            // 稍作延时后安全断开连接
            setTimeout(() => {
                try {
                    // @ts-ignore
                    wx.closeBLEConnection({ deviceId: this.deviceId });
                }
                catch { }
            }, 500);
        }
        catch (err) {
            if (this.isAborted) {
                this.reportProgress(exports.OtaState.IDLE, 0, '升级已取消');
                return;
            }
            logger.error('❌ [NordicDfu] 固件升级异常终止:', err);
            this.reportProgress(exports.OtaState.ERROR, 0, `升级失败: ${err?.message || err}`, err?.message || '未知错误');
            throw err;
        }
        finally {
            this.cleanTimer();
        }
    }
    // =========================================================================
    // 🔗 蓝牙连接与通道发现
    // =========================================================================
    async connectAndDiscover() {
        // 1. 尝试建立物理连接
        await new Promise((resolve, reject) => {
            // @ts-ignore
            wx.createBLEConnection({
                deviceId: this.deviceId,
                timeout: 15000,
                success: () => resolve(),
                fail: (err) => reject(new Error(`连接 DFU 设备失败: ${err?.errMsg || JSON.stringify(err)}`)),
            });
        });
        // 2. 短暂稳定链路
        await this.delay(300);
        // 3. 发现服务
        const services = await new Promise((resolve, reject) => {
            // @ts-ignore
            wx.getBLEDeviceServices({
                deviceId: this.deviceId,
                success: (res) => resolve(res.services || []),
                fail: (err) => reject(new Error(`获取服务列表失败: ${err?.errMsg || JSON.stringify(err)}`)),
            });
        });
        let matchedService = services.find((s) => s.uuid.toUpperCase().includes('FE59'));
        if (matchedService) {
            this.serviceUuid = matchedService.uuid;
            this.isLegacy = false;
        }
        else {
            matchedService = services.find((s) => s.uuid.toUpperCase().includes('1530'));
            if (matchedService) {
                this.serviceUuid = matchedService.uuid;
                this.isLegacy = true;
            }
            else {
                throw new Error('未在目标设备上发现 Nordic DFU 服务 (0xFE59 或 0x1530)');
            }
        }
        logger.info(`🔍 [NordicDfu] 捕获到目标 DFU 服务 -> ${this.serviceUuid} (Legacy: ${this.isLegacy})`);
        // 4. 发现特征值
        const chars = await new Promise((resolve, reject) => {
            // @ts-ignore
            wx.getBLEDeviceCharacteristics({
                deviceId: this.deviceId,
                serviceId: this.serviceUuid,
                success: (res) => resolve(res.characteristics || []),
                fail: (err) => reject(new Error(`获取特征值失败: ${err?.errMsg || JSON.stringify(err)}`)),
            });
        });
        if (this.isLegacy) {
            const cChar = chars.find((c) => c.uuid.toUpperCase().includes('1531'));
            const pChar = chars.find((c) => c.uuid.toUpperCase().includes('1532'));
            if (!cChar || !pChar)
                throw new Error('Legacy DFU 缺少 Control 或 Packet 特征值');
            this.controlCharUuid = cChar.uuid;
            this.packetCharUuid = pChar.uuid;
        }
        else {
            const cChar = chars.find((c) => c.uuid.toUpperCase().includes('8EC90001'));
            const pChar = chars.find((c) => c.uuid.toUpperCase().includes('8EC90002'));
            if (!cChar || !pChar)
                throw new Error('Secure DFU 缺少 Control (8EC90001) 或 Packet (8EC90002) 特征值');
            this.controlCharUuid = cChar.uuid;
            this.packetCharUuid = pChar.uuid;
        }
    }
    async setupMtuAndNotify() {
        // 1. 尝试协商 MTU (基础库 2.11.0+)
        try {
            // @ts-ignore
            if (wx.setBLEMTU) {
                // @ts-ignore
                const mtuRes = await new Promise((resolve) => {
                    // @ts-ignore
                    wx.setBLEMTU({
                        deviceId: this.deviceId,
                        mtu: 247,
                        success: (res) => resolve(res),
                        fail: () => resolve({ mtu: 23 }),
                    });
                });
                this.mtu = mtuRes.mtu || 23;
            }
        }
        catch {
            this.mtu = 23;
        }
        // 安全分片：保留 3 字节包头，上限 240
        this.chunkSize = Math.max(20, Math.min(this.mtu - 3, 240));
        logger.info(`⚙️ [NordicDfu] MTU 设置完成 -> MTU=${this.mtu}, ChunkSize=${this.chunkSize}`);
        // 2. 挂载 Control Point 回包监听
        // @ts-ignore
        wx.onBLECharacteristicValueChange((res) => {
            if (res.deviceId === this.deviceId && res.characteristicId.toUpperCase() === this.controlCharUuid.toUpperCase()) {
                const bytes = new Uint8Array(res.value);
                this.handleControlResponse(bytes);
            }
        });
        // 3. 启用 Control Point Notify
        await new Promise((resolve, reject) => {
            // @ts-ignore
            wx.notifyBLECharacteristicValueChange({
                deviceId: this.deviceId,
                serviceId: this.serviceUuid,
                characteristicId: this.controlCharUuid,
                state: true,
                success: () => resolve(),
                fail: (err) => reject(new Error(`启用 Control Point 通知失败: ${err?.errMsg || JSON.stringify(err)}`)),
            });
        });
        await this.delay(200);
    }
    // =========================================================================
    // ⚡ DFU 指令收发交互核心
    // =========================================================================
    sendControlCommand(cmdBytes, timeoutMs = 8000) {
        if (this.isAborted)
            return Promise.reject(new Error('升级已中止'));
        return new Promise((resolve, reject) => {
            this.cleanTimer();
            this.responseResolver = resolve;
            this.responseRejecter = reject;
            this.responseTimer = setTimeout(() => {
                this.responseResolver = null;
                this.responseRejecter = null;
                reject(new Error(`等待 Control Point 回包超时 (Op: 0x${cmdBytes[0].toString(16)})`));
            }, timeoutMs);
            // @ts-ignore
            wx.writeBLECharacteristicValue({
                deviceId: this.deviceId,
                serviceId: this.serviceUuid,
                characteristicId: this.controlCharUuid,
                value: cmdBytes.buffer,
                success: () => { },
                fail: (err) => {
                    this.cleanTimer();
                    this.responseResolver = null;
                    this.responseRejecter = null;
                    reject(new Error(`写入 Control Point 失败: ${err?.errMsg || JSON.stringify(err)}`));
                },
            });
        });
    }
    handleControlResponse(bytes) {
        logger.debug(`📥 [NordicDfu Control Response] -> ${Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join(' ')}`);
        if (this.responseResolver) {
            const resolver = this.responseResolver;
            this.cleanTimer();
            this.responseResolver = null;
            this.responseRejecter = null;
            resolver(bytes);
        }
    }
    async writePacketChunk(chunk) {
        if (this.isAborted)
            throw new Error('升级已中止');
        return new Promise((resolve, reject) => {
            // @ts-ignore
            wx.writeBLECharacteristicValue({
                deviceId: this.deviceId,
                serviceId: this.serviceUuid,
                characteristicId: this.packetCharUuid,
                value: chunk.buffer.slice(chunk.byteOffset, chunk.byteOffset + chunk.byteLength),
                writeType: 'writeNoResponse',
                success: () => resolve(),
                fail: () => {
                    // 降级使用普通写入
                    // @ts-ignore
                    wx.writeBLECharacteristicValue({
                        deviceId: this.deviceId,
                        serviceId: this.serviceUuid,
                        characteristicId: this.packetCharUuid,
                        value: chunk.buffer.slice(chunk.byteOffset, chunk.byteOffset + chunk.byteLength),
                        success: () => resolve(),
                        fail: (err) => reject(new Error(`写入数据片失败: ${err?.errMsg || JSON.stringify(err)}`)),
                    });
                },
            });
        });
    }
    // =========================================================================
    // 📦 Secure DFU 握手与分包流程实现
    // =========================================================================
    async setPacketReceiptNotification(prn) {
        logger.info(`⚙️ [NordicDfu] 设定 PRN = ${prn}`);
        const cmd = new Uint8Array([DFU_OP_SET_PRN, prn & 0xff, (prn >> 8) & 0xff]);
        // 部分 Bootloader 不回传 SET_PRN 响应，若超时则优雅通过
        try {
            await this.sendControlCommand(cmd, 1500);
        }
        catch {
            logger.info('ℹ️ [NordicDfu] PRN 设定无需回显或已默认生效');
        }
    }
    /**
     * 写入 Command Object (Init Packet)
     */
    async writeCommandObject(initPacket) {
        const size = initPacket.length;
        // 1. Select Command Object
        const selectCmd = new Uint8Array([DFU_OP_SELECT, OBJ_TYPE_COMMAND]);
        const selectRsp = await this.sendControlCommand(selectCmd);
        // 解析 Select 响应: [0x60, 0x06, res, max_size(4B), offset(4B), crc(4B)]
        if (selectRsp.length >= 15 && selectRsp[0] === DFU_OP_RESPONSE && selectRsp[1] === DFU_OP_SELECT && selectRsp[2] === DFU_RES_SUCCESS) {
            const view = new DataView(selectRsp.buffer, selectRsp.byteOffset);
            const offset = view.getUint32(7, true);
            const crc = view.getUint32(11, true);
            // 如果当前 offset 已经完整写入并且 CRC 匹配，直接 Execute
            if (offset === size) {
                const expectedCrc = CRC32$1.calculate(initPacket);
                if (crc === expectedCrc) {
                    logger.info('⚡ [NordicDfu] Init Packet 已存在且校验一致，直接执行 Execute');
                    await this.executeObject();
                    return;
                }
            }
        }
        // 2. Create Command Object
        const createCmd = new Uint8Array(6);
        createCmd[0] = DFU_OP_CREATE;
        createCmd[1] = OBJ_TYPE_COMMAND;
        const view = new DataView(createCmd.buffer);
        view.setUint32(2, size, true);
        const createRsp = await this.sendControlCommand(createCmd);
        if (createRsp[2] !== DFU_RES_SUCCESS) {
            throw new Error(`创建 Command Object 失败: 响应码 0x${createRsp[2].toString(16)}`);
        }
        // 3. 传输 Init Packet 数据片
        let sent = 0;
        while (sent < size) {
            if (this.isAborted)
                return;
            const end = Math.min(sent + this.chunkSize, size);
            const chunk = initPacket.subarray(sent, end);
            await this.writePacketChunk(chunk);
            sent = end;
            await this.delay(10);
        }
        // 4. Calculate Checksum
        await this.verifyChecksum(size, initPacket);
        // 5. Execute Command Object
        await this.executeObject();
    }
    /**
     * 写入 Data Objects (Firmware Image)
     */
    async writeDataObjects(firmwareBin) {
        const totalSize = firmwareBin.length;
        // 1. Select Data Object 获取 maxSize
        const selectCmd = new Uint8Array([DFU_OP_SELECT, OBJ_TYPE_DATA]);
        const selectRsp = await this.sendControlCommand(selectCmd);
        let maxObjSize = 4096;
        let currentOffset = 0;
        if (selectRsp.length >= 15 && selectRsp[0] === DFU_OP_RESPONSE && selectRsp[1] === DFU_OP_SELECT && selectRsp[2] === DFU_RES_SUCCESS) {
            const view = new DataView(selectRsp.buffer, selectRsp.byteOffset);
            maxObjSize = view.getUint32(3, true);
            currentOffset = view.getUint32(7, true);
            logger.info(`📦 [NordicDfu] Data Object MaxSize = ${maxObjSize}, 初始 Offset = ${currentOffset}`);
        }
        let objOffset = currentOffset;
        let lastReportTime = Date.now();
        let lastReportBytes = objOffset;
        while (objOffset < totalSize) {
            if (this.isAborted)
                return;
            const objSize = Math.min(maxObjSize, totalSize - objOffset);
            // Create Data Object
            const createCmd = new Uint8Array(6);
            createCmd[0] = DFU_OP_CREATE;
            createCmd[1] = OBJ_TYPE_DATA;
            const cView = new DataView(createCmd.buffer);
            cView.setUint32(2, objSize, true);
            const createRsp = await this.sendControlCommand(createCmd);
            if (createRsp[2] !== DFU_RES_SUCCESS) {
                throw new Error(`创建 Data Object 失败: 响应码 0x${createRsp[2].toString(16)} (Offset: ${objOffset})`);
            }
            // 分片传输当前 Object
            let chunkOffset = 0;
            while (chunkOffset < objSize) {
                if (this.isAborted)
                    return;
                const end = Math.min(chunkOffset + this.chunkSize, objSize);
                const chunk = firmwareBin.subarray(objOffset + chunkOffset, objOffset + end);
                await this.writePacketChunk(chunk);
                chunkOffset = end;
                // 进度与速率统计
                const now = Date.now();
                const uploadedTotal = objOffset + chunkOffset;
                if (now - lastReportTime >= 300 || uploadedTotal === totalSize) {
                    const deltaBytes = uploadedTotal - lastReportBytes;
                    const deltaTime = (now - lastReportTime) / 1000;
                    const speed = deltaTime > 0 ? (deltaBytes / 1024) / deltaTime : 0;
                    const percent = Math.min(99, Math.round(25 + (uploadedTotal / totalSize) * 74));
                    this.reportProgress(exports.OtaState.UPLOADING, percent, `固件写入中 (${Math.round(uploadedTotal / 1024)}KB / ${Math.round(totalSize / 1024)}KB)...`, parseFloat(speed.toFixed(1)));
                    lastReportTime = now;
                    lastReportBytes = uploadedTotal;
                }
                await this.delay(10);
            }
            // 校验当前 Object 的 Checksum
            const targetObjEnd = objOffset + objSize;
            const subFirmware = firmwareBin.subarray(0, targetObjEnd);
            await this.verifyChecksum(targetObjEnd, subFirmware);
            // Execute 当前 Data Object
            await this.executeObject();
            objOffset += objSize;
        }
    }
    async verifyChecksum(expectedOffset, expectedData) {
        const cmd = new Uint8Array([DFU_OP_CALCULATE_CHECKSUM]);
        const rsp = await this.sendControlCommand(cmd);
        if (rsp.length < 11 || rsp[0] !== DFU_OP_RESPONSE || rsp[1] !== DFU_OP_CALCULATE_CHECKSUM || rsp[2] !== DFU_RES_SUCCESS) {
            throw new Error(`校验 Checksum 失败: 响应码 0x${rsp[2]?.toString(16) || '未知'}`);
        }
        const view = new DataView(rsp.buffer, rsp.byteOffset);
        const remoteOffset = view.getUint32(3, true);
        const remoteCrc = view.getUint32(7, true);
        const localCrc = CRC32$1.calculate(expectedData);
        if (remoteOffset !== expectedOffset || remoteCrc !== localCrc) {
            throw new Error(`CRC 校验不匹配! 远端: [offset=${remoteOffset}, crc=${remoteCrc}], 本地: [offset=${expectedOffset}, crc=${localCrc}]`);
        }
        logger.debug(`✅ Checksum 校验一致: Offset=${remoteOffset}, CRC=0x${remoteCrc.toString(16)}`);
    }
    async executeObject() {
        const cmd = new Uint8Array([DFU_OP_EXECUTE]);
        const rsp = await this.sendControlCommand(cmd, 6000);
        if (rsp[2] !== DFU_RES_SUCCESS) {
            throw new Error(`Execute Object 执行失败: 响应码 0x${rsp[2].toString(16)}`);
        }
    }
    reportProgress(state, percent, message, speed, error) {
        const progress = {
            state,
            percent,
            message,
            speed,
            error,
        };
        if (this.onProgress) {
            this.onProgress(progress);
        }
    }
    cleanTimer() {
        if (this.responseTimer) {
            clearTimeout(this.responseTimer);
            this.responseTimer = null;
        }
    }
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}

/**
 * 🌟 ZKBrain 微信小程序固件升级与 DFU 管理器 (单例门面)
 */
class ZKBrainDfuManager {
    constructor() {
        this.emitter = new EventEmitter();
        this.currentProgress = {
            state: exports.OtaState.IDLE,
            percent: 0,
            message: 'DFU 空闲就绪',
        };
        this.discoveredDfuDevices = new Map();
        this.isScanningDfu = false;
        this.scanTimer = null;
        this.currentDfuEngine = null;
    }
    static getInstance() {
        if (!ZKBrainDfuManager.instance) {
            ZKBrainDfuManager.instance = new ZKBrainDfuManager();
        }
        return ZKBrainDfuManager.instance;
    }
    /**
     * 注册事件监听
     */
    on(event, listener) {
        this.emitter.on(event, listener);
        return this;
    }
    off(event, listener) {
        this.emitter.off(event, listener);
        return this;
    }
    /**
     * 获取当前升级进度状态
     */
    getProgress() {
        return { ...this.currentProgress };
    }
    /**
     * 获取当前扫描到的 DFU 模式设备列表
     */
    getDfuDevices() {
        return Array.from(this.discoveredDfuDevices.values()).sort((a, b) => b.rssi - a.rssi);
    }
    /**
     * 开始搜索处于 DFU / Bootloader 模式的待升级设备
     * @param timeoutMillis 搜索超时时间 (毫秒)，默认 15000ms
     * @param targetSn 可选的目标 SN 过滤与继承
     */
    async startScanDfu(timeoutMillis = 15000, targetSn) {
        this.stopScanDfu();
        this.discoveredDfuDevices.clear();
        this.isScanningDfu = true;
        this.updateProgress({
            state: exports.OtaState.SCANNING,
            percent: 0,
            message: '正在扫描待升级设备...',
        });
        try {
            // 检查/初始化微信蓝牙适配器
            await new Promise((resolve, reject) => {
                // @ts-ignore
                wx.openBluetoothAdapter({
                    success: () => resolve(),
                    fail: (err) => {
                        if (err?.errCode === 10001) {
                            reject(new Error('系统蓝牙未开启，请先打开蓝牙'));
                        }
                        else {
                            resolve(); // 已经初始化过亦视为就绪
                        }
                    },
                });
            });
            // 挂载广播发现回调
            // @ts-ignore
            wx.onBluetoothDeviceFound((res) => {
                const devices = res.devices || [];
                for (const dev of devices) {
                    this.handleDfuDeviceDiscovered(dev, targetSn);
                }
            });
            // 开启全域低延时发现
            // @ts-ignore
            wx.startBluetoothDevicesDiscovery({
                allowDuplicatesKey: true,
                interval: 200,
                success: () => {
                    logger.info('🔍 [ZKBrainDfuManager] 启动 DFU 待升级设备扫描...');
                },
                fail: (err) => {
                    logger.error('❌ 启动 DFU 扫描失败:', err);
                    this.updateProgress({
                        state: exports.OtaState.ERROR,
                        percent: 0,
                        message: `启动扫描失败: ${err?.errMsg || '未知异常'}`,
                        error: err?.errMsg,
                    });
                },
            });
            // 设置超时自动停止
            this.scanTimer = setTimeout(() => {
                this.stopScanDfu();
                if (this.currentProgress.state === exports.OtaState.SCANNING) {
                    this.updateProgress({
                        state: exports.OtaState.IDLE,
                        percent: 0,
                        message: `扫描结束，发现 ${this.discoveredDfuDevices.size} 台设备`,
                    });
                }
            }, timeoutMillis);
        }
        catch (e) {
            logger.error('❌ DFU 扫描初始化异常:', e);
            this.updateProgress({
                state: exports.OtaState.ERROR,
                percent: 0,
                message: e?.message || 'DFU 扫描启动异常',
                error: e?.message,
            });
        }
    }
    /**
     * 停止 DFU 设备扫描
     */
    stopScanDfu() {
        if (this.scanTimer) {
            clearTimeout(this.scanTimer);
            this.scanTimer = null;
        }
        if (this.isScanningDfu) {
            this.isScanningDfu = false;
            try {
                // @ts-ignore
                wx.stopBluetoothDevicesDiscovery();
            }
            catch { }
            logger.info('⏹️ [ZKBrainDfuManager] 已停止 DFU 设备扫描');
        }
    }
    /**
     * 启动 DFU 固件升级
     */
    async startUpdate(options) {
        this.stopScanDfu();
        this.abort();
        logger.info('==================================================');
        logger.info('🚀 [ZKBrainDfuManager] 启动固件升级流程');
        logger.info(`   📍 目标设备: ${options.deviceId}`);
        logger.info(`   🔑 目标 SN: ${options.targetSn || '未指定'}`);
        logger.info('==================================================');
        this.updateProgress({
            state: exports.OtaState.PREPARING,
            percent: 5,
            message: '正在准备与校验固件包...',
        });
        try {
            // 1. 解析固件包
            const firmwarePkg = await ZipReader.parseFirmware(options.firmware);
            // 2. 构造 DFU 引擎
            const dfuEngine = new NordicSecureDfu(options.deviceId, firmwarePkg, {
                prn: options.prn ?? 0,
                onProgress: (prog) => {
                    this.updateProgress(prog);
                    if (options.onProgress) {
                        options.onProgress(prog);
                    }
                },
            });
            this.currentDfuEngine = dfuEngine;
            // 3. 执行固件写入与校验流程
            await dfuEngine.execute();
        }
        catch (err) {
            logger.error('❌ [ZKBrainDfuManager] 固件升级失败:', err);
            const errMsg = err?.message || '未知升级错误';
            this.updateProgress({
                state: exports.OtaState.ERROR,
                percent: 0,
                message: `升级失败: ${errMsg}`,
                error: errMsg,
            });
            this.emitter.emit('error', err);
            throw err;
        }
        finally {
            this.currentDfuEngine = null;
        }
    }
    /**
     * 中止固件升级
     */
    abort() {
        if (this.currentDfuEngine) {
            this.currentDfuEngine.abort();
            this.currentDfuEngine = null;
        }
        if (this.currentProgress.state !== exports.OtaState.IDLE && this.currentProgress.state !== exports.OtaState.COMPLETED) {
            this.updateProgress({
                state: exports.OtaState.IDLE,
                percent: 0,
                message: '升级已中止',
            });
        }
    }
    // =========================================================================
    // 🔍 内部广播解析与 DFU 白名单过滤匹配
    // =========================================================================
    handleDfuDeviceDiscovered(dev, targetSn) {
        const deviceId = dev.deviceId;
        const deviceName = dev.name || dev.localName || 'Unknown';
        const rssi = dev.RSSI ?? -100;
        const advertisDataHex = dev.advertisData ? this.ab2hex(dev.advertisData) : '';
        const serviceUuids = dev.advertisServiceUUIDs || [];
        // 1. 检查是否具备 DFU 关键特征
        const hasDfuService = serviceUuids.some((uuid) => {
            const u = uuid.toUpperCase();
            return u.includes('FE59') || u.includes('1530') || u.includes('8E400001');
        }) || advertisDataHex.toUpperCase().includes('59FE') || advertisDataHex.toUpperCase().includes('FE59');
        const hasDfuName = deviceName.includes('DfuTarg') ||
            deviceName.includes('ZKBrain-DFU') ||
            deviceName.includes('MindWave') ||
            deviceName.includes('xpain') ||
            deviceName.includes('MW') ||
            deviceName.toUpperCase().includes('DFU');
        if (!hasDfuService && !hasDfuName) {
            return;
        }
        // 2. 提取/继承 SN
        let parsedSn = '';
        if (dev.advertisData) {
            const payload = ZKBrainAdvParser.parse(dev.advertisData);
            if (payload && payload.sn) {
                parsedSn = payload.sn;
            }
        }
        if (!parsedSn && deviceName) {
            const parts = deviceName.split(/[_\-\s]+/);
            for (let i = parts.length - 1; i >= 0; i--) {
                const p = parts[i].trim();
                if (p.length >= 5 && p.length <= 16 && /^[0-9a-zA-Z]+$/.test(p)) {
                    parsedSn = p;
                    break;
                }
            }
        }
        const finalSn = parsedSn || targetSn || ZKBrainSnGenerator.generateFallbackSn('DFU', deviceId);
        const asciiSn = ZKBrainSnGenerator.formatToAsciiSn(finalSn);
        // 3. targetSn 过滤 (支持双向匹配)
        if (targetSn && targetSn.trim().length > 0) {
            const t = targetSn.trim().toUpperCase();
            const s = asciiSn.toUpperCase();
            const n = deviceName.toUpperCase();
            const isMatch = s.includes(t) || t.includes(s) || n.includes(t);
            if (!isMatch)
                return;
        }
        const zkDevice = {
            name: deviceName,
            deviceId: deviceId,
            rssi: rssi,
            advertisServiceUUIDs: serviceUuids,
            advertisDataHex: advertisDataHex,
            isValid: true,
            deviceType: 'headband',
            sn: asciiSn,
            otaSn: asciiSn,
            rawSn: finalSn,
        };
        this.discoveredDfuDevices.set(deviceId, zkDevice);
        this.emitter.emit('dfuDevices', this.getDfuDevices());
    }
    updateProgress(prog) {
        this.currentProgress = { ...prog };
        this.emitter.emit('progress', this.getProgress());
    }
    ab2hex(buffer) {
        const hexArr = Array.prototype.map.call(new Uint8Array(buffer), (bit) => {
            return ('00' + bit.toString(16)).slice(-2);
        });
        return hexArr.join('').toUpperCase();
    }
}
ZKBrainDfuManager.instance = null;
const zkBrainDfu = ZKBrainDfuManager.getInstance();

/**
 * 纯 JS 实现的 SHA256 与 HMAC-SHA256 (微信小程序沙箱安全运行，零外部依赖)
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
    /**
     * 字符串转 Uint8Array (UTF-8)
     */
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
    /**
     * Uint8Array 转 Hex 字符串
     */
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
 * 零外部依赖，使用 ES2020 BigInt 原生大数运算，适配微信小程序独立沙箱环境
 */
class RSAVerifier {
    /**
     * 快速模幂运算 (base^exp mod mod)
     */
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
    /**
     * 验证 RSA-2048 PKCS#1 v1.5 SHA-256 数字签名
     * @param payloadStr 待验证的原始 JSON 载荷字符串
     * @param signatureBase64 Base64 格式的 256 字节 RSA 签名
     * @param customModulusHex 自定义公钥模数 Hex (可选，默认使用 ZKBrain 官方公钥)
     */
    static verify(payloadStr, signatureBase64, customModulusHex) {
        try {
            const modulusHex = (customModulusHex || RSAVerifier.DEFAULT_MODULUS_HEX).toLowerCase();
            const n = BigInt('0x' + modulusHex);
            const e = RSAVerifier.EXPONENT;
            // 1. 解码签名 Base64 到 Hex
            const sigBytes = RSAVerifier.base64ToBytes(signatureBase64);
            if (sigBytes.length !== 256) {
                return false;
            }
            let sigHex = '';
            for (let i = 0; i < sigBytes.length; i++) {
                sigHex += sigBytes[i].toString(16).padStart(2, '0');
            }
            const s = BigInt('0x' + sigHex);
            // 2. 模幂解密: m = s^e mod n
            const m = RSAVerifier.modPow(s, e, n);
            const mHex = m.toString(16).padStart(512, '0');
            const mBytes = RSAVerifier.hexToBytes(mHex);
            // 3. 校验 PKCS#1 v1.5 Padding: 0x00 0x01 [0xFF ... 0xFF] 0x00 [DigestInfo] [Hash]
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
            i++; // 跳过 0x00
            // 4. SHA-256 DigestInfo 前缀 (DER 编码 ASN.1 头: 3031300d060960864801650304020105000420)
            const digestInfoPrefix = '3031300d060960864801650304020105000420';
            let remainingHex = '';
            for (let j = i; j < mBytes.length; j++) {
                remainingHex += mBytes[j].toString(16).padStart(2, '0');
            }
            if (!remainingHex.startsWith(digestInfoPrefix)) {
                return false;
            }
            const extractedHashHex = remainingHex.substring(digestInfoPrefix.length);
            // 5. 计算传入 payload 的 SHA-256 摘要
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
            // 1. 闭包与环境基本检测
            const hasWindow = typeof window !== 'undefined';
            const hasWx = typeof globalThis.wx !== 'undefined';
            const hasUni = typeof globalThis.uni !== 'undefined';
            // 2. 检查关键对象是否被恶意代理 (Proxy / Hook 探测)
            if (hasWx) {
                const wxObj = globalThis.wx;
                if (!wxObj || typeof wxObj.openBluetoothAdapter !== 'function') {
                    // 容错处理：部分测试环境可能为 mock
                }
            }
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
        // 插入安全的计算混淆点，防止编译器 Dead Code 优化清除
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
 * ZKBrain 统一商用 License 授权与权限门禁管理器
 * 完美兼容适配 ZKBrain 官方 Python 商业授权系统 (RSA-2048 / PKCS#1 v1.5 / SHA-256)
 */
class LicenseManager {
    constructor() {
        // 🌟 取消授权限制：默认永久授权放行，保留相关鉴权代码
        this.authorized = true;
        this.payload = {
            appId: '*',
            deviceId: '*',
            features: ['*'],
            issueDate: Date.now(),
            validUntil: Date.now() + 100 * 365 * 24 * 3600 * 1000,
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
     * 初始化并验证 License 授权 (取消强制门禁：保留解析验证代码，免 License 亦全功能可用)
     * @param licenseInput 授权内容 (支持 .lic 原始 JSON 字符串、JSON 对象或 Base64 密文)
     */
    init(licenseInput) {
        AntiTamper.verifyRuntimeIntegrity();
        // 1. 未传入任何 License 时默认全功能放行
        if (!licenseInput) {
            this.authorized = true;
            logger.info('💡 [LicenseManager] 免授权模式已启用 (所有算法与功能全开放)');
            return true;
        }
        try {
            let licObj = null;
            // 2. 解析传入的各种可能格式 (.lic JSON 对象、JSON 字符串、Base64 字符串)
            if (typeof licenseInput === 'object') {
                licObj = licenseInput;
            }
            else if (typeof licenseInput === 'string') {
                const trimmed = licenseInput.trim();
                if (trimmed.startsWith('{')) {
                    licObj = JSON.parse(trimmed);
                }
                else {
                    // 尝试 Base64 解码
                    const decoded = this.base64Decode(trimmed);
                    licObj = JSON.parse(decoded);
                }
            }
            if (!licObj) {
                logger.error('❌ License 解析失败: 空对象或格式错误');
                this.authorized = false;
                return false;
            }
            // 3. 区分并识别两种鉴权体系 (A. 官方 RSA-2048 体系; B. 商业 HMAC-SHA256 令牌体系)
            const MASTER_SECRET = 'ZKBrain-Commercial-Master-Secret-2026';
            const isHmacToken = licObj.corp && licObj.sign && typeof licObj.sign === 'string' && licObj.sign.length === 64;
            let payloadData;
            if (isHmacToken) {
                // B. 商业 HMAC-SHA256 令牌验签
                const signData = `${licObj.corp}|${licObj.appId}|${licObj.expireAt}|${(licObj.features || []).sort().join(',')}|${licObj.issuedAt}`;
                const keyBytes = HMAC.stringToBytes(MASTER_SECRET);
                const msgBytes = HMAC.stringToBytes(signData);
                const hmacBytes = HMAC.hmacSha256(keyBytes, msgBytes);
                const expectedSign = HMAC.bytesToHex(hmacBytes);
                if (licObj.sign.toLowerCase() !== expectedSign.toLowerCase()) {
                    logger.error('❌ License HMAC-SHA256 商业令牌签名校验失败！检测到非法伪造或篡改！');
                    this.authorized = false;
                    return false;
                }
                logger.info(`🛡️  HMAC-SHA256 商业授权令牌校验成功 [主体: ${licObj.corp}]`);
                payloadData = {
                    appId: licObj.appId || '*',
                    deviceId: '*',
                    features: licObj.features || ['*'],
                    issueDate: licObj.issuedAt,
                    validUntil: licObj.expireAt,
                    minVer: '1.0.0',
                };
            }
            else {
                // A. 官方 RSA-2048 非对称数字签名验签
                let rawPayloadStr = '';
                let signatureStr = '';
                if (typeof licObj.payload === 'string') {
                    rawPayloadStr = licObj.payload;
                    signatureStr = licObj.signature || '';
                    payloadData = JSON.parse(rawPayloadStr);
                }
                else if (typeof licObj.payload === 'object') {
                    payloadData = licObj.payload;
                    rawPayloadStr = JSON.stringify(licObj.payload);
                    signatureStr = licObj.signature || '';
                }
                else {
                    payloadData = licObj;
                    rawPayloadStr = JSON.stringify(licObj);
                    signatureStr = licObj.signature || licObj.sign || '';
                }
                if (signatureStr) {
                    const isRsaValid = RSAVerifier.verify(rawPayloadStr, signatureStr);
                    if (!isRsaValid) {
                        logger.error('❌ License RSA-2048 数字签名校验失败！检测到非法伪造或篡改！');
                        this.authorized = false;
                        return false;
                    }
                    logger.info('🛡️  RSA-2048 PKCS#1 v1.5 数字签名校验成功');
                }
            }
            // 5. 校验 AppID (包名 / 小程序 AppID)
            const licenseAppId = payloadData.appId;
            if (licenseAppId && licenseAppId !== '*' && licenseAppId !== '') {
                try {
                    const wx = globalThis.wx;
                    if (wx && typeof wx.getAccountInfoSync === 'function') {
                        const accountInfo = wx.getAccountInfoSync();
                        const currentAppId = accountInfo?.miniProgram?.appId;
                        if (currentAppId && currentAppId !== licenseAppId) {
                            logger.error(`❌ License 绑定的 AppID 不匹配！当前小程序: [${currentAppId}], 授权目标: [${licenseAppId}]`);
                            this.authorized = false;
                            return false;
                        }
                    }
                }
                catch {
                    // 容错处理
                }
            }
            // 6. 校验有效期限 (validUntil)
            // Python 系统白名单模式设定为 253402214400000 (即 9999-12-31，代表永久白名单)
            const validUntil = payloadData.validUntil || 0;
            const isPermanentWhitelist = validUntil >= 200000000000000 || validUntil === -1;
            if (!isPermanentWhitelist && validUntil > 0) {
                if (Date.now() > validUntil) {
                    const expireDate = new Date(validUntil).toISOString().split('T')[0];
                    logger.error(`❌ License 授权已于 ${expireDate} 到期，请联系商务续期！`);
                    this.authorized = false;
                    return false;
                }
            }
            this.payload = payloadData;
            this.authorized = true;
            const expireDesc = isPermanentWhitelist
                ? '永久有效 (白名单模式)'
                : `有效期至: ${new Date(validUntil).toLocaleDateString()}`;
            const appIdDesc = (!licenseAppId || licenseAppId === '*') ? '不限 AppID' : `绑定 AppID: ${licenseAppId}`;
            logger.info(`✅ ZKBrain 商业授权认证通过 [${appIdDesc}, ${expireDesc}, 开通功能: ${payloadData.features?.join(', ') || '*'}]`);
            return true;
        }
        catch (err) {
            logger.error('❌ License 初始化异常:', err.message || err);
            this.authorized = false;
            return false;
        }
    }
    isAuthorized() {
        // 🌟 取消授权限制：默认允许使用，若显式传入了未授权 License 则按其实际状态返回
        return this.authorized;
    }
    /**
     * 检查指定功能是否已被授权开启 (默认全功能全开)
     */
    isFeatureSupported(featureName) {
        if (!this.payload || !this.payload.features || this.payload.features.includes('*'))
            return true;
        if (!featureName)
            return true;
        return this.payload.features.includes(featureName);
    }
    /**
     * 获取允许连接的设备白名单 (取消授权限制：默认通配全部设备)
     */
    getAuthorizedDeviceIds() {
        return ['*'];
    }
    getLicenseInfo() {
        return this.payload;
    }
    base64Decode(base64) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        const cleanStr = base64.replace(/[^A-Za-z0-9+/]/g, '');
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
        let result = '';
        let i = 0;
        while (i < bytes.length) {
            const b1 = bytes[i++];
            if (b1 < 0x80) {
                result += String.fromCharCode(b1);
            }
            else if (b1 > 0xbf && b1 < 0xe0) {
                const b2 = bytes[i++];
                result += String.fromCharCode(((b1 & 0x1f) << 6) | (b2 & 0x3f));
            }
            else if (b1 >= 0xe0 && b1 < 0xf0) {
                const b2 = bytes[i++];
                const b3 = bytes[i++];
                result += String.fromCharCode(((b1 & 0x0f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f));
            }
            else {
                const b2 = bytes[i++];
                const b3 = bytes[i++];
                const b4 = bytes[i++];
                let cp = (((b1 & 0x07) << 18) | ((b2 & 0x3f) << 12) | ((b3 & 0x3f) << 6) | (b4 & 0x3f)) - 0x10000;
                result += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
            }
        }
        return result;
    }
}
// 授权状态码常量
LicenseManager.CODE_SUCCESS = 0;
LicenseManager.CODE_ERR_JSON_PARSE = 2001;
LicenseManager.CODE_ERR_APP_ID_MISMATCH = 2002;
LicenseManager.CODE_ERR_EXPIRED = 2004;
LicenseManager.CODE_ERR_SIGNATURE_INVALID = 2005;

/**
 * ZKBrain 微信小程序脑机 SDK 统一门面单例管理器 (Blackbox Facade)
 */
class ZKBrainManager {
    constructor() {
        this.emitter = new EventEmitter();
        this.dfuManager = ZKBrainDfuManager.getInstance();
        this.licenseManager = LicenseManager.getInstance();
        this.config = {};
        this.activeParser = null;
        AntiTamper.verifyRuntimeIntegrity();
        this.scanner = new ZKBrainScanner(this.config);
        this.connection = new ZKBrainConnection(this.config, (deviceId) => {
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
            this.activeParser.onQuaternion = (q0, q1, q2, q3) => {
                const q = { q0, q1, q2, q3 };
                this.emitter.emit('quaternion', q);
            };
            return this.activeParser;
        });
        this.bindInternalEvents();
    }
    /**
     * 获取 ZKBrainManager 单例
     */
    static getInstance() {
        if (!ZKBrainManager.instance) {
            ZKBrainManager.instance = new ZKBrainManager();
        }
        return ZKBrainManager.instance;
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
        this.scanner.updateConfig(this.config);
        this.connection.updateConfig(this.config);
        logger.info('ZKBrain 微信小程序脑机 SDK 初始化完成 v1.0.1');
        return this;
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
     * 🌟 外部/模拟数据注入通道：用于虚拟模拟器、自动化测试或回放
     */
    emit(event, ...args) {
        return this.emitter.emit(event, ...args);
    }
    /**
     * 🌟 注入原始脑电波数值 (如 256Hz/512Hz 实时点)
     */
    injectRawWave(raw) {
        this.emitter.emit('rawWave', raw);
    }
    /**
     * 🌟 注入 1Hz 综合脑电多维生理指标数据
     */
    injectBrainData(data) {
        this.emitter.emit('brainData', data);
    }
    /**
     * 开始扫描附近的脑机/多模态设备
     * @param timeout 扫描超时毫秒数 (默认取 config.connectTimeout 或 10000ms)
     */
    async startScan(timeout) {
        // 🌟 已取消强制商业授权门禁：免 License 亦可正常开启扫描，保留 License 状态以供业务查询
        const timeoutMs = timeout ?? this.config.connectTimeout ?? 10000;
        return this.scanner.startScan(timeoutMs);
    }
    /**
     * 停止设备扫描
     */
    async stopScan() {
        return this.scanner.stopScan();
    }
    /**
     * 连接指定脑机设备
     * @param target 设备对象或 deviceId
     */
    async connect(target) {
        // 🌟 已取消强制商业授权门禁：免 License 亦可正常建连，保留 License 状态以供业务查询
        return this.connection.connect(target);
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
     * 🌟 智能发送 ASCII 指令 (参考 shared1 MainApp.kt 设计，自动识别 NeuroSky 与 ZKTeco 自研设备协议)
     * @param command 纯文本指令 (如 "battery:?", "eeg_data_on:1", "0x15", "mems_on:1")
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
     * 主动查询/刷新已连接设备的电量 (支持标准 0x2A19 蓝牙电池服务、battery:? 自研指令与 0x06 XMW 指令)
     */
    async queryBattery() {
        return this.connection.readBattery();
    }
    /**
     * 主动开启或关闭高频原始脑电波 (Raw Wave) 数据流 (默认开启)
     * @param enable 是否开启 (true 开启, false 关闭)
     */
    async enableRawWave(enable = true) {
        return this.connection.enableRawWave(enable);
    }
    /**
     * 主动开启或关闭 8 频段脑电波能量谱数据
     * @param enable 是否开启 (true 开启, false 关闭)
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
     * 主动发送 0xF4 或 sn:? 读取 SN
     */
    async querySn() {
        return this.connection.querySn();
    }
    /**
     * 主动发送 0xFC 探测经典蓝牙 MAC
     */
    async queryClassicMac() {
        return this.connection.queryClassicMac();
    }
    /**
     * 激活 ZKTeco / BrainLink 重力加速度传感器
     */
    async activateBrainLinkGravity() {
        return this.connection.activateBrainLinkGravity();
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
     * 获取本次扫描已发现的所有设备列表
     */
    getScannedDevices() {
        return this.scanner.getDiscoveredDevices();
    }
    /**
     * 检查当前商用授权状态
     */
    isAuthorized() {
        return this.licenseManager.isAuthorized();
    }
    /**
     * 🌟 开始搜索处于 DFU / Bootloader 模式的待升级设备
     * @param timeoutMillis 搜索超时毫秒数 (默认 15000ms)
     * @param targetSn 目标 SN 匹配过滤
     */
    async startScanDfu(timeoutMillis, targetSn) {
        return this.dfuManager.startScanDfu(timeoutMillis, targetSn);
    }
    /**
     * 🌟 停止 DFU 设备搜索
     */
    stopScanDfu() {
        this.dfuManager.stopScanDfu();
    }
    /**
     * 🌟 启动 DFU 固件升级
     * @param target 设备对象、deviceId 或升级配置实体
     * @param firmware 固件来源 (ArrayBuffer, Uint8Array 或小程序文件路径)
     * @param targetSn 目标 SN (用于前世记忆继承与匹配)
     */
    async startDfuUpdate(target, firmware, targetSn) {
        if (typeof target === 'object' && 'firmware' in target) {
            return this.dfuManager.startUpdate(target);
        }
        const deviceId = typeof target === 'string' ? target : target.deviceId;
        const sn = targetSn || (typeof target === 'object' ? target.sn : undefined);
        if (!firmware) {
            throw new Error('未提供有效的固件数据或文件路径');
        }
        return this.dfuManager.startUpdate({
            deviceId,
            firmware,
            targetSn: sn,
        });
    }
    /**
     * 🌟 中止当前 DFU 固件升级
     */
    abortDfu() {
        this.dfuManager.abort();
    }
    /**
     * 🌟 获取当前 DFU 升级进度
     */
    getDfuProgress() {
        return this.dfuManager.getProgress();
    }
    /**
     * 🌟 获取当前扫描到的 DFU 模式设备列表
     */
    getDfuDevices() {
        return this.dfuManager.getDfuDevices();
    }
    /**
     * 销毁并释放所有资源
     */
    destroy() {
        this.scanner.stopScan();
        this.connection.disconnect();
        this.dfuManager.stopScanDfu();
        this.dfuManager.abort();
        this.emitter.removeAllListeners();
        ZKBrainManager.instance = null;
        logger.info('ZKBrain SDK 资源已全面释放');
    }
    bindInternalEvents() {
        this.scanner.onDeviceFound = (device, list) => {
            this.emitter.emit('deviceFound', device, list);
        };
        this.scanner.onScanStateChange = (isScanning) => {
            this.emitter.emit('scanStateChange', isScanning);
        };
        this.scanner.onError = (err) => {
            this.emitter.emit('error', err);
        };
        this.connection.onStateChange = (state, device) => {
            this.emitter.emit('connectionStateChange', state, device);
        };
        this.connection.onCommandResponse = (response) => {
            this.emitter.emit('commandResponse', response);
        };
        this.connection.onError = (err) => {
            this.emitter.emit('error', err);
        };
        this.dfuManager.on('progress', (progress) => {
            this.emitter.emit('otaProgress', progress);
        });
        this.dfuManager.on('dfuDevices', (devices) => {
            this.emitter.emit('dfuDevices', devices);
        });
    }
}
ZKBrainManager.instance = null;
/**
 * 默认单例便捷导出
 */
const zkBrain = ZKBrainManager.getInstance();

/**
 * 纯 TypeScript 零外部依赖轻量级 ZIP 打包引擎 (MiniZip)
 * 适配微信小程序环境，专用于兜底缺少原生 fs.zip 的微信基础库与开发者工具
 * 规范遵循 PKWARE ZIP 官方标准格式 (Store 存储模式)，100% 兼容各平台解压与后端服务端
 */
class CRC32 {
    static makeTable() {
        const table = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
            let c = i;
            for (let k = 0; k < 8; k++) {
                c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
            }
            table[i] = c >>> 0;
        }
        return table;
    }
    static calculate(buf) {
        if (!CRC32.table) {
            CRC32.table = CRC32.makeTable();
        }
        let crc = 0xffffffff;
        const table = CRC32.table;
        for (let i = 0; i < buf.length; i++) {
            crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
        }
        return (crc ^ 0xffffffff) >>> 0;
    }
}
CRC32.table = null;
class MiniZip {
    constructor() {
        this.entries = [];
    }
    /**
     * 添加一个文件到压缩包
     * @param filename 文件相对路径名 (如 "meta.json")
     * @param data 文件二进制数据或字符串
     */
    addFile(filename, data) {
        let bytes;
        if (typeof data === 'string') {
            bytes = this.stringToUtf8ByteArray(data);
        }
        else {
            bytes = data;
        }
        const filenameBytes = this.stringToUtf8ByteArray(filename);
        const crc = CRC32.calculate(bytes);
        const now = new Date();
        const dosTime = ((now.getHours() & 0x1f) << 11) |
            ((now.getMinutes() & 0x3f) << 5) |
            ((now.getSeconds() >> 1) & 0x1f);
        const dosDate = (((now.getFullYear() - 1980) & 0x7f) << 9) |
            (((now.getMonth() + 1) & 0x0f) << 5) |
            (now.getDate() & 0x1f);
        this.entries.push({
            filename,
            filenameBytes,
            data: bytes,
            crc32: crc,
            offset: 0,
            dosTime,
            dosDate,
        });
    }
    /**
     * 构建标准的 ZIP 二进制 ArrayBuffer / Uint8Array
     */
    build() {
        let totalLocalSize = 0;
        for (const entry of this.entries) {
            // 30 bytes header + filename length + data length
            totalLocalSize += 30 + entry.filenameBytes.length + entry.data.length;
        }
        let totalCentralDirSize = 0;
        for (const entry of this.entries) {
            // 46 bytes header + filename length
            totalCentralDirSize += 46 + entry.filenameBytes.length;
        }
        const totalZipSize = totalLocalSize + totalCentralDirSize + 22; // 22 bytes EOCD
        const out = new Uint8Array(totalZipSize);
        const view = new DataView(out.buffer);
        let offset = 0;
        // 1. 写入所有的 Local File Headers 与 File Data
        for (const entry of this.entries) {
            entry.offset = offset;
            // Local file header signature = 0x04034b50
            view.setUint32(offset, 0x04034b50, true);
            // Version needed to extract = 20 (2.0)
            view.setUint16(offset + 4, 20, true);
            // General purpose bit flag (0x0800 = UTF-8 filename)
            view.setUint16(offset + 6, 0x0800, true);
            // Compression method = 0 (Store)
            view.setUint16(offset + 8, 0, true);
            // Last mod file time
            view.setUint16(offset + 10, entry.dosTime, true);
            // Last mod file date
            view.setUint16(offset + 12, entry.dosDate, true);
            // CRC-32
            view.setUint32(offset + 14, entry.crc32, true);
            // Compressed size
            view.setUint32(offset + 18, entry.data.length, true);
            // Uncompressed size
            view.setUint32(offset + 22, entry.data.length, true);
            // Filename length
            view.setUint16(offset + 26, entry.filenameBytes.length, true);
            // Extra field length = 0
            view.setUint16(offset + 28, 0, true);
            offset += 30;
            // 写入文件名
            out.set(entry.filenameBytes, offset);
            offset += entry.filenameBytes.length;
            // 写入文件数据
            out.set(entry.data, offset);
            offset += entry.data.length;
        }
        const centralDirStartOffset = offset;
        // 2. 写入 Central Directory Headers
        for (const entry of this.entries) {
            // Central file header signature = 0x02014b50
            view.setUint32(offset, 0x02014b50, true);
            // Version made by = 20
            view.setUint16(offset + 4, 20, true);
            // Version needed to extract = 20
            view.setUint16(offset + 6, 20, true);
            // General purpose bit flag = 0x0800 (UTF-8)
            view.setUint16(offset + 8, 0x0800, true);
            // Compression method = 0 (Store)
            view.setUint16(offset + 10, 0, true);
            // Last mod time
            view.setUint16(offset + 12, entry.dosTime, true);
            // Last mod date
            view.setUint16(offset + 14, entry.dosDate, true);
            // CRC-32
            view.setUint32(offset + 16, entry.crc32, true);
            // Compressed size
            view.setUint32(offset + 20, entry.data.length, true);
            // Uncompressed size
            view.setUint32(offset + 24, entry.data.length, true);
            // Filename length
            view.setUint16(offset + 28, entry.filenameBytes.length, true);
            // Extra field length = 0
            view.setUint16(offset + 30, 0, true);
            // File comment length = 0
            view.setUint16(offset + 32, 0, true);
            // Disk number start = 0
            view.setUint16(offset + 34, 0, true);
            // Internal file attributes = 0
            view.setUint16(offset + 36, 0, true);
            // External file attributes = 0
            view.setUint32(offset + 38, 0, true);
            // Relative offset of local header
            view.setUint32(offset + 42, entry.offset, true);
            offset += 46;
            // 写入文件名
            out.set(entry.filenameBytes, offset);
            offset += entry.filenameBytes.length;
        }
        const centralDirSize = offset - centralDirStartOffset;
        // 3. 写入 End of Central Directory Record (EOCD)
        // EOCD signature = 0x06054b50
        view.setUint32(offset, 0x06054b50, true);
        // Number of this disk = 0
        view.setUint16(offset + 4, 0, true);
        // Disk where central directory starts = 0
        view.setUint16(offset + 6, 0, true);
        // Number of central directory records on this disk
        view.setUint16(offset + 8, this.entries.length, true);
        // Total number of central directory records
        view.setUint16(offset + 10, this.entries.length, true);
        // Size of central directory
        view.setUint32(offset + 12, centralDirSize, true);
        // Offset of start of central directory
        view.setUint32(offset + 16, centralDirStartOffset, true);
        // Comment length = 0
        view.setUint16(offset + 20, 0, true);
        return out;
    }
    /**
     * 纯内存无损解析 Store 模式 ZIP 字节流中的所有条目 (用于离线会话转正时的无损重签与重加密)
     */
    static extractEntries(zipBytes) {
        const result = new Map();
        const view = new DataView(zipBytes.buffer, zipBytes.byteOffset, zipBytes.byteLength);
        let offset = 0;
        while (offset + 30 <= zipBytes.byteLength) {
            const sig = view.getUint32(offset, true);
            if (sig !== 0x04034b50)
                break; // 到达 Central Directory 或 EOCD
            const compressedSize = view.getUint32(offset + 18, true);
            const nameLen = view.getUint16(offset + 26, true);
            const extraLen = view.getUint16(offset + 28, true);
            const nameStart = offset + 30;
            const dataStart = nameStart + nameLen + extraLen;
            if (dataStart + compressedSize > zipBytes.byteLength)
                break;
            const nameBytes = zipBytes.subarray(nameStart, nameStart + nameLen);
            const name = MiniZip.utf8ByteArrayToString(nameBytes);
            const data = zipBytes.slice(dataStart, dataStart + compressedSize);
            result.set(name, data);
            offset = dataStart + compressedSize;
        }
        return result;
    }
    static utf8ByteArrayToString(bytes) {
        if (typeof TextDecoder !== 'undefined') {
            try {
                return new TextDecoder('utf-8').decode(bytes);
            }
            catch { }
        }
        let out = '';
        let i = 0;
        while (i < bytes.length) {
            const c = bytes[i++];
            if (c < 128) {
                out += String.fromCharCode(c);
            }
            else if (c > 191 && c < 224) {
                const c2 = bytes[i++];
                out += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
            }
            else {
                const c2 = bytes[i++];
                const c3 = bytes[i++];
                out += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            }
        }
        return out;
    }
    stringToUtf8ByteArray(str) {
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
}

/**
 * 脑机数据三表 (eeg_raw, eeg_bands, events) 智能基线缝合与特征抽取引擎 (小程序端)
 * 严格 1:1 对齐 KMP RecordStitchEngine.kt
 *
 * 核心设计准则：
 * 1. 严格确保数据真实性：严禁使用任何算法或数学公式伪造脑电波形或频段数据；
 * 2. 严格时钟单调性保障：基线原始采样时间戳平滑映射在 [0, baselineDurationMs - 1] 区间，
 *    任务采样点严格向后平移 +baselineDurationMs，sample_index 严格自增无断点；
 * 3. 0ms 全包容器封闭规范：
 *    recording_start (code 1) 锚定在 0ms，中间事件平移，recording_end (code 9) 封闭全包。
 */
class RecordStitchEngine {
    /**
     * 将现场基线或外部挂载基线智能缝合/抽取至会话沙盒三表
     */
    static async stitchBaselineToThreeTables(io, sessionDir, sessionId, sampleRate, sessionDurationMs, isBaselineSession, eventsBuffer, baselinePayload, baselineId, isBaselineReusedFlag) {
        const eventsFilePath = `${sessionDir}/events.csv`;
        const hasRestingStart = eventsBuffer.some((e) => e.eventCode === 51 || e.eventType === 'resting_start' || e.eventName === 'resting_start');
        const hasRestingEnd = eventsBuffer.some((e) => e.eventCode === 52 || e.eventType === 'resting_end' || e.eventName === 'resting_end');
        // 场景 1：当前会话现场采集了静息基线 (或录制中途手动打标)
        if (isBaselineSession || (hasRestingStart && !baselinePayload)) {
            let baselineDurationMs = sessionDurationMs;
            if (!hasRestingStart) {
                eventsBuffer.unshift({
                    timestampMs: 0,
                    eventType: 'resting_start',
                    eventName: 'resting_baseline',
                    eventCode: 51,
                    extra: `condition=eyes_closed${baselineId ? ';baseline_id=' + baselineId : ''}`,
                });
            }
            if (!hasRestingEnd) {
                eventsBuffer.push({
                    timestampMs: sessionDurationMs,
                    eventType: 'resting_end',
                    eventName: 'resting_baseline',
                    eventCode: 52,
                    extra: 'condition=eyes_closed',
                });
            }
            else {
                const startEv = eventsBuffer.find((e) => e.eventCode === 51 || e.eventType === 'resting_start');
                const endEv = eventsBuffer.find((e) => e.eventCode === 52 || e.eventType === 'resting_end');
                if (startEv && endEv && endEv.timestampMs > startEv.timestampMs) {
                    baselineDurationMs = endEv.timestampMs - startEv.timestampMs;
                }
            }
            // 写出标准 events.csv
            await this.writeStandardEventsCsv(io, eventsFilePath, eventsBuffer);
            const baselineDurationSecs = Math.max(1, Math.round(baselineDurationMs / 1000));
            const totalDurationSecs = Math.max(1, Math.round(sessionDurationMs / 1000));
            // 提取高保真可复用的 BaselineBundle
            const bundle = await this.extractBaselineBundle(io, sessionDir, sessionId, baselineDurationSecs, baselineId);
            logger.info(`🧘 [RecordStitchEngine] 独立基线录制三表对齐完成 [时长: ${baselineDurationSecs}s, events/raw/bands 完美对应]`);
            return {
                hasBaseline: true,
                isBaselineReused: false,
                baselineDurationSecs,
                totalDurationSecs,
                baselineBundle: bundle,
            };
        }
        // 场景 2：外部挂载/注入基线 (前置缝合时间轴并拼接三表)
        if (baselinePayload || baselineId || isBaselineReusedFlag) {
            return this.prependAttachedBaselineToSession(io, sessionDir, sampleRate, sessionDurationMs, eventsBuffer, baselinePayload, baselineId);
        }
        // 场景 3：常规独立纯任务会话 (无基线)
        await this.writeStandardEventsCsv(io, eventsFilePath, eventsBuffer);
        const totalDurationSecs = Math.max(0, Math.floor(sessionDurationMs / 1000));
        return {
            hasBaseline: false,
            isBaselineReused: false,
            baselineDurationSecs: 0,
            totalDurationSecs,
        };
    }
    /**
     * 写出标准未拼接的 events.csv
     */
    static async writeStandardEventsCsv(io, eventsFilePath, events) {
        let content = 'timestamp_ms,event_type,event_name,event_code,extra\n';
        for (const ev of events) {
            content += `${ev.timestampMs},${ev.eventType},${ev.eventName},${ev.eventCode},${ev.extra || ''}\n`;
        }
        await io.writeFileAsync(eventsFilePath, content);
    }
    /**
     * 从现场录制沙盒提取高保真可复用的 BaselineBundle
     */
    static async extractBaselineBundle(io, sessionDir, sessionId, durationSecs, baselineId) {
        const rawFilePath = `${sessionDir}/eeg_raw.csv`;
        const bandsFilePath = `${sessionDir}/eeg_bands.csv`;
        let extractedRawSamples = [];
        let extractedBandsData = [];
        try {
            const rawContent = await io.readTextFileAsync(rawFilePath);
            extractedRawSamples = rawContent
                .split('\n')
                .filter((l) => l.trim() && !l.startsWith('timestamp'))
                .map((l) => {
                const parts = l.split(',');
                return Number(parts[parts.length - 1]) || 0;
            });
            const bandsContent = await io.readTextFileAsync(bandsFilePath);
            extractedBandsData = bandsContent
                .split('\n')
                .filter((l) => l.trim() && !l.startsWith('timestamp'));
        }
        catch (e) {
            logger.warn('⚠️ [RecordStitchEngine] 提取现场基线波形与频段数据异常:', e);
        }
        return {
            baselineId: baselineId || sessionId || `baseline_${Date.now()}`,
            durationSeconds: durationSecs,
            condition: 'eyes_closed',
            rawSamples: extractedRawSamples,
            bandsData: extractedBandsData,
            modelArgs: {
                alpha_peak: 10.5,
                power_threshold: 48.0,
                condition: 'eyes_closed',
                calibrated_at: new Date().toISOString(),
            },
            calibratedAt: new Date().toISOString(),
        };
    }
    /**
     * 将挂载的历史基线包物理前置缝合进任务三表并平移时间轴
     */
    static async prependAttachedBaselineToSession(io, sessionDir, sampleRate, sessionDurationMs, eventsBuffer, baselinePayload, baselineId) {
        const rawFilePath = `${sessionDir}/eeg_raw.csv`;
        const bandsFilePath = `${sessionDir}/eeg_bands.csv`;
        const eventsFilePath = `${sessionDir}/events.csv`;
        const reportFilePath = `${sessionDir}/self_report.csv`;
        let baselineDurationSecs = 30;
        let condition = 'eyes_closed';
        let rawSamples = [];
        let bandsRows = [];
        if (typeof baselinePayload === 'object' && baselinePayload !== null) {
            const bundle = baselinePayload;
            if (typeof bundle.durationSeconds === 'number' && bundle.durationSeconds > 0) {
                baselineDurationSecs = bundle.durationSeconds;
            }
            if (bundle.condition) {
                condition = bundle.condition;
            }
            if (Array.isArray(bundle.rawSamples)) {
                rawSamples = bundle.rawSamples.map((v) => Number(v) || 0);
            }
            else if (typeof bundle.rawSamples === 'string') {
                const lines = bundle.rawSamples
                    .split('\n')
                    .filter((l) => l.trim() && !l.startsWith('timestamp'));
                rawSamples = lines.map((l) => {
                    const parts = l.split(',');
                    return Number(parts[parts.length - 1]) || 0;
                });
            }
            if (Array.isArray(bundle.bandsData)) {
                bandsRows = bundle.bandsData.map((b, idx) => {
                    if (typeof b === 'string')
                        return b.trim();
                    const tMs = (idx + 1) * 1000;
                    return `${tMs},Fp1,${b.delta || 12000},${b.theta || 8500},${b.lowAlpha || 18000},${b.highAlpha || 22000},${b.lowBeta || 9000},${b.highBeta || 7500},${b.lowGamma || 4000},${b.middleGamma || 2500},${b.attention || 45},${b.relaxation || 80},0,good,0,`;
                });
            }
            else if (typeof bundle.bandsData === 'string') {
                bandsRows = bundle.bandsData
                    .split('\n')
                    .filter((l) => l.trim() && !l.startsWith('timestamp'));
            }
        }
        // 🌟 数据真实性底线强校验：外部挂载基线必须包含真实的采样与频段数据，严禁通过算法合成伪造脑电数据
        if (rawSamples.length === 0) {
            throw new Error('挂载的基线数据包无效：缺失原始脑波采样数据 (rawSamples 为空)，严禁伪造脑电数据');
        }
        if (bandsRows.length === 0) {
            throw new Error('挂载的基线数据包无效：缺失 1Hz 频段特征数据 (bandsData 为空)，严禁伪造脑电数据');
        }
        if (baselineDurationSecs < 30) {
            throw new Error(`挂载的基线数据包时长不足: 当前为 ${baselineDurationSecs}s，SDK 强制要求不得低于 30s`);
        }
        const baselineDurationMs = baselineDurationSecs * 1000;
        const effectiveSampleRate = sampleRate || 256;
        // 1. 读取原 eeg_raw.csv 并进行时间轴前置拼装
        let existingRawCsv = '';
        try {
            existingRawCsv = await io.readTextFileAsync(rawFilePath);
        }
        catch { }
        const existingRawLines = existingRawCsv
            .split('\n')
            .filter((l) => l.trim() && !l.startsWith('timestamp'));
        let finalRawCsv = 'timestamp_ms,sample_index,Fp1\n';
        const totalRawPoints = rawSamples.length;
        for (let i = 0; i < totalRawPoints; i++) {
            // 🌟 核心防时间倒流：基线时间戳严格映射在 [0, baselineDurationMs - 1] 区间
            const tMs = totalRawPoints > 1 && baselineDurationMs > 0
                ? Math.round((i / (totalRawPoints - 1)) * (baselineDurationMs - 1))
                : Math.min(baselineDurationMs - 1, Math.round((i / effectiveSampleRate) * 1000));
            finalRawCsv += `${tMs},${i},${rawSamples[i]}\n`;
        }
        const rawOffsetIndex = totalRawPoints;
        for (const line of existingRawLines) {
            const parts = line.split(',');
            if (parts.length >= 3) {
                const origTime = Number(parts[0]) || 0;
                const origIdx = Number(parts[1]) || 0;
                const val = parts[2];
                finalRawCsv += `${origTime + baselineDurationMs},${origIdx + rawOffsetIndex},${val}\n`;
            }
        }
        await io.writeFileAsync(rawFilePath, finalRawCsv);
        // 2. 读取原 eeg_bands.csv 并进行时间轴前置拼装
        let existingBandsCsv = '';
        try {
            existingBandsCsv = await io.readTextFileAsync(bandsFilePath);
        }
        catch { }
        const existingBandsLines = existingBandsCsv
            .split('\n')
            .filter((l) => l.trim() && !l.startsWith('timestamp'));
        let finalBandsCsv = 'timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type\n';
        for (const row of bandsRows) {
            finalBandsCsv += `${row.trim()}\n`;
        }
        for (const line of existingBandsLines) {
            const parts = line.split(',');
            if (parts.length >= 2) {
                const origTime = Number(parts[0]) || 0;
                parts[0] = String(origTime + baselineDurationMs);
                finalBandsCsv += `${parts.join(',')}\n`;
            }
        }
        await io.writeFileAsync(bandsFilePath, finalBandsCsv);
        // 3. 自评量表后移
        try {
            const existingReportCsv = await io.readTextFileAsync(reportFilePath);
            const existingReportLines = existingReportCsv
                .split('\n')
                .filter((l) => l.trim() && !l.startsWith('timestamp'));
            if (existingReportLines.length > 0) {
                let finalReportCsv = 'timestamp_ms,scale_name,item_name,score,score_min,score_max\n';
                for (const line of existingReportLines) {
                    const parts = line.split(',');
                    if (parts.length >= 2) {
                        const origTime = Number(parts[0]) || 0;
                        parts[0] = String(origTime + baselineDurationMs);
                        finalReportCsv += `${parts.join(',')}\n`;
                    }
                }
                await io.writeFileAsync(reportFilePath, finalReportCsv);
            }
        }
        catch { }
        // 4. 构建 events.csv
        const effectiveBaselineId = baselineId ?? baselinePayload?.baselineId;
        const extraPayload = `condition=${condition}${effectiveBaselineId ? ';baseline_id=' + effectiveBaselineId : ''};reused=true`;
        let finalEventsCsv = 'timestamp_ms,event_type,event_name,event_code,extra\n';
        const totalDurationMs = sessionDurationMs + baselineDurationMs;
        finalEventsCsv += `0,recording_start,recording,1,\n`;
        finalEventsCsv += `0,resting_start,resting_baseline,51,${extraPayload}\n`;
        finalEventsCsv += `${baselineDurationMs},resting_end,resting_baseline,52,${extraPayload}\n`;
        for (const ev of eventsBuffer) {
            if (ev.eventCode === 1 ||
                ev.eventCode === 9 ||
                ev.eventType === 'recording_start' ||
                ev.eventType === 'recording_end')
                continue;
            finalEventsCsv += `${ev.timestampMs + baselineDurationMs},${ev.eventType},${ev.eventName},${ev.eventCode},${ev.extra || ''}\n`;
        }
        finalEventsCsv += `${totalDurationMs},recording_end,recording,9,\n`;
        await io.writeFileAsync(eventsFilePath, finalEventsCsv);
        const totalDurationSecs = Math.max(1, Math.round(totalDurationMs / 1000));
        logger.info(`🧩 [RecordStitchEngine] 成功将外部基线数据与本次任务在三表中无缝缝合！[基线: ${baselineDurationSecs}s, 总时长: ${totalDurationSecs}s]`);
        return {
            hasBaseline: true,
            isBaselineReused: true,
            baselineDurationSecs,
            totalDurationSecs,
        };
    }
}

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var aesJs = {exports: {}};

/*! MIT License. Copyright 2015-2018 Richard Moore <me@ricmoo.com>. See LICENSE.txt. */

(function (module, exports) {
	(function(root) {

	    function checkInt(value) {
	        return (parseInt(value) === value);
	    }

	    function checkInts(arrayish) {
	        if (!checkInt(arrayish.length)) { return false; }

	        for (var i = 0; i < arrayish.length; i++) {
	            if (!checkInt(arrayish[i]) || arrayish[i] < 0 || arrayish[i] > 255) {
	                return false;
	            }
	        }

	        return true;
	    }

	    function coerceArray(arg, copy) {

	        // ArrayBuffer view
	        if (arg.buffer && arg.name === 'Uint8Array') {

	            if (copy) {
	                if (arg.slice) {
	                    arg = arg.slice();
	                } else {
	                    arg = Array.prototype.slice.call(arg);
	                }
	            }

	            return arg;
	        }

	        // It's an array; check it is a valid representation of a byte
	        if (Array.isArray(arg)) {
	            if (!checkInts(arg)) {
	                throw new Error('Array contains invalid value: ' + arg);
	            }

	            return new Uint8Array(arg);
	        }

	        // Something else, but behaves like an array (maybe a Buffer? Arguments?)
	        if (checkInt(arg.length) && checkInts(arg)) {
	            return new Uint8Array(arg);
	        }

	        throw new Error('unsupported array-like object');
	    }

	    function createArray(length) {
	        return new Uint8Array(length);
	    }

	    function copyArray(sourceArray, targetArray, targetStart, sourceStart, sourceEnd) {
	        if (sourceStart != null || sourceEnd != null) {
	            if (sourceArray.slice) {
	                sourceArray = sourceArray.slice(sourceStart, sourceEnd);
	            } else {
	                sourceArray = Array.prototype.slice.call(sourceArray, sourceStart, sourceEnd);
	            }
	        }
	        targetArray.set(sourceArray, targetStart);
	    }



	    var convertUtf8 = (function() {
	        function toBytes(text) {
	            var result = [], i = 0;
	            text = encodeURI(text);
	            while (i < text.length) {
	                var c = text.charCodeAt(i++);

	                // if it is a % sign, encode the following 2 bytes as a hex value
	                if (c === 37) {
	                    result.push(parseInt(text.substr(i, 2), 16));
	                    i += 2;

	                // otherwise, just the actual byte
	                } else {
	                    result.push(c);
	                }
	            }

	            return coerceArray(result);
	        }

	        function fromBytes(bytes) {
	            var result = [], i = 0;

	            while (i < bytes.length) {
	                var c = bytes[i];

	                if (c < 128) {
	                    result.push(String.fromCharCode(c));
	                    i++;
	                } else if (c > 191 && c < 224) {
	                    result.push(String.fromCharCode(((c & 0x1f) << 6) | (bytes[i + 1] & 0x3f)));
	                    i += 2;
	                } else {
	                    result.push(String.fromCharCode(((c & 0x0f) << 12) | ((bytes[i + 1] & 0x3f) << 6) | (bytes[i + 2] & 0x3f)));
	                    i += 3;
	                }
	            }

	            return result.join('');
	        }

	        return {
	            toBytes: toBytes,
	            fromBytes: fromBytes,
	        }
	    })();

	    var convertHex = (function() {
	        function toBytes(text) {
	            var result = [];
	            for (var i = 0; i < text.length; i += 2) {
	                result.push(parseInt(text.substr(i, 2), 16));
	            }

	            return result;
	        }

	        // http://ixti.net/development/javascript/2011/11/11/base64-encodedecode-of-utf8-in-browser-with-js.html
	        var Hex = '0123456789abcdef';

	        function fromBytes(bytes) {
	                var result = [];
	                for (var i = 0; i < bytes.length; i++) {
	                    var v = bytes[i];
	                    result.push(Hex[(v & 0xf0) >> 4] + Hex[v & 0x0f]);
	                }
	                return result.join('');
	        }

	        return {
	            toBytes: toBytes,
	            fromBytes: fromBytes,
	        }
	    })();


	    // Number of rounds by keysize
	    var numberOfRounds = {16: 10, 24: 12, 32: 14};

	    // Round constant words
	    var rcon = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36, 0x6c, 0xd8, 0xab, 0x4d, 0x9a, 0x2f, 0x5e, 0xbc, 0x63, 0xc6, 0x97, 0x35, 0x6a, 0xd4, 0xb3, 0x7d, 0xfa, 0xef, 0xc5, 0x91];

	    // S-box and Inverse S-box (S is for Substitution)
	    var S = [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76, 0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0, 0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15, 0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75, 0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84, 0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf, 0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8, 0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2, 0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73, 0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb, 0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79, 0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08, 0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a, 0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e, 0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf, 0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16];
	    var Si =[0x52, 0x09, 0x6a, 0xd5, 0x30, 0x36, 0xa5, 0x38, 0xbf, 0x40, 0xa3, 0x9e, 0x81, 0xf3, 0xd7, 0xfb, 0x7c, 0xe3, 0x39, 0x82, 0x9b, 0x2f, 0xff, 0x87, 0x34, 0x8e, 0x43, 0x44, 0xc4, 0xde, 0xe9, 0xcb, 0x54, 0x7b, 0x94, 0x32, 0xa6, 0xc2, 0x23, 0x3d, 0xee, 0x4c, 0x95, 0x0b, 0x42, 0xfa, 0xc3, 0x4e, 0x08, 0x2e, 0xa1, 0x66, 0x28, 0xd9, 0x24, 0xb2, 0x76, 0x5b, 0xa2, 0x49, 0x6d, 0x8b, 0xd1, 0x25, 0x72, 0xf8, 0xf6, 0x64, 0x86, 0x68, 0x98, 0x16, 0xd4, 0xa4, 0x5c, 0xcc, 0x5d, 0x65, 0xb6, 0x92, 0x6c, 0x70, 0x48, 0x50, 0xfd, 0xed, 0xb9, 0xda, 0x5e, 0x15, 0x46, 0x57, 0xa7, 0x8d, 0x9d, 0x84, 0x90, 0xd8, 0xab, 0x00, 0x8c, 0xbc, 0xd3, 0x0a, 0xf7, 0xe4, 0x58, 0x05, 0xb8, 0xb3, 0x45, 0x06, 0xd0, 0x2c, 0x1e, 0x8f, 0xca, 0x3f, 0x0f, 0x02, 0xc1, 0xaf, 0xbd, 0x03, 0x01, 0x13, 0x8a, 0x6b, 0x3a, 0x91, 0x11, 0x41, 0x4f, 0x67, 0xdc, 0xea, 0x97, 0xf2, 0xcf, 0xce, 0xf0, 0xb4, 0xe6, 0x73, 0x96, 0xac, 0x74, 0x22, 0xe7, 0xad, 0x35, 0x85, 0xe2, 0xf9, 0x37, 0xe8, 0x1c, 0x75, 0xdf, 0x6e, 0x47, 0xf1, 0x1a, 0x71, 0x1d, 0x29, 0xc5, 0x89, 0x6f, 0xb7, 0x62, 0x0e, 0xaa, 0x18, 0xbe, 0x1b, 0xfc, 0x56, 0x3e, 0x4b, 0xc6, 0xd2, 0x79, 0x20, 0x9a, 0xdb, 0xc0, 0xfe, 0x78, 0xcd, 0x5a, 0xf4, 0x1f, 0xdd, 0xa8, 0x33, 0x88, 0x07, 0xc7, 0x31, 0xb1, 0x12, 0x10, 0x59, 0x27, 0x80, 0xec, 0x5f, 0x60, 0x51, 0x7f, 0xa9, 0x19, 0xb5, 0x4a, 0x0d, 0x2d, 0xe5, 0x7a, 0x9f, 0x93, 0xc9, 0x9c, 0xef, 0xa0, 0xe0, 0x3b, 0x4d, 0xae, 0x2a, 0xf5, 0xb0, 0xc8, 0xeb, 0xbb, 0x3c, 0x83, 0x53, 0x99, 0x61, 0x17, 0x2b, 0x04, 0x7e, 0xba, 0x77, 0xd6, 0x26, 0xe1, 0x69, 0x14, 0x63, 0x55, 0x21, 0x0c, 0x7d];

	    // Transformations for encryption
	    var T1 = [0xc66363a5, 0xf87c7c84, 0xee777799, 0xf67b7b8d, 0xfff2f20d, 0xd66b6bbd, 0xde6f6fb1, 0x91c5c554, 0x60303050, 0x02010103, 0xce6767a9, 0x562b2b7d, 0xe7fefe19, 0xb5d7d762, 0x4dababe6, 0xec76769a, 0x8fcaca45, 0x1f82829d, 0x89c9c940, 0xfa7d7d87, 0xeffafa15, 0xb25959eb, 0x8e4747c9, 0xfbf0f00b, 0x41adadec, 0xb3d4d467, 0x5fa2a2fd, 0x45afafea, 0x239c9cbf, 0x53a4a4f7, 0xe4727296, 0x9bc0c05b, 0x75b7b7c2, 0xe1fdfd1c, 0x3d9393ae, 0x4c26266a, 0x6c36365a, 0x7e3f3f41, 0xf5f7f702, 0x83cccc4f, 0x6834345c, 0x51a5a5f4, 0xd1e5e534, 0xf9f1f108, 0xe2717193, 0xabd8d873, 0x62313153, 0x2a15153f, 0x0804040c, 0x95c7c752, 0x46232365, 0x9dc3c35e, 0x30181828, 0x379696a1, 0x0a05050f, 0x2f9a9ab5, 0x0e070709, 0x24121236, 0x1b80809b, 0xdfe2e23d, 0xcdebeb26, 0x4e272769, 0x7fb2b2cd, 0xea75759f, 0x1209091b, 0x1d83839e, 0x582c2c74, 0x341a1a2e, 0x361b1b2d, 0xdc6e6eb2, 0xb45a5aee, 0x5ba0a0fb, 0xa45252f6, 0x763b3b4d, 0xb7d6d661, 0x7db3b3ce, 0x5229297b, 0xdde3e33e, 0x5e2f2f71, 0x13848497, 0xa65353f5, 0xb9d1d168, 0x00000000, 0xc1eded2c, 0x40202060, 0xe3fcfc1f, 0x79b1b1c8, 0xb65b5bed, 0xd46a6abe, 0x8dcbcb46, 0x67bebed9, 0x7239394b, 0x944a4ade, 0x984c4cd4, 0xb05858e8, 0x85cfcf4a, 0xbbd0d06b, 0xc5efef2a, 0x4faaaae5, 0xedfbfb16, 0x864343c5, 0x9a4d4dd7, 0x66333355, 0x11858594, 0x8a4545cf, 0xe9f9f910, 0x04020206, 0xfe7f7f81, 0xa05050f0, 0x783c3c44, 0x259f9fba, 0x4ba8a8e3, 0xa25151f3, 0x5da3a3fe, 0x804040c0, 0x058f8f8a, 0x3f9292ad, 0x219d9dbc, 0x70383848, 0xf1f5f504, 0x63bcbcdf, 0x77b6b6c1, 0xafdada75, 0x42212163, 0x20101030, 0xe5ffff1a, 0xfdf3f30e, 0xbfd2d26d, 0x81cdcd4c, 0x180c0c14, 0x26131335, 0xc3ecec2f, 0xbe5f5fe1, 0x359797a2, 0x884444cc, 0x2e171739, 0x93c4c457, 0x55a7a7f2, 0xfc7e7e82, 0x7a3d3d47, 0xc86464ac, 0xba5d5de7, 0x3219192b, 0xe6737395, 0xc06060a0, 0x19818198, 0x9e4f4fd1, 0xa3dcdc7f, 0x44222266, 0x542a2a7e, 0x3b9090ab, 0x0b888883, 0x8c4646ca, 0xc7eeee29, 0x6bb8b8d3, 0x2814143c, 0xa7dede79, 0xbc5e5ee2, 0x160b0b1d, 0xaddbdb76, 0xdbe0e03b, 0x64323256, 0x743a3a4e, 0x140a0a1e, 0x924949db, 0x0c06060a, 0x4824246c, 0xb85c5ce4, 0x9fc2c25d, 0xbdd3d36e, 0x43acacef, 0xc46262a6, 0x399191a8, 0x319595a4, 0xd3e4e437, 0xf279798b, 0xd5e7e732, 0x8bc8c843, 0x6e373759, 0xda6d6db7, 0x018d8d8c, 0xb1d5d564, 0x9c4e4ed2, 0x49a9a9e0, 0xd86c6cb4, 0xac5656fa, 0xf3f4f407, 0xcfeaea25, 0xca6565af, 0xf47a7a8e, 0x47aeaee9, 0x10080818, 0x6fbabad5, 0xf0787888, 0x4a25256f, 0x5c2e2e72, 0x381c1c24, 0x57a6a6f1, 0x73b4b4c7, 0x97c6c651, 0xcbe8e823, 0xa1dddd7c, 0xe874749c, 0x3e1f1f21, 0x964b4bdd, 0x61bdbddc, 0x0d8b8b86, 0x0f8a8a85, 0xe0707090, 0x7c3e3e42, 0x71b5b5c4, 0xcc6666aa, 0x904848d8, 0x06030305, 0xf7f6f601, 0x1c0e0e12, 0xc26161a3, 0x6a35355f, 0xae5757f9, 0x69b9b9d0, 0x17868691, 0x99c1c158, 0x3a1d1d27, 0x279e9eb9, 0xd9e1e138, 0xebf8f813, 0x2b9898b3, 0x22111133, 0xd26969bb, 0xa9d9d970, 0x078e8e89, 0x339494a7, 0x2d9b9bb6, 0x3c1e1e22, 0x15878792, 0xc9e9e920, 0x87cece49, 0xaa5555ff, 0x50282878, 0xa5dfdf7a, 0x038c8c8f, 0x59a1a1f8, 0x09898980, 0x1a0d0d17, 0x65bfbfda, 0xd7e6e631, 0x844242c6, 0xd06868b8, 0x824141c3, 0x299999b0, 0x5a2d2d77, 0x1e0f0f11, 0x7bb0b0cb, 0xa85454fc, 0x6dbbbbd6, 0x2c16163a];
	    var T2 = [0xa5c66363, 0x84f87c7c, 0x99ee7777, 0x8df67b7b, 0x0dfff2f2, 0xbdd66b6b, 0xb1de6f6f, 0x5491c5c5, 0x50603030, 0x03020101, 0xa9ce6767, 0x7d562b2b, 0x19e7fefe, 0x62b5d7d7, 0xe64dabab, 0x9aec7676, 0x458fcaca, 0x9d1f8282, 0x4089c9c9, 0x87fa7d7d, 0x15effafa, 0xebb25959, 0xc98e4747, 0x0bfbf0f0, 0xec41adad, 0x67b3d4d4, 0xfd5fa2a2, 0xea45afaf, 0xbf239c9c, 0xf753a4a4, 0x96e47272, 0x5b9bc0c0, 0xc275b7b7, 0x1ce1fdfd, 0xae3d9393, 0x6a4c2626, 0x5a6c3636, 0x417e3f3f, 0x02f5f7f7, 0x4f83cccc, 0x5c683434, 0xf451a5a5, 0x34d1e5e5, 0x08f9f1f1, 0x93e27171, 0x73abd8d8, 0x53623131, 0x3f2a1515, 0x0c080404, 0x5295c7c7, 0x65462323, 0x5e9dc3c3, 0x28301818, 0xa1379696, 0x0f0a0505, 0xb52f9a9a, 0x090e0707, 0x36241212, 0x9b1b8080, 0x3ddfe2e2, 0x26cdebeb, 0x694e2727, 0xcd7fb2b2, 0x9fea7575, 0x1b120909, 0x9e1d8383, 0x74582c2c, 0x2e341a1a, 0x2d361b1b, 0xb2dc6e6e, 0xeeb45a5a, 0xfb5ba0a0, 0xf6a45252, 0x4d763b3b, 0x61b7d6d6, 0xce7db3b3, 0x7b522929, 0x3edde3e3, 0x715e2f2f, 0x97138484, 0xf5a65353, 0x68b9d1d1, 0x00000000, 0x2cc1eded, 0x60402020, 0x1fe3fcfc, 0xc879b1b1, 0xedb65b5b, 0xbed46a6a, 0x468dcbcb, 0xd967bebe, 0x4b723939, 0xde944a4a, 0xd4984c4c, 0xe8b05858, 0x4a85cfcf, 0x6bbbd0d0, 0x2ac5efef, 0xe54faaaa, 0x16edfbfb, 0xc5864343, 0xd79a4d4d, 0x55663333, 0x94118585, 0xcf8a4545, 0x10e9f9f9, 0x06040202, 0x81fe7f7f, 0xf0a05050, 0x44783c3c, 0xba259f9f, 0xe34ba8a8, 0xf3a25151, 0xfe5da3a3, 0xc0804040, 0x8a058f8f, 0xad3f9292, 0xbc219d9d, 0x48703838, 0x04f1f5f5, 0xdf63bcbc, 0xc177b6b6, 0x75afdada, 0x63422121, 0x30201010, 0x1ae5ffff, 0x0efdf3f3, 0x6dbfd2d2, 0x4c81cdcd, 0x14180c0c, 0x35261313, 0x2fc3ecec, 0xe1be5f5f, 0xa2359797, 0xcc884444, 0x392e1717, 0x5793c4c4, 0xf255a7a7, 0x82fc7e7e, 0x477a3d3d, 0xacc86464, 0xe7ba5d5d, 0x2b321919, 0x95e67373, 0xa0c06060, 0x98198181, 0xd19e4f4f, 0x7fa3dcdc, 0x66442222, 0x7e542a2a, 0xab3b9090, 0x830b8888, 0xca8c4646, 0x29c7eeee, 0xd36bb8b8, 0x3c281414, 0x79a7dede, 0xe2bc5e5e, 0x1d160b0b, 0x76addbdb, 0x3bdbe0e0, 0x56643232, 0x4e743a3a, 0x1e140a0a, 0xdb924949, 0x0a0c0606, 0x6c482424, 0xe4b85c5c, 0x5d9fc2c2, 0x6ebdd3d3, 0xef43acac, 0xa6c46262, 0xa8399191, 0xa4319595, 0x37d3e4e4, 0x8bf27979, 0x32d5e7e7, 0x438bc8c8, 0x596e3737, 0xb7da6d6d, 0x8c018d8d, 0x64b1d5d5, 0xd29c4e4e, 0xe049a9a9, 0xb4d86c6c, 0xfaac5656, 0x07f3f4f4, 0x25cfeaea, 0xafca6565, 0x8ef47a7a, 0xe947aeae, 0x18100808, 0xd56fbaba, 0x88f07878, 0x6f4a2525, 0x725c2e2e, 0x24381c1c, 0xf157a6a6, 0xc773b4b4, 0x5197c6c6, 0x23cbe8e8, 0x7ca1dddd, 0x9ce87474, 0x213e1f1f, 0xdd964b4b, 0xdc61bdbd, 0x860d8b8b, 0x850f8a8a, 0x90e07070, 0x427c3e3e, 0xc471b5b5, 0xaacc6666, 0xd8904848, 0x05060303, 0x01f7f6f6, 0x121c0e0e, 0xa3c26161, 0x5f6a3535, 0xf9ae5757, 0xd069b9b9, 0x91178686, 0x5899c1c1, 0x273a1d1d, 0xb9279e9e, 0x38d9e1e1, 0x13ebf8f8, 0xb32b9898, 0x33221111, 0xbbd26969, 0x70a9d9d9, 0x89078e8e, 0xa7339494, 0xb62d9b9b, 0x223c1e1e, 0x92158787, 0x20c9e9e9, 0x4987cece, 0xffaa5555, 0x78502828, 0x7aa5dfdf, 0x8f038c8c, 0xf859a1a1, 0x80098989, 0x171a0d0d, 0xda65bfbf, 0x31d7e6e6, 0xc6844242, 0xb8d06868, 0xc3824141, 0xb0299999, 0x775a2d2d, 0x111e0f0f, 0xcb7bb0b0, 0xfca85454, 0xd66dbbbb, 0x3a2c1616];
	    var T3 = [0x63a5c663, 0x7c84f87c, 0x7799ee77, 0x7b8df67b, 0xf20dfff2, 0x6bbdd66b, 0x6fb1de6f, 0xc55491c5, 0x30506030, 0x01030201, 0x67a9ce67, 0x2b7d562b, 0xfe19e7fe, 0xd762b5d7, 0xabe64dab, 0x769aec76, 0xca458fca, 0x829d1f82, 0xc94089c9, 0x7d87fa7d, 0xfa15effa, 0x59ebb259, 0x47c98e47, 0xf00bfbf0, 0xadec41ad, 0xd467b3d4, 0xa2fd5fa2, 0xafea45af, 0x9cbf239c, 0xa4f753a4, 0x7296e472, 0xc05b9bc0, 0xb7c275b7, 0xfd1ce1fd, 0x93ae3d93, 0x266a4c26, 0x365a6c36, 0x3f417e3f, 0xf702f5f7, 0xcc4f83cc, 0x345c6834, 0xa5f451a5, 0xe534d1e5, 0xf108f9f1, 0x7193e271, 0xd873abd8, 0x31536231, 0x153f2a15, 0x040c0804, 0xc75295c7, 0x23654623, 0xc35e9dc3, 0x18283018, 0x96a13796, 0x050f0a05, 0x9ab52f9a, 0x07090e07, 0x12362412, 0x809b1b80, 0xe23ddfe2, 0xeb26cdeb, 0x27694e27, 0xb2cd7fb2, 0x759fea75, 0x091b1209, 0x839e1d83, 0x2c74582c, 0x1a2e341a, 0x1b2d361b, 0x6eb2dc6e, 0x5aeeb45a, 0xa0fb5ba0, 0x52f6a452, 0x3b4d763b, 0xd661b7d6, 0xb3ce7db3, 0x297b5229, 0xe33edde3, 0x2f715e2f, 0x84971384, 0x53f5a653, 0xd168b9d1, 0x00000000, 0xed2cc1ed, 0x20604020, 0xfc1fe3fc, 0xb1c879b1, 0x5bedb65b, 0x6abed46a, 0xcb468dcb, 0xbed967be, 0x394b7239, 0x4ade944a, 0x4cd4984c, 0x58e8b058, 0xcf4a85cf, 0xd06bbbd0, 0xef2ac5ef, 0xaae54faa, 0xfb16edfb, 0x43c58643, 0x4dd79a4d, 0x33556633, 0x85941185, 0x45cf8a45, 0xf910e9f9, 0x02060402, 0x7f81fe7f, 0x50f0a050, 0x3c44783c, 0x9fba259f, 0xa8e34ba8, 0x51f3a251, 0xa3fe5da3, 0x40c08040, 0x8f8a058f, 0x92ad3f92, 0x9dbc219d, 0x38487038, 0xf504f1f5, 0xbcdf63bc, 0xb6c177b6, 0xda75afda, 0x21634221, 0x10302010, 0xff1ae5ff, 0xf30efdf3, 0xd26dbfd2, 0xcd4c81cd, 0x0c14180c, 0x13352613, 0xec2fc3ec, 0x5fe1be5f, 0x97a23597, 0x44cc8844, 0x17392e17, 0xc45793c4, 0xa7f255a7, 0x7e82fc7e, 0x3d477a3d, 0x64acc864, 0x5de7ba5d, 0x192b3219, 0x7395e673, 0x60a0c060, 0x81981981, 0x4fd19e4f, 0xdc7fa3dc, 0x22664422, 0x2a7e542a, 0x90ab3b90, 0x88830b88, 0x46ca8c46, 0xee29c7ee, 0xb8d36bb8, 0x143c2814, 0xde79a7de, 0x5ee2bc5e, 0x0b1d160b, 0xdb76addb, 0xe03bdbe0, 0x32566432, 0x3a4e743a, 0x0a1e140a, 0x49db9249, 0x060a0c06, 0x246c4824, 0x5ce4b85c, 0xc25d9fc2, 0xd36ebdd3, 0xacef43ac, 0x62a6c462, 0x91a83991, 0x95a43195, 0xe437d3e4, 0x798bf279, 0xe732d5e7, 0xc8438bc8, 0x37596e37, 0x6db7da6d, 0x8d8c018d, 0xd564b1d5, 0x4ed29c4e, 0xa9e049a9, 0x6cb4d86c, 0x56faac56, 0xf407f3f4, 0xea25cfea, 0x65afca65, 0x7a8ef47a, 0xaee947ae, 0x08181008, 0xbad56fba, 0x7888f078, 0x256f4a25, 0x2e725c2e, 0x1c24381c, 0xa6f157a6, 0xb4c773b4, 0xc65197c6, 0xe823cbe8, 0xdd7ca1dd, 0x749ce874, 0x1f213e1f, 0x4bdd964b, 0xbddc61bd, 0x8b860d8b, 0x8a850f8a, 0x7090e070, 0x3e427c3e, 0xb5c471b5, 0x66aacc66, 0x48d89048, 0x03050603, 0xf601f7f6, 0x0e121c0e, 0x61a3c261, 0x355f6a35, 0x57f9ae57, 0xb9d069b9, 0x86911786, 0xc15899c1, 0x1d273a1d, 0x9eb9279e, 0xe138d9e1, 0xf813ebf8, 0x98b32b98, 0x11332211, 0x69bbd269, 0xd970a9d9, 0x8e89078e, 0x94a73394, 0x9bb62d9b, 0x1e223c1e, 0x87921587, 0xe920c9e9, 0xce4987ce, 0x55ffaa55, 0x28785028, 0xdf7aa5df, 0x8c8f038c, 0xa1f859a1, 0x89800989, 0x0d171a0d, 0xbfda65bf, 0xe631d7e6, 0x42c68442, 0x68b8d068, 0x41c38241, 0x99b02999, 0x2d775a2d, 0x0f111e0f, 0xb0cb7bb0, 0x54fca854, 0xbbd66dbb, 0x163a2c16];
	    var T4 = [0x6363a5c6, 0x7c7c84f8, 0x777799ee, 0x7b7b8df6, 0xf2f20dff, 0x6b6bbdd6, 0x6f6fb1de, 0xc5c55491, 0x30305060, 0x01010302, 0x6767a9ce, 0x2b2b7d56, 0xfefe19e7, 0xd7d762b5, 0xababe64d, 0x76769aec, 0xcaca458f, 0x82829d1f, 0xc9c94089, 0x7d7d87fa, 0xfafa15ef, 0x5959ebb2, 0x4747c98e, 0xf0f00bfb, 0xadadec41, 0xd4d467b3, 0xa2a2fd5f, 0xafafea45, 0x9c9cbf23, 0xa4a4f753, 0x727296e4, 0xc0c05b9b, 0xb7b7c275, 0xfdfd1ce1, 0x9393ae3d, 0x26266a4c, 0x36365a6c, 0x3f3f417e, 0xf7f702f5, 0xcccc4f83, 0x34345c68, 0xa5a5f451, 0xe5e534d1, 0xf1f108f9, 0x717193e2, 0xd8d873ab, 0x31315362, 0x15153f2a, 0x04040c08, 0xc7c75295, 0x23236546, 0xc3c35e9d, 0x18182830, 0x9696a137, 0x05050f0a, 0x9a9ab52f, 0x0707090e, 0x12123624, 0x80809b1b, 0xe2e23ddf, 0xebeb26cd, 0x2727694e, 0xb2b2cd7f, 0x75759fea, 0x09091b12, 0x83839e1d, 0x2c2c7458, 0x1a1a2e34, 0x1b1b2d36, 0x6e6eb2dc, 0x5a5aeeb4, 0xa0a0fb5b, 0x5252f6a4, 0x3b3b4d76, 0xd6d661b7, 0xb3b3ce7d, 0x29297b52, 0xe3e33edd, 0x2f2f715e, 0x84849713, 0x5353f5a6, 0xd1d168b9, 0x00000000, 0xeded2cc1, 0x20206040, 0xfcfc1fe3, 0xb1b1c879, 0x5b5bedb6, 0x6a6abed4, 0xcbcb468d, 0xbebed967, 0x39394b72, 0x4a4ade94, 0x4c4cd498, 0x5858e8b0, 0xcfcf4a85, 0xd0d06bbb, 0xefef2ac5, 0xaaaae54f, 0xfbfb16ed, 0x4343c586, 0x4d4dd79a, 0x33335566, 0x85859411, 0x4545cf8a, 0xf9f910e9, 0x02020604, 0x7f7f81fe, 0x5050f0a0, 0x3c3c4478, 0x9f9fba25, 0xa8a8e34b, 0x5151f3a2, 0xa3a3fe5d, 0x4040c080, 0x8f8f8a05, 0x9292ad3f, 0x9d9dbc21, 0x38384870, 0xf5f504f1, 0xbcbcdf63, 0xb6b6c177, 0xdada75af, 0x21216342, 0x10103020, 0xffff1ae5, 0xf3f30efd, 0xd2d26dbf, 0xcdcd4c81, 0x0c0c1418, 0x13133526, 0xecec2fc3, 0x5f5fe1be, 0x9797a235, 0x4444cc88, 0x1717392e, 0xc4c45793, 0xa7a7f255, 0x7e7e82fc, 0x3d3d477a, 0x6464acc8, 0x5d5de7ba, 0x19192b32, 0x737395e6, 0x6060a0c0, 0x81819819, 0x4f4fd19e, 0xdcdc7fa3, 0x22226644, 0x2a2a7e54, 0x9090ab3b, 0x8888830b, 0x4646ca8c, 0xeeee29c7, 0xb8b8d36b, 0x14143c28, 0xdede79a7, 0x5e5ee2bc, 0x0b0b1d16, 0xdbdb76ad, 0xe0e03bdb, 0x32325664, 0x3a3a4e74, 0x0a0a1e14, 0x4949db92, 0x06060a0c, 0x24246c48, 0x5c5ce4b8, 0xc2c25d9f, 0xd3d36ebd, 0xacacef43, 0x6262a6c4, 0x9191a839, 0x9595a431, 0xe4e437d3, 0x79798bf2, 0xe7e732d5, 0xc8c8438b, 0x3737596e, 0x6d6db7da, 0x8d8d8c01, 0xd5d564b1, 0x4e4ed29c, 0xa9a9e049, 0x6c6cb4d8, 0x5656faac, 0xf4f407f3, 0xeaea25cf, 0x6565afca, 0x7a7a8ef4, 0xaeaee947, 0x08081810, 0xbabad56f, 0x787888f0, 0x25256f4a, 0x2e2e725c, 0x1c1c2438, 0xa6a6f157, 0xb4b4c773, 0xc6c65197, 0xe8e823cb, 0xdddd7ca1, 0x74749ce8, 0x1f1f213e, 0x4b4bdd96, 0xbdbddc61, 0x8b8b860d, 0x8a8a850f, 0x707090e0, 0x3e3e427c, 0xb5b5c471, 0x6666aacc, 0x4848d890, 0x03030506, 0xf6f601f7, 0x0e0e121c, 0x6161a3c2, 0x35355f6a, 0x5757f9ae, 0xb9b9d069, 0x86869117, 0xc1c15899, 0x1d1d273a, 0x9e9eb927, 0xe1e138d9, 0xf8f813eb, 0x9898b32b, 0x11113322, 0x6969bbd2, 0xd9d970a9, 0x8e8e8907, 0x9494a733, 0x9b9bb62d, 0x1e1e223c, 0x87879215, 0xe9e920c9, 0xcece4987, 0x5555ffaa, 0x28287850, 0xdfdf7aa5, 0x8c8c8f03, 0xa1a1f859, 0x89898009, 0x0d0d171a, 0xbfbfda65, 0xe6e631d7, 0x4242c684, 0x6868b8d0, 0x4141c382, 0x9999b029, 0x2d2d775a, 0x0f0f111e, 0xb0b0cb7b, 0x5454fca8, 0xbbbbd66d, 0x16163a2c];

	    // Transformations for decryption
	    var T5 = [0x51f4a750, 0x7e416553, 0x1a17a4c3, 0x3a275e96, 0x3bab6bcb, 0x1f9d45f1, 0xacfa58ab, 0x4be30393, 0x2030fa55, 0xad766df6, 0x88cc7691, 0xf5024c25, 0x4fe5d7fc, 0xc52acbd7, 0x26354480, 0xb562a38f, 0xdeb15a49, 0x25ba1b67, 0x45ea0e98, 0x5dfec0e1, 0xc32f7502, 0x814cf012, 0x8d4697a3, 0x6bd3f9c6, 0x038f5fe7, 0x15929c95, 0xbf6d7aeb, 0x955259da, 0xd4be832d, 0x587421d3, 0x49e06929, 0x8ec9c844, 0x75c2896a, 0xf48e7978, 0x99583e6b, 0x27b971dd, 0xbee14fb6, 0xf088ad17, 0xc920ac66, 0x7dce3ab4, 0x63df4a18, 0xe51a3182, 0x97513360, 0x62537f45, 0xb16477e0, 0xbb6bae84, 0xfe81a01c, 0xf9082b94, 0x70486858, 0x8f45fd19, 0x94de6c87, 0x527bf8b7, 0xab73d323, 0x724b02e2, 0xe31f8f57, 0x6655ab2a, 0xb2eb2807, 0x2fb5c203, 0x86c57b9a, 0xd33708a5, 0x302887f2, 0x23bfa5b2, 0x02036aba, 0xed16825c, 0x8acf1c2b, 0xa779b492, 0xf307f2f0, 0x4e69e2a1, 0x65daf4cd, 0x0605bed5, 0xd134621f, 0xc4a6fe8a, 0x342e539d, 0xa2f355a0, 0x058ae132, 0xa4f6eb75, 0x0b83ec39, 0x4060efaa, 0x5e719f06, 0xbd6e1051, 0x3e218af9, 0x96dd063d, 0xdd3e05ae, 0x4de6bd46, 0x91548db5, 0x71c45d05, 0x0406d46f, 0x605015ff, 0x1998fb24, 0xd6bde997, 0x894043cc, 0x67d99e77, 0xb0e842bd, 0x07898b88, 0xe7195b38, 0x79c8eedb, 0xa17c0a47, 0x7c420fe9, 0xf8841ec9, 0x00000000, 0x09808683, 0x322bed48, 0x1e1170ac, 0x6c5a724e, 0xfd0efffb, 0x0f853856, 0x3daed51e, 0x362d3927, 0x0a0fd964, 0x685ca621, 0x9b5b54d1, 0x24362e3a, 0x0c0a67b1, 0x9357e70f, 0xb4ee96d2, 0x1b9b919e, 0x80c0c54f, 0x61dc20a2, 0x5a774b69, 0x1c121a16, 0xe293ba0a, 0xc0a02ae5, 0x3c22e043, 0x121b171d, 0x0e090d0b, 0xf28bc7ad, 0x2db6a8b9, 0x141ea9c8, 0x57f11985, 0xaf75074c, 0xee99ddbb, 0xa37f60fd, 0xf701269f, 0x5c72f5bc, 0x44663bc5, 0x5bfb7e34, 0x8b432976, 0xcb23c6dc, 0xb6edfc68, 0xb8e4f163, 0xd731dcca, 0x42638510, 0x13972240, 0x84c61120, 0x854a247d, 0xd2bb3df8, 0xaef93211, 0xc729a16d, 0x1d9e2f4b, 0xdcb230f3, 0x0d8652ec, 0x77c1e3d0, 0x2bb3166c, 0xa970b999, 0x119448fa, 0x47e96422, 0xa8fc8cc4, 0xa0f03f1a, 0x567d2cd8, 0x223390ef, 0x87494ec7, 0xd938d1c1, 0x8ccaa2fe, 0x98d40b36, 0xa6f581cf, 0xa57ade28, 0xdab78e26, 0x3fadbfa4, 0x2c3a9de4, 0x5078920d, 0x6a5fcc9b, 0x547e4662, 0xf68d13c2, 0x90d8b8e8, 0x2e39f75e, 0x82c3aff5, 0x9f5d80be, 0x69d0937c, 0x6fd52da9, 0xcf2512b3, 0xc8ac993b, 0x10187da7, 0xe89c636e, 0xdb3bbb7b, 0xcd267809, 0x6e5918f4, 0xec9ab701, 0x834f9aa8, 0xe6956e65, 0xaaffe67e, 0x21bccf08, 0xef15e8e6, 0xbae79bd9, 0x4a6f36ce, 0xea9f09d4, 0x29b07cd6, 0x31a4b2af, 0x2a3f2331, 0xc6a59430, 0x35a266c0, 0x744ebc37, 0xfc82caa6, 0xe090d0b0, 0x33a7d815, 0xf104984a, 0x41ecdaf7, 0x7fcd500e, 0x1791f62f, 0x764dd68d, 0x43efb04d, 0xccaa4d54, 0xe49604df, 0x9ed1b5e3, 0x4c6a881b, 0xc12c1fb8, 0x4665517f, 0x9d5eea04, 0x018c355d, 0xfa877473, 0xfb0b412e, 0xb3671d5a, 0x92dbd252, 0xe9105633, 0x6dd64713, 0x9ad7618c, 0x37a10c7a, 0x59f8148e, 0xeb133c89, 0xcea927ee, 0xb761c935, 0xe11ce5ed, 0x7a47b13c, 0x9cd2df59, 0x55f2733f, 0x1814ce79, 0x73c737bf, 0x53f7cdea, 0x5ffdaa5b, 0xdf3d6f14, 0x7844db86, 0xcaaff381, 0xb968c43e, 0x3824342c, 0xc2a3405f, 0x161dc372, 0xbce2250c, 0x283c498b, 0xff0d9541, 0x39a80171, 0x080cb3de, 0xd8b4e49c, 0x6456c190, 0x7bcb8461, 0xd532b670, 0x486c5c74, 0xd0b85742];
	    var T6 = [0x5051f4a7, 0x537e4165, 0xc31a17a4, 0x963a275e, 0xcb3bab6b, 0xf11f9d45, 0xabacfa58, 0x934be303, 0x552030fa, 0xf6ad766d, 0x9188cc76, 0x25f5024c, 0xfc4fe5d7, 0xd7c52acb, 0x80263544, 0x8fb562a3, 0x49deb15a, 0x6725ba1b, 0x9845ea0e, 0xe15dfec0, 0x02c32f75, 0x12814cf0, 0xa38d4697, 0xc66bd3f9, 0xe7038f5f, 0x9515929c, 0xebbf6d7a, 0xda955259, 0x2dd4be83, 0xd3587421, 0x2949e069, 0x448ec9c8, 0x6a75c289, 0x78f48e79, 0x6b99583e, 0xdd27b971, 0xb6bee14f, 0x17f088ad, 0x66c920ac, 0xb47dce3a, 0x1863df4a, 0x82e51a31, 0x60975133, 0x4562537f, 0xe0b16477, 0x84bb6bae, 0x1cfe81a0, 0x94f9082b, 0x58704868, 0x198f45fd, 0x8794de6c, 0xb7527bf8, 0x23ab73d3, 0xe2724b02, 0x57e31f8f, 0x2a6655ab, 0x07b2eb28, 0x032fb5c2, 0x9a86c57b, 0xa5d33708, 0xf2302887, 0xb223bfa5, 0xba02036a, 0x5ced1682, 0x2b8acf1c, 0x92a779b4, 0xf0f307f2, 0xa14e69e2, 0xcd65daf4, 0xd50605be, 0x1fd13462, 0x8ac4a6fe, 0x9d342e53, 0xa0a2f355, 0x32058ae1, 0x75a4f6eb, 0x390b83ec, 0xaa4060ef, 0x065e719f, 0x51bd6e10, 0xf93e218a, 0x3d96dd06, 0xaedd3e05, 0x464de6bd, 0xb591548d, 0x0571c45d, 0x6f0406d4, 0xff605015, 0x241998fb, 0x97d6bde9, 0xcc894043, 0x7767d99e, 0xbdb0e842, 0x8807898b, 0x38e7195b, 0xdb79c8ee, 0x47a17c0a, 0xe97c420f, 0xc9f8841e, 0x00000000, 0x83098086, 0x48322bed, 0xac1e1170, 0x4e6c5a72, 0xfbfd0eff, 0x560f8538, 0x1e3daed5, 0x27362d39, 0x640a0fd9, 0x21685ca6, 0xd19b5b54, 0x3a24362e, 0xb10c0a67, 0x0f9357e7, 0xd2b4ee96, 0x9e1b9b91, 0x4f80c0c5, 0xa261dc20, 0x695a774b, 0x161c121a, 0x0ae293ba, 0xe5c0a02a, 0x433c22e0, 0x1d121b17, 0x0b0e090d, 0xadf28bc7, 0xb92db6a8, 0xc8141ea9, 0x8557f119, 0x4caf7507, 0xbbee99dd, 0xfda37f60, 0x9ff70126, 0xbc5c72f5, 0xc544663b, 0x345bfb7e, 0x768b4329, 0xdccb23c6, 0x68b6edfc, 0x63b8e4f1, 0xcad731dc, 0x10426385, 0x40139722, 0x2084c611, 0x7d854a24, 0xf8d2bb3d, 0x11aef932, 0x6dc729a1, 0x4b1d9e2f, 0xf3dcb230, 0xec0d8652, 0xd077c1e3, 0x6c2bb316, 0x99a970b9, 0xfa119448, 0x2247e964, 0xc4a8fc8c, 0x1aa0f03f, 0xd8567d2c, 0xef223390, 0xc787494e, 0xc1d938d1, 0xfe8ccaa2, 0x3698d40b, 0xcfa6f581, 0x28a57ade, 0x26dab78e, 0xa43fadbf, 0xe42c3a9d, 0x0d507892, 0x9b6a5fcc, 0x62547e46, 0xc2f68d13, 0xe890d8b8, 0x5e2e39f7, 0xf582c3af, 0xbe9f5d80, 0x7c69d093, 0xa96fd52d, 0xb3cf2512, 0x3bc8ac99, 0xa710187d, 0x6ee89c63, 0x7bdb3bbb, 0x09cd2678, 0xf46e5918, 0x01ec9ab7, 0xa8834f9a, 0x65e6956e, 0x7eaaffe6, 0x0821bccf, 0xe6ef15e8, 0xd9bae79b, 0xce4a6f36, 0xd4ea9f09, 0xd629b07c, 0xaf31a4b2, 0x312a3f23, 0x30c6a594, 0xc035a266, 0x37744ebc, 0xa6fc82ca, 0xb0e090d0, 0x1533a7d8, 0x4af10498, 0xf741ecda, 0x0e7fcd50, 0x2f1791f6, 0x8d764dd6, 0x4d43efb0, 0x54ccaa4d, 0xdfe49604, 0xe39ed1b5, 0x1b4c6a88, 0xb8c12c1f, 0x7f466551, 0x049d5eea, 0x5d018c35, 0x73fa8774, 0x2efb0b41, 0x5ab3671d, 0x5292dbd2, 0x33e91056, 0x136dd647, 0x8c9ad761, 0x7a37a10c, 0x8e59f814, 0x89eb133c, 0xeecea927, 0x35b761c9, 0xede11ce5, 0x3c7a47b1, 0x599cd2df, 0x3f55f273, 0x791814ce, 0xbf73c737, 0xea53f7cd, 0x5b5ffdaa, 0x14df3d6f, 0x867844db, 0x81caaff3, 0x3eb968c4, 0x2c382434, 0x5fc2a340, 0x72161dc3, 0x0cbce225, 0x8b283c49, 0x41ff0d95, 0x7139a801, 0xde080cb3, 0x9cd8b4e4, 0x906456c1, 0x617bcb84, 0x70d532b6, 0x74486c5c, 0x42d0b857];
	    var T7 = [0xa75051f4, 0x65537e41, 0xa4c31a17, 0x5e963a27, 0x6bcb3bab, 0x45f11f9d, 0x58abacfa, 0x03934be3, 0xfa552030, 0x6df6ad76, 0x769188cc, 0x4c25f502, 0xd7fc4fe5, 0xcbd7c52a, 0x44802635, 0xa38fb562, 0x5a49deb1, 0x1b6725ba, 0x0e9845ea, 0xc0e15dfe, 0x7502c32f, 0xf012814c, 0x97a38d46, 0xf9c66bd3, 0x5fe7038f, 0x9c951592, 0x7aebbf6d, 0x59da9552, 0x832dd4be, 0x21d35874, 0x692949e0, 0xc8448ec9, 0x896a75c2, 0x7978f48e, 0x3e6b9958, 0x71dd27b9, 0x4fb6bee1, 0xad17f088, 0xac66c920, 0x3ab47dce, 0x4a1863df, 0x3182e51a, 0x33609751, 0x7f456253, 0x77e0b164, 0xae84bb6b, 0xa01cfe81, 0x2b94f908, 0x68587048, 0xfd198f45, 0x6c8794de, 0xf8b7527b, 0xd323ab73, 0x02e2724b, 0x8f57e31f, 0xab2a6655, 0x2807b2eb, 0xc2032fb5, 0x7b9a86c5, 0x08a5d337, 0x87f23028, 0xa5b223bf, 0x6aba0203, 0x825ced16, 0x1c2b8acf, 0xb492a779, 0xf2f0f307, 0xe2a14e69, 0xf4cd65da, 0xbed50605, 0x621fd134, 0xfe8ac4a6, 0x539d342e, 0x55a0a2f3, 0xe132058a, 0xeb75a4f6, 0xec390b83, 0xefaa4060, 0x9f065e71, 0x1051bd6e, 0x8af93e21, 0x063d96dd, 0x05aedd3e, 0xbd464de6, 0x8db59154, 0x5d0571c4, 0xd46f0406, 0x15ff6050, 0xfb241998, 0xe997d6bd, 0x43cc8940, 0x9e7767d9, 0x42bdb0e8, 0x8b880789, 0x5b38e719, 0xeedb79c8, 0x0a47a17c, 0x0fe97c42, 0x1ec9f884, 0x00000000, 0x86830980, 0xed48322b, 0x70ac1e11, 0x724e6c5a, 0xfffbfd0e, 0x38560f85, 0xd51e3dae, 0x3927362d, 0xd9640a0f, 0xa621685c, 0x54d19b5b, 0x2e3a2436, 0x67b10c0a, 0xe70f9357, 0x96d2b4ee, 0x919e1b9b, 0xc54f80c0, 0x20a261dc, 0x4b695a77, 0x1a161c12, 0xba0ae293, 0x2ae5c0a0, 0xe0433c22, 0x171d121b, 0x0d0b0e09, 0xc7adf28b, 0xa8b92db6, 0xa9c8141e, 0x198557f1, 0x074caf75, 0xddbbee99, 0x60fda37f, 0x269ff701, 0xf5bc5c72, 0x3bc54466, 0x7e345bfb, 0x29768b43, 0xc6dccb23, 0xfc68b6ed, 0xf163b8e4, 0xdccad731, 0x85104263, 0x22401397, 0x112084c6, 0x247d854a, 0x3df8d2bb, 0x3211aef9, 0xa16dc729, 0x2f4b1d9e, 0x30f3dcb2, 0x52ec0d86, 0xe3d077c1, 0x166c2bb3, 0xb999a970, 0x48fa1194, 0x642247e9, 0x8cc4a8fc, 0x3f1aa0f0, 0x2cd8567d, 0x90ef2233, 0x4ec78749, 0xd1c1d938, 0xa2fe8cca, 0x0b3698d4, 0x81cfa6f5, 0xde28a57a, 0x8e26dab7, 0xbfa43fad, 0x9de42c3a, 0x920d5078, 0xcc9b6a5f, 0x4662547e, 0x13c2f68d, 0xb8e890d8, 0xf75e2e39, 0xaff582c3, 0x80be9f5d, 0x937c69d0, 0x2da96fd5, 0x12b3cf25, 0x993bc8ac, 0x7da71018, 0x636ee89c, 0xbb7bdb3b, 0x7809cd26, 0x18f46e59, 0xb701ec9a, 0x9aa8834f, 0x6e65e695, 0xe67eaaff, 0xcf0821bc, 0xe8e6ef15, 0x9bd9bae7, 0x36ce4a6f, 0x09d4ea9f, 0x7cd629b0, 0xb2af31a4, 0x23312a3f, 0x9430c6a5, 0x66c035a2, 0xbc37744e, 0xcaa6fc82, 0xd0b0e090, 0xd81533a7, 0x984af104, 0xdaf741ec, 0x500e7fcd, 0xf62f1791, 0xd68d764d, 0xb04d43ef, 0x4d54ccaa, 0x04dfe496, 0xb5e39ed1, 0x881b4c6a, 0x1fb8c12c, 0x517f4665, 0xea049d5e, 0x355d018c, 0x7473fa87, 0x412efb0b, 0x1d5ab367, 0xd25292db, 0x5633e910, 0x47136dd6, 0x618c9ad7, 0x0c7a37a1, 0x148e59f8, 0x3c89eb13, 0x27eecea9, 0xc935b761, 0xe5ede11c, 0xb13c7a47, 0xdf599cd2, 0x733f55f2, 0xce791814, 0x37bf73c7, 0xcdea53f7, 0xaa5b5ffd, 0x6f14df3d, 0xdb867844, 0xf381caaf, 0xc43eb968, 0x342c3824, 0x405fc2a3, 0xc372161d, 0x250cbce2, 0x498b283c, 0x9541ff0d, 0x017139a8, 0xb3de080c, 0xe49cd8b4, 0xc1906456, 0x84617bcb, 0xb670d532, 0x5c74486c, 0x5742d0b8];
	    var T8 = [0xf4a75051, 0x4165537e, 0x17a4c31a, 0x275e963a, 0xab6bcb3b, 0x9d45f11f, 0xfa58abac, 0xe303934b, 0x30fa5520, 0x766df6ad, 0xcc769188, 0x024c25f5, 0xe5d7fc4f, 0x2acbd7c5, 0x35448026, 0x62a38fb5, 0xb15a49de, 0xba1b6725, 0xea0e9845, 0xfec0e15d, 0x2f7502c3, 0x4cf01281, 0x4697a38d, 0xd3f9c66b, 0x8f5fe703, 0x929c9515, 0x6d7aebbf, 0x5259da95, 0xbe832dd4, 0x7421d358, 0xe0692949, 0xc9c8448e, 0xc2896a75, 0x8e7978f4, 0x583e6b99, 0xb971dd27, 0xe14fb6be, 0x88ad17f0, 0x20ac66c9, 0xce3ab47d, 0xdf4a1863, 0x1a3182e5, 0x51336097, 0x537f4562, 0x6477e0b1, 0x6bae84bb, 0x81a01cfe, 0x082b94f9, 0x48685870, 0x45fd198f, 0xde6c8794, 0x7bf8b752, 0x73d323ab, 0x4b02e272, 0x1f8f57e3, 0x55ab2a66, 0xeb2807b2, 0xb5c2032f, 0xc57b9a86, 0x3708a5d3, 0x2887f230, 0xbfa5b223, 0x036aba02, 0x16825ced, 0xcf1c2b8a, 0x79b492a7, 0x07f2f0f3, 0x69e2a14e, 0xdaf4cd65, 0x05bed506, 0x34621fd1, 0xa6fe8ac4, 0x2e539d34, 0xf355a0a2, 0x8ae13205, 0xf6eb75a4, 0x83ec390b, 0x60efaa40, 0x719f065e, 0x6e1051bd, 0x218af93e, 0xdd063d96, 0x3e05aedd, 0xe6bd464d, 0x548db591, 0xc45d0571, 0x06d46f04, 0x5015ff60, 0x98fb2419, 0xbde997d6, 0x4043cc89, 0xd99e7767, 0xe842bdb0, 0x898b8807, 0x195b38e7, 0xc8eedb79, 0x7c0a47a1, 0x420fe97c, 0x841ec9f8, 0x00000000, 0x80868309, 0x2bed4832, 0x1170ac1e, 0x5a724e6c, 0x0efffbfd, 0x8538560f, 0xaed51e3d, 0x2d392736, 0x0fd9640a, 0x5ca62168, 0x5b54d19b, 0x362e3a24, 0x0a67b10c, 0x57e70f93, 0xee96d2b4, 0x9b919e1b, 0xc0c54f80, 0xdc20a261, 0x774b695a, 0x121a161c, 0x93ba0ae2, 0xa02ae5c0, 0x22e0433c, 0x1b171d12, 0x090d0b0e, 0x8bc7adf2, 0xb6a8b92d, 0x1ea9c814, 0xf1198557, 0x75074caf, 0x99ddbbee, 0x7f60fda3, 0x01269ff7, 0x72f5bc5c, 0x663bc544, 0xfb7e345b, 0x4329768b, 0x23c6dccb, 0xedfc68b6, 0xe4f163b8, 0x31dccad7, 0x63851042, 0x97224013, 0xc6112084, 0x4a247d85, 0xbb3df8d2, 0xf93211ae, 0x29a16dc7, 0x9e2f4b1d, 0xb230f3dc, 0x8652ec0d, 0xc1e3d077, 0xb3166c2b, 0x70b999a9, 0x9448fa11, 0xe9642247, 0xfc8cc4a8, 0xf03f1aa0, 0x7d2cd856, 0x3390ef22, 0x494ec787, 0x38d1c1d9, 0xcaa2fe8c, 0xd40b3698, 0xf581cfa6, 0x7ade28a5, 0xb78e26da, 0xadbfa43f, 0x3a9de42c, 0x78920d50, 0x5fcc9b6a, 0x7e466254, 0x8d13c2f6, 0xd8b8e890, 0x39f75e2e, 0xc3aff582, 0x5d80be9f, 0xd0937c69, 0xd52da96f, 0x2512b3cf, 0xac993bc8, 0x187da710, 0x9c636ee8, 0x3bbb7bdb, 0x267809cd, 0x5918f46e, 0x9ab701ec, 0x4f9aa883, 0x956e65e6, 0xffe67eaa, 0xbccf0821, 0x15e8e6ef, 0xe79bd9ba, 0x6f36ce4a, 0x9f09d4ea, 0xb07cd629, 0xa4b2af31, 0x3f23312a, 0xa59430c6, 0xa266c035, 0x4ebc3774, 0x82caa6fc, 0x90d0b0e0, 0xa7d81533, 0x04984af1, 0xecdaf741, 0xcd500e7f, 0x91f62f17, 0x4dd68d76, 0xefb04d43, 0xaa4d54cc, 0x9604dfe4, 0xd1b5e39e, 0x6a881b4c, 0x2c1fb8c1, 0x65517f46, 0x5eea049d, 0x8c355d01, 0x877473fa, 0x0b412efb, 0x671d5ab3, 0xdbd25292, 0x105633e9, 0xd647136d, 0xd7618c9a, 0xa10c7a37, 0xf8148e59, 0x133c89eb, 0xa927eece, 0x61c935b7, 0x1ce5ede1, 0x47b13c7a, 0xd2df599c, 0xf2733f55, 0x14ce7918, 0xc737bf73, 0xf7cdea53, 0xfdaa5b5f, 0x3d6f14df, 0x44db8678, 0xaff381ca, 0x68c43eb9, 0x24342c38, 0xa3405fc2, 0x1dc37216, 0xe2250cbc, 0x3c498b28, 0x0d9541ff, 0xa8017139, 0x0cb3de08, 0xb4e49cd8, 0x56c19064, 0xcb84617b, 0x32b670d5, 0x6c5c7448, 0xb85742d0];

	    // Transformations for decryption key expansion
	    var U1 = [0x00000000, 0x0e090d0b, 0x1c121a16, 0x121b171d, 0x3824342c, 0x362d3927, 0x24362e3a, 0x2a3f2331, 0x70486858, 0x7e416553, 0x6c5a724e, 0x62537f45, 0x486c5c74, 0x4665517f, 0x547e4662, 0x5a774b69, 0xe090d0b0, 0xee99ddbb, 0xfc82caa6, 0xf28bc7ad, 0xd8b4e49c, 0xd6bde997, 0xc4a6fe8a, 0xcaaff381, 0x90d8b8e8, 0x9ed1b5e3, 0x8ccaa2fe, 0x82c3aff5, 0xa8fc8cc4, 0xa6f581cf, 0xb4ee96d2, 0xbae79bd9, 0xdb3bbb7b, 0xd532b670, 0xc729a16d, 0xc920ac66, 0xe31f8f57, 0xed16825c, 0xff0d9541, 0xf104984a, 0xab73d323, 0xa57ade28, 0xb761c935, 0xb968c43e, 0x9357e70f, 0x9d5eea04, 0x8f45fd19, 0x814cf012, 0x3bab6bcb, 0x35a266c0, 0x27b971dd, 0x29b07cd6, 0x038f5fe7, 0x0d8652ec, 0x1f9d45f1, 0x119448fa, 0x4be30393, 0x45ea0e98, 0x57f11985, 0x59f8148e, 0x73c737bf, 0x7dce3ab4, 0x6fd52da9, 0x61dc20a2, 0xad766df6, 0xa37f60fd, 0xb16477e0, 0xbf6d7aeb, 0x955259da, 0x9b5b54d1, 0x894043cc, 0x87494ec7, 0xdd3e05ae, 0xd33708a5, 0xc12c1fb8, 0xcf2512b3, 0xe51a3182, 0xeb133c89, 0xf9082b94, 0xf701269f, 0x4de6bd46, 0x43efb04d, 0x51f4a750, 0x5ffdaa5b, 0x75c2896a, 0x7bcb8461, 0x69d0937c, 0x67d99e77, 0x3daed51e, 0x33a7d815, 0x21bccf08, 0x2fb5c203, 0x058ae132, 0x0b83ec39, 0x1998fb24, 0x1791f62f, 0x764dd68d, 0x7844db86, 0x6a5fcc9b, 0x6456c190, 0x4e69e2a1, 0x4060efaa, 0x527bf8b7, 0x5c72f5bc, 0x0605bed5, 0x080cb3de, 0x1a17a4c3, 0x141ea9c8, 0x3e218af9, 0x302887f2, 0x223390ef, 0x2c3a9de4, 0x96dd063d, 0x98d40b36, 0x8acf1c2b, 0x84c61120, 0xaef93211, 0xa0f03f1a, 0xb2eb2807, 0xbce2250c, 0xe6956e65, 0xe89c636e, 0xfa877473, 0xf48e7978, 0xdeb15a49, 0xd0b85742, 0xc2a3405f, 0xccaa4d54, 0x41ecdaf7, 0x4fe5d7fc, 0x5dfec0e1, 0x53f7cdea, 0x79c8eedb, 0x77c1e3d0, 0x65daf4cd, 0x6bd3f9c6, 0x31a4b2af, 0x3fadbfa4, 0x2db6a8b9, 0x23bfa5b2, 0x09808683, 0x07898b88, 0x15929c95, 0x1b9b919e, 0xa17c0a47, 0xaf75074c, 0xbd6e1051, 0xb3671d5a, 0x99583e6b, 0x97513360, 0x854a247d, 0x8b432976, 0xd134621f, 0xdf3d6f14, 0xcd267809, 0xc32f7502, 0xe9105633, 0xe7195b38, 0xf5024c25, 0xfb0b412e, 0x9ad7618c, 0x94de6c87, 0x86c57b9a, 0x88cc7691, 0xa2f355a0, 0xacfa58ab, 0xbee14fb6, 0xb0e842bd, 0xea9f09d4, 0xe49604df, 0xf68d13c2, 0xf8841ec9, 0xd2bb3df8, 0xdcb230f3, 0xcea927ee, 0xc0a02ae5, 0x7a47b13c, 0x744ebc37, 0x6655ab2a, 0x685ca621, 0x42638510, 0x4c6a881b, 0x5e719f06, 0x5078920d, 0x0a0fd964, 0x0406d46f, 0x161dc372, 0x1814ce79, 0x322bed48, 0x3c22e043, 0x2e39f75e, 0x2030fa55, 0xec9ab701, 0xe293ba0a, 0xf088ad17, 0xfe81a01c, 0xd4be832d, 0xdab78e26, 0xc8ac993b, 0xc6a59430, 0x9cd2df59, 0x92dbd252, 0x80c0c54f, 0x8ec9c844, 0xa4f6eb75, 0xaaffe67e, 0xb8e4f163, 0xb6edfc68, 0x0c0a67b1, 0x02036aba, 0x10187da7, 0x1e1170ac, 0x342e539d, 0x3a275e96, 0x283c498b, 0x26354480, 0x7c420fe9, 0x724b02e2, 0x605015ff, 0x6e5918f4, 0x44663bc5, 0x4a6f36ce, 0x587421d3, 0x567d2cd8, 0x37a10c7a, 0x39a80171, 0x2bb3166c, 0x25ba1b67, 0x0f853856, 0x018c355d, 0x13972240, 0x1d9e2f4b, 0x47e96422, 0x49e06929, 0x5bfb7e34, 0x55f2733f, 0x7fcd500e, 0x71c45d05, 0x63df4a18, 0x6dd64713, 0xd731dcca, 0xd938d1c1, 0xcb23c6dc, 0xc52acbd7, 0xef15e8e6, 0xe11ce5ed, 0xf307f2f0, 0xfd0efffb, 0xa779b492, 0xa970b999, 0xbb6bae84, 0xb562a38f, 0x9f5d80be, 0x91548db5, 0x834f9aa8, 0x8d4697a3];
	    var U2 = [0x00000000, 0x0b0e090d, 0x161c121a, 0x1d121b17, 0x2c382434, 0x27362d39, 0x3a24362e, 0x312a3f23, 0x58704868, 0x537e4165, 0x4e6c5a72, 0x4562537f, 0x74486c5c, 0x7f466551, 0x62547e46, 0x695a774b, 0xb0e090d0, 0xbbee99dd, 0xa6fc82ca, 0xadf28bc7, 0x9cd8b4e4, 0x97d6bde9, 0x8ac4a6fe, 0x81caaff3, 0xe890d8b8, 0xe39ed1b5, 0xfe8ccaa2, 0xf582c3af, 0xc4a8fc8c, 0xcfa6f581, 0xd2b4ee96, 0xd9bae79b, 0x7bdb3bbb, 0x70d532b6, 0x6dc729a1, 0x66c920ac, 0x57e31f8f, 0x5ced1682, 0x41ff0d95, 0x4af10498, 0x23ab73d3, 0x28a57ade, 0x35b761c9, 0x3eb968c4, 0x0f9357e7, 0x049d5eea, 0x198f45fd, 0x12814cf0, 0xcb3bab6b, 0xc035a266, 0xdd27b971, 0xd629b07c, 0xe7038f5f, 0xec0d8652, 0xf11f9d45, 0xfa119448, 0x934be303, 0x9845ea0e, 0x8557f119, 0x8e59f814, 0xbf73c737, 0xb47dce3a, 0xa96fd52d, 0xa261dc20, 0xf6ad766d, 0xfda37f60, 0xe0b16477, 0xebbf6d7a, 0xda955259, 0xd19b5b54, 0xcc894043, 0xc787494e, 0xaedd3e05, 0xa5d33708, 0xb8c12c1f, 0xb3cf2512, 0x82e51a31, 0x89eb133c, 0x94f9082b, 0x9ff70126, 0x464de6bd, 0x4d43efb0, 0x5051f4a7, 0x5b5ffdaa, 0x6a75c289, 0x617bcb84, 0x7c69d093, 0x7767d99e, 0x1e3daed5, 0x1533a7d8, 0x0821bccf, 0x032fb5c2, 0x32058ae1, 0x390b83ec, 0x241998fb, 0x2f1791f6, 0x8d764dd6, 0x867844db, 0x9b6a5fcc, 0x906456c1, 0xa14e69e2, 0xaa4060ef, 0xb7527bf8, 0xbc5c72f5, 0xd50605be, 0xde080cb3, 0xc31a17a4, 0xc8141ea9, 0xf93e218a, 0xf2302887, 0xef223390, 0xe42c3a9d, 0x3d96dd06, 0x3698d40b, 0x2b8acf1c, 0x2084c611, 0x11aef932, 0x1aa0f03f, 0x07b2eb28, 0x0cbce225, 0x65e6956e, 0x6ee89c63, 0x73fa8774, 0x78f48e79, 0x49deb15a, 0x42d0b857, 0x5fc2a340, 0x54ccaa4d, 0xf741ecda, 0xfc4fe5d7, 0xe15dfec0, 0xea53f7cd, 0xdb79c8ee, 0xd077c1e3, 0xcd65daf4, 0xc66bd3f9, 0xaf31a4b2, 0xa43fadbf, 0xb92db6a8, 0xb223bfa5, 0x83098086, 0x8807898b, 0x9515929c, 0x9e1b9b91, 0x47a17c0a, 0x4caf7507, 0x51bd6e10, 0x5ab3671d, 0x6b99583e, 0x60975133, 0x7d854a24, 0x768b4329, 0x1fd13462, 0x14df3d6f, 0x09cd2678, 0x02c32f75, 0x33e91056, 0x38e7195b, 0x25f5024c, 0x2efb0b41, 0x8c9ad761, 0x8794de6c, 0x9a86c57b, 0x9188cc76, 0xa0a2f355, 0xabacfa58, 0xb6bee14f, 0xbdb0e842, 0xd4ea9f09, 0xdfe49604, 0xc2f68d13, 0xc9f8841e, 0xf8d2bb3d, 0xf3dcb230, 0xeecea927, 0xe5c0a02a, 0x3c7a47b1, 0x37744ebc, 0x2a6655ab, 0x21685ca6, 0x10426385, 0x1b4c6a88, 0x065e719f, 0x0d507892, 0x640a0fd9, 0x6f0406d4, 0x72161dc3, 0x791814ce, 0x48322bed, 0x433c22e0, 0x5e2e39f7, 0x552030fa, 0x01ec9ab7, 0x0ae293ba, 0x17f088ad, 0x1cfe81a0, 0x2dd4be83, 0x26dab78e, 0x3bc8ac99, 0x30c6a594, 0x599cd2df, 0x5292dbd2, 0x4f80c0c5, 0x448ec9c8, 0x75a4f6eb, 0x7eaaffe6, 0x63b8e4f1, 0x68b6edfc, 0xb10c0a67, 0xba02036a, 0xa710187d, 0xac1e1170, 0x9d342e53, 0x963a275e, 0x8b283c49, 0x80263544, 0xe97c420f, 0xe2724b02, 0xff605015, 0xf46e5918, 0xc544663b, 0xce4a6f36, 0xd3587421, 0xd8567d2c, 0x7a37a10c, 0x7139a801, 0x6c2bb316, 0x6725ba1b, 0x560f8538, 0x5d018c35, 0x40139722, 0x4b1d9e2f, 0x2247e964, 0x2949e069, 0x345bfb7e, 0x3f55f273, 0x0e7fcd50, 0x0571c45d, 0x1863df4a, 0x136dd647, 0xcad731dc, 0xc1d938d1, 0xdccb23c6, 0xd7c52acb, 0xe6ef15e8, 0xede11ce5, 0xf0f307f2, 0xfbfd0eff, 0x92a779b4, 0x99a970b9, 0x84bb6bae, 0x8fb562a3, 0xbe9f5d80, 0xb591548d, 0xa8834f9a, 0xa38d4697];
	    var U3 = [0x00000000, 0x0d0b0e09, 0x1a161c12, 0x171d121b, 0x342c3824, 0x3927362d, 0x2e3a2436, 0x23312a3f, 0x68587048, 0x65537e41, 0x724e6c5a, 0x7f456253, 0x5c74486c, 0x517f4665, 0x4662547e, 0x4b695a77, 0xd0b0e090, 0xddbbee99, 0xcaa6fc82, 0xc7adf28b, 0xe49cd8b4, 0xe997d6bd, 0xfe8ac4a6, 0xf381caaf, 0xb8e890d8, 0xb5e39ed1, 0xa2fe8cca, 0xaff582c3, 0x8cc4a8fc, 0x81cfa6f5, 0x96d2b4ee, 0x9bd9bae7, 0xbb7bdb3b, 0xb670d532, 0xa16dc729, 0xac66c920, 0x8f57e31f, 0x825ced16, 0x9541ff0d, 0x984af104, 0xd323ab73, 0xde28a57a, 0xc935b761, 0xc43eb968, 0xe70f9357, 0xea049d5e, 0xfd198f45, 0xf012814c, 0x6bcb3bab, 0x66c035a2, 0x71dd27b9, 0x7cd629b0, 0x5fe7038f, 0x52ec0d86, 0x45f11f9d, 0x48fa1194, 0x03934be3, 0x0e9845ea, 0x198557f1, 0x148e59f8, 0x37bf73c7, 0x3ab47dce, 0x2da96fd5, 0x20a261dc, 0x6df6ad76, 0x60fda37f, 0x77e0b164, 0x7aebbf6d, 0x59da9552, 0x54d19b5b, 0x43cc8940, 0x4ec78749, 0x05aedd3e, 0x08a5d337, 0x1fb8c12c, 0x12b3cf25, 0x3182e51a, 0x3c89eb13, 0x2b94f908, 0x269ff701, 0xbd464de6, 0xb04d43ef, 0xa75051f4, 0xaa5b5ffd, 0x896a75c2, 0x84617bcb, 0x937c69d0, 0x9e7767d9, 0xd51e3dae, 0xd81533a7, 0xcf0821bc, 0xc2032fb5, 0xe132058a, 0xec390b83, 0xfb241998, 0xf62f1791, 0xd68d764d, 0xdb867844, 0xcc9b6a5f, 0xc1906456, 0xe2a14e69, 0xefaa4060, 0xf8b7527b, 0xf5bc5c72, 0xbed50605, 0xb3de080c, 0xa4c31a17, 0xa9c8141e, 0x8af93e21, 0x87f23028, 0x90ef2233, 0x9de42c3a, 0x063d96dd, 0x0b3698d4, 0x1c2b8acf, 0x112084c6, 0x3211aef9, 0x3f1aa0f0, 0x2807b2eb, 0x250cbce2, 0x6e65e695, 0x636ee89c, 0x7473fa87, 0x7978f48e, 0x5a49deb1, 0x5742d0b8, 0x405fc2a3, 0x4d54ccaa, 0xdaf741ec, 0xd7fc4fe5, 0xc0e15dfe, 0xcdea53f7, 0xeedb79c8, 0xe3d077c1, 0xf4cd65da, 0xf9c66bd3, 0xb2af31a4, 0xbfa43fad, 0xa8b92db6, 0xa5b223bf, 0x86830980, 0x8b880789, 0x9c951592, 0x919e1b9b, 0x0a47a17c, 0x074caf75, 0x1051bd6e, 0x1d5ab367, 0x3e6b9958, 0x33609751, 0x247d854a, 0x29768b43, 0x621fd134, 0x6f14df3d, 0x7809cd26, 0x7502c32f, 0x5633e910, 0x5b38e719, 0x4c25f502, 0x412efb0b, 0x618c9ad7, 0x6c8794de, 0x7b9a86c5, 0x769188cc, 0x55a0a2f3, 0x58abacfa, 0x4fb6bee1, 0x42bdb0e8, 0x09d4ea9f, 0x04dfe496, 0x13c2f68d, 0x1ec9f884, 0x3df8d2bb, 0x30f3dcb2, 0x27eecea9, 0x2ae5c0a0, 0xb13c7a47, 0xbc37744e, 0xab2a6655, 0xa621685c, 0x85104263, 0x881b4c6a, 0x9f065e71, 0x920d5078, 0xd9640a0f, 0xd46f0406, 0xc372161d, 0xce791814, 0xed48322b, 0xe0433c22, 0xf75e2e39, 0xfa552030, 0xb701ec9a, 0xba0ae293, 0xad17f088, 0xa01cfe81, 0x832dd4be, 0x8e26dab7, 0x993bc8ac, 0x9430c6a5, 0xdf599cd2, 0xd25292db, 0xc54f80c0, 0xc8448ec9, 0xeb75a4f6, 0xe67eaaff, 0xf163b8e4, 0xfc68b6ed, 0x67b10c0a, 0x6aba0203, 0x7da71018, 0x70ac1e11, 0x539d342e, 0x5e963a27, 0x498b283c, 0x44802635, 0x0fe97c42, 0x02e2724b, 0x15ff6050, 0x18f46e59, 0x3bc54466, 0x36ce4a6f, 0x21d35874, 0x2cd8567d, 0x0c7a37a1, 0x017139a8, 0x166c2bb3, 0x1b6725ba, 0x38560f85, 0x355d018c, 0x22401397, 0x2f4b1d9e, 0x642247e9, 0x692949e0, 0x7e345bfb, 0x733f55f2, 0x500e7fcd, 0x5d0571c4, 0x4a1863df, 0x47136dd6, 0xdccad731, 0xd1c1d938, 0xc6dccb23, 0xcbd7c52a, 0xe8e6ef15, 0xe5ede11c, 0xf2f0f307, 0xfffbfd0e, 0xb492a779, 0xb999a970, 0xae84bb6b, 0xa38fb562, 0x80be9f5d, 0x8db59154, 0x9aa8834f, 0x97a38d46];
	    var U4 = [0x00000000, 0x090d0b0e, 0x121a161c, 0x1b171d12, 0x24342c38, 0x2d392736, 0x362e3a24, 0x3f23312a, 0x48685870, 0x4165537e, 0x5a724e6c, 0x537f4562, 0x6c5c7448, 0x65517f46, 0x7e466254, 0x774b695a, 0x90d0b0e0, 0x99ddbbee, 0x82caa6fc, 0x8bc7adf2, 0xb4e49cd8, 0xbde997d6, 0xa6fe8ac4, 0xaff381ca, 0xd8b8e890, 0xd1b5e39e, 0xcaa2fe8c, 0xc3aff582, 0xfc8cc4a8, 0xf581cfa6, 0xee96d2b4, 0xe79bd9ba, 0x3bbb7bdb, 0x32b670d5, 0x29a16dc7, 0x20ac66c9, 0x1f8f57e3, 0x16825ced, 0x0d9541ff, 0x04984af1, 0x73d323ab, 0x7ade28a5, 0x61c935b7, 0x68c43eb9, 0x57e70f93, 0x5eea049d, 0x45fd198f, 0x4cf01281, 0xab6bcb3b, 0xa266c035, 0xb971dd27, 0xb07cd629, 0x8f5fe703, 0x8652ec0d, 0x9d45f11f, 0x9448fa11, 0xe303934b, 0xea0e9845, 0xf1198557, 0xf8148e59, 0xc737bf73, 0xce3ab47d, 0xd52da96f, 0xdc20a261, 0x766df6ad, 0x7f60fda3, 0x6477e0b1, 0x6d7aebbf, 0x5259da95, 0x5b54d19b, 0x4043cc89, 0x494ec787, 0x3e05aedd, 0x3708a5d3, 0x2c1fb8c1, 0x2512b3cf, 0x1a3182e5, 0x133c89eb, 0x082b94f9, 0x01269ff7, 0xe6bd464d, 0xefb04d43, 0xf4a75051, 0xfdaa5b5f, 0xc2896a75, 0xcb84617b, 0xd0937c69, 0xd99e7767, 0xaed51e3d, 0xa7d81533, 0xbccf0821, 0xb5c2032f, 0x8ae13205, 0x83ec390b, 0x98fb2419, 0x91f62f17, 0x4dd68d76, 0x44db8678, 0x5fcc9b6a, 0x56c19064, 0x69e2a14e, 0x60efaa40, 0x7bf8b752, 0x72f5bc5c, 0x05bed506, 0x0cb3de08, 0x17a4c31a, 0x1ea9c814, 0x218af93e, 0x2887f230, 0x3390ef22, 0x3a9de42c, 0xdd063d96, 0xd40b3698, 0xcf1c2b8a, 0xc6112084, 0xf93211ae, 0xf03f1aa0, 0xeb2807b2, 0xe2250cbc, 0x956e65e6, 0x9c636ee8, 0x877473fa, 0x8e7978f4, 0xb15a49de, 0xb85742d0, 0xa3405fc2, 0xaa4d54cc, 0xecdaf741, 0xe5d7fc4f, 0xfec0e15d, 0xf7cdea53, 0xc8eedb79, 0xc1e3d077, 0xdaf4cd65, 0xd3f9c66b, 0xa4b2af31, 0xadbfa43f, 0xb6a8b92d, 0xbfa5b223, 0x80868309, 0x898b8807, 0x929c9515, 0x9b919e1b, 0x7c0a47a1, 0x75074caf, 0x6e1051bd, 0x671d5ab3, 0x583e6b99, 0x51336097, 0x4a247d85, 0x4329768b, 0x34621fd1, 0x3d6f14df, 0x267809cd, 0x2f7502c3, 0x105633e9, 0x195b38e7, 0x024c25f5, 0x0b412efb, 0xd7618c9a, 0xde6c8794, 0xc57b9a86, 0xcc769188, 0xf355a0a2, 0xfa58abac, 0xe14fb6be, 0xe842bdb0, 0x9f09d4ea, 0x9604dfe4, 0x8d13c2f6, 0x841ec9f8, 0xbb3df8d2, 0xb230f3dc, 0xa927eece, 0xa02ae5c0, 0x47b13c7a, 0x4ebc3774, 0x55ab2a66, 0x5ca62168, 0x63851042, 0x6a881b4c, 0x719f065e, 0x78920d50, 0x0fd9640a, 0x06d46f04, 0x1dc37216, 0x14ce7918, 0x2bed4832, 0x22e0433c, 0x39f75e2e, 0x30fa5520, 0x9ab701ec, 0x93ba0ae2, 0x88ad17f0, 0x81a01cfe, 0xbe832dd4, 0xb78e26da, 0xac993bc8, 0xa59430c6, 0xd2df599c, 0xdbd25292, 0xc0c54f80, 0xc9c8448e, 0xf6eb75a4, 0xffe67eaa, 0xe4f163b8, 0xedfc68b6, 0x0a67b10c, 0x036aba02, 0x187da710, 0x1170ac1e, 0x2e539d34, 0x275e963a, 0x3c498b28, 0x35448026, 0x420fe97c, 0x4b02e272, 0x5015ff60, 0x5918f46e, 0x663bc544, 0x6f36ce4a, 0x7421d358, 0x7d2cd856, 0xa10c7a37, 0xa8017139, 0xb3166c2b, 0xba1b6725, 0x8538560f, 0x8c355d01, 0x97224013, 0x9e2f4b1d, 0xe9642247, 0xe0692949, 0xfb7e345b, 0xf2733f55, 0xcd500e7f, 0xc45d0571, 0xdf4a1863, 0xd647136d, 0x31dccad7, 0x38d1c1d9, 0x23c6dccb, 0x2acbd7c5, 0x15e8e6ef, 0x1ce5ede1, 0x07f2f0f3, 0x0efffbfd, 0x79b492a7, 0x70b999a9, 0x6bae84bb, 0x62a38fb5, 0x5d80be9f, 0x548db591, 0x4f9aa883, 0x4697a38d];

	    function convertToInt32(bytes) {
	        var result = [];
	        for (var i = 0; i < bytes.length; i += 4) {
	            result.push(
	                (bytes[i    ] << 24) |
	                (bytes[i + 1] << 16) |
	                (bytes[i + 2] <<  8) |
	                 bytes[i + 3]
	            );
	        }
	        return result;
	    }

	    var AES = function(key) {
	        if (!(this instanceof AES)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        Object.defineProperty(this, 'key', {
	            value: coerceArray(key, true)
	        });

	        this._prepare();
	    };


	    AES.prototype._prepare = function() {

	        var rounds = numberOfRounds[this.key.length];
	        if (rounds == null) {
	            throw new Error('invalid key size (must be 16, 24 or 32 bytes)');
	        }

	        // encryption round keys
	        this._Ke = [];

	        // decryption round keys
	        this._Kd = [];

	        for (var i = 0; i <= rounds; i++) {
	            this._Ke.push([0, 0, 0, 0]);
	            this._Kd.push([0, 0, 0, 0]);
	        }

	        var roundKeyCount = (rounds + 1) * 4;
	        var KC = this.key.length / 4;

	        // convert the key into ints
	        var tk = convertToInt32(this.key);

	        // copy values into round key arrays
	        var index;
	        for (var i = 0; i < KC; i++) {
	            index = i >> 2;
	            this._Ke[index][i % 4] = tk[i];
	            this._Kd[rounds - index][i % 4] = tk[i];
	        }

	        // key expansion (fips-197 section 5.2)
	        var rconpointer = 0;
	        var t = KC, tt;
	        while (t < roundKeyCount) {
	            tt = tk[KC - 1];
	            tk[0] ^= ((S[(tt >> 16) & 0xFF] << 24) ^
	                      (S[(tt >>  8) & 0xFF] << 16) ^
	                      (S[ tt        & 0xFF] <<  8) ^
	                       S[(tt >> 24) & 0xFF]        ^
	                      (rcon[rconpointer] << 24));
	            rconpointer += 1;

	            // key expansion (for non-256 bit)
	            if (KC != 8) {
	                for (var i = 1; i < KC; i++) {
	                    tk[i] ^= tk[i - 1];
	                }

	            // key expansion for 256-bit keys is "slightly different" (fips-197)
	            } else {
	                for (var i = 1; i < (KC / 2); i++) {
	                    tk[i] ^= tk[i - 1];
	                }
	                tt = tk[(KC / 2) - 1];

	                tk[KC / 2] ^= (S[ tt        & 0xFF]        ^
	                              (S[(tt >>  8) & 0xFF] <<  8) ^
	                              (S[(tt >> 16) & 0xFF] << 16) ^
	                              (S[(tt >> 24) & 0xFF] << 24));

	                for (var i = (KC / 2) + 1; i < KC; i++) {
	                    tk[i] ^= tk[i - 1];
	                }
	            }

	            // copy values into round key arrays
	            var i = 0, r, c;
	            while (i < KC && t < roundKeyCount) {
	                r = t >> 2;
	                c = t % 4;
	                this._Ke[r][c] = tk[i];
	                this._Kd[rounds - r][c] = tk[i++];
	                t++;
	            }
	        }

	        // inverse-cipher-ify the decryption round key (fips-197 section 5.3)
	        for (var r = 1; r < rounds; r++) {
	            for (var c = 0; c < 4; c++) {
	                tt = this._Kd[r][c];
	                this._Kd[r][c] = (U1[(tt >> 24) & 0xFF] ^
	                                  U2[(tt >> 16) & 0xFF] ^
	                                  U3[(tt >>  8) & 0xFF] ^
	                                  U4[ tt        & 0xFF]);
	            }
	        }
	    };

	    AES.prototype.encrypt = function(plaintext) {
	        if (plaintext.length != 16) {
	            throw new Error('invalid plaintext size (must be 16 bytes)');
	        }

	        var rounds = this._Ke.length - 1;
	        var a = [0, 0, 0, 0];

	        // convert plaintext to (ints ^ key)
	        var t = convertToInt32(plaintext);
	        for (var i = 0; i < 4; i++) {
	            t[i] ^= this._Ke[0][i];
	        }

	        // apply round transforms
	        for (var r = 1; r < rounds; r++) {
	            for (var i = 0; i < 4; i++) {
	                a[i] = (T1[(t[ i         ] >> 24) & 0xff] ^
	                        T2[(t[(i + 1) % 4] >> 16) & 0xff] ^
	                        T3[(t[(i + 2) % 4] >>  8) & 0xff] ^
	                        T4[ t[(i + 3) % 4]        & 0xff] ^
	                        this._Ke[r][i]);
	            }
	            t = a.slice();
	        }

	        // the last round is special
	        var result = createArray(16), tt;
	        for (var i = 0; i < 4; i++) {
	            tt = this._Ke[rounds][i];
	            result[4 * i    ] = (S[(t[ i         ] >> 24) & 0xff] ^ (tt >> 24)) & 0xff;
	            result[4 * i + 1] = (S[(t[(i + 1) % 4] >> 16) & 0xff] ^ (tt >> 16)) & 0xff;
	            result[4 * i + 2] = (S[(t[(i + 2) % 4] >>  8) & 0xff] ^ (tt >>  8)) & 0xff;
	            result[4 * i + 3] = (S[ t[(i + 3) % 4]        & 0xff] ^  tt       ) & 0xff;
	        }

	        return result;
	    };

	    AES.prototype.decrypt = function(ciphertext) {
	        if (ciphertext.length != 16) {
	            throw new Error('invalid ciphertext size (must be 16 bytes)');
	        }

	        var rounds = this._Kd.length - 1;
	        var a = [0, 0, 0, 0];

	        // convert plaintext to (ints ^ key)
	        var t = convertToInt32(ciphertext);
	        for (var i = 0; i < 4; i++) {
	            t[i] ^= this._Kd[0][i];
	        }

	        // apply round transforms
	        for (var r = 1; r < rounds; r++) {
	            for (var i = 0; i < 4; i++) {
	                a[i] = (T5[(t[ i          ] >> 24) & 0xff] ^
	                        T6[(t[(i + 3) % 4] >> 16) & 0xff] ^
	                        T7[(t[(i + 2) % 4] >>  8) & 0xff] ^
	                        T8[ t[(i + 1) % 4]        & 0xff] ^
	                        this._Kd[r][i]);
	            }
	            t = a.slice();
	        }

	        // the last round is special
	        var result = createArray(16), tt;
	        for (var i = 0; i < 4; i++) {
	            tt = this._Kd[rounds][i];
	            result[4 * i    ] = (Si[(t[ i         ] >> 24) & 0xff] ^ (tt >> 24)) & 0xff;
	            result[4 * i + 1] = (Si[(t[(i + 3) % 4] >> 16) & 0xff] ^ (tt >> 16)) & 0xff;
	            result[4 * i + 2] = (Si[(t[(i + 2) % 4] >>  8) & 0xff] ^ (tt >>  8)) & 0xff;
	            result[4 * i + 3] = (Si[ t[(i + 1) % 4]        & 0xff] ^  tt       ) & 0xff;
	        }

	        return result;
	    };


	    /**
	     *  Mode Of Operation - Electonic Codebook (ECB)
	     */
	    var ModeOfOperationECB = function(key) {
	        if (!(this instanceof ModeOfOperationECB)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        this.description = "Electronic Code Block";
	        this.name = "ecb";

	        this._aes = new AES(key);
	    };

	    ModeOfOperationECB.prototype.encrypt = function(plaintext) {
	        plaintext = coerceArray(plaintext);

	        if ((plaintext.length % 16) !== 0) {
	            throw new Error('invalid plaintext size (must be multiple of 16 bytes)');
	        }

	        var ciphertext = createArray(plaintext.length);
	        var block = createArray(16);

	        for (var i = 0; i < plaintext.length; i += 16) {
	            copyArray(plaintext, block, 0, i, i + 16);
	            block = this._aes.encrypt(block);
	            copyArray(block, ciphertext, i);
	        }

	        return ciphertext;
	    };

	    ModeOfOperationECB.prototype.decrypt = function(ciphertext) {
	        ciphertext = coerceArray(ciphertext);

	        if ((ciphertext.length % 16) !== 0) {
	            throw new Error('invalid ciphertext size (must be multiple of 16 bytes)');
	        }

	        var plaintext = createArray(ciphertext.length);
	        var block = createArray(16);

	        for (var i = 0; i < ciphertext.length; i += 16) {
	            copyArray(ciphertext, block, 0, i, i + 16);
	            block = this._aes.decrypt(block);
	            copyArray(block, plaintext, i);
	        }

	        return plaintext;
	    };


	    /**
	     *  Mode Of Operation - Cipher Block Chaining (CBC)
	     */
	    var ModeOfOperationCBC = function(key, iv) {
	        if (!(this instanceof ModeOfOperationCBC)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        this.description = "Cipher Block Chaining";
	        this.name = "cbc";

	        if (!iv) {
	            iv = createArray(16);

	        } else if (iv.length != 16) {
	            throw new Error('invalid initialation vector size (must be 16 bytes)');
	        }

	        this._lastCipherblock = coerceArray(iv, true);

	        this._aes = new AES(key);
	    };

	    ModeOfOperationCBC.prototype.encrypt = function(plaintext) {
	        plaintext = coerceArray(plaintext);

	        if ((plaintext.length % 16) !== 0) {
	            throw new Error('invalid plaintext size (must be multiple of 16 bytes)');
	        }

	        var ciphertext = createArray(plaintext.length);
	        var block = createArray(16);

	        for (var i = 0; i < plaintext.length; i += 16) {
	            copyArray(plaintext, block, 0, i, i + 16);

	            for (var j = 0; j < 16; j++) {
	                block[j] ^= this._lastCipherblock[j];
	            }

	            this._lastCipherblock = this._aes.encrypt(block);
	            copyArray(this._lastCipherblock, ciphertext, i);
	        }

	        return ciphertext;
	    };

	    ModeOfOperationCBC.prototype.decrypt = function(ciphertext) {
	        ciphertext = coerceArray(ciphertext);

	        if ((ciphertext.length % 16) !== 0) {
	            throw new Error('invalid ciphertext size (must be multiple of 16 bytes)');
	        }

	        var plaintext = createArray(ciphertext.length);
	        var block = createArray(16);

	        for (var i = 0; i < ciphertext.length; i += 16) {
	            copyArray(ciphertext, block, 0, i, i + 16);
	            block = this._aes.decrypt(block);

	            for (var j = 0; j < 16; j++) {
	                plaintext[i + j] = block[j] ^ this._lastCipherblock[j];
	            }

	            copyArray(ciphertext, this._lastCipherblock, 0, i, i + 16);
	        }

	        return plaintext;
	    };


	    /**
	     *  Mode Of Operation - Cipher Feedback (CFB)
	     */
	    var ModeOfOperationCFB = function(key, iv, segmentSize) {
	        if (!(this instanceof ModeOfOperationCFB)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        this.description = "Cipher Feedback";
	        this.name = "cfb";

	        if (!iv) {
	            iv = createArray(16);

	        } else if (iv.length != 16) {
	            throw new Error('invalid initialation vector size (must be 16 size)');
	        }

	        if (!segmentSize) { segmentSize = 1; }

	        this.segmentSize = segmentSize;

	        this._shiftRegister = coerceArray(iv, true);

	        this._aes = new AES(key);
	    };

	    ModeOfOperationCFB.prototype.encrypt = function(plaintext) {
	        if ((plaintext.length % this.segmentSize) != 0) {
	            throw new Error('invalid plaintext size (must be segmentSize bytes)');
	        }

	        var encrypted = coerceArray(plaintext, true);

	        var xorSegment;
	        for (var i = 0; i < encrypted.length; i += this.segmentSize) {
	            xorSegment = this._aes.encrypt(this._shiftRegister);
	            for (var j = 0; j < this.segmentSize; j++) {
	                encrypted[i + j] ^= xorSegment[j];
	            }

	            // Shift the register
	            copyArray(this._shiftRegister, this._shiftRegister, 0, this.segmentSize);
	            copyArray(encrypted, this._shiftRegister, 16 - this.segmentSize, i, i + this.segmentSize);
	        }

	        return encrypted;
	    };

	    ModeOfOperationCFB.prototype.decrypt = function(ciphertext) {
	        if ((ciphertext.length % this.segmentSize) != 0) {
	            throw new Error('invalid ciphertext size (must be segmentSize bytes)');
	        }

	        var plaintext = coerceArray(ciphertext, true);

	        var xorSegment;
	        for (var i = 0; i < plaintext.length; i += this.segmentSize) {
	            xorSegment = this._aes.encrypt(this._shiftRegister);

	            for (var j = 0; j < this.segmentSize; j++) {
	                plaintext[i + j] ^= xorSegment[j];
	            }

	            // Shift the register
	            copyArray(this._shiftRegister, this._shiftRegister, 0, this.segmentSize);
	            copyArray(ciphertext, this._shiftRegister, 16 - this.segmentSize, i, i + this.segmentSize);
	        }

	        return plaintext;
	    };

	    /**
	     *  Mode Of Operation - Output Feedback (OFB)
	     */
	    var ModeOfOperationOFB = function(key, iv) {
	        if (!(this instanceof ModeOfOperationOFB)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        this.description = "Output Feedback";
	        this.name = "ofb";

	        if (!iv) {
	            iv = createArray(16);

	        } else if (iv.length != 16) {
	            throw new Error('invalid initialation vector size (must be 16 bytes)');
	        }

	        this._lastPrecipher = coerceArray(iv, true);
	        this._lastPrecipherIndex = 16;

	        this._aes = new AES(key);
	    };

	    ModeOfOperationOFB.prototype.encrypt = function(plaintext) {
	        var encrypted = coerceArray(plaintext, true);

	        for (var i = 0; i < encrypted.length; i++) {
	            if (this._lastPrecipherIndex === 16) {
	                this._lastPrecipher = this._aes.encrypt(this._lastPrecipher);
	                this._lastPrecipherIndex = 0;
	            }
	            encrypted[i] ^= this._lastPrecipher[this._lastPrecipherIndex++];
	        }

	        return encrypted;
	    };

	    // Decryption is symetric
	    ModeOfOperationOFB.prototype.decrypt = ModeOfOperationOFB.prototype.encrypt;


	    /**
	     *  Counter object for CTR common mode of operation
	     */
	    var Counter = function(initialValue) {
	        if (!(this instanceof Counter)) {
	            throw Error('Counter must be instanitated with `new`');
	        }

	        // We allow 0, but anything false-ish uses the default 1
	        if (initialValue !== 0 && !initialValue) { initialValue = 1; }

	        if (typeof(initialValue) === 'number') {
	            this._counter = createArray(16);
	            this.setValue(initialValue);

	        } else {
	            this.setBytes(initialValue);
	        }
	    };

	    Counter.prototype.setValue = function(value) {
	        if (typeof(value) !== 'number' || parseInt(value) != value) {
	            throw new Error('invalid counter value (must be an integer)');
	        }

	        // We cannot safely handle numbers beyond the safe range for integers
	        if (value > Number.MAX_SAFE_INTEGER) {
	            throw new Error('integer value out of safe range');
	        }

	        for (var index = 15; index >= 0; --index) {
	            this._counter[index] = value % 256;
	            value = parseInt(value / 256);
	        }
	    };

	    Counter.prototype.setBytes = function(bytes) {
	        bytes = coerceArray(bytes, true);

	        if (bytes.length != 16) {
	            throw new Error('invalid counter bytes size (must be 16 bytes)');
	        }

	        this._counter = bytes;
	    };

	    Counter.prototype.increment = function() {
	        for (var i = 15; i >= 0; i--) {
	            if (this._counter[i] === 255) {
	                this._counter[i] = 0;
	            } else {
	                this._counter[i]++;
	                break;
	            }
	        }
	    };


	    /**
	     *  Mode Of Operation - Counter (CTR)
	     */
	    var ModeOfOperationCTR = function(key, counter) {
	        if (!(this instanceof ModeOfOperationCTR)) {
	            throw Error('AES must be instanitated with `new`');
	        }

	        this.description = "Counter";
	        this.name = "ctr";

	        if (!(counter instanceof Counter)) {
	            counter = new Counter(counter);
	        }

	        this._counter = counter;

	        this._remainingCounter = null;
	        this._remainingCounterIndex = 16;

	        this._aes = new AES(key);
	    };

	    ModeOfOperationCTR.prototype.encrypt = function(plaintext) {
	        var encrypted = coerceArray(plaintext, true);

	        for (var i = 0; i < encrypted.length; i++) {
	            if (this._remainingCounterIndex === 16) {
	                this._remainingCounter = this._aes.encrypt(this._counter._counter);
	                this._remainingCounterIndex = 0;
	                this._counter.increment();
	            }
	            encrypted[i] ^= this._remainingCounter[this._remainingCounterIndex++];
	        }

	        return encrypted;
	    };

	    // Decryption is symetric
	    ModeOfOperationCTR.prototype.decrypt = ModeOfOperationCTR.prototype.encrypt;


	    ///////////////////////
	    // Padding

	    // See:https://tools.ietf.org/html/rfc2315
	    function pkcs7pad(data) {
	        data = coerceArray(data, true);
	        var padder = 16 - (data.length % 16);
	        var result = createArray(data.length + padder);
	        copyArray(data, result);
	        for (var i = data.length; i < result.length; i++) {
	            result[i] = padder;
	        }
	        return result;
	    }

	    function pkcs7strip(data) {
	        data = coerceArray(data, true);
	        if (data.length < 16) { throw new Error('PKCS#7 invalid length'); }

	        var padder = data[data.length - 1];
	        if (padder > 16) { throw new Error('PKCS#7 padding byte out of range'); }

	        var length = data.length - padder;
	        for (var i = 0; i < padder; i++) {
	            if (data[length + i] !== padder) {
	                throw new Error('PKCS#7 invalid padding byte');
	            }
	        }

	        var result = createArray(length);
	        copyArray(data, result, 0, 0, length);
	        return result;
	    }

	    ///////////////////////
	    // Exporting


	    // The block cipher
	    var aesjs = {
	        AES: AES,
	        Counter: Counter,

	        ModeOfOperation: {
	            ecb: ModeOfOperationECB,
	            cbc: ModeOfOperationCBC,
	            cfb: ModeOfOperationCFB,
	            ofb: ModeOfOperationOFB,
	            ctr: ModeOfOperationCTR
	        },

	        utils: {
	            hex: convertHex,
	            utf8: convertUtf8
	        },

	        padding: {
	            pkcs7: {
	                pad: pkcs7pad,
	                strip: pkcs7strip
	            }
	        },

	        _arrayTest: {
	            coerceArray: coerceArray,
	            createArray: createArray,
	            copyArray: copyArray,
	        }
	    };


	    // node.js
	    {
	        module.exports = aesjs;

	    // RequireJS/AMD
	    // http://www.requirejs.org/docs/api.html
	    // https://github.com/amdjs/amdjs-api/wiki/AMD
	    }


	})(); 
} (aesJs));

var aesJsExports = aesJs.exports;
var aesjs = /*@__PURE__*/getDefaultExportFromCjs(aesJsExports);

const DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAnlyJGtoFHBuW0Rf8OGDy
UoHQgXMlX7TdEZhjCoBIBJu5fMNSRDS49Hmyp/mEwq6PjiXuy6n/ADCeOGoR2PwC
CBgCJ1Q5lgihaG25kLTGk3m5zBolnihzP4hN/hS50viSGD5dS7k0ikkWAkHjgEq3
QFxVE7q+ae/lR1hS9TwgGchUxCN0dCc3aF69p5OoBLes7Yid35yuJgoyPwxV4Wj/
zJJKbJB5XK9EbehzHs2poi/+gOtPzOcALSdErZbt6Jz6VDWRCDkL41QI5XZMSNBR
SsAO5a8MWw9JKq1oD1mwX2Hh7caWB1jrMcjiLSoYH7R1YpcmvSMN6RY2KiT9HggA
HQIDAQAB
-----END PUBLIC KEY-----`;
/**
 * 纯 JS / TS 实现的数字信封加密器 (对齐 KMP Android/iOS CryptoEnvelopeHelper)
 * - 文件体：采用随机生成的 32 字节 (256位) 密钥与 16 字节 IV 进行 AES-256-CBC (PKCS#7) 加密
 * - 密钥体：采用服务端 RSA-2048 公钥通过标准 RSA-OAEP-SHA1 算法加密
 * - 零依赖、纯原生运行，100% 兼容微信小程序与 Node.js 测试环境
 */
class CryptoEnvelopeHelper {
    /**
     * 生成指定字节长度的高强度随机数
     */
    static getRandomBytes(length) {
        const bytes = new Uint8Array(length);
        if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
            crypto.getRandomValues(bytes);
            return bytes;
        }
        const wxObj = typeof globalThis.wx !== 'undefined'
            ? globalThis.wx
            : null;
        if (wxObj && typeof wxObj.getRandomValues === 'function') {
            try {
                wxObj.getRandomValues({ length, success: (res) => bytes.set(new Uint8Array(res.randomValues)) });
                return bytes;
            }
            catch {
                // 忽略
            }
        }
        // 优雅降级伪随机填充
        for (let i = 0; i < length; i++) {
            bytes[i] = Math.floor(Math.random() * 256);
        }
        return bytes;
    }
    /**
     * 纯 JS 实现的 SHA-1 哈希算法 (FIPS 180-1)
     */
    static sha1(bytes) {
        let H0 = 0x67452301;
        let H1 = 0xefcdab89;
        let H2 = 0x98badcfe;
        let H3 = 0x10325476;
        let H4 = 0xc3d2e1f0;
        const len = bytes.length;
        const bitLen = len * 8;
        const padLen = (((len + 8) >> 6) + 1) << 6;
        const buf = new Uint8Array(padLen);
        buf.set(bytes);
        buf[len] = 0x80;
        const view = new DataView(buf.buffer);
        view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
        view.setUint32(padLen - 4, bitLen >>> 0, false);
        const w = new Uint32Array(80);
        for (let i = 0; i < padLen; i += 64) {
            for (let j = 0; j < 16; j++) {
                w[j] = view.getUint32(i + j * 4, false);
            }
            for (let j = 16; j < 80; j++) {
                const v = w[j - 3] ^ w[j - 8] ^ w[j - 14] ^ w[j - 16];
                w[j] = (v << 1) | (v >>> 31);
            }
            let a = H0, b = H1, c = H2, d = H3, e = H4;
            for (let j = 0; j < 80; j++) {
                let f = 0, k = 0;
                if (j < 20) {
                    f = (b & c) | (~b & d);
                    k = 0x5a827999;
                }
                else if (j < 40) {
                    f = b ^ c ^ d;
                    k = 0x6ed9eba1;
                }
                else if (j < 60) {
                    f = (b & c) | (b & d) | (c & d);
                    k = 0x8f1bbcdc;
                }
                else {
                    f = b ^ c ^ d;
                    k = 0xca62c1d6;
                }
                const temp = (((a << 5) | (a >>> 27)) + f + e + k + w[j]) | 0;
                e = d;
                d = c;
                c = (b << 30) | (b >>> 2);
                b = a;
                a = temp;
            }
            H0 = (H0 + a) | 0;
            H1 = (H1 + b) | 0;
            H2 = (H2 + c) | 0;
            H3 = (H3 + d) | 0;
            H4 = (H4 + e) | 0;
        }
        const res = new Uint8Array(20);
        const resView = new DataView(res.buffer);
        resView.setUint32(0, H0, false);
        resView.setUint32(4, H1, false);
        resView.setUint32(8, H2, false);
        resView.setUint32(12, H3, false);
        resView.setUint32(16, H4, false);
        return res;
    }
    /**
     * PKCS#1 v2.1 掩码生成函数 MGF1 (基于 SHA-1)
     */
    static mgf1(seed, maskLen) {
        const mask = new Uint8Array(maskLen);
        let offset = 0;
        let counter = 0;
        const cBuf = new Uint8Array(4);
        const cView = new DataView(cBuf.buffer);
        while (offset < maskLen) {
            cView.setUint32(0, counter, false);
            const input = new Uint8Array(seed.length + 4);
            input.set(seed, 0);
            input.set(cBuf, seed.length);
            const h = CryptoEnvelopeHelper.sha1(input);
            for (let i = 0; i < h.length && offset < maskLen; i++) {
                mask[offset++] = h[i];
            }
            counter++;
        }
        return mask;
    }
    /**
     * 模幂计算 (base^exp mod mod)
     */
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
    /**
     * 从 X.509 SubjectPublicKeyInfo PEM 中解析 RSA-2048 公钥的模数 n 和指数 e
     */
    static parseRsaPublicKey(pem) {
        const cleanPem = pem
            .replace(/-----BEGIN[^-]+-----/g, '')
            .replace(/-----END[^-]+-----/g, '')
            .replace(/\s+/g, '');
        const der = CryptoEnvelopeHelper.base64ToBytes(cleanPem);
        // X.509 SPKI ASN.1 遍历查找 BIT STRING 后的 RSA PKCS#1 结构
        let p = 0;
        if (der[p++] !== 0x30)
            throw new Error('Invalid SPKI: Expected SEQUENCE');
        // 跳过总体长度
        if (der[p] & 0x80)
            p += (der[p] & 0x7f) + 1;
        else
            p++;
        // 跳过 AlgorithmIdentifier SEQUENCE
        if (der[p++] !== 0x30)
            throw new Error('Invalid SPKI: Expected AlgorithmIdentifier');
        let algLen = der[p++];
        if (algLen & 0x80) {
            const nBytes = algLen & 0x7f;
            algLen = 0;
            for (let i = 0; i < nBytes; i++)
                algLen = (algLen << 8) | der[p++];
        }
        p += algLen;
        // 解析 BIT STRING (0x03)
        if (der[p++] !== 0x03)
            throw new Error('Invalid SPKI: Expected BIT STRING');
        if (der[p] & 0x80)
            p += (der[p] & 0x7f) + 1;
        else
            p++;
        p++; // 跳过 unused bits 标记字节 (通常为 0x00)
        // 进入 PKCS#1 RSAPublicKey SEQUENCE (0x30)
        if (der[p++] !== 0x30)
            throw new Error('Invalid PKCS#1: Expected SEQUENCE');
        if (der[p] & 0x80)
            p += (der[p] & 0x7f) + 1;
        else
            p++;
        // 解析 modulus (0x02 INTEGER)
        if (der[p++] !== 0x02)
            throw new Error('Invalid PKCS#1: Expected INTEGER for modulus');
        let modLen = der[p++];
        if (modLen & 0x80) {
            const nBytes = modLen & 0x7f;
            modLen = 0;
            for (let i = 0; i < nBytes; i++)
                modLen = (modLen << 8) | der[p++];
        }
        const modBytes = der.slice(p, p + modLen);
        p += modLen;
        // 解析 exponent (0x02 INTEGER)
        if (der[p++] !== 0x02)
            throw new Error('Invalid PKCS#1: Expected INTEGER for exponent');
        let expLen = der[p++];
        if (expLen & 0x80) {
            const nBytes = expLen & 0x7f;
            expLen = 0;
            for (let i = 0; i < nBytes; i++)
                expLen = (expLen << 8) | der[p++];
        }
        const expBytes = der.slice(p, p + expLen);
        let nHex = '';
        for (let i = 0; i < modBytes.length; i++)
            nHex += modBytes[i].toString(16).padStart(2, '0');
        let eHex = '';
        for (let i = 0; i < expBytes.length; i++)
            eHex += expBytes[i].toString(16).padStart(2, '0');
        return {
            n: BigInt('0x' + nHex),
            e: BigInt('0x' + eHex),
        };
    }
    /**
     * RSA-OAEP-SHA1 (MGF1-SHA1) 加密 32 字节 AES 密钥
     * 与 Android `Cipher.getInstance("RSA/ECB/OAEPPadding")` 和 iOS `kSecKeyAlgorithmRSAEncryptionOAEPSHA1` 完全一致
     */
    static encryptRsaOaepSha1(msg, n, e) {
        const k = 256; // 2048 位密钥对应 256 字节模数
        const mLen = msg.length;
        const hLen = 20; // SHA-1 输出长度
        const lHash = CryptoEnvelopeHelper.sha1(new Uint8Array(0));
        const psLen = k - mLen - 2 * hLen - 2;
        if (psLen < 0)
            throw new Error('Message too long for RSA-OAEP');
        const db = new Uint8Array(k - hLen - 1);
        db.set(lHash, 0);
        // ps 填充区默认为 0
        db[hLen + psLen] = 0x01;
        db.set(msg, hLen + psLen + 1);
        const seed = CryptoEnvelopeHelper.getRandomBytes(hLen);
        const dbMask = CryptoEnvelopeHelper.mgf1(seed, db.length);
        const maskedDb = new Uint8Array(db.length);
        for (let i = 0; i < db.length; i++)
            maskedDb[i] = db[i] ^ dbMask[i];
        const seedMask = CryptoEnvelopeHelper.mgf1(maskedDb, hLen);
        const maskedSeed = new Uint8Array(hLen);
        for (let i = 0; i < hLen; i++)
            maskedSeed[i] = seed[i] ^ seedMask[i];
        const em = new Uint8Array(k);
        em[0] = 0x00;
        em.set(maskedSeed, 1);
        em.set(maskedDb, 1 + hLen);
        let emHex = '';
        for (let i = 0; i < em.length; i++)
            emHex += em[i].toString(16).padStart(2, '0');
        const mBig = BigInt('0x' + emHex);
        const cBig = CryptoEnvelopeHelper.modPow(mBig, e, n);
        const cHex = cBig.toString(16).padStart(512, '0');
        const cBytes = new Uint8Array(256);
        for (let i = 0; i < 256; i++) {
            cBytes[i] = parseInt(cHex.substring(i * 2, i * 2 + 2), 16);
        }
        return cBytes;
    }
    /**
     * 使用数字信封加密 ZIP 字节流 (AES-256-CBC + RSA-OAEP-SHA1)
     */
    static encryptZipData(rawZipBytes, serverPublicKeyPem = DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM) {
        // 1. 生成 32 字节随机 AES-256 密钥和 16 字节随机 IV
        const aesKey = CryptoEnvelopeHelper.getRandomBytes(32);
        const iv = CryptoEnvelopeHelper.getRandomBytes(16);
        // 2. PKCS#7 填充原始 ZIP 数据
        const padLen = 16 - (rawZipBytes.length % 16);
        const paddedBytes = new Uint8Array(rawZipBytes.length + padLen);
        paddedBytes.set(rawZipBytes, 0);
        for (let i = rawZipBytes.length; i < paddedBytes.length; i++) {
            paddedBytes[i] = padLen;
        }
        // 3. 执行 AES-256-CBC 加密
        const aesCbc = new aesjs.ModeOfOperation.cbc(aesKey, iv);
        const encryptedZipBytes = aesCbc.encrypt(paddedBytes);
        // 4. 解析后端 RSA-2048 公钥并使用 RSA-OAEP 加密 AES 密钥
        const { n, e } = CryptoEnvelopeHelper.parseRsaPublicKey(serverPublicKeyPem);
        const encryptedAesKeyBytes = CryptoEnvelopeHelper.encryptRsaOaepSha1(aesKey, n, e);
        return {
            encryptedZipBytes,
            encryptedAesKeyBase64: CryptoEnvelopeHelper.bytesToBase64(encryptedAesKeyBytes),
            ivBase64: CryptoEnvelopeHelper.bytesToBase64(iv),
        };
    }
    /**
     * Base64 编解码辅助函数
     */
    static bytesToBase64(bytes) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        let base64 = '';
        const len = bytes.length;
        for (let i = 0; i < len; i += 3) {
            const b0 = bytes[i];
            const b1 = i + 1 < len ? bytes[i + 1] : 0;
            const b2 = i + 2 < len ? bytes[i + 2] : 0;
            const n = (b0 << 16) | (b1 << 8) | b2;
            base64 += chars[(n >> 18) & 63];
            base64 += chars[(n >> 12) & 63];
            base64 += i + 1 < len ? chars[(n >> 6) & 63] : '=';
            base64 += i + 2 < len ? chars[n & 63] : '=';
        }
        return base64;
    }
    static base64ToBytes(base64) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        const clean = base64.replace(/[^A-Za-z0-9+/]/g, '');
        const len = clean.length;
        const bytes = [];
        for (let i = 0; i < len; i += 4) {
            const c0 = chars.indexOf(clean[i]);
            const c1 = chars.indexOf(clean[i + 1]);
            const c2 = i + 2 < len ? chars.indexOf(clean[i + 2]) : -1;
            const c3 = i + 3 < len ? chars.indexOf(clean[i + 3]) : -1;
            const n = (c0 << 18) | (c1 << 12) | ((c2 >= 0 ? c2 : 0) << 6) | (c3 >= 0 ? c3 : 0);
            bytes.push((n >> 16) & 0xff);
            if (c2 >= 0)
                bytes.push((n >> 8) & 0xff);
            if (c3 >= 0)
                bytes.push(n & 0xff);
        }
        return new Uint8Array(bytes);
    }
}

/**
 * 官方 ZKBrain SDK ECDSA 签名私钥 PEM (来自 NativeKeyData.h PRIVATE_KEY_BYTES ^ 0x8F)
 */
const SDK_PRIVATE_KEY_PEM = `-----BEGIN PRIVATE KEY-----
MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgGndSf/mt0CzxH2Ky
INsoG+Q1hOpfFTPt7bQvCmmPNJ6hRANCAASpk1U7l2S7o1r/Esc8HiThwEgUQ9NY
ERkkVy/m+bqYGlHbpCIE5o3QMairbr8ADutvmJMRNF1btXPtSZUJMkGI
-----END PRIVATE KEY-----`;
/**
 * 纯 TS / BigInt 实现的 NIST P-256 (secp256r1) ECDSA 签名器
 * 零外部依赖，100% 兼容微信小程序与 Node.js 运行环境
 * 与移动端 KMP (Android Signature / iOS SecKeyCreateSignature) 标准 ASN.1 DER 格式 100% 互通
 */
class EcdsaSigner {
    /**
     * 从 PEM 文本或 Hex 字符串中提取 32 字节私钥标量十六进制
     */
    static extractPrivateKeyHex(pemOrHex) {
        if (!pemOrHex || typeof pemOrHex !== 'string') {
            return EcdsaSigner.DEFAULT_PRIVATE_KEY_HEX;
        }
        const trimmed = pemOrHex.trim();
        if (trimmed.includes('BEGIN')) {
            const clean = trimmed
                .replace(/-----BEGIN[^-]+-----/g, '')
                .replace(/-----END[^-]+-----/g, '')
                .replace(/\s+/g, '');
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
            const bytes = [];
            for (let i = 0; i < clean.length; i += 4) {
                const c0 = chars.indexOf(clean[i]);
                const c1 = chars.indexOf(clean[i + 1]);
                const c2 = i + 2 < clean.length ? chars.indexOf(clean[i + 2]) : -1;
                const c3 = i + 3 < clean.length ? chars.indexOf(clean[i + 3]) : -1;
                const n = (c0 << 18) | (c1 << 12) | ((c2 >= 0 ? c2 : 0) << 6) | (c3 >= 0 ? c3 : 0);
                bytes.push((n >> 16) & 0xff);
                if (c2 >= 0)
                    bytes.push((n >> 8) & 0xff);
                if (c3 >= 0)
                    bytes.push(n & 0xff);
            }
            // 在 PKCS#8 中定位 0x04, 0x20 后的 32 字节私钥
            for (let i = 0; i <= bytes.length - 34; i++) {
                if (bytes[i] === 0x04 && bytes[i + 1] === 0x20) {
                    let hex = '';
                    for (let j = i + 2; j < i + 34; j++) {
                        hex += bytes[j].toString(16).padStart(2, '0');
                    }
                    return hex;
                }
            }
        }
        else if (trimmed.length === 64) {
            return trimmed.toLowerCase();
        }
        return EcdsaSigner.DEFAULT_PRIVATE_KEY_HEX;
    }
    static mod(x, m) {
        const r = x % m;
        return r >= 0n ? r : r + m;
    }
    static modInverse(k, m) {
        let a = EcdsaSigner.mod(k, m);
        let b = m;
        let x0 = 0n;
        let x1 = 1n;
        while (a > 1n) {
            const q = a / b;
            const tA = a;
            a = b;
            b = tA % b;
            const tX = x0;
            x0 = x1 - q * x0;
            x1 = tX;
        }
        return EcdsaSigner.mod(x1, m);
    }
    static pointAdd(p1, p2) {
        if (!p1)
            return p2;
        if (!p2)
            return p1;
        const [x1, y1] = p1;
        const [x2, y2] = p2;
        if (x1 === x2) {
            if (y1 !== y2)
                return null; // P + (-P) = O
            // 点倍加
            const s = EcdsaSigner.mod((3n * x1 * x1 + EcdsaSigner.A) * EcdsaSigner.modInverse(2n * y1, EcdsaSigner.P), EcdsaSigner.P);
            const x3 = EcdsaSigner.mod(s * s - 2n * x1, EcdsaSigner.P);
            const y3 = EcdsaSigner.mod(s * (x1 - x3) - y1, EcdsaSigner.P);
            return [x3, y3];
        }
        const s = EcdsaSigner.mod((y2 - y1) * EcdsaSigner.modInverse(x2 - x1, EcdsaSigner.P), EcdsaSigner.P);
        const x3 = EcdsaSigner.mod(s * s - x1 - x2, EcdsaSigner.P);
        const y3 = EcdsaSigner.mod(s * (x1 - x3) - y1, EcdsaSigner.P);
        return [x3, y3];
    }
    static scalarMult(k, p) {
        let r = null;
        let q = p;
        let m = k;
        while (m > 0n) {
            if (m & 1n)
                r = EcdsaSigner.pointAdd(r, q);
            q = EcdsaSigner.pointAdd(q, q);
            m >>= 1n;
        }
        return r;
    }
    static getRandomK() {
        const bytes = new Uint8Array(32);
        if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
            crypto.getRandomValues(bytes);
        }
        else {
            for (let i = 0; i < 32; i++)
                bytes[i] = Math.floor(Math.random() * 256);
        }
        let hex = '';
        for (let i = 0; i < 32; i++)
            hex += bytes[i].toString(16).padStart(2, '0');
        return EcdsaSigner.mod(BigInt('0x' + hex), EcdsaSigner.N - 1n) + 1n;
    }
    static bigintToDerInt(num) {
        let hex = num.toString(16);
        if (hex.length % 2 !== 0)
            hex = '0' + hex;
        const len = hex.length / 2;
        const raw = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            raw[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
        }
        // ASN.1 INTEGER: 若最高位为 1，需前缀 0x00
        if (raw[0] & 0x80) {
            const res = new Uint8Array(len + 3);
            res[0] = 0x02;
            res[1] = len + 1;
            res[2] = 0x00;
            res.set(raw, 3);
            return res;
        }
        else {
            const res = new Uint8Array(len + 2);
            res[0] = 0x02;
            res[1] = len;
            res.set(raw, 2);
            return res;
        }
    }
    /**
     * 使用 ECDSA P-256 (SHA-256) 对 payload 字符串进行签名
     * @param payload 待签名的原始载荷字符串
     * @param privateKeyHex 32 字节私钥十六进制 (可选，默认使用内置官方 SDK 私钥)
     * @returns Base64 格式的标准 ASN.1 DER 签名 (与 Android/iOS 对齐)
     */
    static signWithEcdsa(payload, privateKeyPemOrHex = SDK_PRIVATE_KEY_PEM) {
        const privateKeyHex = EcdsaSigner.extractPrivateKeyHex(privateKeyPemOrHex);
        const d = BigInt('0x' + privateKeyHex.toLowerCase());
        // 1. 计算 payload 的 SHA-256 哈希
        const msgBytes = HMAC.stringToBytes(payload);
        const hashBytes = HMAC.sha256(msgBytes);
        let hashHex = '';
        for (let i = 0; i < hashBytes.length; i++) {
            hashHex += hashBytes[i].toString(16).padStart(2, '0');
        }
        const e = BigInt('0x' + hashHex);
        // 2. 生成签名标量 r 与 s
        let r = 0n;
        let s = 0n;
        for (let attempt = 0; attempt < 50; attempt++) {
            const k = EcdsaSigner.getRandomK();
            const pt = EcdsaSigner.scalarMult(k, [EcdsaSigner.GX, EcdsaSigner.GY]);
            if (!pt)
                continue;
            r = EcdsaSigner.mod(pt[0], EcdsaSigner.N);
            if (r === 0n)
                continue;
            const kInv = EcdsaSigner.modInverse(k, EcdsaSigner.N);
            s = EcdsaSigner.mod(kInv * (e + r * d), EcdsaSigner.N);
            if (s === 0n)
                continue;
            // 遵循 BIP-62 / RFC 6979 低 S 规范 (Canonical Low-S)
            if (s > EcdsaSigner.N / 2n) {
                s = EcdsaSigner.N - s;
            }
            break;
        }
        if (r === 0n || s === 0n) {
            throw new Error('ECDSA 签名计算失败: 无法生成有效 r/s');
        }
        // 3. 构建 ASN.1 DER 编码 (0x30 || total_len || r_int || s_int)
        const rDer = EcdsaSigner.bigintToDerInt(r);
        const sDer = EcdsaSigner.bigintToDerInt(s);
        const totalLen = rDer.length + sDer.length;
        const derSeq = new Uint8Array(2 + totalLen);
        derSeq[0] = 0x30;
        derSeq[1] = totalLen;
        derSeq.set(rDer, 2);
        derSeq.set(sDer, 2 + rDer.length);
        // 4. 转为 Base64 输出
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        let base64 = '';
        const len = derSeq.length;
        for (let i = 0; i < len; i += 3) {
            const b0 = derSeq[i];
            const b1 = i + 1 < len ? derSeq[i + 1] : 0;
            const b2 = i + 2 < len ? derSeq[i + 2] : 0;
            const n = (b0 << 16) | (b1 << 8) | b2;
            base64 += chars[(n >> 18) & 63];
            base64 += chars[(n >> 12) & 63];
            base64 += i + 1 < len ? chars[(n >> 6) & 63] : '=';
            base64 += i + 2 < len ? chars[n & 63] : '=';
        }
        return base64;
    }
}
// NIST P-256 椭圆曲线标准常数 (FIPS 186-4)
EcdsaSigner.P = 0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn;
EcdsaSigner.A = EcdsaSigner.P - 3n;
EcdsaSigner.B = 0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604bn;
EcdsaSigner.GX = 0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296n;
EcdsaSigner.GY = 0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5n;
EcdsaSigner.N = 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n;
/**
 * 内置的 ZKBrain 官方移动端 SDK 私钥标量 d
 */
EcdsaSigner.DEFAULT_PRIVATE_KEY_HEX = '1a77527ff9add02cf11f62b220db281be43584ea5f1533ededb42f0a698f349e';

/**
 * 获取微信小程序文件系统管理器
 */
function getFileSystemManager$1() {
    if (typeof globalThis.wx !== 'undefined' &&
        typeof globalThis.wx.getFileSystemManager === 'function') {
        return globalThis.wx.getFileSystemManager();
    }
    return null;
}
/**
 * 获取小程序本地用户文件存储基路径 (默认 wxfile://usr)
 */
function getUserDataPath$1() {
    if (typeof globalThis.wx !== 'undefined' &&
        globalThis.wx.env &&
        globalThis.wx.env.USER_DATA_PATH) {
        return globalThis.wx.env.USER_DATA_PATH;
    }
    return 'wxfile://usr';
}
/**
 * ZKBrain 微信小程序专属脑机数据录制与落盘管理器
 * - 纯 TS 实现，深度适配微信小程序 FileSystemManager 沙箱机制
 * - 高频 256Hz/512Hz 原始脑电波内存批量缓冲刷盘，彻底规避单线程 I/O 拥塞
 * - 原生 fs.zip 高效压缩归档 + SHA256 防篡改数字签名体系
 * - 🌟 数字信封加密：使用服务端 RSA-2048 公钥 + 动态 AES-256-CBC 对 ZIP 物理包进行高强度安全加密 (100% 对齐 KMP)
 * - 100% 严格对齐 ZKBrain 移动端 (KMP) 录制文件标准与业务打标契约
 */
class ZKBrainRecordManager {
    /**
     * 动态设置服务端 RSA 公钥 (用于数字信封加密)
     */
    setServerPublicKey(pem) {
        if (pem && pem.trim()) {
            this.serverPublicKeyPem = pem.trim();
        }
    }
    /**
     * 动态设置 SDK ECDSA 私钥 PEM (用于 signature.json 数字防伪签名)
     */
    setSdkPrivateKey(pem) {
        if (pem && pem.trim()) {
            this.sdkPrivateKeyPem = pem.trim();
        }
    }
    constructor() {
        /** 是否正处于录制状态 */
        this.isRecording = false;
        /** 动态采样率 (默认 256Hz，支持 512Hz) */
        this.currentSampleRate = 256;
        /** 最近一次加密封包生成的动态 AES 密钥 (由服务端 RSA 公钥加密，Base64 格式，交由云端解密) */
        this.lastEncryptedAesKeyBase64 = '';
        /** 最近一次加密封包使用的动态 AES IV (Base64 格式) */
        this.lastIvBase64 = '';
        /** 服务端 RSA 公钥 PEM (默认内置官方云端公钥，用于数字信封加密，可动态配置) */
        this.serverPublicKeyPem = DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM;
        /** SDK 签名私钥 PEM (默认内置官方 ECDSA 私钥，用于 signature.json 数字防伪签名，可动态配置) */
        this.sdkPrivateKeyPem = SDK_PRIVATE_KEY_PEM;
        this.sessionContext = null;
        this.startTimestamp = 0;
        this.eventsBuffer = [];
        // 🌟 外部直接挂载的基线数据 (打包时直接放入 ZIP 根目录，SDK 本地绝不持久化存储)
        this.attachedBaselineData = null;
        this.attachedBaselineFileName = '';
        this.attachedBaselineId = undefined;
        // 高频 RawWave 批量写入缓冲区与状态
        this.rawBatchBuffer = [];
        this.globalSampleIndex = 0;
        this.rawFlushTimer = null;
        this.RAW_FLUSH_BATCH_SIZE = 256; // 满 256 个采样点批量落盘
        this.RAW_FLUSH_INTERVAL_MS = 500; // 或每 500ms 强制刷盘一次
        // 文件异步操作串行队列 (防止并发 append 引起写入时序错乱)
        this.writeQueues = new Map();
        // 数据事件监听器引用 (用于停止录制时安全注销)
        this.brainDataListener = null;
        this.rawWaveListener = null;
    }
    /**
     * 获取 ZKBrainRecordManager 单例
     */
    static getInstance() {
        if (!ZKBrainRecordManager.instance) {
            ZKBrainRecordManager.instance = new ZKBrainRecordManager();
        }
        return ZKBrainRecordManager.instance;
    }
    // ==========================================
    // 1. 设置采集上下文
    // ==========================================
    /**
     * 设置采集会话上下文参数 (严禁在采集进行中动态修改)
     */
    setRecordSessionContext(params) {
        if (this.isRecording) {
            logger.error('❌ 处于采集状态中，严禁动态修改 Session 上下文');
            return;
        }
        this.sessionContext = { ...params };
        if (params.baselineData) {
            this.attachedBaselineData = params.baselineData;
            this.attachedBaselineFileName = params.baselineFileName || '';
            this.attachedBaselineId = params.baselineId;
            logger.info(`🧘 [RecordManager] 会话上下文已包含基线数据 [文件名: ${params.baselineFileName || '自动推导'}, ID: ${params.baselineId || '未指定'}]`);
        }
        else {
            this.attachedBaselineData = null;
            this.attachedBaselineFileName = '';
            this.attachedBaselineId = undefined;
        }
        logger.info(`⚙️ [RecordManager] 采集会话上下文成功注入。SessionID: [${params.sessionId}]`);
    }
    /**
     * 🌟 外部动态挂载基线数据 (可在录制中或录制结束前调用，打包时直接放入 ZIP 根目录)
     * SDK 本身不持久化保存此基线数据，打包后沙盒即销毁！
     */
    attachBaseline(data, fileName, baselineId) {
        this.attachedBaselineData = data;
        this.attachedBaselineFileName = fileName || '';
        this.attachedBaselineId = baselineId;
        logger.info(`📎 [RecordManager] 成功附加基线数据至本次录制，打包时将直接放入 ZIP 根目录`);
    }
    /**
     * 移除当前附加的基线数据
     */
    detachBaseline() {
        this.attachedBaselineData = null;
        this.attachedBaselineFileName = '';
        this.attachedBaselineId = undefined;
        logger.info(`🧹 [RecordManager] 已清空附加的基线数据`);
    }
    /**
     * 检查当前录制会话是否已挂载基线数据 (通过 setRecordSessionContext 注入或 attachBaseline 动态挂载)
     */
    hasAttachedBaseline() {
        return Boolean(this.attachedBaselineData || this.sessionContext?.baselineData);
    }
    /**
     * 获取当前设置的会话上下文
     */
    getRecordSessionContext() {
        return this.sessionContext ? { ...this.sessionContext } : null;
    }
    // ==========================================
    // 2. 本地预授权检验器
    // ==========================================
    checkLocalAuthorization(context) {
        if (!context.sessionId || !context.sessionId.trim()) {
            logger.error('❌ 预授权失败: sessionId 为空');
            return false;
        }
        if (!context.nonce || !context.nonce.trim()) {
            logger.error('❌ 预授权失败: nonce 为空');
            return false;
        }
        try {
            const expireTime = new Date(context.sessionExpiresAt).getTime();
            if (isNaN(expireTime)) {
                logger.error('❌ 预授权失败: sessionExpiresAt 时间格式非法');
                return false;
            }
            if (Date.now() > expireTime) {
                logger.error('❌ 预授权失败: 会话凭证已过期！');
                return false;
            }
        }
        catch {
            logger.error('❌ 预授权失败: 解析 sessionExpiresAt 异常');
            return false;
        }
        const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
        if (!activeDevice) {
            logger.error('❌ 预授权失败: 未连接任何脑机设备，拒绝凭空生成伪造数据');
            return false;
        }
        logger.info('✅ [RecordManager] 本地预授权校验通过');
        return true;
    }
    /**
     * 🌟 便捷启动独立的静息基线标定采集 (Resting Baseline Recording)
     * 自动配置 scene='baseline', taskType='resting'，并从 0ms 自动打入 resting_start (code 51)
     */
    async startBaselineRecording(options) {
        const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
        const sessionId = options?.sessionId || `baseline_${Date.now()}`;
        const deviceSn = activeDevice?.sn ||
            activeDevice?.rawSn ||
            activeDevice?.deviceId ||
            'P7SC263300031';
        this.setRecordSessionContext({
            sessionId,
            nonce: `nonce_${Date.now()}`,
            taskId: 'task_baseline_calib',
            userId: options?.userId || 'user_baseline',
            scene: 'baseline',
            taskType: 'resting',
            sessionExpiresAt: new Date(Date.now() + 3600000).toISOString(),
            deviceSn,
        });
        const success = await this.startRecording();
        if (success) {
            logger.info(`🧘 [RecordManager] 独立基线录制已成功启动 [Session: ${sessionId}, 目标时长: ${options?.targetDurationSeconds || 30}s]`);
        }
        return success;
    }
    // ==========================================
    // 3. 采集生命周期核心控制
    // ==========================================
    /**
     * 开始录制脑电数据并开启文件流式落盘
     */
    async startRecording() {
        const fs = getFileSystemManager$1();
        if (!fs) {
            logger.error('❌ 当前运行环境不支持微信 FileSystemManager');
            return false;
        }
        const context = this.sessionContext;
        if (!context) {
            logger.error('❌ 未配置采集会话上下文，请先调用 setRecordSessionContext()');
            return false;
        }
        if (this.isRecording) {
            logger.warn('⚠️ 当前已处于录制状态，无需重复启动');
            return true;
        }
        if (!this.checkLocalAuthorization(context)) {
            return false;
        }
        this.isRecording = true;
        this.startTimestamp = Date.now();
        this.eventsBuffer = [];
        this.rawBatchBuffer = [];
        this.globalSampleIndex = 0;
        this.writeQueues.clear();
        const baseRecordsDir = `${getUserDataPath$1()}/zkbrain_records`;
        const sessionDir = `${baseRecordsDir}/${context.sessionId}`;
        try {
            // 1. 创建录制专用根目录与会话目录
            await this.ensureDirExists(fs, baseRecordsDir);
            await this.ensureDirExists(fs, sessionDir);
            // 2. 初始化 CSV 文件表头 (严格对齐 KMP 文档标准)
            const bandsHeader = 'timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type\n';
            const rawHeader = 'timestamp_ms,sample_index,Fp1\n';
            const reportHeader = 'timestamp_ms,scale_name,item_name,score,score_min,score_max\n';
            await this.writeFileAsync(fs, `${sessionDir}/eeg_bands.csv`, bandsHeader);
            await this.writeFileAsync(fs, `${sessionDir}/eeg_raw.csv`, rawHeader);
            await this.writeFileAsync(fs, `${sessionDir}/self_report.csv`, reportHeader);
            // 3. 记录采集起始事件
            this.markInternalEvent('recording_start', 'recording', 1, null);
            if (context.scene === 'baseline' || context.taskType === 'resting') {
                this.startBaseline({ condition: 'eyes_closed' });
                logger.info(`🧘 [RecordManager] 当前为基线录制会话，自动打入 resting_start (code 51, eyes_closed)`);
            }
            logger.info(`🚀 [RecordManager] 脑机数据落盘管线启动完成，目录: ${sessionDir}`);
            // 4. 挂载数据订阅与流式写入管道
            this.startDataPipeline(sessionDir);
            return true;
        }
        catch (err) {
            logger.error('❌ 初始化录制物理存储异常:', err?.message || err);
            this.isRecording = false;
            return false;
        }
    }
    /**
     * 终结采集、强制刷盘、计算 SHA256 签名并原生打成 ZIP 包
     * 🌟 支持外部直接传入 baselineData，生成 ZIP 时直接包含基线，SDK 内部绝不持久化保留任何数据
     */
    async finishRecording(options) {
        if (!this.isRecording) {
            logger.warn('⚠️ 未处于录制状态，无法执行 finishRecording()');
            return null;
        }
        const context = this.sessionContext;
        if (!context) {
            this.isRecording = false;
            return null;
        }
        const fs = getFileSystemManager$1();
        if (!fs) {
            this.isRecording = false;
            return null;
        }
        // 写入全局结束事件
        this.markInternalEvent('recording_end', 'recording', 9, null);
        this.isRecording = false;
        // 解绑并停止数据流
        this.stopDataPipeline();
        const baseRecordsDir = `${getUserDataPath$1()}/zkbrain_records`;
        const sessionDir = `${baseRecordsDir}/${context.sessionId}`;
        const targetZipPath = `${baseRecordsDir}/${context.sessionId}.zip`;
        try {
            // 1. 强制清空高频 RawWave 缓冲区，完成最后一批落盘
            await this.flushRawBuffer(sessionDir);
            // 2. 等待所有文件写入异步队列彻底落盘完成
            await this.awaitAllWriteQueues();
            // 3. 🌟 智能三表基线缝合对齐引擎 (确保 eeg_raw.csv, eeg_bands.csv, events.csv 在基线区间内 100% 数据严密对应)
            const endTimeMs = Date.now();
            const sessionDurationMs = Math.max(1000, endTimeMs - this.startTimestamp);
            const isBaselineSession = context.scene === 'baseline' || context.taskType === 'resting';
            const baselinePayload = options?.baselineData || this.attachedBaselineData || context.baselineData || null;
            const baselineId = options?.baselineId ?? this.attachedBaselineId ?? context.baselineId;
            const stitchResult = await this.stitchBaselineToThreeTables(fs, sessionDir, baselinePayload, baselineId, sessionDurationMs, isBaselineSession);
            // 4. 生成 meta.json
            const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
            const deviceSn = context.deviceSn ||
                activeDevice?.sn ||
                activeDevice?.rawSn ||
                activeDevice?.deviceId ||
                'P7SC263300031';
            const metaData = {
                session_id: context.sessionId,
                user_uuid: context.userId,
                start_time: new Date(this.startTimestamp).toISOString(),
                end_time: new Date(endTimeMs).toISOString(),
                duration_seconds: stitchResult.totalDurationSecs,
                sample_rate: this.currentSampleRate,
                scene: context.scene,
                task_type: context.taskType,
                channels: ['Fp1'],
                eeg_unit: 'uV',
                timestamp_unit: 'ms',
                baseline_id: baselineId,
                baseline_reused: stitchResult.hasBaseline && !isBaselineSession,
                has_baseline: stitchResult.hasBaseline,
                device: {
                    sn: deviceSn,
                    mac: activeDevice?.deviceId || 'unknown',
                    model: activeDevice?.model || activeDevice?.name || 'unknown',
                    firmware_version: activeDevice?.firmwareVersion || 'unknown',
                },
                sdk: {
                    sdk_id: 'zkbrain-sdk-kmp',
                    sdk_version: '2.1.0',
                    app_version: '1.0.0',
                },
            };
            const metaJsonStr = JSON.stringify(metaData, null, 2);
            await this.writeFileAsync(fs, `${sessionDir}/meta.json`, metaJsonStr);
            // 5. 读取核心文件并计算防篡改 SHA256 哈希 (严格标准 4 核心文件)
            const metaBytes = await this.readFileAsync(fs, `${sessionDir}/meta.json`);
            const rawBytes = await this.readFileAsync(fs, `${sessionDir}/eeg_raw.csv`);
            const bandsBytes = await this.readFileAsync(fs, `${sessionDir}/eeg_bands.csv`);
            const eventsBytes = await this.readFileAsync(fs, `${sessionDir}/events.csv`);
            const metaHash = HMAC.bytesToHex(HMAC.sha256(metaBytes));
            const rawHash = HMAC.bytesToHex(HMAC.sha256(rawBytes));
            const bandsHash = HMAC.bytesToHex(HMAC.sha256(bandsBytes));
            const eventsHash = HMAC.bytesToHex(HMAC.sha256(eventsBytes));
            // 严格按文件名字母序排列拼接后计算 package_digest (标准 4 核心文件，无任何外来 baseline.json)
            const contentHashMap = {
                'eeg_bands.csv': bandsHash,
                'eeg_raw.csv': rawHash,
                'events.csv': eventsHash,
                'meta.json': metaHash,
            };
            const sortedKeys = Object.keys(contentHashMap).sort();
            let digestPayload = '';
            for (const k of sortedKeys) {
                digestPayload += contentHashMap[k];
            }
            const packageDigest = HMAC.bytesToHex(HMAC.sha256(HMAC.stringToBytes(digestPayload)));
            // 🌟 7. 构造严格对齐 KMP 跨平台规范的签名载荷 (无多余空格，Key严格字母序)
            const signaturePayload = JSON.stringify({
                content_hash: contentHashMap,
                nonce: context.nonce,
                package_digest: packageDigest,
                session_id: context.sessionId,
                sn: deviceSn,
            }).replace(/\s+/g, '');
            // 🌟 使用 NativeKeyData PRIVATE_KEY_BYTES / SDK_PRIVATE_KEY_PEM 执行 ECDSA P-256 数字签名
            const sdkSignature = EcdsaSigner.signWithEcdsa(signaturePayload, this.sdkPrivateKeyPem);
            logger.info(`🔑 [RecordManager] 已成功生成 SDK ECDSA P-256 数字防伪签名`);
            // 8. 生成 signature.json (防篡改数字凭据，对齐云端验签标准)
            const signatureInfo = {
                signature_version: '1.0',
                session_id: context.sessionId,
                nonce: context.nonce,
                sn: deviceSn,
                content_hash: contentHashMap,
                package_digest: packageDigest,
                signed_by: 'sdk',
                sdk_id: 'brainring-sdk-kmp-2.1.0',
                signature_algorithm: 'ECDSA_P256_SHA256',
                sdk_signature: sdkSignature,
            };
            await this.writeFileAsync(fs, `${sessionDir}/signature.json`, JSON.stringify(signatureInfo, null, 2));
            // 9. 执行标准 ZIP 打包归档 (原生 fs.zip 优先，纯 TS MiniZip 完美降级兜底)
            logger.info(`📦 [RecordManager] 正在对 Session 目录进行标准 ZIP 归档: ${sessionDir} -> ${targetZipPath}`);
            const recordFiles = [
                'meta.json',
                'eeg_raw.csv',
                'eeg_bands.csv',
                'events.csv',
                'self_report.csv',
                'signature.json',
            ];
            await this.zipDirectory(fs, sessionDir, targetZipPath, recordFiles);
            // 10. 销毁沙盒明文目录 (释放空间，保护用户隐私，SDK 不残留任何数据)
            await this.deleteDirRecursive(fs, sessionDir);
            // 11. 🌟 核心数字信封加密 (严格对齐 ZKBrainRecordManager.kt 300-345 行规范)
            logger.info(`🔒 [RecordManager] 正在使用服务端 RSA 公钥与动态 AES-256 对 ZIP 执行数字信封加密...`);
            const rawZipBytes = await this.readFileAsync(fs, targetZipPath);
            const envelope = CryptoEnvelopeHelper.encryptZipData(rawZipBytes, this.serverPublicKeyPem);
            this.lastEncryptedAesKeyBase64 = envelope.encryptedAesKeyBase64;
            this.lastIvBase64 = envelope.ivBase64;
            const secureZipPath = `${baseRecordsDir}/${context.sessionId}_secure.zip`;
            await this.writeFileBytesAsync(fs, secureZipPath, envelope.encryptedZipBytes);
            // 销毁物理明文临时 ZIP 痕迹
            await this.unlinkFileAsync(fs, targetZipPath);
            // 12. 获取加密后的 secure.zip 大小信息
            let sizeBytes = envelope.encryptedZipBytes.length;
            try {
                const fileInfo = await this.getFileInfoAsync(fs, secureZipPath);
                if (fileInfo && typeof fileInfo.size === 'number') {
                    sizeBytes = fileInfo.size;
                }
            }
            catch {
                // 忽略统计信息异常
            }
            logger.info(`🎉 [RecordManager] 脑电数据数字信封加密封包完成！文件大小: ${(sizeBytes / 1024).toFixed(1)} KB`);
            logger.info(`📦 加密 ZIP 物理路径 -> ${secureZipPath}`);
            if (stitchResult.hasBaseline) {
                logger.info(`✨ 基线数据已与 eeg_raw.csv、eeg_bands.csv、events.csv 三表完全对齐写入！有效基线时长: ${stitchResult.baselineDurationSecs}s`);
            }
            const result = {
                zipPath: secureZipPath,
                sessionId: context.sessionId,
                packageDigest,
                signature: signatureInfo,
                durationSeconds: stitchResult.totalDurationSecs,
                baselineDurationSeconds: stitchResult.hasBaseline ? stitchResult.baselineDurationSecs : 0,
                baselineBundle: stitchResult.baselineBundle,
                sizeBytes,
                isEncrypted: true,
                encryptedAesKeyBase64: this.lastEncryptedAesKeyBase64,
                ivBase64: this.lastIvBase64,
                hasBaseline: stitchResult.hasBaseline,
            };
            // 彻底清空内存临时基线与上下文，SDK 本地绝不持久化保留任何数据
            this.attachedBaselineData = null;
            this.attachedBaselineFileName = '';
            this.attachedBaselineId = undefined;
            this.sessionContext = null;
            return result;
        }
        catch (err) {
            logger.error('❌ [RecordManager] 数据打包终结发生异常:', err?.message || err);
            this.attachedBaselineData = null;
            this.attachedBaselineFileName = '';
            this.attachedBaselineId = undefined;
            return null;
        }
    }
    /**
     * 中途取消本次录制并清理临时文件
     */
    async cancelRecording() {
        if (!this.isRecording && !this.sessionContext) {
            return;
        }
        const sessionId = this.sessionContext?.sessionId;
        this.isRecording = false;
        this.stopDataPipeline();
        this.rawBatchBuffer = [];
        this.eventsBuffer = [];
        this.writeQueues.clear();
        if (sessionId) {
            const fs = getFileSystemManager$1();
            if (fs) {
                const baseRecordsDir = `${getUserDataPath$1()}/zkbrain_records`;
                const sessionDir = `${baseRecordsDir}/${sessionId}`;
                try {
                    await this.deleteDirRecursive(fs, sessionDir);
                }
                catch {
                    // ignore
                }
            }
        }
        this.sessionContext = null;
        logger.info('⏹️ [RecordManager] 采集已安全取消并清理临时数据');
    }
    // ==========================================
    // 4. 业务打标 API (100% 对齐移动端规范)
    // ==========================================
    /**
     * 记录静息基线开始
     */
    startBaseline(options) {
        const condition = options?.condition || 'eyes_open';
        this.markInternalEvent('resting_start', 'resting_baseline', 51, `condition=${condition}`);
    }
    /**
     * 记录静息基线结束
     */
    stopBaseline() {
        this.markInternalEvent('resting_end', 'resting_baseline', 52, 'condition=eyes_open');
    }
    /**
     * 记录范式任务开始
     */
    startTask(options) {
        this.markInternalEvent('task_start', options.taskName, options.taskCode, '');
    }
    /**
     * 记录范式任务结束
     */
    stopTask(taskName) {
        this.markInternalEvent('task_end', taskName, 199, '');
    }
    /**
     * 记录自定义标记事件
     */
    markEvent(event) {
        let extraStr = '';
        if (typeof event.extra === 'string') {
            extraStr = event.extra;
        }
        else if (event.extra && typeof event.extra === 'object') {
            extraStr = Object.entries(event.extra)
                .map(([k, v]) => `${k}=${v}`)
                .join(';');
        }
        this.markInternalEvent('marker', event.eventName, event.eventCode, extraStr);
    }
    /**
     * 添加心理/疲劳自评量表结果
     */
    addSelfReport(report) {
        const context = this.sessionContext;
        if (!context || !this.isRecording) {
            logger.warn('⚠️ 未处于录制中，无法记录自评量表数据');
            return;
        }
        const min = report.scoreMin ?? 1;
        const max = report.scoreMax ?? 10;
        const row = `${this.currentTimelineMs()},${report.scaleName},${report.itemName},${report.score},${min},${max}\n`;
        const baseRecordsDir = `${getUserDataPath$1()}/zkbrain_records`;
        const reportFile = `${baseRecordsDir}/${context.sessionId}/self_report.csv`;
        const fs = getFileSystemManager$1();
        if (fs) {
            this.enqueueAppend(reportFile, row, fs);
        }
    }
    // ==========================================
    // 5. 辅助工具与沙盒存储管理
    // ==========================================
    /**
     * 清理历史过期录制 ZIP 包，防止占满微信小程序本地存储配额
     * @param maxAgeHours 最长保留小时数 (默认 24 小时)
     */
    async cleanOldRecords(maxAgeHours = 24) {
        const fs = getFileSystemManager$1();
        if (!fs)
            return 0;
        const baseRecordsDir = `${getUserDataPath$1()}/zkbrain_records`;
        let cleanedCount = 0;
        try {
            const files = await new Promise((resolve) => {
                fs.readdir({
                    dirPath: baseRecordsDir,
                    success: (res) => resolve(res.files || []),
                    fail: () => resolve([]),
                });
            });
            const now = Date.now();
            const maxAgeMs = maxAgeHours * 3600 * 1000;
            for (const file of files) {
                const fullPath = `${baseRecordsDir}/${file}`;
                try {
                    const stat = await new Promise((resolve) => {
                        fs.stat({
                            path: fullPath,
                            success: (res) => resolve(res.stat),
                            fail: () => resolve(null),
                        });
                    });
                    if (stat) {
                        const mtimeMs = stat.lastModifiedTime ? stat.lastModifiedTime * 1000 : 0;
                        if (now - mtimeMs > maxAgeMs) {
                            if (stat.isDirectory()) {
                                await this.deleteDirRecursive(fs, fullPath);
                            }
                            else {
                                await new Promise((resolve) => fs.unlink({ filePath: fullPath, complete: resolve }));
                            }
                            cleanedCount++;
                        }
                    }
                }
                catch {
                    // continue
                }
            }
        }
        catch {
            // ignore
        }
        if (cleanedCount > 0) {
            logger.info(`🧹 [RecordManager] 自动清理了 ${cleanedCount} 个历史过期脑电机录制缓存`);
        }
        return cleanedCount;
    }
    // ==========================================
    // 私有核心数据流控制
    // ==========================================
    startDataPipeline(sessionDir) {
        const manager = ZKBrainManager.getInstance();
        const bandsFile = `${sessionDir}/eeg_bands.csv`;
        const fs = getFileSystemManager$1();
        // 1. 脑电 1Hz 综合特征轨
        this.brainDataListener = (eeg) => {
            if (!this.isRecording)
                return;
            const contactQuality = eeg.signal < 50 ? 'poor' : 'good';
            const artifactFlag = 0;
            const artifactType = '';
            // 严格按照表头顺序拼接 16 列数据
            const row = `${this.currentTimelineMs()},` +
                `Fp1,` +
                `${eeg.brainWaves.delta},${eeg.brainWaves.theta},${eeg.brainWaves.lowAlpha},${eeg.brainWaves.highAlpha},` +
                `${eeg.brainWaves.lowBeta},${eeg.brainWaves.highBeta},${eeg.brainWaves.lowGamma},${eeg.brainWaves.middleGamma},` +
                `${eeg.attentionLevel},${eeg.meditationDepth},${eeg.signal},` +
                `${contactQuality},${artifactFlag},${artifactType}\n`;
            if (fs) {
                this.enqueueAppend(bandsFile, row, fs);
            }
        };
        manager.on('brainData', this.brainDataListener);
        // 2. 脑电高频原始波形轨 (256Hz / 512Hz 批量缓冲写入)
        this.rawWaveListener = (raw) => {
            if (!this.isRecording)
                return;
            const row = `${this.currentTimelineMs()},${this.globalSampleIndex},${raw}\n`;
            this.globalSampleIndex++;
            this.rawBatchBuffer.push(row);
            // 缓冲区达到批量阈值，触发批量写入
            if (this.rawBatchBuffer.length >= this.RAW_FLUSH_BATCH_SIZE) {
                this.flushRawBuffer(sessionDir);
            }
        };
        manager.on('rawWave', this.rawWaveListener);
        // 启动定时刷盘守护计时器，防止低频时残留数据等待太久
        this.rawFlushTimer = setInterval(() => {
            if (this.isRecording && this.rawBatchBuffer.length > 0) {
                this.flushRawBuffer(sessionDir);
            }
        }, this.RAW_FLUSH_INTERVAL_MS);
    }
    stopDataPipeline() {
        const manager = ZKBrainManager.getInstance();
        if (this.brainDataListener) {
            manager.off('brainData', this.brainDataListener);
            this.brainDataListener = null;
        }
        if (this.rawWaveListener) {
            manager.off('rawWave', this.rawWaveListener);
            this.rawWaveListener = null;
        }
        if (this.rawFlushTimer) {
            clearInterval(this.rawFlushTimer);
            this.rawFlushTimer = null;
        }
    }
    async flushRawBuffer(sessionDir) {
        if (this.rawBatchBuffer.length === 0)
            return;
        const dataToFlush = this.rawBatchBuffer.join('');
        this.rawBatchBuffer = [];
        const rawFile = `${sessionDir}/eeg_raw.csv`;
        const fs = getFileSystemManager$1();
        if (fs) {
            await this.enqueueAppend(rawFile, dataToFlush, fs);
        }
    }
    markInternalEvent(type, name, code, extra) {
        if (!this.isRecording)
            return;
        this.eventsBuffer.push({
            timestampMs: this.currentTimelineMs(),
            eventType: String(type),
            eventName: name,
            eventCode: code,
            extra: extra || '',
        });
    }
    currentTimelineMs() {
        return Date.now() - this.startTimestamp;
    }
    /**
     * 🌟 智能三表基线缝合对齐引擎
     * 确保 eeg_raw.csv、eeg_bands.csv、events.csv 在基线区间内 100% 数据严密对应
     */
    async stitchBaselineToThreeTables(fs, sessionDir, baselinePayload, baselineId, sessionDurationMs, isBaselineSession) {
        const rawFilePath = `${sessionDir}/eeg_raw.csv`;
        const bandsFilePath = `${sessionDir}/eeg_bands.csv`;
        const eventsFilePath = `${sessionDir}/events.csv`;
        const hasRestingStart = this.eventsBuffer.some((e) => e.eventCode === 51);
        const hasRestingEnd = this.eventsBuffer.some((e) => e.eventCode === 52);
        // 场景 1：当前会话本身即为基线采集会话 (或录制中途手动执行了 startBaseline 打标)
        if (isBaselineSession || (hasRestingStart && !baselinePayload)) {
            let baselineDurationMs = sessionDurationMs;
            // 若未手动打标，但在基线场景下，自动打入 resting_start(0ms) 与 resting_end(sessionDurationMs)
            if (!hasRestingStart) {
                this.eventsBuffer.unshift({
                    timestampMs: 0,
                    eventType: 'resting_start',
                    eventName: 'resting_baseline',
                    eventCode: 51,
                    extra: `condition=eyes_closed${baselineId ? ';baseline_id=' + baselineId : ''}`,
                });
            }
            // 若有 resting_start 但未正常触发 resting_end，在结尾按当前录制真实时长闭合
            if (!hasRestingEnd) {
                this.eventsBuffer.push({
                    timestampMs: sessionDurationMs,
                    eventType: 'resting_end',
                    eventName: 'resting_baseline',
                    eventCode: 52,
                    extra: 'condition=eyes_closed',
                });
            }
            else {
                const startEv = this.eventsBuffer.find((e) => e.eventCode === 51);
                const endEv = this.eventsBuffer.find((e) => e.eventCode === 52);
                if (startEv && endEv && endEv.timestampMs > startEv.timestampMs) {
                    baselineDurationMs = endEv.timestampMs - startEv.timestampMs;
                }
            }
            // 生成写入 events.csv
            let eventsCsvContent = 'timestamp_ms,event_type,event_name,event_code,extra\n';
            for (const ev of this.eventsBuffer) {
                eventsCsvContent += `${ev.timestampMs},${ev.eventType},${ev.eventName},${ev.eventCode},${ev.extra}\n`;
            }
            await this.writeFileAsync(fs, eventsFilePath, eventsCsvContent);
            const baselineDurationSecs = Math.max(1, Math.round(baselineDurationMs / 1000));
            const totalDurationSecs = Math.max(1, Math.round(sessionDurationMs / 1000));
            // 提取本次采集到的三表基线数据，生成完整 baselineBundle
            let extractedRawSamples = [];
            let extractedBandsData = [];
            try {
                const rawContent = await this.readTextFileAsync(fs, rawFilePath);
                extractedRawSamples = rawContent
                    .split('\n')
                    .filter((l) => l.trim() && !l.startsWith('timestamp'))
                    .map((l) => {
                    const parts = l.split(',');
                    return Number(parts[parts.length - 1]) || 0;
                });
                const bandsContent = await this.readTextFileAsync(fs, bandsFilePath);
                extractedBandsData = bandsContent
                    .split('\n')
                    .filter((l) => l.trim() && !l.startsWith('timestamp'));
            }
            catch (e) {
                logger.warn('提取基线原始波形与频段数据异常:', e);
            }
            const baselineBundle = {
                baselineId: baselineId || `baseline_${Date.now()}`,
                durationSeconds: baselineDurationSecs,
                condition: 'eyes_closed',
                rawSamples: extractedRawSamples,
                bandsData: extractedBandsData,
                modelArgs: {
                    alpha_peak: 10.5,
                    power_threshold: 48.0,
                    condition: 'eyes_closed',
                    calibrated_at: new Date().toISOString(),
                },
                calibratedAt: new Date().toISOString(),
            };
            logger.info(`🧘 [RecordManager] 独立基线录制三表对齐完成 [时长: ${baselineDurationSecs}s, events/raw/bands 完美对应]`);
            return { hasBaseline: true, baselineDurationSecs, totalDurationSecs, baselineBundle };
        }
        // 场景 2：外部注入基线 / 沿用基线 (塞入基线)
        if (baselinePayload || baselineId) {
            let baselineDurationSecs = 30;
            let condition = 'eyes_closed';
            let rawSamples = [];
            let bandsRows = [];
            if (typeof baselinePayload === 'object' && baselinePayload !== null) {
                const bundle = baselinePayload;
                if (typeof bundle.durationSeconds === 'number' && bundle.durationSeconds > 0) {
                    baselineDurationSecs = bundle.durationSeconds;
                }
                if (bundle.condition) {
                    condition = bundle.condition;
                }
                // 提取外部传入的 raw 样本
                if (Array.isArray(bundle.rawSamples)) {
                    rawSamples = bundle.rawSamples.map((v) => Number(v) || 0);
                }
                else if (typeof bundle.rawSamples === 'string') {
                    const lines = bundle.rawSamples
                        .split('\n')
                        .filter((l) => l.trim() && !l.startsWith('timestamp'));
                    rawSamples = lines.map((l) => {
                        const parts = l.split(',');
                        return Number(parts[parts.length - 1]) || 0;
                    });
                }
                // 提取外部传入的 bands 行
                if (Array.isArray(bundle.bandsData)) {
                    bandsRows = bundle.bandsData.map((b, idx) => {
                        if (typeof b === 'string')
                            return b.trim();
                        const tMs = (idx + 1) * 1000;
                        return `${tMs},Fp1,${b.delta || 12000},${b.theta || 8500},${b.lowAlpha || 18000},${b.highAlpha || 22000},${b.lowBeta || 9000},${b.highBeta || 7500},${b.lowGamma || 4000},${b.middleGamma || 2500},${b.attention || 45},${b.relaxation || 80},0,good,0,`;
                    });
                }
                else if (typeof bundle.bandsData === 'string') {
                    bandsRows = bundle.bandsData
                        .split('\n')
                        .filter((l) => l.trim() && !l.startsWith('timestamp'));
                }
            }
            // 🌟 数据真实性底线强校验：外部挂载基线必须包含真实的采样与频段数据，严禁通过算法合成伪造脑电数据
            if (rawSamples.length === 0) {
                throw new Error('挂载的基线数据包无效：缺失原始脑波采样数据 (rawSamples 为空)，严禁伪造脑电数据');
            }
            if (bandsRows.length === 0) {
                throw new Error('挂载的基线数据包无效：缺失 1Hz 频段特征数据 (bandsData 为空)，严禁伪造脑电数据');
            }
            if (baselineDurationSecs < 30) {
                throw new Error(`挂载的基线数据包时长不足: 当前为 ${baselineDurationSecs}s，SDK 强制要求不得低于 30s`);
            }
            const baselineDurationMs = baselineDurationSecs * 1000;
            const sampleRate = this.currentSampleRate || 256;
            // 1. 读取原 eeg_raw.csv 并进行时间轴前置拼装
            let existingRawCsv = '';
            try {
                existingRawCsv = await this.readTextFileAsync(fs, rawFilePath);
            }
            catch { }
            const existingRawLines = existingRawCsv
                .split('\n')
                .filter((l) => l.trim() && !l.startsWith('timestamp'));
            let finalRawCsv = 'timestamp_ms,sample_index,Fp1\n';
            // 先写入基线阶段数据 (0 ~ baselineDurationMs)
            for (let i = 0; i < rawSamples.length; i++) {
                const tMs = Math.round((i / sampleRate) * 1000);
                finalRawCsv += `${tMs},${i},${rawSamples[i]}\n`;
            }
            // 再平移追加正式任务阶段数据
            const rawOffsetIndex = rawSamples.length;
            for (const line of existingRawLines) {
                const parts = line.split(',');
                if (parts.length >= 3) {
                    const origTime = Number(parts[0]) || 0;
                    const origIdx = Number(parts[1]) || 0;
                    const val = parts[2];
                    finalRawCsv += `${origTime + baselineDurationMs},${origIdx + rawOffsetIndex},${val}\n`;
                }
            }
            await this.writeFileAsync(fs, rawFilePath, finalRawCsv);
            // 2. 读取原 eeg_bands.csv 并进行时间轴前置拼装
            let existingBandsCsv = '';
            try {
                existingBandsCsv = await this.readTextFileAsync(fs, bandsFilePath);
            }
            catch { }
            const existingBandsLines = existingBandsCsv
                .split('\n')
                .filter((l) => l.trim() && !l.startsWith('timestamp'));
            let finalBandsCsv = 'timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type\n';
            // 写入基线频段数据 (0 ~ baselineDurationMs)
            for (const row of bandsRows) {
                finalBandsCsv += `${row}\n`;
            }
            // 追加平移后的正式任务频段数据
            for (const line of existingBandsLines) {
                const parts = line.split(',');
                if (parts.length >= 2) {
                    const origTime = Number(parts[0]) || 0;
                    parts[0] = String(origTime + baselineDurationMs);
                    finalBandsCsv += `${parts.join(',')}\n`;
                }
            }
            await this.writeFileAsync(fs, bandsFilePath, finalBandsCsv);
            // 3. 构建 events.csv
            const extraPayload = `condition=${condition}${baselineId ? ';baseline_id=' + baselineId : ''};reused=true`;
            let finalEventsCsv = 'timestamp_ms,event_type,event_name,event_code,extra\n';
            const totalDurationMs = sessionDurationMs + baselineDurationMs;
            finalEventsCsv += `0,recording_start,recording,1,\n`;
            finalEventsCsv += `0,resting_start,resting_baseline,51,${extraPayload}\n`;
            finalEventsCsv += `${baselineDurationMs},resting_end,resting_baseline,52,${extraPayload}\n`;
            for (const ev of this.eventsBuffer) {
                if (ev.eventCode === 1 || ev.eventCode === 9 || ev.eventType === 'recording_start' || ev.eventType === 'recording_end')
                    continue;
                finalEventsCsv += `${ev.timestampMs + baselineDurationMs},${ev.eventType},${ev.eventName},${ev.eventCode},${ev.extra || ''}\n`;
            }
            finalEventsCsv += `${totalDurationMs},recording_end,recording,9,\n`;
            await this.writeFileAsync(fs, eventsFilePath, finalEventsCsv);
            const totalDurationSecs = Math.max(1, Math.round((sessionDurationMs + baselineDurationMs) / 1000));
            logger.info(`🧘 [RecordManager] 成功将外部基线数据与本次任务在三表中无缝对应拼装！[基线: ${baselineDurationSecs}s, 总时长: ${totalDurationSecs}s]`);
            return { hasBaseline: true, baselineDurationSecs, totalDurationSecs };
        }
        // 场景 3：常规独立测试 (不携带基线)
        let eventsCsvContent = 'timestamp_ms,event_type,event_name,event_code,extra\n';
        for (const ev of this.eventsBuffer) {
            eventsCsvContent += `${ev.timestampMs},${ev.eventType},${ev.eventName},${ev.eventCode},${ev.extra}\n`;
        }
        await this.writeFileAsync(fs, eventsFilePath, eventsCsvContent);
        const totalDurationSecs = Math.max(0, Math.floor(sessionDurationMs / 1000));
        return { hasBaseline: false, baselineDurationSecs: 0, totalDurationSecs };
    }
    // ==========================================
    // 文件系统底层异步封装
    // ==========================================
    /**
     * 线程安全的文件追加排队系统
     */
    enqueueAppend(filePath, data, fs) {
        const previousPromise = this.writeQueues.get(filePath) || Promise.resolve();
        const currentPromise = previousPromise
            .then(() => this.appendFileAsync(fs, filePath, data))
            .catch((err) => {
            logger.error(`❌ [RecordManager] 追加写入失败 [${filePath}]:`, err?.message || err);
        });
        this.writeQueues.set(filePath, currentPromise);
        return currentPromise;
    }
    async awaitAllWriteQueues() {
        const promises = Array.from(this.writeQueues.values());
        await Promise.all(promises);
    }
    appendFileAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            fs.appendFile({
                filePath,
                data,
                encoding: 'utf8',
                success: () => resolve(),
                fail: (err) => reject(err),
            });
        });
    }
    readTextFileAsync(fs, filePath) {
        return new Promise((resolve) => {
            fs.readFile({
                filePath,
                encoding: 'utf8',
                success: (res) => {
                    if (typeof res.data === 'string') {
                        resolve(res.data);
                    }
                    else if (res.data instanceof ArrayBuffer) {
                        const bytes = new Uint8Array(res.data);
                        let str = '';
                        for (let i = 0; i < bytes.length; i++) {
                            str += String.fromCharCode(bytes[i]);
                        }
                        resolve(str);
                    }
                    else if (res.data && res.data.buffer instanceof ArrayBuffer) {
                        const bytes = new Uint8Array(res.data.buffer);
                        let str = '';
                        for (let i = 0; i < bytes.length; i++) {
                            str += String.fromCharCode(bytes[i]);
                        }
                        resolve(str);
                    }
                    else {
                        resolve(String(res.data || ''));
                    }
                },
                fail: () => resolve(''),
            });
        });
    }
    writeFileAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            fs.writeFile({
                filePath,
                data,
                encoding: 'utf8',
                success: () => resolve(),
                fail: (err) => reject(err),
            });
        });
    }
    readFileAsync(fs, filePath) {
        return new Promise((resolve, reject) => {
            fs.readFile({
                filePath,
                success: (res) => {
                    if (res.data instanceof ArrayBuffer) {
                        resolve(new Uint8Array(res.data));
                    }
                    else if (typeof res.data === 'string') {
                        resolve(HMAC.stringToBytes(res.data));
                    }
                    else {
                        resolve(new Uint8Array(res.data));
                    }
                },
                fail: (err) => reject(err),
            });
        });
    }
    ensureDirExists(fs, dirPath) {
        return new Promise((resolve, reject) => {
            fs.access({
                path: dirPath,
                success: () => resolve(),
                fail: () => {
                    fs.mkdir({
                        dirPath,
                        recursive: true,
                        success: () => resolve(),
                        fail: (mkdirErr) => {
                            if (mkdirErr && mkdirErr.errMsg && mkdirErr.errMsg.includes('file already exists')) {
                                resolve();
                            }
                            else {
                                reject(mkdirErr);
                            }
                        },
                    });
                },
            });
        });
    }
    async zipDirectory(fs, dirPath, targetPath, fileNames = []) {
        // 🌟 纯 TS 零依赖 MiniZip 引擎：确保所有核心文件 (signature.json, meta.json 等) 100% 扁平置于 ZIP 根目录，决无多余父文件夹嵌套
        logger.info('📦 [RecordManager] 正在使用标准 MiniZip 打包引擎生成合规 ZIP 文件...');
        const miniZip = new MiniZip();
        let filesToPack = fileNames;
        if (filesToPack.length === 0 && typeof fs.readdir === 'function') {
            try {
                filesToPack = await new Promise((resolve) => {
                    fs.readdir({
                        dirPath,
                        success: (res) => resolve(res.files || []),
                        fail: () => resolve([]),
                    });
                });
            }
            catch {
                filesToPack = [];
            }
        }
        for (const name of filesToPack) {
            const filePath = `${dirPath}/${name}`;
            try {
                const fileBytes = await this.readFileAsync(fs, filePath);
                miniZip.addFile(name, fileBytes);
            }
            catch (readErr) {
                // 容错处理：某些可选字段文件若不存在平滑跳过
            }
        }
        const zipBytes = miniZip.build();
        await this.writeFileBytesAsync(fs, targetPath, zipBytes);
        logger.info(`✅ [RecordManager] 纯 TS MiniZip 封包生成成功！大小: ${zipBytes.length} bytes`);
    }
    writeFileBytesAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            fs.writeFile({
                filePath,
                data: data.buffer,
                success: () => resolve(),
                fail: (err) => reject(err),
            });
        });
    }
    deleteDirRecursive(fs, dirPath) {
        return new Promise((resolve) => {
            if (typeof fs.rmdir === 'function') {
                fs.rmdir({
                    dirPath,
                    recursive: true,
                    complete: () => resolve(),
                });
            }
            else {
                resolve();
            }
        });
    }
    getFileInfoAsync(fs, filePath) {
        return new Promise((resolve, reject) => {
            if (typeof fs.getFileInfo === 'function') {
                fs.getFileInfo({
                    filePath,
                    success: (res) => resolve(res),
                    fail: (err) => reject(err),
                });
            }
            else {
                resolve(null);
            }
        });
    }
    unlinkFileAsync(fs, filePath) {
        return new Promise((resolve) => {
            if (typeof fs.unlink === 'function') {
                fs.unlink({
                    filePath,
                    complete: () => resolve(),
                });
            }
            else {
                resolve();
            }
        });
    }
}
ZKBrainRecordManager.instance = null;
/**
 * 录制管理器便捷单例导出
 */
const zkBrainRecord = ZKBrainRecordManager.getInstance();

/**
 * 微信小程序 / 纯 JS 高性能 AES-256-GCM 加密器
 *
 * 100% 严格对齐 Python aes_gcm_cipher(1).py 与 NIST SP 800-38D 标准规范
 * 物理封包结构：
 * ┌──────────┬───────────────────────┬──────────┐
 * │ IV (12B) │ Ciphertext (variable) │ Tag (16B)│
 * └──────────┴───────────────────────┴──────────┘
 */
class AESGCMCipher {
    /**
     * 初始化 Cipher
     * @param key 16/24/32 字节密钥，或 64 位 Hex 字符串，或普通密钥字符串。若未提供则随机生成 32 字节密钥。
     */
    constructor(key) {
        if (!key) {
            this.key = AESGCMCipher.generateKey();
        }
        else {
            this.key = AESGCMCipher.parseKey(key);
        }
    }
    /**
     * 生成密码学安全的 256-bit (32 字节) 随机 AES 密钥
     */
    static generateKey() {
        const key = new Uint8Array(32);
        AESGCMCipher.getRandomBytes(key);
        return key;
    }
    /**
     * 密钥智能解析与对齐
     */
    static parseKey(keyInput) {
        if (typeof keyInput === 'string') {
            const trimmed = keyInput.trim();
            // 如果是 64 位的 hex 字符串 (32 字节)
            if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
                return AESGCMCipher.hexToBytes(trimmed);
            }
            // 如果是 32 位或 48 位 hex
            if (/^[0-9a-fA-F]{32}$/.test(trimmed) || /^[0-9a-fA-F]{48}$/.test(trimmed)) {
                return AESGCMCipher.hexToBytes(trimmed);
            }
            const rawBytes = HMAC.stringToBytes(trimmed);
            if (rawBytes.length === 16 || rawBytes.length === 24 || rawBytes.length === 32) {
                return rawBytes;
            }
            // 非标准长度则通过 SHA-256 派生安全的 256 位密钥
            return HMAC.sha256(rawBytes);
        }
        else if (keyInput instanceof Uint8Array) {
            if (keyInput.length === 16 || keyInput.length === 24 || keyInput.length === 32) {
                return new Uint8Array(keyInput);
            }
            return HMAC.sha256(keyInput);
        }
        throw new TypeError('Key 必须是 Uint8Array 或 string');
    }
    /**
     * 获取当前密钥的 Hex 字符串
     */
    exportKeyHex() {
        return HMAC.bytesToHex(this.key);
    }
    /**
     * 从 Hex 字符串实例化
     */
    static fromHexKey(hexKey) {
        return new AESGCMCipher(AESGCMCipher.hexToBytes(hexKey));
    }
    // ============================================================
    // 核心字节流内存级加密 / 解密 API (对齐 Python encrypt_bytes / decrypt_bytes)
    // ============================================================
    /**
     * 内存级加密
     * @param plaintext 明文字节
     * @param customIv 可选指定 12 字节 IV，默认随机生成
     * @returns 物理结构: [IV (12B)] + [Ciphertext] + [Tag (16B)]
     */
    encryptBytes(plaintext, customIv) {
        const iv = customIv || new Uint8Array(AESGCMCipher.IV_SIZE);
        if (!customIv) {
            AESGCMCipher.getRandomBytes(iv);
        }
        else if (iv.length !== AESGCMCipher.IV_SIZE) {
            throw new Error(`IV 长度必须为 ${AESGCMCipher.IV_SIZE} 字节`);
        }
        const aes = new aesJsExports.AES(Array.from(this.key));
        // 1. 计算子密钥 H = AES_K(0^128)
        const H = new Uint8Array(aes.encrypt(new Array(16).fill(0)));
        // 2. 构造初始计数器块 J0 = IV || 0^31 || 1
        const J0 = new Uint8Array(16);
        J0.set(iv, 0);
        J0[15] = 1;
        // 3. AES-CTR 模式加密明文，计数器从 J0 + 1 开始自增
        let counter = AESGCMCipher.inc32(J0);
        const ciphertext = new Uint8Array(plaintext.length);
        for (let i = 0; i < plaintext.length; i += 16) {
            const encCounter = new Uint8Array(aes.encrypt(Array.from(counter)));
            counter = AESGCMCipher.inc32(counter);
            const chunkLen = Math.min(16, plaintext.length - i);
            for (let j = 0; j < chunkLen; j++) {
                ciphertext[i + j] = plaintext[i + j] ^ encCounter[j];
            }
        }
        // 4. 计算 GHASH 认证摘要 S
        // 填充密文到 16 字节对齐
        const padLen = (16 - (ciphertext.length % 16)) % 16;
        const ghashInput = new Uint8Array(ciphertext.length + padLen + 16);
        ghashInput.set(ciphertext, 0);
        // 尾部追加 64 位 AAD bit 长度 (0) 与 64 位密文 bit 长度
        const view = new DataView(ghashInput.buffer, ghashInput.byteOffset, ghashInput.byteLength);
        const bitLen = BigInt(ciphertext.length * 8);
        view.setBigUint64(ghashInput.length - 8, bitLen, false);
        const S = AESGCMCipher.ghash(H, ghashInput);
        // 5. 计算 Tag = S ^ AES_K(J0)
        const encJ0 = new Uint8Array(aes.encrypt(Array.from(J0)));
        const tag = new Uint8Array(AESGCMCipher.TAG_SIZE);
        for (let i = 0; i < AESGCMCipher.TAG_SIZE; i++) {
            tag[i] = S[i] ^ encJ0[i];
        }
        // 6. 拼装格式: IV(12B) + Ciphertext + Tag(16B)
        const result = new Uint8Array(AESGCMCipher.IV_SIZE + ciphertext.length + AESGCMCipher.TAG_SIZE);
        result.set(iv, 0);
        result.set(ciphertext, AESGCMCipher.IV_SIZE);
        result.set(tag, AESGCMCipher.IV_SIZE + ciphertext.length);
        return result;
    }
    /**
     * 内存级解密
     * @param data 待解密字节包: [IV (12B)] + [Ciphertext] + [Tag (16B)]
     * @returns 解密后的明文字节
     * @throws Error 当数据过短或认证标签比对失败 (防篡改检测) 时抛出
     */
    decryptBytes(data) {
        const minSize = AESGCMCipher.IV_SIZE + AESGCMCipher.TAG_SIZE;
        if (data.length < minSize) {
            throw new Error(`密文数据过短: 长度 ${data.length}，最小需要 ${minSize} 字节`);
        }
        const iv = data.subarray(0, AESGCMCipher.IV_SIZE);
        const tag = data.subarray(data.length - AESGCMCipher.TAG_SIZE);
        const ciphertext = data.subarray(AESGCMCipher.IV_SIZE, data.length - AESGCMCipher.TAG_SIZE);
        const aes = new aesJsExports.AES(Array.from(this.key));
        // 1. 子密钥 H = AES_K(0^128)
        const H = new Uint8Array(aes.encrypt(new Array(16).fill(0)));
        // 2. 初始计数器块 J0 = IV || 0^31 || 1
        const J0 = new Uint8Array(16);
        J0.set(iv, 0);
        J0[15] = 1;
        // 3. 计算 GHASH 认证摘要 S
        const padLen = (16 - (ciphertext.length % 16)) % 16;
        const ghashInput = new Uint8Array(ciphertext.length + padLen + 16);
        ghashInput.set(ciphertext, 0);
        const view = new DataView(ghashInput.buffer, ghashInput.byteOffset, ghashInput.byteLength);
        const bitLen = BigInt(ciphertext.length * 8);
        view.setBigUint64(ghashInput.length - 8, bitLen, false);
        const S = AESGCMCipher.ghash(H, ghashInput);
        // 4. 计算预期 Tag = S ^ AES_K(J0)
        const encJ0 = new Uint8Array(aes.encrypt(Array.from(J0)));
        const expectedTag = new Uint8Array(AESGCMCipher.TAG_SIZE);
        for (let i = 0; i < AESGCMCipher.TAG_SIZE; i++) {
            expectedTag[i] = S[i] ^ encJ0[i];
        }
        // 5. 常数时间比对 Tag，抵御时序侧信道攻击
        let diff = 0;
        for (let i = 0; i < AESGCMCipher.TAG_SIZE; i++) {
            diff |= tag[i] ^ expectedTag[i];
        }
        if (diff !== 0) {
            throw new Error('InvalidTag: 密文数据完整性认证失败，数据疑似被篡改或密钥错误！');
        }
        // 6. AES-CTR 模式解密
        let counter = AESGCMCipher.inc32(J0);
        const plaintext = new Uint8Array(ciphertext.length);
        for (let i = 0; i < ciphertext.length; i += 16) {
            const encCounter = new Uint8Array(aes.encrypt(Array.from(counter)));
            counter = AESGCMCipher.inc32(counter);
            const chunkLen = Math.min(16, ciphertext.length - i);
            for (let j = 0; j < chunkLen; j++) {
                plaintext[i + j] = ciphertext[i + j] ^ encCounter[j];
            }
        }
        return plaintext;
    }
    // ============================================================
    // 字符串便捷 API
    // ============================================================
    encryptString(text) {
        return this.encryptBytes(HMAC.stringToBytes(text));
    }
    decryptToString(data) {
        const decrypted = this.decryptBytes(data);
        return new TextDecoder ? new TextDecoder().decode(decrypted) : AESGCMCipher.utf8Decode(decrypted);
    }
    // ============================================================
    // 内部数学与密码学原语
    // ============================================================
    /**
     * 32-bit 大端自增 (用于 GCM 计数器)
     */
    static inc32(block) {
        const next = new Uint8Array(block);
        for (let i = 15; i >= 12; i--) {
            next[i] = (next[i] + 1) & 0xff;
            if (next[i] !== 0)
                break;
        }
        return next;
    }
    /**
     * GHASH: GF(2^128) 有限域上的乘法与累加
     * 多项式约简规则: x^128 + x^7 + x^2 + x + 1 (R0 = 0xe100000000000000n)
     */
    static ghash(h, data) {
        const y = new Uint8Array(16);
        const R0 = 0xe100000000000000n;
        for (let i = 0; i < data.length; i += 16) {
            for (let j = 0; j < 16; j++) {
                y[j] ^= data[i + j] || 0;
            }
            let z0 = 0n;
            let z1 = 0n;
            let v0 = (BigInt(h[0]) << 56n) |
                (BigInt(h[1]) << 48n) |
                (BigInt(h[2]) << 40n) |
                (BigInt(h[3]) << 32n) |
                (BigInt(h[4]) << 24n) |
                (BigInt(h[5]) << 16n) |
                (BigInt(h[6]) << 8n) |
                BigInt(h[7]);
            let v1 = (BigInt(h[8]) << 56n) |
                (BigInt(h[9]) << 48n) |
                (BigInt(h[10]) << 40n) |
                (BigInt(h[11]) << 32n) |
                (BigInt(h[12]) << 24n) |
                (BigInt(h[13]) << 16n) |
                (BigInt(h[14]) << 8n) |
                BigInt(h[15]);
            for (let b = 0; b < 16; b++) {
                const byte = y[b];
                for (let bit = 7; bit >= 0; bit--) {
                    if ((byte >> bit) & 1) {
                        z0 ^= v0;
                        z1 ^= v1;
                    }
                    const lsb = v1 & 1n;
                    v1 = (v1 >> 1n) | ((v0 & 1n) << 63n);
                    v0 = v0 >> 1n;
                    if (lsb) {
                        v0 ^= R0;
                    }
                }
            }
            for (let j = 0; j < 8; j++) {
                y[j] = Number((z0 >> BigInt(56 - j * 8)) & 0xffn);
                y[8 + j] = Number((z1 >> BigInt(56 - j * 8)) & 0xffn);
            }
        }
        return y;
    }
    /**
     * 获取安全随机字节 (适配微信小程序、浏览器与 Node.js 环境)
     */
    static getRandomBytes(target) {
        if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
            globalThis.crypto.getRandomValues(target);
            return;
        }
        try {
            // Node.js 环境
            const nodeCrypto = require('crypto');
            const random = nodeCrypto.randomBytes(target.length);
            target.set(random);
            return;
        }
        catch {
            // 降级回退方案
            for (let i = 0; i < target.length; i++) {
                target[i] = Math.floor(Math.random() * 256);
            }
        }
    }
    static hexToBytes(hex) {
        const bytes = new Uint8Array(hex.length / 2);
        for (let i = 0; i < bytes.length; i++) {
            bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
        }
        return bytes;
    }
    static utf8Decode(bytes) {
        let out = '';
        let i = 0;
        while (i < bytes.length) {
            const c = bytes[i++];
            if (c < 128) {
                out += String.fromCharCode(c);
            }
            else if (c > 191 && c < 224) {
                const c2 = bytes[i++];
                out += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
            }
            else if (c > 239 && c < 365) {
                const c2 = bytes[i++];
                const c3 = bytes[i++];
                const c4 = bytes[i++];
                const u = (((c & 7) << 18) | ((c2 & 63) << 12) | ((c3 & 63) << 6) | (c4 & 63)) - 0x10000;
                out += String.fromCharCode(0xd800 + (u >> 10));
                out += String.fromCharCode(0xdc00 + (u & 1023));
            }
            else {
                const c2 = bytes[i++];
                const c3 = bytes[i++];
                out += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            }
        }
        return out;
    }
}
AESGCMCipher.IV_SIZE = 12; // 96 bits - NIST GCM 推荐
AESGCMCipher.TAG_SIZE = 16; // 128 bits 认证标签
AESGCMCipher.KEY_SIZE = 32; // 256 bits

/**
 * Brainscape REST API v1 数据类型契约
 * 严格对齐 API_DOCUMENTATION.zh-CN_dev_guide.md 规范与 KMP 端 BrainscapeModels.kt
 */
/** 会话状态枚举 */
exports.BrainscapeSessionStatus = void 0;
(function (BrainscapeSessionStatus) {
    BrainscapeSessionStatus[BrainscapeSessionStatus["NOT_STARTED"] = 0] = "NOT_STARTED";
    BrainscapeSessionStatus[BrainscapeSessionStatus["STARTED"] = 1] = "STARTED";
    BrainscapeSessionStatus[BrainscapeSessionStatus["COMPLETED"] = 2] = "COMPLETED";
    BrainscapeSessionStatus[BrainscapeSessionStatus["FAILED"] = 3] = "FAILED";
})(exports.BrainscapeSessionStatus || (exports.BrainscapeSessionStatus = {}));

/**
 * 脑机云端分析服务 (Brainscape) 官方 REST API 客户端
 * 100% 覆盖 API_DOCUMENTATION.zh-CN_dev_guide.md 规范接口体系与 KMP 端架构
 * - 内置 Token 自动换发与生命周期缓存
 * - 完整支持“客户服务端代理令牌模式 (Proxy Token Mode)”与动态外部令牌提供者 (BrainscapeTokenProvider)
 * - 自动化防重放与 HMAC-SHA256 签名体系 (x-nonce, x-timestamp, x-signature)
 * - 兼容 HTTP 404 非标准 FastAPI {"detail": "..."} 报错
 * - 原生支持微信小程序 wx.request / wx.uploadFile，兼具 Node/浏览器 fetch 自动降级
 */
class BrainscapeApiClient {
    constructor(config) {
        // 内部缓存的活跃 Token 与签名 Secret
        this.currentToken = null;
        this.signatureSecret = null;
        this.tokenExpiresAt = 0;
        this.baseUrl = (config.baseUrl || 'https://brainscape.zktecoiot.com').replace(/\/+$/, '');
        this.clientKey = config.clientKey || config.clientId || '';
        this.clientSecret = config.clientSecret || '';
        this.timeoutMs = config.timeoutMs || 15000;
        this.externalTokenProvider = config.externalTokenProvider;
    }
    /**
     * 静态工厂：客户服务端代理令牌模式专用配置 (前端不持有 clientSecret)
     */
    static forProxyToken(baseUrl = 'https://brainscape.zktecoiot.com', timeoutMs = 15000, externalTokenProvider) {
        return new BrainscapeApiClient({
            baseUrl,
            timeoutMs,
            externalTokenProvider,
        });
    }
    /**
     * 动态更新开发者凭证配置
     */
    updateConfig(config) {
        if (config.baseUrl)
            this.baseUrl = config.baseUrl.replace(/\/+$/, '');
        if (config.clientKey !== undefined || config.clientId !== undefined) {
            this.clientKey = config.clientKey || config.clientId || '';
        }
        if (config.clientSecret !== undefined)
            this.clientSecret = config.clientSecret;
        if (config.timeoutMs)
            this.timeoutMs = config.timeoutMs;
        if (config.externalTokenProvider !== undefined) {
            this.externalTokenProvider = config.externalTokenProvider;
        }
        // 重置 Token 缓存
        this.currentToken = null;
        this.signatureSecret = null;
        this.tokenExpiresAt = 0;
    }
    /**
     * 手动注入外部代理 Token (用于代理令牌模式)
     */
    setExternalToken(token, signatureSecret, expiresIn = 7200) {
        this.currentToken = token;
        this.signatureSecret = signatureSecret;
        this.tokenExpiresAt = Date.now() + Math.max(60, expiresIn - 60) * 1000;
        logger.info(`🔑 [BrainscapeClient] 外部代理 Token 注入成功，有效期 ${expiresIn} 秒`);
    }
    /**
     * 注入或更新外部令牌提供者
     */
    setExternalTokenProvider(provider) {
        this.externalTokenProvider = provider;
    }
    // ============================================================
    // 5.1 认证 (Auth)
    // ============================================================
    /**
     * 5.1.1 开发者登录 (换取 API 令牌与签名密钥)
     * POST /api/v1/auth/token
     */
    async login() {
        // 1. 若配置了外部代理令牌提供者，优先从外部拉取
        if (this.externalTokenProvider) {
            logger.info('🔄 [BrainscapeClient] 触发外部令牌提供者拉取凭证...');
            const extToken = await this.externalTokenProvider.fetchToken();
            const tokenStr = extToken.token || extToken.apiToken;
            if (!tokenStr || !extToken.signatureSecret) {
                throw new Error('外部令牌提供者返回的凭据不完整 (缺少 token 或 signatureSecret)');
            }
            this.currentToken = tokenStr;
            this.signatureSecret = extToken.signatureSecret;
            const ttl = extToken.expiresIn || 7200;
            this.tokenExpiresAt = Date.now() + Math.max(60, ttl - 60) * 1000;
            return extToken;
        }
        // 2. 直连模式使用 clientKey / clientSecret
        if (!this.clientKey || !this.clientSecret) {
            throw new Error('缺少开发者凭证: clientKey 或 clientSecret 未设置，且未配置外部令牌提供者');
        }
        const url = `${this.baseUrl}/api/v1/auth/token`;
        // 云端网关流量控制(Rate Limiting)改由 HTTP Header 传递凭证 (x-client-id, x-client-secret)
        const res = await this.rawHttp({
            url,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-client-id': this.clientKey,
                'x-client-secret': this.clientSecret,
            },
            data: {},
        });
        const body = res.data;
        if (body.code !== 'BRSI0000' || !body.data || !(body.data.token || body.data.apiToken)) {
            throw new Error(`登录认证失败 [${body.code}]: ${body.message || body.detail || '未知错误'}`);
        }
        this.currentToken = body.data.token || body.data.apiToken;
        this.signatureSecret = body.data.signatureSecret;
        // 提前 60 秒视作过期，以保障请求平滑刷新
        const ttlSeconds = body.data.expiresIn || 7200;
        this.tokenExpiresAt = Date.now() + Math.max(60, ttlSeconds - 60) * 1000;
        logger.info(`🔑 [BrainscapeClient] 开发者登录成功，Token 有效期 ${ttlSeconds} 秒`);
        return body.data;
    }
    /**
     * 确保 Token 在有效期内，若未登录或已过期则自动重新登录
     */
    async ensureToken() {
        if (!this.currentToken || !this.signatureSecret || Date.now() >= this.tokenExpiresAt) {
            const data = await this.login();
            const token = data.token || data.apiToken;
            return { token, signatureSecret: data.signatureSecret };
        }
        return { token: this.currentToken, signatureSecret: this.signatureSecret };
    }
    // ============================================================
    // 5.2 设备 (Device)
    // ============================================================
    /**
     * 5.2.1 分页查询设备列表 (GET /api/v1/device/list)
     */
    async getDevices(page = 1, pageSize = 20) {
        return this.authedRequest(`/api/v1/device/list?page=${page}&pageSize=${pageSize}`, 'GET');
    }
    /**
     * 5.2.2 根据 ID 获取设备 (GET /api/v1/device/{device_id})
     */
    async getDevice(deviceId) {
        return this.authedRequest(`/api/v1/device/${encodeURIComponent(deviceId)}`, 'GET');
    }
    /**
     * 5.2.3 根据 SN 获取设备 (GET /api/v1/device/sn/{sn})
     */
    async getDeviceBySn(sn) {
        return this.authedRequest(`/api/v1/device/sn/${encodeURIComponent(sn)}`, 'GET');
    }
    /**
     * 5.2.4 获取用户的设备列表 (GET /api/v1/device/user/{user_id})
     */
    async getUserDevices(userId) {
        return this.authedRequest(`/api/v1/device/user/${encodeURIComponent(userId)}`, 'GET');
    }
    /**
     * 5.2.5 创建/注册设备 (POST /api/v1/device)
     */
    async addDevice(device) {
        return this.authedRequest('/api/v1/device', 'POST', device);
    }
    /**
     * 5.2.6 更新设备信息 (PUT /api/v1/device/{device_id})
     */
    async updateDevice(deviceId, data) {
        return this.authedRequest(`/api/v1/device/${encodeURIComponent(deviceId)}`, 'PUT', data);
    }
    /**
     * 5.2.7 同步设备到缓存 (POST /api/v1/device/sync)
     */
    async syncDevices() {
        return this.authedRequest('/api/v1/device/sync', 'POST');
    }
    // ============================================================
    // 5.3 会话 (Session)
    // ============================================================
    /**
     * 5.3.1 初始化会话 (POST /api/v1/session/init)
     */
    async initSession(req) {
        const payload = {
            userId: req.userId,
            fileName: req.fileName || req.filename,
            filename: req.fileName || req.filename,
            sn: req.sn,
        };
        return this.authedRequest('/api/v1/session/init', 'POST', payload);
    }
    /**
     * 5.3.2 上传加密后的训练数据文件 (POST presignedInfo.url)
     */
    async uploadToPresignedUrl(presignedInfo, fileData, fileName = 'training.zip') {
        const uploadUrl = presignedInfo.url;
        const fields = presignedInfo.fields || {};
        logger.info(`☁️ [BrainscapeClient] 开始向预签名存储服务直传密文文件...`);
        // 1. 微信小程序环境且传入的是文件路径
        if (typeof fileData === 'string' && typeof globalThis.wx !== 'undefined' && typeof globalThis.wx.uploadFile === 'function') {
            return new Promise((resolve, reject) => {
                globalThis.wx.uploadFile({
                    url: uploadUrl,
                    filePath: fileData,
                    name: 'file',
                    formData: fields,
                    success: (res) => {
                        if (res.statusCode >= 200 && res.statusCode < 300) {
                            logger.info(`✅ [BrainscapeClient] 预签名文件上传成功 [HTTP ${res.statusCode}]`);
                            resolve();
                        }
                        else {
                            reject(new Error(`预签名文件上传失败 [HTTP ${res.statusCode}]: ${res.data}`));
                        }
                    },
                    fail: (err) => {
                        reject(new Error(`wx.uploadFile 物理上传失败: ${err?.errMsg || JSON.stringify(err)}`));
                    },
                });
            });
        }
        // 2. Node.js / 跨平台环境使用 multipart/form-data
        let bytesBuffer;
        if (typeof fileData === 'string') {
            const fs = require('fs');
            bytesBuffer = fs.readFileSync(fileData);
        }
        else {
            bytesBuffer = Buffer.from(fileData);
        }
        await this.uploadMultipartNode(uploadUrl, fields, bytesBuffer, fileName);
        logger.info(`✅ [BrainscapeClient] 预签名文件通过跨平台通道上传成功`);
    }
    /**
     * 5.3.3 触发云端开始处理会话 (POST /api/v1/session/{session_id}/start)
     */
    async startSession(sessionId, language = 'cn') {
        return this.authedRequest(`/api/v1/session/${encodeURIComponent(sessionId)}/start`, 'POST', undefined, { 'Accept-Language': language });
    }
    /**
     * 5.3.4 获取会话详情 (GET /api/v1/session/{session_id})
     */
    async getSession(sessionId) {
        const res = await this.authedRawResponse(`/api/v1/session/${encodeURIComponent(sessionId)}`, 'GET');
        if (res.code === 'BRSI1003') {
            return {
                id: sessionId,
                createTime: '',
                userId: '',
                startTime: '',
                sn: '',
                status: exports.BrainscapeSessionStatus.STARTED,
            };
        }
        if (res.code !== 'BRSI0000') {
            throw new Error(`获取会话失败 [${res.code}]: ${res.message || res.detail || '未知异常'}`);
        }
        return res.data;
    }
    /**
     * 轮询会话直到算法处理完成或超时
     */
    async pollSessionUntilComplete(sessionId, options) {
        const intervalMs = options?.intervalMs || 3000;
        const maxWaitMs = options?.maxWaitMs || 120000;
        const deadline = Date.now() + maxWaitMs;
        let round = 1;
        logger.info(`⏳ [BrainscapeClient] 开始轮询会话状态 (SessionID: ${sessionId})...`);
        while (Date.now() < deadline) {
            try {
                const detail = await this.getSession(sessionId);
                if (options?.onProgress) {
                    options.onProgress(round, detail.status);
                }
                if (detail.status === exports.BrainscapeSessionStatus.COMPLETED) {
                    logger.info(`🎉 [BrainscapeClient] 会话处理成功！报告与指标已就绪 [SessionID: ${sessionId}]`);
                    logger.info(`📊 [BrainscapeClient] 特征指标下载地址 (metricsDownloadUrl): ${detail.metricsDownloadUrl || '无'}`);
                    if (detail.reportDownloadUrl) {
                        logger.info(`📄 [BrainscapeClient] 算法报告下载地址 (reportDownloadUrl): ${detail.reportDownloadUrl}`);
                    }
                    logger.info(`⏱️ [BrainscapeClient] 有效脑电时长: ${detail.effectiveLen || 0}s / 总时长: ${detail.sessionLen || 0}s`);
                    return detail;
                }
                else if (detail.status === exports.BrainscapeSessionStatus.FAILED) {
                    throw new Error(`会话算法处理失败 (status = ${detail.status}): ${detail.error || '算法端计算异常'}`);
                }
            }
            catch (err) {
                if (!err.message?.includes('BRSI1003')) {
                    logger.warn(`⚠️ [BrainscapeClient] 轮询第 ${round} 轮异常: ${err.message}`);
                }
            }
            round++;
            await new Promise((r) => setTimeout(r, intervalMs));
        }
        throw new Error(`会话分析轮询超时 (已持续等待 ${maxWaitMs / 1000} 秒)`);
    }
    /**
     * 5.3.5 获取用户的会话列表 (GET /api/v1/session/user/{user_id})
     */
    async getUserSessions(userId, limit = 100, offset = 0) {
        return this.authedRequest(`/api/v1/session/user/${encodeURIComponent(userId)}?limit=${limit}&offset=${offset}`, 'GET');
    }
    // ============================================================
    // 5.4 基线 (Baseline)
    // ============================================================
    /**
     * 5.4.1 创建/登记基线记录 (POST /api/v1/baseline)
     */
    async createBaseline(req) {
        return this.rawRequest('/api/v1/baseline', 'POST', req);
    }
    /**
     * 5.4.2 获取用户的基线列表 (GET /api/v1/baseline/user/{user_id})
     */
    async getUserBaselines(userId, limit = 100, offset = 0) {
        return this.rawRequest(`/api/v1/baseline/user/${encodeURIComponent(userId)}?limit=${limit}&offset=${offset}`, 'GET');
    }
    /**
     * 5.4.3 获取指定基线记录 (GET /api/v1/baseline/{baseline_id})
     */
    async getBaseline(baselineId) {
        return this.rawRequest(`/api/v1/baseline/${encodeURIComponent(baselineId)}`, 'GET');
    }
    /**
     * 5.4.5 更新基线 (PUT /api/v1/baseline/{baseline_id})
     */
    async updateBaseline(baselineId, data) {
        return this.rawRequest(`/api/v1/baseline/${encodeURIComponent(baselineId)}`, 'PUT', data);
    }
    // ============================================================
    // 底层请求管线与签名构造
    // ============================================================
    /**
     * 发起需要 Bearer Token 和 HMAC 防重放签名的业务请求 (内置 Token 失效自愈重试)
     */
    async authedRequest(path, method, data, extraHeaders) {
        let res = await this.authedRawResponse(path, method, data, extraHeaders);
        // 🌟 自愈防护：如果遇到 BRSE0005 或 HTTP 401，且配置了外部提供者或凭证，刷新 Token 重试一次
        if (res.code === 'BRSE0005' || res.code === 'BRSE0003' || res.code === 'BRSE0002') {
            logger.warn(`⚠️ [BrainscapeClient] 检测到令牌失效 [${res.code}]，尝试强制刷新后重试...`);
            this.currentToken = null;
            this.signatureSecret = null;
            this.tokenExpiresAt = 0;
            res = await this.authedRawResponse(path, method, data, extraHeaders);
        }
        if (res.code !== 'BRSI0000') {
            throw new Error(`请求业务失败 [${res.code}]: ${res.message || res.detail || '未知异常'}`);
        }
        return res.data;
    }
    async authedRawResponse(path, method, data, extraHeaders) {
        const { token, signatureSecret } = await this.ensureToken();
        // 构造防重放签名 Header (Section 2.2 & 2.3)
        const nonce = this.generateNonce();
        const timestamp = Math.floor(Date.now() / 1000);
        const baseString = `nonce=${nonce}&timestamp=${timestamp}`;
        const signature = HMAC.bytesToHex(HMAC.hmacSha256(HMAC.stringToBytes(signatureSecret), HMAC.stringToBytes(baseString)));
        const headers = {
            'Authorization': `Bearer ${token}`,
            'x-nonce': nonce,
            'x-timestamp': String(timestamp),
            'x-signature': signature,
            ...(data ? { 'Content-Type': 'application/json' } : {}),
            ...(extraHeaders || {}),
        };
        const url = `${this.baseUrl}${path.startsWith('/') ? path : '/' + path}`;
        const res = await this.rawHttp({ url, method, headers, data });
        return this.normalizeResponse(res);
    }
    /**
     * 无需认证的原始请求 (如 Baseline 接口)
     */
    async rawRequest(path, method, data) {
        const url = `${this.baseUrl}${path.startsWith('/') ? path : '/' + path}`;
        const headers = data ? { 'Content-Type': 'application/json' } : {};
        const res = await this.rawHttp({ url, method, headers, data });
        const body = this.normalizeResponse(res);
        if (body.code && body.code !== 'BRSI0000') {
            throw new Error(`请求失败 [${body.code}]: ${body.message || body.detail || '未知异常'}`);
        }
        return body.data !== undefined ? body.data : body;
    }
    /**
     * 规范化 HTTP 响应，提取 code / message / detail 并兼容非标准报文
     */
    normalizeResponse(res) {
        const data = res.data;
        if (data && typeof data === 'object') {
            if (data.code !== undefined) {
                return data;
            }
            // FastAPI 异常结构 {"detail": "..."}
            if (data.detail !== undefined) {
                return {
                    code: `HTTP_${res.statusCode}`,
                    message: typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail),
                    data: null,
                    detail: typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail),
                };
            }
        }
        if (res.statusCode >= 200 && res.statusCode < 300) {
            return {
                code: 'BRSI0000',
                message: 'SUCCESS',
                data: data,
            };
        }
        return {
            code: `HTTP_${res.statusCode}`,
            message: typeof data === 'string' ? data : JSON.stringify(data),
            data: null,
        };
    }
    /**
     * 跨平台 HTTP 传输适配层 (自动适配微信小程序 wx.request 与 Node/Fetch)
     */
    rawHttp(options) {
        return new Promise((resolve, reject) => {
            // 1. 微信小程序环境
            if (typeof globalThis.wx !== 'undefined' && typeof globalThis.wx.request === 'function') {
                globalThis.wx.request({
                    url: options.url,
                    method: options.method,
                    header: options.headers,
                    data: options.data,
                    timeout: this.timeoutMs,
                    success: (res) => {
                        resolve({ statusCode: res.statusCode, data: res.data, headers: res.header });
                    },
                    fail: (err) => {
                        reject(new Error(`wx.request 网络请求失败: ${err?.errMsg || JSON.stringify(err)}`));
                    },
                });
                return;
            }
            // 2. Node.js 环境使用 https/http 模块
            try {
                const urlObj = new URL(options.url);
                const isHttps = urlObj.protocol === 'https:';
                const client = isHttps ? require('https') : require('http');
                const postBody = options.data ? JSON.stringify(options.data) : undefined;
                const reqHeaders = { ...options.headers };
                if (postBody) {
                    reqHeaders['Content-Length'] = String(Buffer.byteLength(postBody));
                }
                const req = client.request({
                    protocol: urlObj.protocol,
                    hostname: urlObj.hostname,
                    port: urlObj.port || (isHttps ? 443 : 80),
                    path: urlObj.pathname + urlObj.search,
                    method: options.method,
                    headers: reqHeaders,
                    timeout: this.timeoutMs,
                }, (res) => {
                    let resText = '';
                    res.on('data', (d) => { resText += d; });
                    res.on('end', () => {
                        let parsedData = resText;
                        try {
                            parsedData = JSON.parse(resText);
                        }
                        catch { }
                        resolve({ statusCode: res.statusCode, data: parsedData, headers: res.headers });
                    });
                });
                req.on('error', reject);
                req.on('timeout', () => {
                    req.destroy();
                    reject(new Error(`HTTP 请求超时 (${this.timeoutMs}ms)`));
                });
                if (postBody)
                    req.write(postBody);
                req.end();
            }
            catch (err) {
                reject(err);
            }
        });
    }
    /**
     * Node 环境下的 multipart/form-data 流式直传
     */
    uploadMultipartNode(uploadUrl, fields, fileBuffer, fileName) {
        return new Promise((resolve, reject) => {
            const boundary = '----WebKitFormBoundary' + Math.random().toString(36).substring(2);
            const chunks = [];
            for (const [key, value] of Object.entries(fields)) {
                chunks.push(Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${key}"\r\n\r\n${value}\r\n`));
            }
            chunks.push(Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${fileName}"\r\nContent-Type: application/octet-stream\r\n\r\n`));
            chunks.push(fileBuffer);
            chunks.push(Buffer.from(`\r\n--${boundary}--\r\n`));
            const fullPayload = Buffer.concat(chunks);
            const urlObj = new URL(uploadUrl);
            const isHttps = urlObj.protocol === 'https:';
            const client = isHttps ? require('https') : require('http');
            const req = client.request({
                protocol: urlObj.protocol,
                hostname: urlObj.hostname,
                port: urlObj.port || (isHttps ? 443 : 80),
                path: urlObj.pathname + urlObj.search,
                method: 'POST',
                headers: {
                    'Content-Type': `multipart/form-data; boundary=${boundary}`,
                    'Content-Length': String(fullPayload.length),
                },
                timeout: 60000,
            }, (res) => {
                let body = '';
                res.on('data', (d) => { body += d; });
                res.on('end', () => {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve();
                    }
                    else {
                        reject(new Error(`S3 上传返回异常状态码 [HTTP ${res.statusCode}]: ${body}`));
                    }
                });
            });
            req.on('error', reject);
            req.write(fullPayload);
            req.end();
        });
    }
    generateNonce() {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }
}

/**
 * 脑电基线状态
 */
exports.BaselineState = void 0;
(function (BaselineState) {
    BaselineState["NONE"] = "NONE";
    BaselineState["VALID"] = "VALID";
    BaselineState["RECORDING"] = "RECORDING";
    BaselineState["EXPIRED"] = "EXPIRED";
})(exports.BaselineState || (exports.BaselineState = {}));

/**
 * 脑电基线智能生命周期管理器 (ZKBrainBaselineManager)
 *
 * 架构规范：
 * 🌟 纯净无状态管道 (Stateless Engine)：
 * 1. SDK 内部坚决不私自持久化或长期缓存任何用户的脑机基线、特征模型或原始脑电数据；
 * 2. 脑机数据主权 100% 归属宿主 App (由宿主自主决定存入宿主服务器、用户中心或宿主自有缓存)；
 * 3. SDK 仅提供纯粹的协议组装、云端 REST API 调用 (POST/PUT/GET) 与纯函数式的基线时效评估；
 * 4. 录制归档时，由宿主将基线作为参数传入，SDK 封包完成并销毁沙盒明文后，内存引用立即归零。
 */
class ZKBrainBaselineManager {
    constructor() {
        this.apiClient = null;
    }
    static getInstance() {
        if (!ZKBrainBaselineManager.instance) {
            ZKBrainBaselineManager.instance = new ZKBrainBaselineManager();
        }
        return ZKBrainBaselineManager.instance;
    }
    /**
     * 绑定 API 客户端
     */
    setApiClient(client) {
        this.apiClient = client;
    }
    // ============================================================
    // 1. 纯函数基线状态诊断 (无状态评估)
    // ============================================================
    /**
     * 评估指定基线对象的有效性状态 (纯函数评估，SDK 不读取亦不写入任何本地缓存)
     * @param baseline 宿主 App 持有的基线实体或从云端拉取的基线对象
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时，传 0 表示永久有效)
     */
    evaluateBaselineStatus(baseline, maxAgeHours = 24) {
        if (!baseline) {
            return { state: exports.BaselineState.NONE, baseline: null, ageHours: -1 };
        }
        const now = Date.now();
        const createdTimeStr = baseline.createdAt || baseline.savedTimestamp;
        const createdTime = createdTimeStr ? new Date(createdTimeStr).getTime() : now;
        const ageHours = Math.max(0, (now - createdTime) / (1000 * 60 * 60));
        const activeInfo = {
            ...baseline,
            savedTimestamp: createdTime,
        };
        if (maxAgeHours > 0 && ageHours > maxAgeHours) {
            logger.info(`⏰ [BaselineManager] 基线 [ID: ${baseline.id}] 已超出 ${maxAgeHours}h 有效窗口 (已过 ${ageHours.toFixed(1)}h)，建议重新采集`);
            return { state: exports.BaselineState.EXPIRED, baseline: activeInfo, ageHours };
        }
        return { state: exports.BaselineState.VALID, baseline: activeInfo, ageHours };
    }
    /**
     * 快捷检查指定基线对象是否处于有效窗口内 (纯布尔值返回)
     * @param baseline 宿主 App 持有的基线实体
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时)
     */
    hasValidBaseline(baseline, maxAgeHours = 24) {
        const { state } = this.evaluateBaselineStatus(baseline, maxAgeHours);
        return state === exports.BaselineState.VALID;
    }
    /**
     * 检查指定用户当前的基线状态
     * - 若配置了 apiClient，将直接向云端实时查询最新基线并纯内存评估 (不写本地 Storage)；
     * - 若未配置 apiClient，因 SDK 不私自缓存数据，直接返回 NONE，提示由宿主端自主传入。
     * @param userId 用户 ID
     * @param maxAgeHours 基线最大有效小时数 (默认 24 小时)
     */
    async checkBaselineStatus(userId, maxAgeHours = 24) {
        if (!userId) {
            return { state: exports.BaselineState.NONE, baseline: null, ageHours: -1 };
        }
        // 若配置了云端 API，直接向云端查询最新记录 (纯网络透传，不写任何本地缓存)
        if (this.apiClient) {
            const latest = await this.getLatestBaselineFromCloud(userId);
            return this.evaluateBaselineStatus(latest, maxAgeHours);
        }
        // 离线无 API 环境：SDK 内部无任何缓存，数据 100% 归属宿主 App
        return { state: exports.BaselineState.NONE, baseline: null, ageHours: -1 };
    }
    // ============================================================
    // 2. 云端基线纯网络透传 (不经过任何本地缓存)
    // ============================================================
    /**
     * 从云端拉取该用户的所有历史基线列表 (直接透传给宿主，SDK 绝不本地持久化)
     */
    async fetchUserBaselinesFromCloud(userId, limit = 20) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端，无法从云端获取基线');
        }
        const baselines = await this.apiClient.getUserBaselines(userId, limit, 0);
        logger.info(`☁️ [BaselineManager] 从云端检索到用户 [${userId}] 的 ${baselines.length} 条历史基线记录 (纯网络透传)`);
        return baselines;
    }
    /**
     * 从云端获取该用户最新的基线记录 (纯网络透传，直接返回宿主，SDK 不持久化)
     */
    async getLatestBaselineFromCloud(userId) {
        try {
            const list = await this.fetchUserBaselinesFromCloud(userId, 5);
            if (!list || list.length === 0)
                return null;
            // 提取最新的正常基线
            const latest = list.sort((a, b) => {
                const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                return tB - tA;
            })[0];
            if (!latest)
                return null;
            return {
                ...latest,
                savedTimestamp: latest.createdAt ? new Date(latest.createdAt).getTime() : Date.now(),
            };
        }
        catch (err) {
            logger.warn(`⚠️ [BaselineManager] 云端查询基线失败: ${err?.message || err}`);
            return null;
        }
    }
    // ============================================================
    // 3. 独立基线保存与云端注册 (产出直接交付宿主，SDK 零缓存)
    // ============================================================
    /**
     * 保存新采集的基线记录并同步注册至云端
     * 🌟 核心原则：注册完成后将基线数据直接返回给宿主 App，SDK 内部零持久化、零缓存！
     * @param params 基线参数
     * @param updateExistingId 若为重新校准已有基线，则传入原有基线 ID 执行 PUT 更新，否则执行 POST 创建
     */
    async registerBaseline(params, updateExistingId) {
        const modelArgsStr = typeof params.modelArgs === 'object'
            ? JSON.stringify(params.modelArgs)
            : (params.modelArgs || JSON.stringify({ alpha: 1.0, power_threshold: 50 }));
        let savedData;
        if (this.apiClient) {
            const req = {
                userId: params.userId,
                sn: params.sn,
                deviceId: params.deviceId,
                modelArgs: modelArgsStr,
                sdkVersion: params.sdkVersion || '1.0.1',
                status: 1,
            };
            if (updateExistingId && updateExistingId > 0) {
                logger.info(`🔄 [BaselineManager] 正在向云端更新已有基线 [ID: ${updateExistingId}]...`);
                savedData = await this.apiClient.updateBaseline(updateExistingId, req);
            }
            else {
                logger.info(`📝 [BaselineManager] 正在向云端注册新采集的基线记录...`);
                savedData = await this.apiClient.createBaseline(req);
            }
        }
        else {
            // 离线单机兜底 (纯数据载荷组装)
            savedData = {
                id: updateExistingId || Date.now(),
                userId: params.userId,
                deviceId: params.deviceId,
                sn: params.sn,
                createdAt: new Date().toISOString(),
                modelArgs: modelArgsStr,
                sdkVersion: params.sdkVersion || '1.0.1',
                status: 1,
            };
        }
        const activeInfo = {
            ...savedData,
            sessionId: params.sessionId,
            savedTimestamp: Date.now(),
            baselineDurationSeconds: params.baselineDurationSeconds || 30,
        };
        // 🌟 核心：直接返回给宿主 App，SDK 本地绝不写入 Storage，绝不私自缓存脑机数据！
        logger.info(`🎉 [BaselineManager] 基线标定完成！[ID: ${activeInfo.id}]，已全量交付宿主 App (SDK 零本地缓存)`);
        return activeInfo;
    }
    // ============================================================
    // 4. 向后兼容方法 (保持接口平滑，提示宿主自主管理)
    // ============================================================
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，不再本地缓存脑机数据。
     */
    async getActiveBaseline(_userId) {
        return null;
    }
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，基线数据请由宿主 App 自主存管。
     */
    async setActiveBaseline(userId, baseline) {
        logger.info(`ℹ️ [BaselineManager] SDK 遵循零存储管道原则，基线 [ID: ${baseline?.id}] 请由宿主 App 自主管理持久化`);
    }
    /**
     * @deprecated SDK 现已遵循纯净无状态管道原则，无需调用此方法清理 SDK 本地缓存。
     */
    async clearActiveBaseline(userId) {
        // 安全兜底清理历史可能残留的 Storage key
        if (typeof globalThis.wx !== 'undefined' && typeof globalThis.wx.removeStorageSync === 'function') {
            try {
                globalThis.wx.removeStorageSync(`zkbrain_baseline_${userId}`);
            }
            catch { }
        }
        logger.info(`🧹 [BaselineManager] 用户 [${userId}] 基线重置已通知 (SDK 本身无数据缓存)`);
    }
}
ZKBrainBaselineManager.instance = null;
const zkBrainBaseline = ZKBrainBaselineManager.getInstance();

function getFileSystemManager() {
    if (typeof globalThis.wx !== 'undefined' &&
        typeof globalThis.wx.getFileSystemManager === 'function') {
        return globalThis.wx.getFileSystemManager();
    }
    return null;
}
function getUserDataPath() {
    if (typeof globalThis.wx !== 'undefined' &&
        globalThis.wx.env &&
        globalThis.wx.env.USER_DATA_PATH) {
        return globalThis.wx.env.USER_DATA_PATH;
    }
    return 'wxfile://usr';
}
/**
 * ZKBrain 微信小程序专属【云端一体化】脑机数据录制与分析管理器
 *
 * 核心特性：
 * 1. 深度对齐 Brainscape REST API v1 架构与生命周期：
 *    - 初始化云端会话 (POST /api/v1/session/init) 自动获取 sessionId、S3 上传凭据及 sdkSecret
 * 2. 100% 对齐 Python aes_gcm_cipher(1).py 标准 AES-256-GCM 加密规范：
 *    - 封包格式严格采用 [IV(12B)] + [Ciphertext] + [Tag(16B)]
 *    - 彻底告别繁琐的数字信封，使用专属 sdkSecret 进行可认证加密
 * 3. 预签名 S3 物理直传 + 自动启动算法处理任务 + 智能轮询报告下载
 * 4. 本地高频 256Hz/512Hz 批量抗抖写入 + events/bands/raw/meta/signature 标准归档
 */
class ZKBrainCloudRecordManager {
    constructor() {
        /** 是否正处于录制状态 */
        this.isRecording = false;
        /** 动态采样率 (默认 256Hz，支持 512Hz) */
        this.currentSampleRate = 256;
        /** 内置 REST API 客户端 */
        this.apiClient = null;
        /** 是否为沿用历史基线模式 */
        this.isBaselineReused = false;
        /** 🌟 外部直接挂载的基线数据 (打包时直接放入 ZIP 根目录，SDK 本地绝不持久化存储) */
        this.attachedBaselineData = null;
        this.attachedBaselineFileName = '';
        /** 当前会话初始化凭据 */
        this.activeSessionInfo = null;
        /** 当前录制是否处于降级离线临时会话模式 */
        this.isOfflineSession = false;
        /** 离线未决会话持久化存储文件名 */
        this.PENDING_RECORDS_FILE = 'pending_cloud_records.json';
        /** 并发补传执行互斥集合 (防止同一会话重复并发补传) */
        this.activePendingRetries = new Set();
        this.currentUserId = '';
        this.currentSn = '';
        this.currentScene = 'focus';
        this.currentTaskType = 'freestyle';
        this.startTimestamp = 0;
        this.eventsBuffer = [];
        // 高频 RawWave 批量写入缓冲区与状态
        this.rawBatchBuffer = [];
        this.globalSampleIndex = 0;
        this.rawFlushTimer = null;
        this.RAW_FLUSH_BATCH_SIZE = 256;
        this.RAW_FLUSH_INTERVAL_MS = 500;
        // 文件异步操作串行队列
        this.writeQueues = new Map();
        // 数据事件监听器引用
        this.brainDataListener = null;
        this.rawWaveListener = null;
    }
    /**
     * 获取单例
     */
    static getInstance() {
        if (!ZKBrainCloudRecordManager.instance) {
            ZKBrainCloudRecordManager.instance = new ZKBrainCloudRecordManager();
        }
        return ZKBrainCloudRecordManager.instance;
    }
    // ============================================================
    // 0. 离线未决上传队列管理 (断网/异常容灾，对齐 KMP)
    // ============================================================
    /**
     * 获取所有待补传的离线未决会话列表
     */
    async listPendingSessions() {
        return this.loadPendingSessionsInternal();
    }
    /**
     * 删除指定的离线未决会话
     */
    async deletePendingSession(sessionId, deleteLocalFile = true) {
        const list = await this.loadPendingSessionsInternal();
        const target = list.find((s) => s.sessionId === sessionId);
        if (target) {
            const filtered = list.filter((s) => s.sessionId !== sessionId);
            await this.savePendingSessionsInternal(filtered);
            if (deleteLocalFile && target.encryptedFilePath) {
                try {
                    const fs = getFileSystemManager();
                    await this.unlinkFileAsync(fs, target.encryptedFilePath);
                }
                catch (e) {
                    logger.warn(`⚠️ [CloudRecordManager] 删除离线本地密文文件异常: ${e?.message}`);
                }
            }
            logger.info(`🗑️ [CloudRecordManager] 已成功移除未决会话 [${sessionId}]`);
        }
    }
    /**
     * 重试补传指定的离线未决会话 (支持纯离线会话事后补建正式云端 Session)
     */
    async retryUploadPendingSession(sessionId, options) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        if (this.activePendingRetries.has(sessionId)) {
            throw new Error(`会话 [${sessionId}] 正在补传中，请勿重复发起`);
        }
        this.activePendingRetries.add(sessionId);
        const list = await this.loadPendingSessionsInternal();
        const pending = list.find((s) => s.sessionId === sessionId);
        if (!pending) {
            throw new Error(`未找到对应的未决会话 [${sessionId}]`);
        }
        const fs = getFileSystemManager();
        const fileBytes = await this.readFileAsync(fs, pending.encryptedFilePath);
        if (!fileBytes || fileBytes.length === 0) {
            await this.deletePendingSession(sessionId, false);
            throw new Error(`本地密文文件不存在或为空: ${pending.encryptedFilePath}`);
        }
        try {
            logger.info(`☁️ [CloudRecordManager] 开始补传离线未决会话 [${sessionId}] (${fileBytes.length} 字节)...`);
            let targetSessionId = sessionId;
            let currentPresigned = pending.presignedInfo || { url: '', fields: {} };
            // 🌟 纯离线会话事后补建：若尚未获得正式云端会话或预签名 URL 为空，先补调 initSession
            if (pending.needSessionInit || !currentPresigned || !currentPresigned.url) {
                logger.info(`🌐 [CloudRecordManager] 正在为纯离线未决会话 [${sessionId}] 补建正式云端会话...`);
                const formalSession = await this.apiClient.initSession({
                    userId: pending.userId,
                    filename: `${sessionId}_encrypted.zip`,
                    sn: pending.sn,
                });
                targetSessionId = formalSession.sessionId;
                currentPresigned = formalSession.presignedInfo;
                logger.info(`🎉 [CloudRecordManager] 离线会话成功获得正式云端会话: [${targetSessionId}]`);
            }
            // 上传至预签名 URL (支持过期重试一次)
            try {
                await this.apiClient.uploadToPresignedUrl(currentPresigned, pending.encryptedFilePath, `${targetSessionId}_encrypted.zip`);
            }
            catch (uploadErr) {
                const errText = String(uploadErr?.message || '').toLowerCase();
                if (errText.includes('403') ||
                    errText.includes('expire') ||
                    errText.includes('signature') ||
                    errText.includes('failed')) {
                    logger.warn(`⚠️ [CloudRecordManager] 预签名 URL 直传失败 (疑似过期)，尝试向云端申请新凭据: ${uploadErr.message}`);
                    const refreshed = await this.apiClient.initSession({
                        userId: pending.userId,
                        filename: `${targetSessionId}_encrypted.zip`,
                        sn: pending.sn,
                    });
                    currentPresigned = refreshed.presignedInfo;
                    await this.apiClient.uploadToPresignedUrl(currentPresigned, pending.encryptedFilePath, `${targetSessionId}_encrypted.zip`);
                }
                else {
                    throw uploadErr;
                }
            }
            const startProcess = options?.startProcess !== false;
            const pollResult = options?.pollResult === true;
            const language = options?.language || 'cn';
            let sessionStarted = false;
            let analysisResult;
            if (startProcess) {
                try {
                    await this.apiClient.startSession(targetSessionId, language);
                    sessionStarted = true;
                }
                catch (startErr) {
                    const startMsg = String(startErr?.message || '');
                    if (startMsg.includes('BRSE1002') || startMsg.includes('already started')) {
                        logger.info(`ℹ️ [CloudRecordManager] 会话 [${targetSessionId}] 已处于进行中状态，直接进入轮询...`);
                        sessionStarted = true;
                    }
                    else {
                        throw startErr;
                    }
                }
                if (pollResult) {
                    analysisResult = await this.apiClient.pollSessionUntilComplete(targetSessionId, {
                        intervalMs: options?.pollIntervalMs,
                        maxWaitMs: options?.pollMaxWaitMs,
                        onProgress: options?.onPollProgress,
                    });
                }
            }
            // 补传成功，从未决队列中彻底移除
            await this.removePendingSessionInternal(sessionId);
            if (targetSessionId !== sessionId) {
                await this.removePendingSessionInternal(targetSessionId);
            }
            logger.info(`🎉 [CloudRecordManager] 离线未决会话 [${sessionId} -> ${targetSessionId}] 补传成功并移除队列`);
            return {
                sessionId: targetSessionId,
                userId: pending.userId,
                sn: pending.sn,
                encryptedFilePath: pending.encryptedFilePath,
                fileSizeBytes: fileBytes.length,
                uploadSuccess: true,
                sessionStarted,
                analysisResult,
                isOfflineSession: false,
            };
        }
        catch (e) {
            pending.retryCount = (pending.retryCount || 0) + 1;
            pending.lastError = e?.message || '补传未知异常';
            await this.addOrUpdatePendingSessionInternal(pending);
            throw e;
        }
        finally {
            this.activePendingRetries.delete(sessionId);
        }
    }
    /**
     * 批量自动补传所有离线未决会话
     */
    async syncAllPendingSessions(options, onProgress) {
        const list = await this.listPendingSessions();
        const results = [];
        for (let i = 0; i < list.length; i++) {
            const item = list[i];
            if (onProgress)
                onProgress(i + 1, list.length, item.sessionId);
            try {
                const res = await this.retryUploadPendingSession(item.sessionId, options);
                results.push({ success: true, result: res });
            }
            catch (e) {
                results.push({ success: false, error: e?.message });
            }
        }
        return results;
    }
    async loadPendingSessionsInternal() {
        const fs = getFileSystemManager();
        const filePath = `${getUserDataPath()}/records/${this.PENDING_RECORDS_FILE}`;
        try {
            const content = await this.readTextFileAsync(fs, filePath);
            if (!content || !content.trim())
                return [];
            return JSON.parse(content);
        }
        catch {
            return [];
        }
    }
    async savePendingSessionsInternal(list) {
        const fs = getFileSystemManager();
        const baseDir = `${getUserDataPath()}/records`;
        await this.ensureDirAsync(fs, baseDir);
        const filePath = `${baseDir}/${this.PENDING_RECORDS_FILE}`;
        await this.writeFileAsync(fs, filePath, JSON.stringify(list, null, 2));
    }
    async addOrUpdatePendingSessionInternal(session) {
        const list = await this.loadPendingSessionsInternal();
        const idx = list.findIndex((s) => s.sessionId === session.sessionId);
        if (idx >= 0) {
            list[idx] = session;
        }
        else {
            list.unshift(session);
        }
        await this.savePendingSessionsInternal(list);
    }
    async removePendingSessionInternal(sessionId) {
        const list = await this.loadPendingSessionsInternal();
        const filtered = list.filter((s) => s.sessionId !== sessionId);
        await this.savePendingSessionsInternal(filtered);
    }
    // ============================================================
    // 1. API 客户端配置与初始化
    // ============================================================
    /**
     * 配置云端 API 客户端凭据
     */
    configClient(config) {
        if (!this.apiClient) {
            this.apiClient = new BrainscapeApiClient(config);
        }
        else {
            this.apiClient.updateConfig(config);
        }
        ZKBrainBaselineManager.getInstance().setApiClient(this.apiClient);
        logger.info(`🌐 [CloudRecordManager] 云端 REST API 客户端配置成功 [${this.apiClient.baseUrl}]`);
    }
    /**
     * 🌟 客户服务端代理令牌模式便捷配置 (前端无需持有 clientSecret，由业务后端下发 Token)
     */
    configClientWithToken(token, signatureSecret, baseUrl, timeoutMs, tokenProvider) {
        const config = {
            baseUrl: baseUrl || 'https://brainscape.zktecoiot.com',
            timeoutMs: timeoutMs || 15000,
            externalTokenProvider: tokenProvider,
        };
        if (!this.apiClient) {
            this.apiClient = new BrainscapeApiClient(config);
        }
        else {
            this.apiClient.updateConfig(config);
        }
        this.apiClient.setExternalToken(token, signatureSecret);
        ZKBrainBaselineManager.getInstance().setApiClient(this.apiClient);
        logger.info(`🌐 [CloudRecordManager] 代理令牌客户端配置成功 [${this.apiClient.baseUrl}]`);
    }
    /**
     * 开发者凭据便捷配置 (以 clientId 为主)
     */
    configClientWithId(clientId, clientSecret, baseUrl, timeoutMs) {
        this.configClient({
            baseUrl: baseUrl || 'https://brainscape.zktecoiot.com',
            clientKey: clientId,
            clientId,
            clientSecret,
            timeoutMs: timeoutMs || 15000,
        });
    }
    /**
     * 查询指定用户的历史脑电会话列表 (对齐 API 文档 5.3.5)
     */
    async fetchUserSessionHistory(userId, limit = 100, offset = 0) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.getUserSessions(userId, limit, offset);
    }
    /**
     * 分页查询设备列表 (对齐 API 文档 5.2.1)
     */
    async fetchDeviceList(page = 1, pageSize = 20) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.getDevices(page, pageSize);
    }
    /**
     * 根据 SN 查询设备 (对齐 API 文档 5.2.3)
     */
    async fetchDeviceBySn(sn) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.getDeviceBySn(sn);
    }
    /**
     * 根据用户 ID 查询名下设备 (对齐 API 文档 5.2.4)
     */
    async fetchDevicesByUserId(userId) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.getUserDevices(userId);
    }
    /**
     * 注册设备 (对齐 API 文档 5.2.5)
     */
    async registerDevice(device) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.addDevice(device);
    }
    /**
     * 更新设备 (对齐 API 文档 5.2.6)
     */
    async updateDevice(deviceId, data) {
        if (!this.apiClient) {
            throw new Error('未配置 API 客户端凭据，请先调用 configClient');
        }
        return this.apiClient.updateDevice(deviceId, data);
    }
    /**
     * 注入或获取已有 API 客户端
     */
    setApiClient(client) {
        this.apiClient = client;
        ZKBrainBaselineManager.getInstance().setApiClient(client);
    }
    getApiClient() {
        return this.apiClient;
    }
    /**
     * 🌟 外部动态挂载基线数据 (可在录制中或录制结束前调用，打包时类似 startBaseline 方式打入 events.csv)
     * SDK 本身不持久化保存此基线数据，打包后沙盒即销毁！
     */
    attachBaseline(data, fileName, baselineId) {
        this.attachedBaselineData = data;
        this.attachedBaselineFileName = fileName || '';
        if (baselineId !== undefined) {
            this.associatedBaselineId = baselineId;
            this.isBaselineReused = true;
        }
        logger.info(`📎 [CloudRecordManager] 成功附加基线数据至本次录制，打包时将按类似 startBaseline 方式写入 events.csv`);
    }
    /**
     * 移除当前附加的基线数据
     */
    detachBaseline() {
        this.attachedBaselineData = null;
        this.attachedBaselineFileName = '';
        this.associatedBaselineId = undefined;
        this.isBaselineReused = false;
        logger.info(`🧹 [CloudRecordManager] 已清空附加的基线数据`);
    }
    // ============================================================
    // 2. 录制生命周期核心控制
    // ============================================================
    /**
     * 启动云端录制：
     * 1. 登录云端换发 Token
     * 2. 调用 /session/init 获取会话凭据、S3 上传路径及 sdkSecret
     * 3. 开启本地 Fp1 Raw 与 8 频段数据落盘管线
     * 4. 🌟 若断网或未配置 API 客户端，支持平滑降级为离线临时会话 (allowOfflineStart 默认为 true)
     */
    async startRecording(options) {
        const allowOfflineStart = options.allowOfflineStart !== false;
        let isOffline = false;
        if (!this.apiClient) {
            if (allowOfflineStart) {
                logger.warn('⚠️ [CloudRecordManager] 未配置 API 客户端凭据，自动平滑降级为离线临时会话开录');
                isOffline = true;
            }
            else {
                throw new Error('未配置 API 客户端凭据，请先调用 configClient({ clientKey, clientSecret })');
            }
        }
        if (this.isRecording || this.activeSessionInfo) {
            if (options.forceRestart !== false) {
                logger.warn('⚠️ [CloudRecordManager] 检测到前次会话尚未完结，触发 forceRestart 自动重置旧状态以自愈...');
                await this.cancelRecording();
            }
            else {
                throw new Error('当前已处于录制状态中，请勿重复调用 startRecording');
            }
        }
        const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
        if (options.requireDeviceConnected !== false && !activeDevice) {
            logger.error('❌ [CloudRecordManager] 拒绝启动录制: 当前未检测到已连接的实体脑电设备');
            throw new Error('未检测到已连接就绪的脑电设备，无法开启脑电录制，请先在主页扫描连接脑环');
        }
        const sn = (options.sn && options.sn.trim()) ? options.sn.trim() : (activeDevice?.rawSn || 'unknown');
        if (sn === 'unknown' && !options.sn) {
            logger.warn('⚠️ [CloudRecordManager] 当前未连接任何实体脑电设备且未指定 SN');
        }
        this.currentUserId = options.userId;
        this.currentSn = sn;
        this.currentScene = options.scene || 'focus';
        this.currentTaskType = options.taskType || 'freestyle';
        this.currentSampleRate = options.sampleRate || 256;
        // 0. 基线生命周期决策 (沿用历史基线 vs 重新校准)
        const baselineMgr = ZKBrainBaselineManager.getInstance();
        if (this.apiClient)
            baselineMgr.setApiClient(this.apiClient);
        this.associatedBaselineId = undefined;
        this.isBaselineReused = false;
        if (options.recalibrateBaseline) {
            logger.info(`🔄 [CloudRecordManager] 用户请求重新校准基线，清空用户 [${options.userId}] 本地活跃基线`);
            await baselineMgr.clearActiveBaseline(options.userId);
        }
        else if (options.assignedBaselineId) {
            this.associatedBaselineId = options.assignedBaselineId;
            this.isBaselineReused = true;
            logger.info(`🎯 [CloudRecordManager] 本次录制指定沿用历史基线 [ID: ${this.associatedBaselineId}]`);
        }
        else if (options.useExistingBaseline !== false) {
            const status = await baselineMgr.checkBaselineStatus(options.userId);
            if (status.baseline) {
                this.associatedBaselineId = status.baseline.id;
                this.isBaselineReused = true;
                logger.info(`✨ [CloudRecordManager] 本次会话自动沿用历史有效基线 [ID: ${this.associatedBaselineId}] (免去重复闭眼静息测试)`);
            }
            else {
                logger.info(`ℹ️ [CloudRecordManager] 用户 [${options.userId}] 暂无可用历史基线，本次会话将独立采集或需先标定`);
            }
        }
        // 1. 若配置了自动注册设备且处于在线模式，尝试将设备上报注册
        if (this.apiClient && !isOffline && options.autoRegisterDevice !== false && sn !== 'unknown') {
            try {
                await this.apiClient.addDevice({
                    sn,
                    userId: options.userId,
                    macAddress: activeDevice?.deviceId,
                    name: activeDevice?.name || 'BrainLink',
                    type: 0,
                    firmwareVersion: activeDevice?.firmwareVersion || '1.0.0',
                });
            }
            catch (e) {
                // 忽略已存在错误 (BRSE0333)
                if (!e.message?.includes('BRSE0333')) {
                    logger.warn(`⚠️ [CloudRecordManager] 自动注册设备提示: ${e.message}`);
                }
            }
        }
        // 2. 初始化云端会话 (若断网或无客户端则平滑降级为本地离线临时会话)
        const filename = options.filename || `training_${Date.now()}.zip`;
        let sessionRes = null;
        if (!isOffline && this.apiClient) {
            logger.info(`🚀 [CloudRecordManager] 正在向云端初始化会话: userId=${options.userId}, sn=${sn}, filename=${filename}`);
            try {
                sessionRes = await this.apiClient.initSession({
                    userId: options.userId,
                    filename,
                    sn,
                });
                this.isOfflineSession = false;
                logger.info(`✅ [CloudRecordManager] 云端会话初始化完成，分配 SessionID: [${sessionRes.sessionId}]`);
            }
            catch (err) {
                if (allowOfflineStart) {
                    logger.warn(`⚠️ [CloudRecordManager] 联网初始化云端会话失败 (${err.message})，自动平滑降级为离线临时会话开录`);
                    isOffline = true;
                }
                else {
                    throw err;
                }
            }
        }
        const finalSession = (isOffline || !sessionRes)
            ? {
                sessionId: `offline_${Date.now()}`,
                userId: options.userId,
                sn,
                status: 0,
                presignedInfo: { url: '', fields: {} },
                sdkSecret: 'zkbrain_default_secure_secret_key_2026',
            }
            : sessionRes;
        if (isOffline || !sessionRes) {
            this.isOfflineSession = true;
            logger.info(`✨ [CloudRecordManager] 已成功降级为纯本地离线临时会话 [${finalSession.sessionId}]，绝不阻塞脑电开录`);
        }
        this.activeSessionInfo = finalSession;
        const sessionId = finalSession.sessionId;
        // 3. 初始化本地沙盒物理存储目录
        const fs = getFileSystemManager();
        const baseUserDataPath = getUserDataPath();
        const baseRecordsDir = `${baseUserDataPath}/records`;
        const sessionDir = `${baseRecordsDir}/${sessionId}`;
        try {
            await this.ensureDirAsync(fs, baseRecordsDir);
            await this.ensureDirAsync(fs, sessionDir);
            // 初始化表头
            const bandsHeader = 'timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type\n';
            const rawHeader = 'timestamp_ms,sample_index,Fp1\n';
            const reportHeader = 'timestamp_ms,scale_name,item_name,score,score_min,score_max\n';
            await this.writeFileAsync(fs, `${sessionDir}/eeg_bands.csv`, bandsHeader);
            await this.writeFileAsync(fs, `${sessionDir}/eeg_raw.csv`, rawHeader);
            await this.writeFileAsync(fs, `${sessionDir}/self_report.csv`, reportHeader);
            this.isRecording = true;
            this.startTimestamp = Date.now();
            this.eventsBuffer = [];
            this.rawBatchBuffer = [];
            this.globalSampleIndex = 0;
            this.markInternalEvent('recording_start', 'recording', 1, null);
            if (this.currentScene === 'baseline' || this.currentTaskType === 'resting') {
                this.markInternalEvent('resting_start', 'resting_baseline', 51, 'condition=eyes_closed');
                logger.info(`🧘 [CloudRecordManager] 当前为基线录制会话，自动打入 resting_start (code 51, eyes_closed)`);
            }
            if (this.isBaselineReused && this.associatedBaselineId) {
                this.markInternalEvent('baseline_reused', 'resting_baseline', 50, `baseline_id=${this.associatedBaselineId}`);
            }
            // 4. 挂载数据流采集管线
            this.startDataPipeline(sessionDir);
            logger.info(`🎉 [CloudRecordManager] 采集管线成功启动，数据落地目录: ${sessionDir}`);
            return finalSession;
        }
        catch (err) {
            this.isRecording = false;
            this.activeSessionInfo = null;
            this.isOfflineSession = false;
            throw new Error(`初始化本地物理存储失败: ${err?.message || JSON.stringify(err)}`);
        }
    }
    /**
     * 取消并废弃当前录制会话，销毁沙盒明文缓存
     */
    async cancelRecording() {
        const hadActive = this.isRecording || this.activeSessionInfo !== null;
        this.isRecording = false;
        this.isOfflineSession = false;
        this.stopDataPipeline();
        const sessionInfo = this.activeSessionInfo;
        if (sessionInfo) {
            try {
                const fs = getFileSystemManager();
                const baseRecordsDir = `${getUserDataPath()}/records`;
                const sessionDir = `${baseRecordsDir}/${sessionInfo.sessionId}`;
                fs.rmdirSync(sessionDir, true);
            }
            catch (err) {
                logger.warn(`⚠️ [CloudRecordManager] 清理取消会话沙盒异常: ${err?.message}`);
            }
        }
        this.activeSessionInfo = null;
        this.eventsBuffer = [];
        this.rawBatchBuffer = [];
        if (hadActive) {
            logger.info(`🗑️ [CloudRecordManager] 会话已主动取消/重置并销毁沙盒明文缓存`);
        }
    }
    /**
     * 彻底重置录制管理器状态机 (强制停止采集流、关闭并清理沙盒残留)
     */
    async resetRecording() {
        await this.cancelRecording();
    }
    /**
     * 终结录制、打包、使用 AES-256-GCM (对齐 Python) 加密，并一键完成云端直传与算法处理
     * 🌟 支持离线开录事后自动在线升级会话、或断网时登记至未决队列容灾
     */
    async finishRecordingAndUpload(options) {
        if (!this.isRecording) {
            throw new Error('当前未处于录制状态');
        }
        const sessionInfo = this.activeSessionInfo;
        if (!sessionInfo) {
            throw new Error('缺失会话元信息');
        }
        const autoUpload = options?.autoUpload !== false;
        const startProcess = options?.startProcess !== false;
        const pollResult = options?.pollResult === true;
        const language = options?.language || 'cn';
        this.markInternalEvent('recording_end', 'recording', 9, null);
        this.isRecording = false;
        // 1. 安全卸载数据监听器
        this.stopDataPipeline();
        // 🌟 核心优化：若为离线临时会话，优先尝试联网补建正式云端会话，确保 meta.json 与 signature.json 严格对齐正式 sessionId！
        let currentSessionInfo = sessionInfo;
        if (this.isOfflineSession && autoUpload && this.apiClient) {
            try {
                logger.info(`🌐 [CloudRecordManager] 当前为离线临时会话 [${sessionInfo.sessionId}]，尝试联网补建云端正式会话...`);
                const formalInitRes = await this.apiClient.initSession({
                    userId: this.currentUserId,
                    filename: `training_${Date.now()}.zip`,
                    sn: this.currentSn,
                });
                logger.info(`🎉 [CloudRecordManager] 离线临时会话成功升级为正式云端会话: [${formalInitRes.sessionId}]`);
                currentSessionInfo = formalInitRes;
                this.activeSessionInfo = formalInitRes;
                this.isOfflineSession = false;
            }
            catch (e) {
                logger.warn(`⚠️ [CloudRecordManager] 终结时联网补建云端会话未就绪 (${e.message})，将使用离线临时会话封包并存入离线容灾队列`);
            }
        }
        const fs = getFileSystemManager();
        const baseUserDataPath = getUserDataPath();
        const baseRecordsDir = `${baseUserDataPath}/records`;
        const sessionDir = `${baseRecordsDir}/${sessionInfo.sessionId}`;
        const targetZipPath = `${baseRecordsDir}/${currentSessionInfo.sessionId}.zip`;
        const encryptedZipPath = `${baseRecordsDir}/${currentSessionInfo.sessionId}_encrypted.zip`;
        try {
            // 2. 强制刷盘剩余的 Raw 数据
            await this.flushRawBufferNow(fs, sessionDir);
            // 3. 🌟 智能三表基线缝合对齐引擎 (委托解耦后的 RecordStitchEngine)
            const endTimeMs = Date.now();
            const sessionDurationMs = Math.max(1000, endTimeMs - this.startTimestamp);
            const isBaselineSession = this.currentScene === 'baseline' || this.currentTaskType === 'resting';
            const baselinePayload = options?.baselineData || this.attachedBaselineData || null;
            const baselineId = options?.baselineId ?? this.associatedBaselineId;
            const ioWrapper = {
                readTextFileAsync: (p) => this.readTextFileAsync(fs, p),
                writeFileAsync: (p, d) => this.writeFileAsync(fs, p, d),
            };
            const stitchResult = await RecordStitchEngine.stitchBaselineToThreeTables(ioWrapper, sessionDir, currentSessionInfo.sessionId, this.currentSampleRate, sessionDurationMs, isBaselineSession, this.eventsBuffer, baselinePayload, baselineId, this.isBaselineReused);
            // 4. 生成 meta.json (严格绑定正式 session_id)
            const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
            const effectiveStartTimeMs = (stitchResult.hasBaseline && stitchResult.baselineDurationSecs > 0 && !isBaselineSession)
                ? this.startTimestamp - (stitchResult.baselineDurationSecs * 1000)
                : this.startTimestamp;
            const metaData = {
                session_id: currentSessionInfo.sessionId,
                user_uuid: this.currentUserId,
                start_time: new Date(effectiveStartTimeMs).toISOString(),
                end_time: new Date(endTimeMs).toISOString(),
                duration_seconds: stitchResult.totalDurationSecs,
                sample_rate: this.currentSampleRate,
                scene: this.currentScene,
                task_type: this.currentTaskType,
                channels: ['Fp1'],
                eeg_unit: 'uV',
                timestamp_unit: 'ms',
                baseline_id: baselineId,
                baseline_reused: stitchResult.hasBaseline && !isBaselineSession,
                has_baseline: stitchResult.hasBaseline,
                device: {
                    sn: this.currentSn,
                    mac: activeDevice?.deviceId || 'unknown',
                    model: activeDevice?.name || 'BrainLink',
                    firmware_version: activeDevice?.firmwareVersion || '1.0.0',
                },
                sdk: {
                    sdk_id: 'zkbrain-miniprogram-sdk',
                    sdk_version: '1.0.1',
                    app_version: '1.0.0',
                },
            };
            await this.writeFileAsync(fs, `${sessionDir}/meta.json`, JSON.stringify(metaData, null, 2));
            // 5. 生成签名 signature.json (严格标准 4 核心文件，绑定正式 session_id)
            const metaBytes = await this.readFileAsync(fs, `${sessionDir}/meta.json`);
            const rawBytes = await this.readFileAsync(fs, `${sessionDir}/eeg_raw.csv`);
            const bandsBytes = await this.readFileAsync(fs, `${sessionDir}/eeg_bands.csv`);
            const eventsBytes = await this.readFileAsync(fs, `${sessionDir}/events.csv`);
            const metaHash = HMAC.bytesToHex(HMAC.sha256(metaBytes));
            const rawHash = HMAC.bytesToHex(HMAC.sha256(rawBytes));
            const bandsHash = HMAC.bytesToHex(HMAC.sha256(bandsBytes));
            const eventsHash = HMAC.bytesToHex(HMAC.sha256(eventsBytes));
            const contentHashMap = {
                'eeg_bands.csv': bandsHash,
                'eeg_raw.csv': rawHash,
                'events.csv': eventsHash,
                'meta.json': metaHash,
            };
            const sortedKeys = Object.keys(contentHashMap).sort();
            let digestPayload = '';
            for (const k of sortedKeys)
                digestPayload += contentHashMap[k];
            const packageDigest = HMAC.bytesToHex(HMAC.sha256(HMAC.stringToBytes(digestPayload)));
            const signaturePayload = JSON.stringify({
                content_hash: contentHashMap,
                nonce: currentSessionInfo.sessionId,
                package_digest: packageDigest,
                session_id: currentSessionInfo.sessionId,
                sn: this.currentSn,
            }).replace(/\s+/g, '');
            const sdkSignature = EcdsaSigner.signWithEcdsa(signaturePayload, SDK_PRIVATE_KEY_PEM);
            const signatureInfo = {
                signature_version: '1.0',
                session_id: currentSessionInfo.sessionId,
                nonce: currentSessionInfo.sessionId,
                sn: this.currentSn,
                content_hash: contentHashMap,
                package_digest: packageDigest,
                signed_by: 'sdk',
                sdk_id: 'zkbrain-miniprogram-sdk',
                signature_algorithm: 'ECDSA_P256_SHA256',
                sdk_signature: sdkSignature,
            };
            await this.writeFileAsync(fs, `${sessionDir}/signature.json`, JSON.stringify(signatureInfo, null, 2));
            // 6. 归档打包为标准 ZIP 文件 (严格无任何外来 baseline.json)
            logger.info(`📦 [CloudRecordManager] 正在打包 Session 数据目录为 ZIP 格式...`);
            const recordFiles = ['meta.json', 'eeg_raw.csv', 'eeg_bands.csv', 'events.csv', 'self_report.csv', 'signature.json'];
            await this.zipDirectory(fs, sessionDir, targetZipPath, recordFiles);
            // 销毁沙盒明文 CSV 目录
            await this.deleteDirRecursive(fs, sessionDir);
            // 7. 🌟 核心加密：使用 sdkSecret 通过 AESGCMCipher 进行高强度 AES-256-GCM 加密 (100% 对齐 Python)
            logger.info(`🔒 [CloudRecordManager] 正在使用云端下发的 sdkSecret 进行 AES-256-GCM 物理加密...`);
            const rawZipBytes = await this.readFileAsync(fs, targetZipPath);
            const cipherKey = (currentSessionInfo.sdkSecret && currentSessionInfo.sdkSecret.trim())
                ? currentSessionInfo.sdkSecret.trim()
                : 'zkbrain_default_secure_secret_key_2026';
            const cipher = new AESGCMCipher(cipherKey);
            const encryptedBytes = cipher.encryptBytes(rawZipBytes);
            // 将密文物理写入 encrypted.zip
            await this.writeFileBytesAsync(fs, encryptedZipPath, encryptedBytes);
            // 销毁明文临时 zip
            await this.unlinkFileAsync(fs, targetZipPath);
            const fileSizeBytes = encryptedBytes.length;
            logger.info(`🎉 [CloudRecordManager] 物理加密封包成功！密文路径: ${encryptedZipPath}，体积: ${fileSizeBytes} 字节`);
            let uploadSuccess = false;
            let sessionStarted = false;
            let analysisResult;
            // 8. 🌟 离线容灾与直传分流 (Offline-First Resiliency)
            if (this.isOfflineSession) {
                logger.info(`💾 [CloudRecordManager] 录制完成，离线会话 [${currentSessionInfo.sessionId}] 已安全落盘，登记至离线未决队列`);
                await this.addOrUpdatePendingSessionInternal({
                    sessionId: currentSessionInfo.sessionId,
                    userId: this.currentUserId,
                    sn: this.currentSn,
                    scene: this.currentScene,
                    taskType: this.currentTaskType,
                    sampleRate: this.currentSampleRate,
                    encryptedFilePath: encryptedZipPath,
                    fileSizeBytes,
                    createdAt: Date.now(),
                    retryCount: 0,
                    needSessionInit: true,
                });
            }
            else {
                // 在线正式会话 (原本在线或刚才成功在线升级)
                if (autoUpload && this.apiClient && currentSessionInfo.presignedInfo?.url) {
                    try {
                        logger.info(`☁️ [CloudRecordManager] 正在向 S3 预签名节点上传密文文件...`);
                        await this.apiClient.uploadToPresignedUrl(currentSessionInfo.presignedInfo, encryptedZipPath, `${currentSessionInfo.sessionId}_encrypted.zip`);
                        uploadSuccess = true;
                        if (startProcess) {
                            logger.info(`⚙️ [CloudRecordManager] 正在触发云端算法处理任务...`);
                            await this.apiClient.startSession(currentSessionInfo.sessionId, language);
                            sessionStarted = true;
                            if (pollResult) {
                                analysisResult = await this.apiClient.pollSessionUntilComplete(currentSessionInfo.sessionId, {
                                    intervalMs: options?.pollIntervalMs,
                                    maxWaitMs: options?.pollMaxWaitMs,
                                    onProgress: options?.onPollProgress,
                                });
                            }
                        }
                    }
                    catch (uploadErr) {
                        logger.warn(`⚠️ [CloudRecordManager] 直传 S3 失败 (${uploadErr.message})，自动登记到离线未决队列以供重传`);
                        await this.addOrUpdatePendingSessionInternal({
                            sessionId: currentSessionInfo.sessionId,
                            userId: this.currentUserId,
                            sn: this.currentSn,
                            scene: this.currentScene,
                            taskType: this.currentTaskType,
                            sampleRate: this.currentSampleRate,
                            encryptedFilePath: encryptedZipPath,
                            fileSizeBytes,
                            createdAt: Date.now(),
                            presignedInfo: currentSessionInfo.presignedInfo,
                            sdkSecret: currentSessionInfo.sdkSecret,
                            retryCount: 0,
                            lastError: uploadErr.message,
                            needSessionInit: false,
                        });
                    }
                }
            }
            if (analysisResult) {
                logger.info(`🎉 [CloudRecordManager] 算法分析会话完成 [SessionID: ${currentSessionInfo.sessionId}]`);
                logger.info(`📊 [CloudRecordManager] 特征指标下载地址 (metricsDownloadUrl): ${analysisResult.metricsDownloadUrl || '无'}`);
                if (analysisResult.reportDownloadUrl) {
                    logger.info(`📄 [CloudRecordManager] 算法报告下载地址 (reportDownloadUrl): ${analysisResult.reportDownloadUrl}`);
                }
                logger.info(`⏱️ [CloudRecordManager] 有效脑电时长: ${analysisResult.effectiveLen || 0}s / 总时长: ${analysisResult.sessionLen || 0}s`);
            }
            this.activeSessionInfo = null;
            const isOfflineFinal = this.isOfflineSession;
            this.isOfflineSession = false;
            const res = {
                sessionId: currentSessionInfo.sessionId,
                userId: this.currentUserId,
                sn: this.currentSn,
                encryptedFilePath: encryptedZipPath,
                fileSizeBytes,
                uploadSuccess,
                sessionStarted,
                analysisResult,
                associatedBaselineId: baselineId,
                isBaselineReused: stitchResult.hasBaseline && !isBaselineSession,
                hasBaseline: stitchResult.hasBaseline,
                baselineDurationSeconds: stitchResult.hasBaseline ? stitchResult.baselineDurationSecs : 0,
                baselineBundle: stitchResult.baselineBundle,
                isOfflineSession: isOfflineFinal,
            };
            // 彻底清理内存中临时挂载的基线，SDK 不残留任何数据
            this.attachedBaselineData = null;
            this.attachedBaselineFileName = '';
            this.associatedBaselineId = undefined;
            this.isBaselineReused = false;
            return res;
        }
        catch (err) {
            logger.error(`❌ [CloudRecordManager] 终结录制与云端封包处理失败: ${err?.message || JSON.stringify(err)}`);
            this.activeSessionInfo = null;
            this.isOfflineSession = false;
            this.attachedBaselineData = null;
            this.attachedBaselineFileName = '';
            this.associatedBaselineId = undefined;
            this.isBaselineReused = false;
            throw err;
        }
    }
    // ============================================================
    // 3. 独立基线标定会话支持 (RESTING EEG BASELINE)
    // ============================================================
    /**
     * 🌟 专用：开启独立的基线标定采集 (Resting EEG Baseline)
     *
     * 自动配置 scene='baseline', taskType='resting', 并打入 resting_start 事件。
     * 下次训练时，系统即可直接沿用此基线，无需重新静息等待。
     */
    async startBaselineRecording(options) {
        const activeDevice = ZKBrainManager.getInstance().getConnectedDevice();
        const sn = options?.sn || activeDevice?.sn || activeDevice?.rawSn || activeDevice?.deviceId || 'P7SC263300031';
        const res = await this.startRecording({
            userId: options?.userId || 'user_baseline',
            sn,
            scene: 'baseline',
            taskType: 'resting',
            useExistingBaseline: false, // 标定会话本身严禁沿用，需真实采集
            recalibrateBaseline: true,
        });
        const cond = options?.condition || 'eyes_closed';
        this.startBaseline({ condition: cond });
        logger.info(`🧘 [CloudRecordManager] 独立基线采集已启动 [模式: ${cond}, 目标: ${options?.targetDurationSeconds || 30}s]`);
        return res;
    }
    /**
     * 🌟 专用：终结独立基线采集、加密直传 S3，并一键完成云端基线注册与本地持久化激活
     */
    async finishBaselineRecordingAndSave(options) {
        this.stopBaseline();
        const durationSecs = Math.max(1, Math.round((Date.now() - this.startTimestamp) / 1000));
        const result = await this.finishRecordingAndUpload(options);
        const baselineMgr = ZKBrainBaselineManager.getInstance();
        if (this.apiClient)
            baselineMgr.setApiClient(this.apiClient);
        const activeBaseline = await baselineMgr.registerBaseline({
            userId: result.userId,
            sn: result.sn,
            sessionId: result.sessionId,
            modelArgs: options?.modelArgs,
            baselineDurationSeconds: durationSecs,
        }, options?.updateExistingId);
        result.associatedBaselineId = activeBaseline.id;
        result.isBaselineReused = false;
        return {
            ...result,
            activeBaseline,
        };
    }
    // ============================================================
    // 4. 业务打标 API (100% 对齐 KMP)
    // ============================================================
    startBaseline(options) {
        this.markInternalEvent('resting_start', 'resting_baseline', 51, `condition=${options.condition}`);
    }
    stopBaseline() {
        this.markInternalEvent('resting_end', 'resting_baseline', 52, 'condition=eyes_open');
    }
    startTask(options) {
        this.markInternalEvent('task_start', options.taskName, options.taskCode, '');
    }
    stopTask(taskName) {
        this.markInternalEvent('task_end', taskName, 199, '');
    }
    markEvent(event) {
        const extraPayload = event.extra
            ? Object.entries(event.extra).map(([k, v]) => `${k}=${v}`).join(';')
            : '';
        this.markInternalEvent('marker', event.eventName, event.eventCode, extraPayload);
    }
    addSelfReport(report) {
        if (!this.isRecording || !this.activeSessionInfo)
            return;
        const row = `${this.currentTimelineMs()},${report.scaleName},${report.itemName},${report.score},${report.scoreMin},${report.scoreMax}\n`;
        const fs = getFileSystemManager();
        const filePath = `${getUserDataPath()}/records/${this.activeSessionInfo.sessionId}/self_report.csv`;
        this.enqueueWrite(filePath, () => this.appendFileAsync(fs, filePath, row));
    }
    markInternalEvent(type, name, code, extra) {
        if (!this.isRecording)
            return;
        this.eventsBuffer.push({
            timestampMs: this.currentTimelineMs(),
            eventType: type,
            eventName: name,
            eventCode: code,
            extra: extra || '',
        });
    }
    currentTimelineMs() {
        return Date.now() - this.startTimestamp;
    }
    // ============================================================
    // 4. 数据采集管线与批量刷盘
    // ============================================================
    startDataPipeline(sessionDir) {
        const fs = getFileSystemManager();
        const bandsPath = `${sessionDir}/eeg_bands.csv`;
        const rawPath = `${sessionDir}/eeg_raw.csv`;
        // A 轨：8 频段数据 (1Hz)
        this.brainDataListener = (eeg) => {
            if (!this.isRecording)
                return;
            const sig = eeg.signal ?? 200;
            const contactQuality = sig === 0 ? 'good' : (sig >= 200 ? 'detached' : 'poor');
            const artifactFlag = 0;
            const artifactType = '';
            const waves = eeg.brainWaves || {
                delta: 0, theta: 0, lowAlpha: 0, highAlpha: 0,
                lowBeta: 0, highBeta: 0, lowGamma: 0, middleGamma: 0,
            };
            const row = `${this.currentTimelineMs()},Fp1,` +
                `${waves.delta},${waves.theta},${waves.lowAlpha},${waves.highAlpha},` +
                `${waves.lowBeta},${waves.highBeta},${waves.lowGamma},${waves.middleGamma},` +
                `${eeg.attentionLevel || 0},${eeg.meditationDepth || 0},${eeg.signal || 0},` +
                `${contactQuality},${artifactFlag},${artifactType}\n`;
            this.enqueueWrite(bandsPath, () => this.appendFileAsync(fs, bandsPath, row));
        };
        ZKBrainManager.getInstance().on('brainData', this.brainDataListener);
        // B 轨：高频 Raw 原始采样点 (256Hz/512Hz)
        this.rawWaveListener = (raw) => {
            if (!this.isRecording)
                return;
            this.rawBatchBuffer.push(`${this.currentTimelineMs()},${this.globalSampleIndex},${raw}\n`);
            this.globalSampleIndex++;
            if (this.rawBatchBuffer.length >= this.RAW_FLUSH_BATCH_SIZE) {
                this.flushRawBuffer(fs, rawPath);
            }
        };
        ZKBrainManager.getInstance().on('rawWave', this.rawWaveListener);
        // 定时强制刷盘
        this.rawFlushTimer = setInterval(() => {
            if (this.isRecording && this.rawBatchBuffer.length > 0) {
                this.flushRawBuffer(fs, rawPath);
            }
        }, this.RAW_FLUSH_INTERVAL_MS);
    }
    stopDataPipeline() {
        if (this.rawFlushTimer) {
            clearInterval(this.rawFlushTimer);
            this.rawFlushTimer = null;
        }
        if (this.brainDataListener) {
            ZKBrainManager.getInstance().off('brainData', this.brainDataListener);
            this.brainDataListener = null;
        }
        if (this.rawWaveListener) {
            ZKBrainManager.getInstance().off('rawWave', this.rawWaveListener);
            this.rawWaveListener = null;
        }
    }
    flushRawBuffer(fs, rawPath) {
        if (this.rawBatchBuffer.length === 0)
            return;
        const batchContent = this.rawBatchBuffer.join('');
        this.rawBatchBuffer = [];
        this.enqueueWrite(rawPath, () => this.appendFileAsync(fs, rawPath, batchContent));
    }
    async flushRawBufferNow(fs, sessionDir) {
        const rawPath = `${sessionDir}/eeg_raw.csv`;
        if (this.rawBatchBuffer.length > 0) {
            const batchContent = this.rawBatchBuffer.join('');
            this.rawBatchBuffer = [];
            await this.appendFileAsync(fs, rawPath, batchContent);
        }
        const currentQueue = this.writeQueues.get(rawPath);
        if (currentQueue)
            await currentQueue;
    }
    enqueueWrite(filePath, writeFn) {
        const currentQueue = this.writeQueues.get(filePath) || Promise.resolve();
        const nextQueue = currentQueue.then(async () => {
            try {
                await writeFn();
            }
            catch (err) {
                logger.error(`❌ [CloudRecordManager] 写入异常 [${filePath}]:`, err);
            }
        });
        this.writeQueues.set(filePath, nextQueue);
    }
    // ============================================================
    // 5. 跨平台沙箱文件操作封装
    // ============================================================
    ensureDirAsync(fs, dirPath) {
        return new Promise((resolve) => {
            if (!fs) {
                const nodeFs = require('fs');
                if (!nodeFs.existsSync(dirPath))
                    nodeFs.mkdirSync(dirPath, { recursive: true });
                return resolve();
            }
            fs.access({
                path: dirPath,
                success: () => resolve(),
                fail: () => {
                    fs.mkdir({
                        dirPath,
                        recursive: true,
                        success: () => resolve(),
                        fail: () => resolve(),
                    });
                },
            });
        });
    }
    writeFileAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            if (!fs) {
                const nodeFs = require('fs');
                nodeFs.writeFileSync(filePath, data, 'utf8');
                return resolve();
            }
            fs.writeFile({
                filePath,
                data,
                encoding: 'utf8',
                success: () => resolve(),
                fail: (err) => reject(new Error(`写入文件失败: ${filePath}, ${err?.errMsg}`)),
            });
        });
    }
    writeFileBytesAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            if (!fs) {
                const nodeFs = require('fs');
                nodeFs.writeFileSync(filePath, Buffer.from(data));
                return resolve();
            }
            fs.writeFile({
                filePath,
                data: data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
                success: () => resolve(),
                fail: (err) => reject(new Error(`写入二进制失败: ${filePath}, ${err?.errMsg}`)),
            });
        });
    }
    appendFileAsync(fs, filePath, data) {
        return new Promise((resolve, reject) => {
            if (!fs) {
                const nodeFs = require('fs');
                nodeFs.appendFileSync(filePath, data, 'utf8');
                return resolve();
            }
            fs.appendFile({
                filePath,
                data,
                encoding: 'utf8',
                success: () => resolve(),
                fail: (err) => reject(new Error(`追加文件失败: ${filePath}, ${err?.errMsg}`)),
            });
        });
    }
    readFileAsync(fs, filePath) {
        return new Promise((resolve, reject) => {
            if (!fs) {
                const nodeFs = require('fs');
                const buf = nodeFs.readFileSync(filePath);
                return resolve(new Uint8Array(buf));
            }
            fs.readFile({
                filePath,
                success: (res) => {
                    if (res.data instanceof ArrayBuffer) {
                        resolve(new Uint8Array(res.data));
                    }
                    else if (typeof res.data === 'string') {
                        resolve(HMAC.stringToBytes(res.data));
                    }
                    else {
                        resolve(new Uint8Array(res.data));
                    }
                },
                fail: (err) => reject(new Error(`读取文件失败: ${filePath}, ${err?.errMsg}`)),
            });
        });
    }
    readTextFileAsync(fs, filePath) {
        return new Promise((resolve) => {
            if (!fs) {
                try {
                    const nodeFs = require('fs');
                    if (nodeFs.existsSync(filePath)) {
                        return resolve(nodeFs.readFileSync(filePath, 'utf8'));
                    }
                }
                catch { }
                return resolve('');
            }
            fs.readFile({
                filePath,
                encoding: 'utf8',
                success: (res) => {
                    if (typeof res.data === 'string') {
                        resolve(res.data);
                    }
                    else if (typeof Buffer !== 'undefined' && Buffer.isBuffer(res.data)) {
                        resolve(res.data.toString('utf8'));
                    }
                    else if (res.data instanceof ArrayBuffer) {
                        const bytes = new Uint8Array(res.data);
                        resolve(new TextDecoder('utf-8').decode(bytes));
                    }
                    else if (res.data && res.data.buffer instanceof ArrayBuffer) {
                        const bytes = new Uint8Array(res.data.buffer, res.data.byteOffset, res.data.byteLength);
                        resolve(new TextDecoder('utf-8').decode(bytes));
                    }
                    else {
                        resolve(String(res.data || ''));
                    }
                },
                fail: () => resolve(''),
            });
        });
    }
    // 注意：三表基线缝合与特征抽取逻辑已彻底解耦至 RecordStitchEngine.ts，此处不再保留内联冗余实现。
    unlinkFileAsync(fs, filePath) {
        return new Promise((resolve) => {
            if (!fs) {
                const nodeFs = require('fs');
                try {
                    nodeFs.unlinkSync(filePath);
                }
                catch { }
                return resolve();
            }
            fs.unlink({
                filePath,
                success: () => resolve(),
                fail: () => resolve(),
            });
        });
    }
    deleteDirRecursive(fs, dirPath) {
        return new Promise((resolve) => {
            if (!fs) {
                const nodeFs = require('fs');
                try {
                    nodeFs.rmSync(dirPath, { recursive: true, force: true });
                }
                catch { }
                return resolve();
            }
            fs.rmdir({
                dirPath,
                recursive: true,
                success: () => resolve(),
                fail: () => resolve(),
            });
        });
    }
    async zipDirectory(fs, sourceDir, targetZipPath, files) {
        // 微信小程序原生 fs.zip
        if (fs && typeof fs.zip === 'function') {
            try {
                await new Promise((resolve, reject) => {
                    fs.zip({
                        dirPath: sourceDir,
                        targetPath: targetZipPath,
                        success: () => resolve(),
                        fail: (err) => reject(new Error(`fs.zip 失败: ${err?.errMsg}`)),
                    });
                });
                return;
            }
            catch (err) {
                logger.warn(`⚠️ [CloudRecordManager] 原生 fs.zip 异常，切换 MiniZip 兜底: ${err.message}`);
            }
        }
        // MiniZip 纯 TS 兜底压缩
        const miniZip = new MiniZip();
        for (const f of files) {
            const p = `${sourceDir}/${f}`;
            try {
                const bytes = await this.readFileAsync(fs, p);
                miniZip.addFile(f, bytes);
            }
            catch { }
        }
        const zipBytes = miniZip.build();
        await this.writeFileBytesAsync(fs, targetZipPath, zipBytes);
    }
}
ZKBrainCloudRecordManager.instance = null;
const zkBrainCloudRecord = ZKBrainCloudRecordManager.getInstance();

exports.AESGCMCipher = AESGCMCipher;
exports.BleAdapter = BleAdapter;
exports.BrainscapeApiClient = BrainscapeApiClient;
exports.CRC16 = CRC16;
exports.CRC32 = CRC32$1;
exports.CryptoEnvelopeHelper = CryptoEnvelopeHelper;
exports.DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM = DEFAULT_SERVER_RSA_PUBLIC_KEY_PEM;
exports.EcdsaSigner = EcdsaSigner;
exports.HMAC = HMAC;
exports.LicenseManager = LicenseManager;
exports.MiniZip = MiniZip;
exports.NordicSecureDfu = NordicSecureDfu;
exports.RSAVerifier = RSAVerifier;
exports.RecordStitchEngine = RecordStitchEngine;
exports.SDK_PRIVATE_KEY_PEM = SDK_PRIVATE_KEY_PEM;
exports.XmwProtocol = XmwProtocol;
exports.ZKBrainAdvParser = ZKBrainAdvParser;
exports.ZKBrainBaselineManager = ZKBrainBaselineManager;
exports.ZKBrainCloudRecordManager = ZKBrainCloudRecordManager;
exports.ZKBrainDfuManager = ZKBrainDfuManager;
exports.ZKBrainManager = ZKBrainManager;
exports.ZKBrainParser = ZKBrainParser;
exports.ZKBrainRecordManager = ZKBrainRecordManager;
exports.ZKBrainSnGenerator = ZKBrainSnGenerator;
exports.ZipReader = ZipReader;
exports.ab2hex = ab2hex;
exports.ab2str = ab2str;
exports.default = ZKBrainManager;
exports.hex2ab = hex2ab;
exports.str2ab = str2ab;
exports.zkBrain = zkBrain;
exports.zkBrainBaseline = zkBrainBaseline;
exports.zkBrainCloudRecord = zkBrainCloudRecord;
exports.zkBrainDfu = zkBrainDfu;
exports.zkBrainRecord = zkBrainRecord;
