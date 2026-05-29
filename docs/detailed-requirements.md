# AI 视频工具导航站第一版详细需求文档

## 1. 项目目标

本项目第一版要做一个面向 Google 搜索流量的英文 AI 视频工具导航站。技术方向固定为 **Nuxt 静态生成**，内容方向固定为 **AI video tools**。

第一版不是做完整商业平台，而是先验证一件事：用结构化工具数据生成的静态页面，能不能被 Google 抓取、收录，并开始获得搜索展示。

第一版核心目标：

- 建立 AI 视频工具的结构化数据。
- 用 Nuxt 生成可索引的静态页面。
- 覆盖工具详情、分类、替代品、对比、榜单、提交工具等页面类型。
- 上线后能接入 Google Search Console，提交 sitemap，并观察 1 到 3 个月搜索数据。

第一版业务目标：

- 先收录 10 个核心 AI 视频工具，跑通页面和 SEO 基础设施。
- 后续扩展到 50 个工具，生成 200 到 300 个静态页面。
- 为后续付费提交、赞助位和广告位预留入口，但第一版不做收费闭环。

## 2. 产品定位

产品定位为：帮助创作者、营销人员和创业团队快速比较 AI 视频工具的专业导航站。

第一版站点要像一个有筛选和对比能力的工具资料库，而不是简单链接列表。

页面内容要解决用户的实际问题：

- 这个工具能做什么？
- 它适合谁？
- 是否免费？
- 是否有水印？
- 是否支持商用？
- 和另一个工具相比哪个更适合我？
- 有没有更便宜或更简单的替代品？

## 3. 目标用户

### 3.1 内容创作者

这类用户主要关注：

- 是否能生成短视频。
- 是否适合 YouTube、TikTok、Instagram Reels、Shorts。
- 是否免费。
- 是否有水印。
- 导出质量和视频时长。

### 3.2 营销人员

这类用户主要关注：

- 是否能生成产品视频。
- 是否适合广告素材。
- 是否能快速批量产出视频。
- 是否支持商用授权。
- 是否适合团队协作。

### 3.3 独立开发者和创业者

这类用户主要关注：

- 工具价格。
- API 或工作流支持。
- 生成质量。
- 哪个工具更值得付费。
- 是否有替代工具。

### 3.4 AI 工具开发者

这类用户不是第一版最核心用户，但后续会成为变现对象。

他们主要关注：

- 是否能提交自己的工具。
- 是否能获得曝光。
- 站点是否有清晰的分类和搜索流量。
- 后续是否可以买推荐位或付费提交。

## 4. 第一版范围

### 4.1 必须完成

- 首页。
- 工具详情页。
- 分类页。
- 替代品页。
- 对比页。
- 榜单页。
- 提交工具页。
- 关于页。
- 工具数据文件。
- 分类数据文件。
- sitemap。
- robots.txt。
- 每个页面的 `title`、`meta description`、`h1`。
- 站内链接结构。
- 移动端可读布局。

### 4.2 第一版不做

第一版明确不做以下功能：

- 后台管理系统。
- 用户登录。
- 用户收藏。
- 评论系统。
- 实时评分系统。
- 在线支付。
- 会员系统。
- 自动爬虫。
- AI 自动生成后直接发布内容。
- 多语言系统。
- 复杂筛选器。

这些功能不是被永久排除，而是等搜索流量验证后再判断是否值得做。

## 5. 页面需求

### 5.1 首页

路径：

```text
D:\MyProject\toolify\pages\index.vue
```

页面目的：

- 告诉用户这是一个 AI 视频工具导航站。
- 引导用户进入分类、榜单、工具详情和提交工具。
- 给搜索引擎一个清晰的站点主题入口。

首屏内容：

- H1 示例：`Find the Best AI Video Tools for Your Creative Workflow`
- 副标题说明站点价值：比较 AI 视频生成、编辑、avatar、字幕和社媒视频工具。
- 搜索入口。
- 分类入口。
- 核心按钮：`Explore AI Video Tools`、`Submit a Tool`

