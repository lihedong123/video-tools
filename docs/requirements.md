# AI 视频工具导航站需求文档

## 1. 项目定位

本项目要做一个面向搜索流量的垂直 AI 工具导航站，第一阶段聚焦 **AI 视频工具**。

这个项目不是先做一个大而全的 AI 工具大全，而是先围绕一个搜索需求明确、工具更新快、用户愿意比较的方向，做出一批能被 Google 收录的静态页面。

核心目标是：

- 用结构化工具数据生成大量静态页面。
- 用工具详情页、替代品页、对比页、榜单页获取长尾搜索流量。
- 后续通过付费提交、赞助位、广告位变现。

## 2. 为什么先做 AI 视频工具方向

AI 视频工具方向适合作为起步方向，原因是：

- 用户搜索需求高，围绕 Runway、Pika、Sora、Kling、Hailuo、Veo 等工具有持续关注。
- 用户天然会搜索“替代品”“对比”“免费工具”“适合 YouTube / TikTok / Shorts 的工具”。
- 工具之间有明确可比较的信息，例如生成方式、视频时长、清晰度、是否有水印、价格、商用授权、支持语言、导出格式。
- 后期变现对象明确，视频生成工具、素材工具、剪辑工具、创作者工具都有推广需求。

## 3. 第一阶段目标

第一阶段目标不是马上做到 Toolify.ai 的规模，而是验证这个方向能不能拿到搜索展示和点击。

第一阶段建议目标：

- 收录 50 个 AI 视频相关工具。
- 生成 200 到 300 个静态页面。
- 上线 Google Search Console。
- 提交 sitemap。
- 观察 1 到 3 个月搜索展示、点击和收录情况。

第一阶段不优先做：

- 完整后台管理系统。
- 自动爬虫采集。
- 复杂会员系统。
- 在线支付闭环。
- 用户登录和收藏。

这些功能等搜索流量出现后再补，避免一开始把开发成本放到还没有验证的方向上。

## 4. 核心用户

第一阶段主要面向以下用户：

- 内容创作者：想找 AI 视频生成、短视频制作、字幕、配音、剪辑工具。
- 营销人员：想找广告视频、产品视频、社媒视频工具。
- 独立开发者和创业者：想比较 AI 视频工具，决定用哪个工具。
- AI 工具开发者：后续可能付费提交工具或购买曝光。

## 5. 页面矩阵

### 5.1 工具详情页

路径示例：

- `/tools/runway`
- `/tools/pika`
- `/tools/kling-ai`

页面目的：

- 承接工具名搜索。
- 作为站内推荐、替代品和对比页面的基础数据源。
- 给每个工具建立可被搜索引擎收录的独立页面。

页面内容：

- 工具名称
- Logo
- 官网链接
- 简短介绍
- 核心功能
- 适合人群
- 使用场景
- 价格模式
- 是否免费
- 是否有水印
- 是否支持商用
- 支持的输入方式，例如文本生成视频、图片生成视频、视频转视频
- 支持的输出信息，例如最高分辨率、最长视频时长、导出格式
- 优点
- 缺点
- 替代品推荐
- 相关对比链接

### 5.2 分类页

路径示例：

- `/categories/ai-video-generators`
- `/categories/ai-video-editors`
- `/categories/ai-avatar-video-tools`
- `/categories/ai-subtitle-tools`

页面目的：

- 承接工具类型搜索。
- 聚合相同类型工具。
- 帮助搜索引擎理解站内结构。

### 5.3 替代品页

路径示例：

- `/alternatives/runway`
- `/alternatives/pika`
- `/alternatives/sora`

页面目的：

- 承接 `[工具名] alternatives` 这类高意图搜索。
- 用户已经知道某个工具，正在找替代方案，转化价值更高。

页面内容：

- 为什么用户会找这个工具的替代品。
- 推荐替代工具列表。
- 每个替代工具适合的具体情况。
- 价格、功能、限制的对比。

### 5.4 对比页

路径示例：

- `/compare/runway-vs-pika`
- `/compare/sora-vs-kling`
- `/compare/pika-vs-haiper`

