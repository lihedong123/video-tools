# AI 视频工具导航站第一版功能需求文档

## 1. 文档目的

本文档用于指导 `D:\MyProject\toolify` 第一版正式开发。

第一版产品是一个面向 Google 搜索流量的英文 AI 视频工具导航站，核心不是先做收费系统，而是先把可被搜索引擎抓取的内容页面、工具数据、站内链接和基础提交入口跑通。

## 2. 第一版产品目标

第一版要完成以下目标：

- 建立 AI 视频工具的结构化数据。
- 生成首页、工具详情页、分类页、替代品页、对比页、榜单页、提交工具页、关于页。
- 页面内容以英文为主，面向 Google 搜索。
- 所有核心页面可以静态生成。
- 每个核心页面具备清晰的 `title`、`meta description`、`h1` 和正文内容。
- 用户可以通过站内链接在工具、分类、替代品、对比和榜单之间跳转。
- 工具开发者可以看到提交工具需要提供哪些信息。
- 上线后可以提交 sitemap，并在 Google Search Console 观察搜索表现。

## 3. 第一版不做事项

第一版明确不做以下功能：

- 不做后台管理系统。
- 不做用户登录。
- 不做用户收藏。
- 不做会员系统。
- 不做在线支付。
- 不做真实付费提交闭环。
- 不做实时评分系统。
- 不做复杂排序和多条件筛选。
- 不做用户评论系统。
- 不做工具实时可用性监控。

这些功能不是永久排除，而是等站点获得搜索展示和稳定自然流量后再判断是否值得投入。

## 4. 目标用户

### 4.1 内容创作者

关注点：

- 哪些 AI 视频工具适合短视频创作。
- 哪些工具有免费额度。
- 是否有水印。
- 输出质量是否适合 YouTube、TikTok、Shorts、Reels。
- 哪个工具更容易上手。

### 4.2 营销人员

关注点：

- 是否适合广告视频、产品演示、品牌内容。
- 是否支持商用。
- 是否适合团队协作。
- 是否能稳定生成可交付的视频素材。

### 4.3 创业者和独立开发者

关注点：

- 价格是否合理。
- 哪个工具最适合低成本验证视频内容。
- 有没有更便宜、更简单或更开放的替代工具。
- 工具之间的差异是否足够清楚。

### 4.4 AI 工具开发者

关注点：

- 是否可以提交自己的工具。
- 需要提供哪些工具信息。
- 站点是否专注 AI 视频工具。
- 后续是否有曝光、赞助或推荐位机会。

## 5. 页面矩阵

第一版必须覆盖 8 类页面。

| 页面类型 | 路径示例 | 主要目的 |
| --- | --- | --- |
| 首页 | `/` | 建立站点主题，导向工具、分类、榜单、提交页 |
| 工具详情页 | `/tools/runway` | 承接工具名搜索，展示工具资料 |
| 分类页 | `/categories/ai-video-generators` | 承接工具类型搜索，聚合同类工具 |
| 替代品页 | `/alternatives/runway` | 承接 `[Tool Name] alternatives` 搜索 |
| 对比页 | `/compare/runway-vs-pika` | 承接 `[Tool A] vs [Tool B]` 搜索 |
| 榜单页 | `/best/free-ai-video-generators` | 承接 `best`、`free`、`for use case` 搜索 |
| 提交工具页 | `/submit` | 给工具开发者提交入口和说明 |
| 关于页 | `/about` | 说明站点定位、收录标准和可信度 |

## 6. 数据需求

### 6.1 工具数据字段

每个工具至少包含：

| 字段 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 是 | 工具名称，例如 `Runway` |
| `slug` | string | 是 | URL 使用，例如 `runway` |
| `websiteUrl` | string | 是 | 工具官网 |
| `logoText` | string | 是 | 第一版可用文字 Logo，例如 `RW` |
| `summary` | string | 是 | 一句话介绍 |
| `description` | string | 是 | 详情页正文简介 |
| `categories` | string[] | 是 | 所属分类 |
| `tags` | string[] | 是 | 功能标签 |
| `pricingModel` | string | 是 | `Free`、`Freemium`、`Paid`、`Limited access` |
| `freePlan` | string | 是 | 是否有免费计划 |
| `watermark` | string | 是 | 水印情况 |
| `commercialUse` | string | 是 | 商用说明 |
| `inputTypes` | string[] | 是 | `Text`、`Image`、`Video` |
| `outputUseCases` | string[] | 是 | 适用场景 |
| `bestFor` | string | 是 | 最适合的人群或任务 |
| `pros` | string[] | 是 | 优点 |
| `cons` | string[] | 是 | 不足 |
| `alternatives` | string[] | 是 | 替代工具 slug |
| `relatedComparisons` | string[] | 是 | 相关对比页 slug |
| `seoTitle` | string | 是 | 工具详情页 SEO 标题 |
| `seoDescription` | string | 是 | 工具详情页 SEO 描述 |

### 6.2 分类数据字段

每个分类至少包含：

