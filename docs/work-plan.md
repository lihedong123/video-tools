# AI 视频工具导航站工作计划

## 总体执行思路

下一步不要先做复杂后台，也不要直接追求收录几千个工具。应该先用一个小而完整的版本验证搜索流量。

推荐执行顺序是：

1. 先定技术栈和页面结构。
2. 再准备第一批工具数据。
3. 然后做静态页面模板。
4. 上线并提交 Google Search Console。
5. 观察数据，再决定是否扩大内容规模和接入变现。

## 第 0 阶段：项目决策

目标：把方向定清楚，避免边做边改。

需要完成：

- 确认第一阶段只做 AI 视频工具方向。
- 确认技术栈使用 Nuxt 还是 Next.js。
- 确认站点语言：建议第一版使用英文为主，因为目标是 Google 搜索流量。
- 确认数据维护方式：建议第一版使用本地 JSON 或 Markdown。
- 确认部署平台：建议从 Cloudflare Pages、Vercel、Netlify 中选一个。

建议选择：

- 如果想用 Vue：Nuxt。
- 如果想用 React：Next.js。
- 如果目标主要是 Google 搜索，页面内容第一版建议用英文。

本阶段完成标准：

- 技术栈确定。
- 站点名称暂定。
- 页面类型确定。
- 数据字段确定。

## 第 1 阶段：搭建最小可用版本

目标：做出一个可以上线、可以被搜索引擎抓取的静态站。

建议页面：

- 首页。
- 工具详情页。
- 分类页。
- 替代品页。
- 对比页。
- 榜单页。
- 提交工具页。
- 关于页。

建议先做的路由：

```text
/
/tools/[slug]
/categories/[slug]
/alternatives/[slug]
/compare/[toolA]-vs-[toolB]
/best/[slug]
/submit
/about
```

需要完成：

- 初始化项目。
- 建立工具数据文件。
- 建立分类数据文件。
- 建立页面模板。
- 生成 sitemap。
- 生成 robots.txt。
- 加入基础 SEO 信息。

本阶段建议数据量：

- 10 个工具。
- 3 个分类。
- 5 个替代品页。
- 5 个对比页。
- 5 个榜单页。

本阶段完成标准：

- 本地可以正常启动。
- 所有页面能打开。
- 页面标题、描述、H1 正常。
- sitemap 能访问。
- 页面之间有站内链接。

## 第 2 阶段：扩充第一批内容

目标：把内容规模扩到足够验证搜索流量。

建议数据量：

- 50 个工具。
- 8 到 12 个分类。
- 50 个替代品页。
- 50 个对比页。
- 30 到 50 个榜单页。

工具收录优先级：

1. 已经有搜索热度的工具，例如 Runway、Pika、Sora、Kling、Hailuo、Veo、Haiper。
2. 有明确垂直场景的工具，例如 AI avatar、AI subtitle、AI product video、AI shorts。
3. 有免费方案或明显价格差异的工具。
4. 有官网、定价、功能说明比较完整的工具。

每个工具至少整理：

- 名称。
- slug。
- 官网。
- 简介。
- 分类。
- 标签。
- 价格模式。
- 是否免费。
- 是否有水印。
- 是否支持商用。
- 输入方式。
- 输出方式。
- 优点。
- 缺点。
- 替代品。

本阶段完成标准：

- 生成 200 到 300 个静态页面。
- sitemap 包含所有可索引页面。
- 站内链接能从首页和分类页逐层访问到主要页面。
- 每个页面的标题和描述不重复。

## 第 3 阶段：上线和搜索收录

目标：让 Google 开始抓取页面。

需要完成：

- 部署到正式域名。
- 配置 HTTPS。
- 配置 Google Search Console。
- 提交 sitemap。
- 配置 Google Analytics。
- 检查 robots.txt。
- 检查页面是否能被抓取。
- 提交首页和重点页面到 Google Search Console。

上线后第一周重点检查：

- 页面是否被发现。
- sitemap 是否读取成功。
- 是否有 404。
- 是否有重复标题。
- 是否有页面无法索引。
- 移动端页面是否可用。

本阶段完成标准：

- Google Search Console 能看到 sitemap。
- 至少一批页面进入“已发现”或“已抓取”状态。
- 站点没有明显阻止索引的问题。

## 第 4 阶段：观察搜索数据

