import { DiagnosticBreadcrumb, DiagnosticCheckItem, ZKBrainSelfCheckReport } from '../types';
/**
 * SDK 全链路可追溯诊断中心（对齐 zkbrain SSOT）
 */
export declare class ZKBrainDiagnostics {
    static readonly SDK_VERSION = "1.0.1";
    private static readonly MAX_BREADCRUMBS;
    private static breadcrumbs;
    static sanitize(raw: string): string;
    static recordBreadcrumb(category: string, message: string): void;
    static getBreadcrumbs(): DiagnosticBreadcrumb[];
    static clearBreadcrumbs(): void;
    static runCoreSelfCheck(platformName: string, extraChecks?: DiagnosticCheckItem[]): ZKBrainSelfCheckReport;
    private static runSafeCheck;
    static exportDiagnosticReport(platformName: string, extraChecks?: DiagnosticCheckItem[]): string;
}