| 字段 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 是 | 分类名称 |
| `slug` | string | 是 | URL 使用 |
| `summary` | string | 是 | 分类说明 |
| `seoTitle` | string | 是 | 分类页标题 |
| `seoDescription` | string | 是 | 分类页描述 |
| `relatedCollections` | string[] | 是 | 相关榜单 |

第一版分类：

- `ai-video-generators`
- `ai-video-editors`
- `ai-avatar-video-tools`
- `ai-subtitle-tools`
- `ai-social-video-tools`

### 6.3 对比数据字段

每个对比页至少包含：

| 字段 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| `slug` | string | 是 | 例如 `runway-vs-pika` |
| `toolA` | string | 是 | 工具 A slug |
| `toolB` | string | 是 | 工具 B slug |
| `summary` | string | 是 | 一句话结论 |
| `chooseAIf` | string | 是 | 什么时候选工具 A |
| `chooseBIf` | string | 是 | 什么时候选工具 B |
| `signals` | object[] | 是 | 对比字段 |
| `relatedLinks` | string[] | 是 | 替代品、榜单、分类链接 |
| `seoTitle` | string | 是 | 必须包含 `vs` |
| `seoDescription` | string | 是 | 说明对比价值 |

对比字段建议至少包含：

- Best for
- Input types
- Editing workflow
- Output style
- Free plan
- Watermark
- Commercial use
- Learning curve

### 6.4 榜单数据字段

每个榜单至少包含：

| 字段 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| `title` | string | 是 | 榜单标题 |
| `slug` | string | 是 | URL 使用 |
| `summary` | string | 是 | 榜单说明 |
| `selectionCriteria` | string[] | 是 | 入选标准 |
| `tools` | string[] | 是 | 工具 slug |
| `seoTitle` | string | 是 | 包含 `Best` 或具体场景词 |
| `seoDescription` | string | 是 | 说明榜单面向谁 |

## 7. 页面功能需求

### 7.1 首页

首页必须包含：

- 品牌名称：`AI Video Stack`。
- H1，说明站点是 AI 视频工具目录。
- 搜索入口。
- 核心按钮：`Explore AI Video Tools`、`Submit a Tool`。
- 工具精选区，展示第一批 10 个工具。
- 分类入口，至少 5 个分类。
- 工具详情、分类、替代品、对比、榜单、提交页、关于页的入口。

首页用户动作：

- 搜索工具。
- 点击工具卡片进入工具详情。
- 点击分类。
- 点击榜单。
- 点击提交工具。

首页 SEO 要求：

- `title` 包含 `AI video tools`。
- `meta description` 说明可以比较 AI video generators、editors、avatar tools、subtitle tools。
- 页面正文自然出现 `AI video tools`、`AI video generators`、`AI video editing tools`。

### 7.2 工具详情页

工具详情页必须包含：

- 工具名称。
- 工具 Logo 或文字 Logo。
- 工具简介。
- 分类和标签。
- 价格模式。
- 免费计划说明。
- 水印说明。
- 商用说明。
- 输入类型。
- 输出质量或适用场景。
- 优点和不足。
- 替代品推荐。
- 相关对比链接。

工具详情页用户动作：

- 点击官网。
- 查看替代品。
- 查看对比页。
- 返回分类页。

工具详情页 SEO 要求：

- `title` 包含工具名。
- `meta description` 包含工具名、核心功能和适用人群。
- `h1` 使用格式：`[Tool Name] Review, Pricing, Features and Alternatives`。

### 7.3 分类页

分类页必须包含：

- 分类标题。
- 分类说明。
- 分类下工具列表。
- 每个工具的核心比较字段。
- 相关榜单。
- 相关对比。

分类页用户动作：

- 点击工具详情。
- 点击官网。
- 进入相关榜单。
- 进入提交工具页。

分类页 SEO 要求：

- `title` 包含分类关键词。
- `meta description` 说明可以比较该类 AI 视频工具。
- 页面正文解释该分类适合什么用户。

### 7.4 替代品页

替代品页必须包含：

- 原工具名称。
- 为什么用户会寻找替代品。
- 替代工具列表。
- 替代工具对比表。
- 按使用场景推荐的替代方案。

替代品页用户动作：

- 点击替代工具详情。
- 点击工具官网。
- 点击相关对比页。

替代品页 SEO 要求：

- `title` 必须包含 `[Tool Name] alternatives`。
- `h1` 使用格式：`Best [Tool Name] Alternatives for AI Video Creation`。
- 正文解释替代原因，例如价格、水印、商用授权、生成质量、使用门槛。

### 7.5 对比页

对比页必须包含：

- `[Tool A] vs [Tool B]` 标题。
- 一句话结论。
- 工具 A 和工具 B 的摘要卡片。
- 什么时候选择工具 A。
- 什么时候选择工具 B。
- 对比表。
- 最终选择建议。
- 相关替代品和榜单链接。

对比表至少包含：

- Best for
- Input types
- Editing workflow
- Output style
- Free plan
- Watermark
- Commercial use
- Learning curve

对比页用户动作：

- 点击工具 A 详情。
- 点击工具 B 详情。
- 点击替代品页。
- 点击相关榜单页。

对比页 SEO 要求：

