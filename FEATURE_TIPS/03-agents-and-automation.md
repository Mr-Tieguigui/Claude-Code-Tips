# 多代理与自动化

## 13. 计划驱动 Agent 执行器

- 可以做什么：把任务拆解、状态推进、阶段执行做成可跟踪的计划流
- 适合谁：想做“先规划、再执行、再验证”的 Agent 产品
- 相关模块：`src/state/`、`src/services/`、`src/commands/`

## 14. 多代理协作框架

- 可以做什么：扩展主 Agent、副 Agent、专长 Agent 的协作分工模型
- 适合谁：想做复杂任务分工、专家代理协同的人
- 相关模块：`src/assistant/`、`src/coordinator/`、`src/tasks/`

## 15. 后台任务与异步工作队列

- 可以做什么：把长耗时工作移到后台，例如扫描、分析、导出、同步和生成
- 适合谁：需要“前台继续操作，后台持续跑任务”的产品场景
- 相关模块：`src/tasks/`、`src/services/`、`src/hooks/`

## 16. Worktree 并行开发助手

- 可以做什么：围绕 worktree、多分支、多任务并行修改建立工作流
- 适合谁：需要同时推进多个需求或让多个 Agent 并行改代码的团队
- 相关模块：`src/utils/worktree*`、`src/commands/`、`src/services/`

## 17. Remote / Bridge 远程会话底座

- 可以做什么：把本地 CLI 会话桥接到远端环境，做远程接入、远程控制和会话恢复
- 适合谁：需要跨设备、跨环境、远程开发场景的人
- 相关模块：`src/bridge/`、`src/services/`、`src/main.tsx`

## 18. Computer Use / 桌面 Agent 实验底座

- 可以做什么：继续补全桌面级 Agent 的权限、截图、输入控制和环境代理能力
- 适合谁：研究桌面自动化、GUI Agent、Computer Use 的团队
- 相关模块：`src/integrations/computerUse/`、`src/utils/computerUse/`、`src/native/`
