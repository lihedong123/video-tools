# AI 视频工具导航站高保真产品原型说明

## 1. 原型目标

本原型用于指导第一版 Nuxt 静态站实现。原型不是简单线框图，而是接近上线页面的信息结构和视觉说明。

第一版原型覆盖 8 个页面：

- 首页。
- 工具详情页。
- 分类页。
- 替代品页。
- 对比页。
- 榜单页。
- 提交工具页。
- 关于页。

原型内容使用中文说明，页面示例文案使用英文。因为第一版目标是 Google 搜索流量，正式页面内容应以英文为主。

## 2. 整体视觉方向

站点应该呈现为一个专业、清晰、可信的 AI 工具资料库。

视觉关键词：

- 专业。
- 信息密度高。
- 易比较。
- 不花哨。
- 不像营销落地页。
- 不做空洞大 hero。

布局原则：

- 首屏直接展示站点价值和主要入口。
- 页面内容以表格、列表、标签、摘要卡片为主。
- 卡片圆角控制在 8px 以内。
- 不使用大面积紫色渐变。
- 不使用漂浮装饰球、光斑、过度背景图。
- 移动端优先保证可读性和点击区域。

建议视觉结构：

- 顶部导航固定在页面上方，但不要遮挡内容。
- 主体宽度控制在 1120px 到 1200px。
- 页面背景使用浅色。
- 内容区使用白色或极浅灰色分组。
- 重点按钮使用单一高对比色。
- 标签使用低饱和色，用于区分分类、价格、输入方式。

## 3. 全站公共结构

### 3.1 顶部导航

位置：

- 所有页面顶部。

内容：

- Logo 或站点名。
- `Tools`
- `Categories`
- `Best Tools`
- `Submit`
- 搜索入口。

交互：

- 点击 Logo 回首页。
- 点击 `Submit` 进入 `/submit`。
- 搜索入口第一版可以只是输入框样式，后续再做真实搜索。

### 3.2 页脚

位置：

- 所有页面底部。

内容：

- About。
- Submit a Tool。
- Categories。
- Best AI Video Tools。
- 联系方式。
- 简短免责声明。

作用：

- 帮助搜索引擎发现核心页面。
- 给用户稳定的导航出口。

### 3.3 工具卡片

用于首页、分类页、榜单页、替代品页。

内容：

- Logo。
- 工具名。
- 一句话介绍。
- 分类标签。
- 价格标签。
- 是否有免费计划。
- 是否有水印。
- `View details`。
- `Visit website`。

注意：

- 工具卡片不要只放图标和名称，要有可比较信息。
- `Visit website` 应该是次级按钮，避免用户还没看内容就全部跳出。

### 3.4 对比表

用于对比页、替代品页、榜单页。

字段：

- Tool。
- Best for。
- Free plan。
- Watermark。
- Commercial use。
- Input types。
- Output quality。
- Pricing。

移动端：

- 表格可横向滚动。
- 不允许表格把页面撑坏。
- 关键结论要在表格前用摘要卡展示，避免移动端用户必须读完整表格。

## 4. 首页原型

路径：

```text
D:\MyProject\toolify\pages\index.vue
```

SEO 目的：

- 承接站点品牌词和 `AI video tools` 主题词。
- 把搜索引擎引导到分类、榜单和工具详情页。

首屏：

- H1：`Find the Best AI Video Tools for Your Creative Workflow`
- 副标题：`Compare AI video generators, editors, avatar tools, subtitle tools and social video tools in one focused directory.`
- 搜索框 placeholder：`Search AI video tools...`
- 主按钮：`Explore AI Video Tools`
- 次按钮：`Submit a Tool`

首屏右侧或下方展示：

- 小型数据摘要：
  - `50+ tools planned`
  - `5 core categories`
  - `Alternatives and comparisons`
  - `Built for SEO research`

模块顺序：

1. Hero + search。
2. Featured AI video tools。
3. Popular categories。
4. Best AI video tool collections。
5. Latest added tools。
6. How to choose an AI video tool。
7. Submit your AI video tool。

