# Contributing to ZKBrain Starter Kit / 贡献指南

感谢您关注并参与 **ZKBrain Starter Kit** 生态建设！

## 提交前检查清单

1. **保持跨端一致性**：新增或调整 UI 能力时，请保持中英文双语切换（中文 / EN）与既有 4x3 数据表 / 云端 4 步向导交互规范。
2. **禁止引入敏感信息**：严禁提交真实 `clientId` / `clientSecret`、私钥（`.pem` / `.key`）、`local.properties`、`.env`、本地 IDE 缓存（`.idea/` / `.cxx/` / `build/`）或抓包 `.zip` 文件。
3. **禁止修改闭源 SDK 产物**：模板中的 `.aar`、`.xcframework`、`.har`、`.dll`、`.a` 及混淆 `.js` 由官方 CI 统一发布，PR 请聚焦于模板应用层代码与文档改进。
4. **验证编译与语法**：
   - Android 模板：`./gradlew compileDebugKotlin` / `assembleRelease`
   - HarmonyOS 模板：`ohpm install --all && hvigorw assembleHap`
   - Web / Electron：`node --check` / `npm run build`
   - Python：`python -m py_compile`

## Commit 规范

推荐使用 Conventional Commits 格式：
- `feat(flutter): ...`
- `fix(harmonyos): ...`
- `docs(readme): ...`
