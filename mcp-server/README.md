# Optional MCP Server (Claude Tooling)

这个目录提供一个可选 MCP 服务器骨架，用于把“小红书写作输入”结构化成高质量提示词。

## 功能

- 暴露一个工具：`generate_xhs_draft_prompt`
- 输入：主题、核心观点、目标读者、语气、字数等字段
- 输出：可直接喂给 Claude 的标准写作提示词

## 本地运行

```bash
cd mcp-server
npm install
npm start
```

## 工具输入示例

```json
{
  "topic": "给产品经理做效率工具",
  "core_view": "先解决高频琐碎环节，价值最容易被感知",
  "target_audience": "产品经理",
  "tone": "真诚、轻松、实用",
  "word_count": "300-500",
  "cta": "评论区分享你最想优化的一个环节"
}
```

## 注意

- 该服务是可选能力，不影响模板版使用。
- 若你只想快速落地，直接使用 `skill/system_prompt.md + skill/template.md` 即可。