主要模块：

- Featured tools。
- Popular categories。
- Best AI video tools collections。
- Latest added tools。
- Why this directory exists。
- Submit your AI video tool。

主要用户动作：

- 搜索工具。
- 点击分类。
- 点击榜单。
- 点击提交工具。

SEO 要求：

- 首页 `title` 要包含 `AI video tools`。
- `meta description` 要说明可比较 AI video generators、editors、avatar tools 和 subtitle tools。
- 首页正文要自然出现 `AI video tools`、`AI video generators`、`AI video editing tools`。

### 5.2 工具详情页

路径：

```text
D:\MyProject\toolify\pages\tools\[slug].vue
```

页面目的：

- 承接工具名搜索。
- 展示一个工具的完整资料。
- 引导用户访问官网、查看替代品和对比页面。

H1 规则：

```text
[Tool Name] Review, Pricing, Features and Alternatives
```

页面模块：

- 工具基础信息：名称、logo、官网、分类、标签。
- 快速结论：适合谁，不适合谁。
- 核心功能。
- 使用场景。
- 价格和免费计划。
- 视频能力：输入方式、输出方式、清晰度、视频时长、水印、商用授权。
- 优点。
- 缺点。
- 替代品推荐。
- 相关对比页面。
- FAQ。

主要用户动作：

- 点击 `Visit Website`。
- 点击替代品页。
- 点击对比页。
- 返回分类页。

SEO 要求：

- 每个工具详情页都要有唯一 `title` 和 `meta description`。
- 页面正文要包含工具名、主分类、核心功能词。
- 页面底部要链接到至少 3 个相关页面。

### 5.3 分类页

路径：

```text
D:\MyProject\toolify\pages\categories\[slug].vue
```

页面目的：

- 聚合同一类型工具。
- 承接工具类型搜索。
- 帮助搜索引擎理解站点结构。

第一版分类：

- `ai-video-generators`
- `ai-video-editors`
- `ai-avatar-video-tools`
- `ai-subtitle-tools`
- `ai-social-video-tools`

页面模块：

- 分类标题。
- 分类说明。
- 分类下工具列表。
- 推荐使用场景。
- 相关榜单。
- 相关对比。
- FAQ。

主要用户动作：

- 点击工具详情。
- 切换分类。
- 进入榜单。

SEO 要求：

- H1 示例：`Best AI Video Generators`
- `title` 和 `meta description` 要包含分类关键词。
- 分类页要链接到该分类下所有工具详情页。

### 5.4 替代品页

路径：

```text
D:\MyProject\toolify\pages\alternatives\[slug].vue
```

页面目的：

- 承接 `[Tool Name] alternatives` 搜索。
- 帮助用户在已知一个工具的情况下寻找替代方案。

H1 规则：

```text
Best [Tool Name] Alternatives for AI Video Creation
```

页面模块：

- 为什么用户会找这个工具的替代品。
- 原工具简短说明。
- 替代工具列表。
- 替代工具对比表。
- 按使用场景推荐。
- 什么时候继续用原工具。
- FAQ。

主要用户动作：

- 点击替代工具详情。
- 点击工具官网。
- 点击相关对比页。

SEO 要求：

- `title` 必须包含 `[Tool Name] alternatives`。
- 页面内容要解释替代原因，例如价格、视频时长、水印、商用授权、生成质量。

### 5.5 对比页

路径：

```text
D:\MyProject\toolify\pages\compare\[pair].vue
```

页面目的：

- 承接 `[Tool A] vs [Tool B]` 搜索。
- 帮助用户在两个具体工具之间做选择。

H1 规则：

```text
[Tool A] vs [Tool B]: Which AI Video Tool Should You Use?
```

页面模块：

