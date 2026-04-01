# 工具链与扩展

## 07. MCP 工具中枢

- 可以做什么：把本地工具、远程服务、内部系统通过 MCP 暴露给 Agent 使用
- 适合谁：想做统一工具编排、统一接入层的团队
- 相关模块：`src/services/mcp/`、`src/tools/MCPTool/`、`src/registry/tools.ts`

## 08. 技能系统

- 可以做什么：为不同角色整理 skill 包，例如前端、后端、运维、研究、写作等专项能力
- 适合谁：想做“角色化助手”或“专业助手”的团队
- 相关模块：`src/skills/`、`src/commands/skill/`、`src/utils/skills*`

## 09. 插件命令扩展平台

- 可以做什么：把外部命令、额外工具、定制流程以插件方式挂进主系统
- 适合谁：想做开放式开发平台，而不是单体 CLI 的团队
- 相关模块：`src/plugins/`、`src/commands/`、`src/services/`

## 10. IDE / LSP 协作层

- 可以做什么：连接 IDE、语言服务和诊断结果，形成“终端 Agent + 编辑器反馈”的闭环
- 适合谁：希望让终端助手和 IDE 共用上下文的人
- 相关模块：`src/services/lsp/`、`src/services/mcp/`、`src/tools/`

## 11. 文件与图像理解流水线

- 可以做什么：读文件、识别图片、缩放资源、处理附件、构建富输入上下文
- 适合谁：需要让 Agent 读截图、图像、文档和复杂文件输入的人
- 相关模块：`src/tools/FileReadTool/`、`src/utils/image*`、`src/native/`

## 12. 浏览器自动化与 Web 工作流底座

- 可以做什么：把源码里的浏览器集成思路继续扩展成网页操作、表单流程、页面采集的自动化入口
- 适合谁：想把 CLI Agent 延伸到 Web 场景的人
- 相关模块：`src/integrations/claudeInChrome/`、`src/utils/claudeInChrome/`、`src/services/mcp/`
