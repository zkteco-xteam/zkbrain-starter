/**
 * 🌟 ZKBrain 统一 SN 生成器
 * 当第三方脑电设备 (如 MindWave / TGAM / xpain 等) 未在广播中附带自研动态防伪 SN 时，
 * 依据蓝牙厂商数据标识与 MAC 地址 (或 iOS UUID) 生成稳定、唯一、跨平台一致的 16 位十六进制 SN。
 */
export declare class ZKBrainSnGenerator {
    /**
     * 生成 16 位固定 SN
     * @param manufacturerPrefix 蓝牙广播中的厂商数据或标识 (如 "5A4B", "MINDWAVE")
     * @param address 设备的 MAC 地址或 iOS UUID 字符串
     */
    static generateFallbackSn(manufacturerPrefix: string, address: string): string;
    /**
     * 🌟 将脑机设备获取到的原始 Hex 或 SN 字符串转换为标准 ASCII SN
     * 规则：
     * 1. 默认截取后 13 字节 (即最后 26 个 Hex 字符)；
     * 2. 将 Hex 逐字节解析转换为 ASCII 字符串 (如 50375343323633333030303331 -> "P7SC263300031", 3633333030303331 -> "63300031")；
     * 3. 若输入本身已经是纯 ASCII 字符串，则截取最后 13 位返回。
     */
    static formatToAsciiSn(rawInput: string): string;
}
