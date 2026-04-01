# xiaohongshu-writer-skill

一个为 Claude 设计的小红书文案生成 Skill，能学习你的写作风格并生成可直接发布的文案。

## 这是什么

这是一个 Claude Skill（技能文件），安装后：
- 你说"帮我写小红书，今天想聊聊…"，Claude 立即生成
- 文案风格跟你自己写的一模一样（第一人称真实叙述 + 具体故事 + 口语化）
- 自带风格一致性评分，低于 8/10 自动重写

## 文件结构

```
xiaohongshu-writer/
├── SKILL.md                    # 核心技能文件（Claude 读这个）
├── references/
│   ├── style-profile.md        # 风格一致性守则（15条规则）
│   └── examples.md             # 示范文案（5篇，用于风格校准）
└── README.md
```

## 快速开始

### 方法一：直接导入 Claude Skill

1. 下载 `xiaohongshu-writer.skill` 文件
2. 在 Claude.ai → 设置 → Skills 中导入
3. 跟 Claude 说"帮我写小红书"即可

### 方法二：手动使用

1. 把 `SKILL.md` 的内容复制到 Claude 对话开头（或 Project Instructions）
2. 把 `references/` 文件夹上传为项目知识
3. 然后直接说你要写的主题

## 使用方式

### 完整版

```
我今天想写一篇小红书。
主题：用大模型做产品的经验
核心观点：模型能力已经很强了，难的是怎么用它
语气：真诚轻松
字数：1000字左右
```

### 极速版

```
帮我写小红书，聊聊用AI做产品踩的坑，1000字
```

Claude 会自动：
1. 给 3 个切入角度
2. 给 3 个标题
3. 生成可发布终稿 + 备选版本
4. 附风格一致性评分

## 自定义风格

如果你想用这个 skill 但想用自己的写作风格：
- 修改 `references/style-profile.md` — 替换为你自己的风格规则
- 修改 `references/examples.md` — 替换为你自己的文案样本
- 修改 `SKILL.md` 中的"风格 DNA"和"去 AI 味的核心规则"部分

## 版本迭代建议

- `v0.1`：基础 skill 搭建完成，风格规则 + 评分机制 + 双版本交付。
- `v0.2`：按发布数据（收藏/评论率）迭代标题与开头句式。
- `v0.3`：加入读者反馈收集，持续优化真人感。

---

Made with Claude Skill Creator