- `title` 必须包含 `[Tool A] vs [Tool B]`。
- `meta description` 说明两个工具的主要差异。
- 页面不能出现给内部人员看的 SEO 意图说明。

### 7.6 榜单页

榜单页必须包含：

- 榜单标题。
- 榜单说明。
- 选择标准。
- 工具列表。
- 每个工具适合的场景。
- 关键比较字段。
- 如何选择。

榜单页用户动作：

- 点击工具详情。
- 点击官网。
- 点击分类页。
- 点击提交页。

榜单页 SEO 要求：

- `title` 包含 `Best`、`Free` 或具体使用场景。
- 页面正文解释为什么这些工具进入榜单。
- 榜单不能看起来像随机排列。

### 7.7 提交工具页

提交工具页必须包含：

- `Submit Your AI Video Tool` 标题。
- 提交价值说明。
- 适合提交的工具类型。
- 需要提交的信息。
- 评估重点。
- 表单字段样式或联系方式说明。

第一版表单字段：

- Tool name
- Website URL
- Primary category
- Short description

提交工具页用户动作：

- 查看提交要求。
- 准备提交信息。
- 返回首页或分类页。

提交工具页要求：

- 不能让用户误以为已经支持在线支付。
- 不能写成已完成付费提交闭环。
- 必须说明站点专注 AI 视频工具。

### 7.8 关于页

关于页必须包含：

- 站点定位。
- 收录范围。
- 工具比较维度。
- 面向用户的价值。
- 面向工具开发者的提交说明。

关于页用户动作：

- 返回工具列表。
- 进入分类页。
- 进入提交页。

## 8. 站内链接需求

第一版必须保证：

- 首页链接到工具列表、分类、榜单、提交页、关于页。
- 工具详情页链接到分类页、替代品页、对比页。
- 分类页链接到分类下工具详情页和相关榜单页。
- 替代品页链接到原工具详情页、替代工具详情页和对比页。
- 对比页链接到两个工具详情页、替代品页和相关榜单页。
- 榜单页链接到榜单内工具详情页、分类页和提交页。
- 页脚链接到关于页和提交页。

## 9. 搜索和筛选需求

第一版搜索可以先做前端筛选，不接后端。

搜索范围：

- 工具名称。
- 工具分类。
- 工具标签。
- 使用场景。

搜索行为：

- 用户输入关键词后，工具卡片列表即时过滤或点击按钮过滤。
- 没有匹配结果时，显示空状态文案。
- 空状态文案必须引导用户尝试更宽泛关键词。

## 10. 多语言需求

第一版页面内容以英文为主。

如果原型或正式站提供中英文切换，需要满足：

- 英文是默认语言。
- 中文用于产品评审和内部确认。
- 切换后导航、按钮、主要标题、说明文字同步变化。
- 切换状态可以保存在浏览器本地。
- 中文文案不能出现与产品无关的内部阶段词。

## 11. UI 和移动端需求

整体风格：

- 专业、信息密度高、工具站感强。
- 不做空洞营销页。
- 不使用大面积紫色渐变。
- 不使用装饰光球或无意义背景。
- 卡片圆角不超过 8px，除非是胶囊标签。

桌面端要求：

- 首屏标题不能过大到影响阅读。
- 首屏说明文字必须与背景有足够对比。
- 搜索框和主要按钮明显可见。
- 对比表、替代品表和工具卡片信息层级清楚。

移动端要求：

- 375px 到 430px 宽度可读。
- H1 不溢出容器。
- 工具卡片单列展示。
- 按钮文字不溢出。
- 表格区域允许横向滚动。
- 页面整体不出现横向滚动，表格区域除外。

## 12. SEO 功能需求

每个可索引页面必须具备：

- 唯一 `title`。
- 唯一 `meta description`。
- 唯一且合理的 `h1`。
- 结构化正文内容。
- 面向用户的站内链接。
- sitemap 收录。
- robots.txt 不阻止抓取。

页面标题规则：

- 首页：包含 `AI video tools`。
- 工具详情页：包含工具名。
- 分类页：包含分类关键词。
- 替代品页：包含 `alternatives`。
- 对比页：包含 `vs`。
- 榜单页：包含 `best` 或具体使用场景。

## 13. 第一版数据规模

MVP 阶段：

- 10 个工具。
- 5 个分类。
- 3 到 5 个替代品页。
- 3 到 5 个对比页。
- 3 到 5 个榜单页。
- 首页、提交页、关于页。

扩展阶段：

- 50 个工具。
- 8 到 12 个分类。
- 50 个工具详情页。
- 50 个替代品页。
- 50 个对比页。
- 30 到 50 个榜单页。
- 200 到 300 个可索引静态页面。

## 14. 第一版验收边界

第一版完成的标准：

- 核心 8 类页面都能访问。
- 页面内容不是空模板。
- 数据字段能支撑工具详情、分类、替代品、对比和榜单。
- 站内链接能把核心页面连接起来。
- 搜索入口可用。
- 移动端可读。
- sitemap 和 robots.txt 可用。
- 可以提交到 Google Search Console。

第一版不以营收为验收标准。