目标：用真实数据决定下一步扩哪个方向。

观察周期：

- 1 到 3 个月。

每周检查：

- 展示量增长。
- 点击量增长。
- 收录页面数。
- 出现展示的关键词。
- 开始有点击的页面。
- 曝光高但点击率低的页面。
- 排名接近首页但还没上首页的关键词。

根据数据调整：

- 如果 `alternatives` 页面有展示，就继续扩替代品页。
- 如果 `compare` 页面有展示，就继续扩对比页。
- 如果 `free` 类页面有展示，就继续做免费工具榜单。
- 如果某个分类有展示，就继续补这个分类下的工具。

本阶段完成标准：

- 找到 1 到 3 类已经开始有展示的页面类型。
- 确认下一轮内容扩张方向。

## 第 5 阶段：加入提交和变现入口

目标：开始测试商业化，但不影响搜索流量验证。

第一版提交页可以很简单：

- 工具名称。
- 官网链接。
- 联系邮箱。
- 工具分类。
- 简短介绍。
- 提交说明。

第一版不一定马上接支付。

当满足以下条件时，再考虑付费提交：

- Google Search Console 有稳定展示。
- 每周有自然搜索点击。
- `/submit` 页面有人访问。
- 有工具开发者主动联系。
- 站点已经收录一批高质量工具。

后续变现顺序建议：

1. 免费提交，人工审核。
2. 付费加急审核。
3. 付费提交。
4. 分类页赞助位。
5. 榜单页推荐位。
6. 广告联盟。

本阶段完成标准：

- `/submit` 页面上线。
- 能收到提交信息。
- 能统计提交页访问量。

## 第 6 阶段：内容规模化

目标：把已经验证有效的页面类型继续扩大。

可以继续扩：

- 更多 AI 视频工具。
- 更多替代品页。
- 更多对比页。
- 更多场景榜单页。
- 相关方向，例如 AI 图像工具、AI 音频工具、AI avatar 工具。

扩张原则：

- 不要一次性扩大到所有 AI 工具。
- 优先扩已经在 Google Search Console 里有展示的关键词方向。
- 每次扩一个主题，然后观察数据。

## 下一步具体要做什么

建议你下一步按这个顺序执行：

1. 确认技术栈：Nuxt 还是 Next.js。
2. 确认站点名称和域名方向。
3. 创建项目基础结构。
4. 建立第一版工具数据字段。
5. 手动整理 10 个 AI 视频工具。
6. 做首页、工具详情页、分类页、替代品页、对比页、榜单页。
7. 本地跑通静态生成。
8. 部署测试站。
9. 接 Google Search Console。
10. 再扩到 50 个工具和 200 到 300 个页面。

## 推荐第一批 10 个工具

第一批工具建议选择已经有用户认知、容易产生搜索的工具：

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

这些工具适合先做详情页、替代品页和对比页，因为用户更可能搜索它们的价格、功能、替代品和对比信息。

## 第一批页面建议

工具详情页：

- `/tools/runway`
- `/tools/pika`
- `/tools/sora`
- `/tools/kling-ai`
- `/tools/hailuo-ai`
- `/tools/veo`
- `/tools/haiper`
- `/tools/luma-dream-machine`
- `/tools/synthesia`
- `/tools/heygen`

替代品页：

- `/alternatives/runway`
- `/alternatives/pika`
- `/alternatives/sora`
- `/alternatives/synthesia`
- `/alternatives/heygen`

对比页：

- `/compare/runway-vs-pika`
- `/compare/sora-vs-kling-ai`
- `/compare/pika-vs-haiper`
- `/compare/synthesia-vs-heygen`
- `/compare/runway-vs-luma-dream-machine`

榜单页：

- `/best/free-ai-video-generators`
- `/best/ai-video-tools-for-youtube`
- `/best/ai-video-tools-for-product-demo`
- `/best/ai-avatar-video-tools`
- `/best/ai-video-tools-for-social-media`

## 当前最重要的判断

这个项目的第一步不是“做一个很完整的网站”，而是“用最小成本验证 AI 视频工具这个垂直方向有没有搜索入口”。

所以，下一步应该优先做：

- 静态页面生成。
- 结构化工具数据。
- SEO 基础设施。
- 第一批可被收录的页面。

后台、支付、自动采集、复杂筛选，都可以往后放。

