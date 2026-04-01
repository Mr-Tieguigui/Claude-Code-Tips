# 产品化与平台化

## 19. 企业内部研发助手

- 可以做什么：接公司内部仓库、脚本、知识库、流程系统，做团队专属开发助手
- 适合谁：中大型研发团队、平台团队、内部效率团队
- 相关模块：`src/services/api/`、`src/services/mcp/`、`src/plugins/`

## 20. 私有化 AI CLI 产品

- 可以做什么：把这套终端交互、命令、工具和会话能力包装成自有品牌 CLI
- 适合谁：想做面向客户或面向内部用户的 AI 开发产品团队
- 相关模块：`src/runtime/`、`src/main.tsx`、`src/components/`

## 21. AI 运维与脚本执行平台

- 可以做什么：把日常运维命令、环境检测、日志查看、配置修复做成 AI 驱动工作流
- 适合谁：SRE、平台工程、内部工具开发者
- 相关模块：`src/tools/`、`src/commands/`、`src/utils/`

## 22. Agent Benchmark / 研究底座

- 可以做什么：拿它做工具调用、任务分解、多代理调度、交互式 TUI Agent 的研究样本
- 适合谁：研究人员、评测团队、喜欢研究 Agent 系统的人
- 相关模块：`src/services/`、`src/tasks/`、`src/assistant/`

## 23. 教学演示与训练平台

- 可以做什么：给学生、团队新人或产品成员演示一个完整 Agent CLI 是怎么搭起来的
- 适合谁：培训、教学、知识传递、团队入门场景
- 相关模块：`src/main.tsx`、`src/screens/REPL.tsx`、`src/commands/`

## 24. 二次开发 Runtime / SDK 基础

- 可以做什么：抽出运行时、会话、工具协议和集成层，继续封装成你自己的 Runtime 或 SDK
- 适合谁：希望把现有恢复版代码变成平台底层的人
- 相关模块：`src/contracts/`、`src/registry/`、`src/runtime/`、`src/integrations/`