- 两个工具的快速结论。
- 适合人群对比。
- 功能对比表。
- 价格对比。
- 视频生成能力对比。
- 商用授权和水印对比。
- 推荐选择结论。
- 相关替代品和榜单链接。

主要用户动作：

- 点击工具详情。
- 点击官网。
- 进入替代品页。

SEO 要求：

- `title` 必须包含 `[Tool A] vs [Tool B]`。
- 页面要有清晰表格，方便用户快速比较。

### 5.6 榜单页

路径：

```text
D:\MyProject\toolify\pages\best\[slug].vue
```

页面目的：

- 承接 `best`、`free`、`for use case` 类型搜索。
- 把工具按具体场景重新组织。

第一版榜单：

- `free-ai-video-generators`
- `ai-video-tools-for-youtube`
- `ai-video-tools-for-product-demo`
- `ai-avatar-video-tools`
- `ai-video-tools-for-social-media`

页面模块：

- 榜单标题。
- 选择标准。
- 推荐工具列表。
- 每个工具适合的场景。
- 对比表。
- 如何选择。
- FAQ。

主要用户动作：

- 点击工具详情。
- 点击官网。
- 进入分类页。

SEO 要求：

- H1 示例：`Best Free AI Video Generators`
- 页面正文要解释为什么这些工具进入榜单。
- 榜单页要链接到工具详情页和分类页。

### 5.7 提交工具页

路径：

```text
D:\MyProject\toolify\pages\submit.vue
```

页面目的：

- 给 AI 工具开发者一个提交入口。
- 第一版只展示提交说明，不做支付。

页面模块：

- H1 示例：`Submit Your AI Video Tool`
- 提交价值说明。
- 需要准备的信息。
- 审核标准。
- 提交表单或邮箱入口。
- FAQ。

第一版表单字段：

- Tool name。
- Website URL。
- Contact email。
- Primary category。
- Short description。
- Pricing model。

主要用户动作：

- 提交工具信息。
- 发送邮件。

SEO 要求：

- 这个页面不是主要 SEO 页面，但必须可访问。
- 页面要从首页和页脚链接进入。

### 5.8 关于页

路径：

```text
D:\MyProject\toolify\pages\about.vue
```

页面目的：

- 提升站点可信度。
- 说明收录标准和内容方法。

页面模块：

- 站点使命。
- 收录标准。
- 内容更新方式。
- 免责声明。
- 联系方式。

主要用户动作：

- 理解站点可信度。
- 进入提交工具页。

SEO 要求：

- 页面不用强行堆关键词。
- 重点是可信度和透明度。

## 6. 数据字段

第一版建议使用本地 JSON 文件维护数据。

建议文件位置：

```text
D:\MyProject\toolify\data\tools.json
D:\MyProject\toolify\data\categories.json
D:\MyProject\toolify\data\collections.json
D:\MyProject\toolify\data\comparisons.json
```

### 6.1 工具字段

```json
{
  "name": "Runway",
  "slug": "runway",
  "website": "https://runwayml.com",
  "logo": "/logos/runway.png",
  "summary": "AI video generation and editing platform for creators and teams.",
  "categories": ["ai-video-generators", "ai-video-editors"],
  "tags": ["text-to-video", "image-to-video", "paid", "commercial-use"],
  "pricing": "freemium",
  "hasFreePlan": true,
  "hasWatermark": true,
  "commercialUse": true,
  "inputTypes": ["text", "image", "video"],
  "outputTypes": ["video"],
  "maxResolution": "1080p",
  "maxDuration": "varies by plan",
  "bestFor": ["creators", "marketing teams", "video editors"],
  "pros": ["Strong video generation quality", "Rich editing features"],
  "cons": ["Free plan has limits", "Advanced features require paid plans"],
  "alternatives": ["pika", "kling-ai", "haiper"],
  "updatedAt": "2026-05-28"
}
```

### 6.2 分类字段