页面目的：

- 承接 `[工具 A] vs [工具 B]` 搜索。
- 用户处于选择阶段，商业价值高。

页面内容：

- 两个工具的基础介绍。
- 功能对比表。
- 价格对比。
- 适合人群对比。
- 生成质量、视频长度、水印、商用授权等关键维度对比。
- 最终选择建议。

### 5.5 榜单页

路径示例：

- `/best/free-ai-video-generators`
- `/best/ai-video-tools-for-youtube`
- `/best/ai-video-tools-for-product-demo`
- `/best/ai-avatar-video-tools`

页面目的：

- 承接 `best`、`free`、`for 场景` 相关搜索。
- 用结构化模板批量覆盖长尾关键词。

页面内容：

- 榜单说明。
- 工具推荐列表。
- 每个工具适合什么场景。
- 选择建议。
- 常见问题。

### 5.6 提交工具页

路径示例：

- `/submit`

页面目的：

- 后续承接 AI 工具开发者提交工具。
- 第一阶段可以先放普通表单或邮箱，不急着接支付。

页面内容：

- 提交流程。
- 需要提交的信息。
- 审核标准。
- 后续可加入付费提交价格。

## 6. 数据模型

第一阶段可以先用 JSON、CSV 或 Markdown 管理数据，后续再迁移到数据库。

建议每个工具至少包含以下字段：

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

说明：

- 第一阶段不需要做太复杂的数据兜底。
- 数据是什么样子，页面就按这个结构生成。
- 重点是字段稳定，方便后续批量生成页面。

## 7. 技术方案

第一阶段建议使用：

- 框架：Next.js 或 Nuxt。
- 数据：本地 JSON / Markdown / CSV。
- 页面生成：静态生成。
- 部署：Cloudflare Pages、Vercel 或 Netlify。
- 统计：Google Search Console、Google Analytics。

如果项目更偏向 Vue 技术栈，建议用 Nuxt。  
如果项目更偏向 React 技术栈，建议用 Next.js。

当前项目的重点是搜索流量验证，不是后台复杂度，所以第一阶段应优先选择开发快、静态生成稳定、部署简单的方案。

## 8. SEO 基础要求

每个页面都需要生成：

- 唯一的 `title`
- 唯一的 `meta description`
- 规范的 `h1`
- 可读 URL
- 站内相关链接
- 结构化数据
- sitemap
- robots.txt

工具详情页标题示例：

```text
Runway Review, Pricing, Features and Best Alternatives
```

替代品页标题示例：

```text
Best Runway Alternatives for AI Video Generation
```

对比页标题示例：

```text
Runway vs Pika: Which AI Video Tool Should You Use?
```

榜单页标题示例：

```text
Best Free AI Video Generators for Creators
```

## 9. 变现设计

第一阶段先预留变现入口，不急着完整开发支付。

可规划的变现方式：

- 付费提交工具。
- 首页或分类页赞助位。
- 榜单页推荐位。
- 工具详情页官网跳转广告。
- Google AdSense。
- 后续流量达标后接高级广告联盟。

付费提交页第一版可以只做：

- 提交表单。
- 邮箱联系。
- 审核说明。
- 暂不接支付。

等搜索流量和站点权重起来后，再上线 `$99` 付费提交。

## 10. 成功指标

第一阶段不要只看访问量，应该看以下指标：

- Google 收录页面数。
- Google Search Console 展示量。
- Google Search Console 点击量。
- 哪些关键词开始有展示。
- 哪些页面开始有点击。
- 工具详情页到官网的点击量。
- `/submit` 页访问量。
- 是否有人主动联系提交工具。

建议第一阶段观察周期为 1 到 3 个月。

## 11. 第一版不做的事情

为了控制范围，第一版不做：

- 用户登录。
- 收藏工具。
- 评论系统。
- 实时评分系统。
- 自动爬虫。
- AI 自动生成并直接发布内容。
- 在线支付。
- 复杂后台。

这些功能不是不重要，而是它们应该在搜索流量验证之后再做。

