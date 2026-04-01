import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "xiaohongshu-style-skill-mcp",
  version: "0.1.0",
});

server.tool(
  "generate_xhs_draft_prompt",
  "Generate a structured writing prompt for Xiaohongshu draft creation.",
  {
    topic: z.string().min(1),
    core_view: z.string().min(1),
    target_audience: z.string().min(1),
    tone: z.string().default("真诚、轻松、实用"),
    word_count: z.string().default("300-600"),
    cta: z.string().default("欢迎评论区交流你的看法"),
    materials: z.string().optional(),
    taboo: z.string().optional(),
  },
  async (input) => {
    const prompt = [
      "你是小红书文案助手，请按以下要求生成可直接发布的内容。",
      "",
      "【写作任务】",
      `主题：${input.topic}`,
      `核心观点：${input.core_view}`,
      `目标读者：${input.target_audience}`,
      `语气：${input.tone}`,
      `字数：${input.word_count}`,
      `期望读者动作：${input.cta}`,
      `素材：${input.materials ?? "无"}`,
      `禁忌项：${input.taboo ?? "不夸大、不鸡汤、不卖焦虑"}`,
      "",
      "【风格要求】",
      "1) 第一人称、真实场景切入",
      "2) 口语化、节奏快、信息具体",
      "3) 明确写出能做什么、对谁有用",
      "4) 结尾有互动引导",
      "5) 给出 6-12 个相关标签",
      "",
      "【输出格式】",
      "1. 标题（1条）",
      "2. 正文（可直接发布）",
      "3. 封面文案（1-2行）",
      "4. 标签（单独一行）",
      "5. 额外提供一个更犀利版本（可选）",
    ].join("\n");

    return {
      content: [
        {
          type: "text",
          text: prompt,
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);

