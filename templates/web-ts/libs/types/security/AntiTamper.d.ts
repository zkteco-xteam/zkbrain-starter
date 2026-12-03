/**
 * 运行时反篡改、自卫与环境安全防护陷阱
 */
export declare class AntiTamper {
    private static isInitialized;
    /**
     * 执行运行时防篡改与完整性自检
     */
    static verifyRuntimeIntegrity(): boolean;
    /**
     * 动态混淆自卫陷阱 (在发布模式下阻断恶意单步内存调试)
     */
    static triggerDefenseTrap(): void;
}