主要交互：

- 搜索框输入后第一版可以先不执行真实搜索。
- 点击工具卡片进入 `/tools/[slug]`。
- 点击分类进入 `/categories/[slug]`。
- 点击榜单进入 `/best/[slug]`。
- 点击提交进入 `/submit`。

站内链接要求：

- 首页必须链接到 5 个分类页。
- 首页必须链接到至少 6 个工具详情页。
- 首页必须链接到 5 个榜单页。
- 首页必须链接到提交页和关于页。

## 5. 工具详情页原型

路径：

```text
D:\MyProject\toolify\pages\tools\[slug].vue
```

SEO 目的：

- 承接工具名、工具价格、工具替代品相关搜索。

首屏：

- 左侧：Logo、工具名、分类标签、价格标签。
- H1：`Runway Review, Pricing, Features and Alternatives`
- 摘要：一句话说明工具价值。
- 主按钮：`Visit Website`
- 次按钮：`View Alternatives`

首屏下方摘要卡：

- `Best for`
- `Free plan`
- `Watermark`
- `Commercial use`
- `Input types`
- `Output quality`

模块顺序：

1. Tool overview。
2. Quick verdict。
3. Key features。
4. Video creation capabilities。
5. Pricing and free plan。
6. Pros and cons。
7. Best alternatives。
8. Related comparisons。
9. FAQ。

主要交互：

- 点击官网。
- 点击替代品。
- 点击对比页。
- 点击分类标签。

页面文案示例：

```text
Runway is an AI video generation and editing platform for creators, marketing teams and production workflows.
```

站内链接要求：

- 链接到所属分类页。
- 链接到对应替代品页。
- 链接到至少 2 个对比页。
- 链接到至少 3 个替代工具详情页。

## 6. 分类页原型

路径：

```text
D:\MyProject\toolify\pages\categories\[slug].vue
```

SEO 目的：

- 承接 `AI video generators`、`AI subtitle tools` 等分类搜索。

首屏：

- H1：`Best AI Video Generators`
- 分类说明。
- 工具数量。
- 相关标签。

模块顺序：

1. Category overview。
2. Tool list。
3. Comparison table。
4. Recommended use cases。
5. Related collections。
6. FAQ。

工具列表展示：

- 默认按推荐顺序排列。
- 每个工具卡片显示核心比较字段。
- 第一版不做复杂排序，后续再加筛选。

主要交互：

- 点击工具详情。
- 点击官网。
- 点击相关榜单。

站内链接要求：

- 分类页链接到分类下所有工具详情页。
- 分类页链接到相关榜单页。
- 分类页链接到首页和提交页。

## 7. 替代品页原型

路径：

```text
D:\MyProject\toolify\pages\alternatives\[slug].vue
```

SEO 目的：

- 承接 `[Tool Name] alternatives` 高意图搜索。

首屏：

- H1：`Best Runway Alternatives for AI Video Creation`
- 摘要说明为什么用户可能需要替代品。
- 主按钮：`Compare Alternatives`

模块顺序：

1. Why look for alternatives。
2. Original tool summary。
3. Best alternatives list。
4. Alternatives comparison table。
5. Best choice by use case。
6. When to keep using the original tool。
7. FAQ。

替代工具卡片要显示：

- 工具名。
- 适合场景。
- 和原工具相比的主要区别。
- 价格标签。
- 官网按钮。
- 详情按钮。

主要交互：

- 点击替代工具详情。
- 点击官网。
- 点击相关对比。

站内链接要求：

- 链接到原工具详情页。
- 链接到每个替代工具详情页。
- 链接到相关对比页。

## 8. 对比页原型

路径：

```text
D:\MyProject\toolify\pages\compare\[pair].vue
```

SEO 目的：

- 承接 `[Tool A] vs [Tool B]` 搜索。

首屏：

