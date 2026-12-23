# Security Policy / 安全与合规策略

## Supported Versions / 支持版本

| SDK Version | Security Updates |
| :--- | :---: |
| `1.2.x` | Supported |
| `< 1.2.0` | Upgrade recommended |

## Security Practices / 安全基线

- **No Hardcoded Secrets**：公开模板中不包含任何私钥、真实 `clientSecret` 或内部测试凭据；云端体验页凭据均需开发者自行申请并填入。
- **Closed-Source Core SDKs**：各平台核心协议解析、端侧安全封包与防伪校验逻辑均以编译二进制（`.aar` / `.xcframework` / 字节码 `.har` / `.dll` / `.a`）或深层 AST 混淆安全封装形式交付。
- **No Factory Opcodes**：对外模板严禁包含产线烧录、SN 写入等硬件工装指令。

## Reporting a Vulnerability / 漏洞反馈

如果您在 ZKBrain Starter Kit 或 SDK 集成过程中发现任何安全隐患，请**勿**直接提交公开 Issue，请通过以下方式联系安全团队：

- 标题注明 `[Security] ZKBrain Starter Kit - <简述>`
- 附上影响平台、SDK 版本号、复现步骤与建议修复方案
- 联系渠道：ZKTeco X-Team 技术支持 / 官方开发者对接群（收到后 48 小时内响应）。
