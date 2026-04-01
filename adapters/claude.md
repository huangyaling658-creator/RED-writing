# Claude 使用指引

## 方式 A：最简单（推荐先用）

1. 新建一个 Claude Project（可选）。
2. 把 `skill/system_prompt.md` 全文放到项目指令或对话开头。
3. 把 `skill/style_consistency.md` 一并放入项目知识库（或贴在 system prompt 后）。
4. 把 `skill/template.md` 填好的内容发给 Claude。
5. 按 `skill/workflow.md` 要求 Claude 先给角度和标题，再出终稿。

这套方式不需要编程，复制即可用。

## 固定调用口令（建议每次都带）

```text
严格按我的风格输出：第一人称、真实场景开头、明确“我做了什么”、口语化、互动收尾。先给3个角度和3个标题，确认后给终稿。终稿必须附风格一致性评分（/10）和一句优化建议，再给一个备选版本。
```

## 方式 B：作为团队标准模板

适用于多人协作：

1. 在团队仓库保留 `skill/` 和 `examples/`。
2. 每次写作前统一使用 `template.md` 填写输入。
3. 每次发布后，把表现好的文案追加到 `examples/`，持续训练风格一致性。
4. 评分低于 8/10 的文案不进入示例库。

## 方式 C：工具化调用（可选）

如果你在本地支持 MCP 客户端，可以使用 `mcp-server/`。

步骤：

1. 进入 `mcp-server/`
2. 安装依赖并启动服务
3. 在 Claude 的 MCP 配置中注册该服务
4. 通过工具 `generate_xhs_draft_prompt` 生成标准化写作提示词

> 说明：这个 MCP 骨架负责“输入结构化 + 生成高质量提示词”，最终文案仍由 Claude 生成。