- H1：`Runway vs Pika: Which AI Video Tool Should You Use?`
- 摘要结论：
  - `Choose Runway if you need a stronger production workflow.`
  - `Choose Pika if you want fast creative experiments and easier entry.`

首屏卡片：

- 左侧工具 A。
- 右侧工具 B。
- 中间或下方显示最终推荐。

模块顺序：

1. Quick verdict。
2. Side-by-side summary。
3. Feature comparison。
4. Pricing comparison。
5. Video quality and output limits。
6. Commercial use and watermark。
7. Which one should you choose。
8. Related alternatives。

主要交互：

- 点击工具详情。
- 点击官网。
- 点击替代品页。

站内链接要求：

- 链接到两个工具详情页。
- 链接到两个替代品页。
- 链接到相关榜单页。

## 9. 榜单页原型

路径：

```text
D:\MyProject\toolify\pages\best\[slug].vue
```

SEO 目的：

- 承接 `best free AI video generators`、`best AI video tools for YouTube` 等场景搜索。

首屏：

- H1：`Best Free AI Video Generators for Creators`
- 摘要说明选择标准。
- 主按钮：`Compare Tools`

模块顺序：

1. Collection overview。
2. Selection criteria。
3. Ranked tool list。
4. Comparison table。
5. Best tool by use case。
6. How to choose。
7. FAQ。

工具排名说明：

- 第一版可以使用人工排序。
- 页面需要说明排序依据，不要让榜单看起来像随机排列。

主要交互：

- 点击工具详情。
- 点击官网。
- 点击分类页。

站内链接要求：

- 链接到榜单内所有工具详情页。
- 链接到相关分类页。
- 链接到提交页。

## 10. 提交工具页原型

路径：

```text
D:\MyProject\toolify\pages\submit.vue
```

SEO 目的：

- 不是主要搜索页面，主要服务后续变现和工具开发者。

首屏：

- H1：`Submit Your AI Video Tool`
- 副标题：`Share your AI video product with creators, marketers and teams looking for better video workflows.`
- 主按钮：`Start Submission`

模块顺序：

1. Why submit your tool。
2. What information we need。
3. Review standards。
4. Submission form。
5. Future paid submission note。
6. FAQ。

表单字段：

- Tool name。
- Website URL。
- Contact email。
- Primary category。
- Short description。
- Pricing model。

第一版说明：

- 表单可以先作为静态表单样式。
- 如果没有后端，可以先展示联系邮箱。
- 页面不能承诺已上线的付费提交。

主要交互：

- 填写提交信息。
- 发送邮件。

站内链接要求：

- 从首页、页脚、关于页进入。
- 提交页链接回首页和分类页。

## 11. 关于页原型

路径：

```text
D:\MyProject\toolify\pages\about.vue
```

SEO 目的：

- 增加可信度。
- 说明内容标准。

首屏：

- H1：`About This AI Video Tools Directory`
- 摘要说明站点专注 AI 视频工具。

模块顺序：

1. Mission。
2. What we include。
3. How we review tools。
4. How we update content。
5. Disclaimer。
6. Contact and submit。

主要交互：

- 点击提交工具。
- 点击首页。
- 点击分类页。

## 12. 移动端原型要求

移动端宽度按 375px 到 430px 设计。

要求：

- 顶部导航可以收起。
- H1 不得溢出容器。
- 工具卡片单列展示。
- 表格允许横向滚动，但不能撑破页面。
- 按钮文字不能换成难以理解的缩写。
- 页面首屏必须能看到主要价值和至少一个主要按钮。

## 13. 第一版原型验收标准

原型说明完成后，应能直接指导开发：

- 8 个页面都有明确路径。
- 8 个页面都有 SEO 目的。
- 8 个页面都有首屏结构。
- 8 个页面都有模块顺序。
- 8 个页面都有主要用户动作。
- 8 个页面都有站内链接要求。
- 公共导航、页脚、工具卡片、对比表都有统一说明。

如果后续开始实现 Nuxt 页面，优先按本文件约定搭建页面结构，再逐步补真实工具数据。