```json
{
  "name": "AI Video Generators",
  "slug": "ai-video-generators",
  "summary": "Tools that generate videos from text, images or existing video clips.",
  "seoTitle": "Best AI Video Generators",
  "seoDescription": "Compare AI video generators for creators, marketers and product teams."
}
```

### 6.3 榜单字段

```json
{
  "name": "Best Free AI Video Generators",
  "slug": "free-ai-video-generators",
  "summary": "Free and freemium AI video tools for creators who want to test video generation.",
  "toolSlugs": ["pika", "haiper", "luma-dream-machine"],
  "criteria": ["Free plan", "Video quality", "Ease of use", "Watermark limits"]
}
```

### 6.4 对比字段

```json
{
  "slug": "runway-vs-pika",
  "toolA": "runway",
  "toolB": "pika",
  "summary": "Runway is stronger for production workflows, while Pika is easier for fast creative experiments."
}
```

## 7. SEO 规则

### 7.1 URL 规则

URL 必须可读、稳定、全部小写。

示例：

```text
/tools/runway
/categories/ai-video-generators
/alternatives/runway
/compare/runway-vs-pika
/best/free-ai-video-generators
```

### 7.2 标题规则

每个页面必须有唯一 `title`。

示例：

```text
Runway Review, Pricing, Features and Best Alternatives
Best Runway Alternatives for AI Video Generation
Runway vs Pika: Which AI Video Tool Should You Use?
Best Free AI Video Generators for Creators
```

### 7.3 描述规则

每个页面必须有唯一 `meta description`。

描述要包含：

- 页面主题。
- 工具或分类名。
- 用户能在页面上完成什么。

### 7.4 站内链接规则

每个核心页面都要链接到相关页面：

- 工具详情页链接到分类页、替代品页、对比页。
- 分类页链接到工具详情页和榜单页。
- 替代品页链接到工具详情页和对比页。
- 对比页链接到两个工具详情页。
- 榜单页链接到工具详情页和分类页。

### 7.5 索引规则

第一版核心页面都允许索引。

不允许出现：

- sitemap 缺少核心页面。
- robots.txt 阻止核心页面。
- 多个页面共用完全相同 `title`。
- 页面只有列表，没有正文说明。

## 8. 第一批内容

第一版先整理 10 个工具：

- Runway
- Pika
- Sora
- Kling AI
- Hailuo AI
- Veo
- Haiper
- Luma Dream Machine
- Synthesia
- HeyGen

第一版页面规模：

- 10 个工具详情页。
- 5 个分类页。
- 5 个替代品页。
- 5 个对比页。
- 5 个榜单页。
- 首页、提交页、关于页。

第一版上线后再扩展：

- 50 个工具。
- 8 到 12 个分类。
- 50 个替代品页。
- 50 个对比页。
- 30 到 50 个榜单页。

## 9. MVP 验收边界

第一版完成的判断标准：

- 本地能启动 Nuxt 项目。
- 静态生成能成功完成。
- 首页和所有核心页面能打开。
- 页面有真实结构化内容，不是空模板。
- 每个页面有唯一 `title`、`meta description`、`h1`。
- sitemap 包含所有核心页面。
- robots.txt 不阻止核心页面。
- 移动端阅读不需要横向滚动。
- 提交工具页能清楚说明提交方式。

第一版不以营收为验收标准。第一版只验证页面生成、搜索收录基础和内容结构。

## 10. 后续 skill 沉淀判断

本轮不创建本地 skill。

未来如果这个流程重复使用，再考虑创建一个项目流程 skill。该 skill 的输入可以是：

- 项目方向。
- 目标搜索市场。
- 页面矩阵。
- 技术栈。
- 第一批内容规模。

该 skill 的输出可以是：

- 详细需求文档。
- 产品原型说明。
- 上线测试标准。

创建前必须确认这套流程至少完整执行过一次，并且文档结构、验收标准和页面矩阵稳定。

