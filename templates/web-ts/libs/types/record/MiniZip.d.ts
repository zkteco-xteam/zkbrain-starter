/**
 * 纯 TypeScript 零外部依赖轻量级 ZIP 打包引擎 (MiniZip)
 * 适配微信小程序环境，专用于兜底缺少原生 fs.zip 的微信基础库与开发者工具
 * 规范遵循 PKWARE ZIP 官方标准格式 (Store 存储模式)，100% 兼容各平台解压与后端服务端
 */
export declare class CRC32 {
    private static table;
    private static makeTable;
    static calculate(buf: Uint8Array): number;
}
export declare class MiniZip {
    private entries;
    /**
     * 添加一个文件到压缩包
     * @param filename 文件相对路径名 (如 "meta.json")
     * @param data 文件二进制数据或字符串
     */
    addFile(filename: string, data: Uint8Array | string): void;
    /**
     * 构建标准的 ZIP 二进制 ArrayBuffer / Uint8Array
     */
    build(): Uint8Array;
    /**
     * 纯内存无损解析 Store 模式 ZIP 字节流中的所有条目 (用于离线会话转正时的无损重签与重加密)
     */
    static extractEntries(zipBytes: Uint8Array): Map<string, Uint8Array>;
    static utf8ByteArrayToString(bytes: Uint8Array): string;
    private stringToUtf8ByteArray;
}
