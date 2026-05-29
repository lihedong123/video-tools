# AI 视频工具导航站第一版上线测试标准

## 1. 测试目标

第一版上线测试目标是验证 SEO 基础设施和静态页面可用性，不验证正式收费闭环。

第一版通过上线测试，代表：

- Nuxt 静态生成可以成功。
- 核心页面可以访问。
- 页面能被搜索引擎抓取。
- sitemap 和 robots.txt 正常。
- 页面标题、描述、H1 符合基础 SEO 要求。
- 移动端可读。
- Google Search Console 可以提交 sitemap。

## 2. 测试范围

必须测试的页面类型：

- 首页：`/`
- 工具详情页：`/tools/runway`
- 分类页：`/categories/ai-video-generators`
- 替代品页：`/alternatives/runway`
- 对比页：`/compare/runway-vs-pika`
- 榜单页：`/best/free-ai-video-generators`
- 提交工具页：`/submit`
- 关于页：`/about`

必须测试的文件：

```text
D:\MyProject\toolify\nuxt.config.ts
D:\MyProject\toolify\data\tools.json
D:\MyProject\toolify\data\categories.json
D:\MyProject\toolify\data\collections.json
D:\MyProject\toolify\data\comparisons.json
D:\MyProject\toolify\public\robots.txt
```

如果实际实现时文件位置变化，需要在测试记录里写清楚新的绝对路径。

## 3. 本地启动测试

测试目的：

- 确认开发环境能正常打开第一版页面。

建议命令：

```powershell
cd D:\MyProject\toolify
npm install
npm run dev
```

验收标准：

- 本地服务启动成功。
- 首页能打开。
- 控制台没有阻止页面渲染的错误。
- 核心 8 类页面至少各打开一个样例。

失败处理：

- 如果依赖安装失败，记录错误信息。
- 如果页面 404，检查 Nuxt 路由文件。
- 如果数据读取失败，检查数据文件路径和字段名。

## 4. 静态生成测试

测试目的：

- 确认 Nuxt 能生成静态页面。

建议命令：

```powershell
cd D:\MyProject\toolify
npm run generate
```

验收标准：

- 命令执行成功。
- 输出目录生成成功。
- 核心页面都被生成。
- 没有因为某个工具数据字段导致构建失败。

必须确认的页面：

```text
/
/tools/runway
/categories/ai-video-generators
/alternatives/runway
/compare/runway-vs-pika
/best/free-ai-video-generators
/submit
/about
```

说明：

- 第一版不增加复杂数据兜底。
- 如果某个字段缺失导致构建失败，优先修数据，而不是在页面里无限加兜底。

## 5. 页面访问测试

测试目的：

- 确认核心路由在本地预览和部署环境都可访问。

建议命令：

```powershell
cd D:\MyProject\toolify
npm run preview
```

验收标准：

- 首页返回正常页面。
- 工具详情页返回正常页面。
- 分类页返回正常页面。
- 替代品页返回正常页面。
- 对比页返回正常页面。
- 榜单页返回正常页面。
- 提交工具页返回正常页面。
- 关于页返回正常页面。

失败判断：

- 页面空白视为失败。
- 页面 404 视为失败。
- 页面只显示错误堆栈视为失败。
- 页面缺少核心内容视为失败。

## 6. SEO 标签测试

测试目的：

- 确认每个页面都有基础 SEO 信息。

每个核心页面必须检查：

- `title`
- `meta description`
- `h1`
- canonical URL，如果实现了 canonical。

验收标准：

- 每个核心页面都有唯一 `title`。
- 每个核心页面都有唯一 `meta description`。
- 每个核心页面只有一个主要 `h1`。
- `title` 与页面主题一致。
- `meta description` 不是空字符串。
- 工具详情页标题包含工具名。
- 替代品页标题包含 `alternatives`。
- 对比页标题包含 `vs`。
- 榜单页标题包含 `best` 或具体场景词。

不通过示例：

- 多个页面共用 `AI Video Tools` 作为完整标题。
- 页面没有 `meta description`。
- 页面 H1 和页面内容不匹配。

## 7. sitemap 测试

测试目的：

- 确认搜索引擎能发现核心页面。

测试地址：

```text
/sitemap.xml
```

验收标准：

- sitemap 可以访问。
- sitemap 返回 XML。
- sitemap 包含首页。
- sitemap 包含工具详情页。
- sitemap 包含分类页。
- sitemap 包含替代品页。
- sitemap 包含对比页。
- sitemap 包含榜单页。
- sitemap 不包含明显错误 URL。

必须出现的样例 URL：

```text
/tools/runway
/categories/ai-video-generators
/alternatives/runway
/compare/runway-vs-pika
/best/free-ai-video-generators
/submit
/about
```

## 8. robots.txt 测试

测试目的：

- 确认 robots.txt 不阻止核心页面被抓取。

测试地址：

```text
/robots.txt
```

验收标准：

- robots.txt 可以访问。
- 不阻止 `/tools/`。
- 不阻止 `/categories/`。
- 不阻止 `/alternatives/`。
- 不阻止 `/compare/`。
- 不阻止 `/best/`。
- 包含 sitemap 地址。

允许示例：

```text
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml
```

## 9. 站内链接测试

测试目的：

- 确认搜索引擎和用户能通过页面链接发现核心内容。

验收标准：

- 首页能进入分类页。
- 首页能进入工具详情页。
- 首页能进入榜单页。
- 首页能进入提交工具页。
- 工具详情页能进入所属分类页。
- 工具详情页能进入替代品页。
- 工具详情页能进入相关对比页。
- 替代品页能进入替代工具详情页。
- 对比页能进入两个工具详情页。
- 榜单页能进入榜单内工具详情页。
- 页脚能进入关于页和提交工具页。

失败判断：

- 主要链接 404。
- 主要链接指向空页面。
- 页面之间没有互相链接，只能靠手动输入 URL 访问。

## 10. 移动端测试

测试目的：

- 确认手机端可读可用。

测试宽度：

- 375px。
- 390px。
- 430px。

验收标准：

- 页面不出现横向滚动，表格区域除外。
- H1 不溢出。
- 工具卡片内容不重叠。
- 按钮文字不挤出按钮。
- 导航可用。
- 提交页表单字段可读。
- 对比表可以横向滚动。

失败判断：

- 文本重叠。
- 主要按钮不可点击。
- 表格撑破整个页面。
- 首屏看不到页面主题。

## 11. 内容质量测试

测试目的：

- 确认页面不是空模板，也不是低质量重复内容。

验收标准：

- 工具详情页有具体工具介绍。
- 分类页有分类说明。
- 替代品页解释为什么找替代品。
- 对比页有明确选择建议。
- 榜单页有选择标准。
- 提交工具页说明提交需要哪些信息。
- 关于页说明收录标准和免责声明。

不通过示例：

- 多个页面只是替换工具名，正文几乎完全相同。
- 榜单页没有说明排序依据。
- 对比页没有对比表。
- 替代品页没有解释替代原因。

## 12. Google Search Console 测试

测试目的：

- 确认上线后能进入搜索验证流程。

上线后需要完成：

- 添加站点资源。
- 验证域名或 URL 前缀。
- 提交 sitemap。
- 使用 URL Inspection 检查首页。
- 使用 URL Inspection 检查一个工具详情页。
- 使用 URL Inspection 检查一个榜单页。

验收标准：

- Google Search Console 能识别站点。
- sitemap 提交成功。
- 首页没有明显阻止索引问题。
- 样例工具详情页没有明显阻止索引问题。
- 样例榜单页没有明显阻止索引问题。

说明：

- 第一版不要求上线当天就被 Google 收录。
- 第一版只要求没有明显阻止抓取和索引的问题。

## 13. 上线前最终检查清单

上线前必须逐项确认：

- [ ] `D:\MyProject\toolify` 可以正常安装依赖。
- [ ] `D:\MyProject\toolify` 可以正常本地启动。
- [ ] `D:\MyProject\toolify` 可以正常静态生成。
- [ ] 首页可访问。
- [ ] 工具详情页样例可访问。
- [ ] 分类页样例可访问。
- [ ] 替代品页样例可访问。
- [ ] 对比页样例可访问。
- [ ] 榜单页样例可访问。
- [ ] 提交工具页可访问。
- [ ] 关于页可访问。
- [ ] 每个核心页面有唯一 `title`。
- [ ] 每个核心页面有唯一 `meta description`。
- [ ] 每个核心页面有合理 `h1`。
- [ ] sitemap 可访问。
- [ ] robots.txt 可访问。
- [ ] robots.txt 不阻止核心页面。
- [ ] 页面之间有有效站内链接。
- [ ] 移动端 375px 可读。
- [ ] 提交工具页说明清楚。
- [ ] Google Search Console 可以提交 sitemap。

## 14. 第一版不作为失败的情况

以下情况不算第一版上线测试失败：

- 暂时没有后台。
- 暂时没有登录。
- 暂时没有在线支付。
- 暂时没有真实表单提交后端。
- 暂时没有 Google 收录。
- 暂时没有广告。
- 暂时没有付费提交。

原因是第一版目标是 SEO 验证，不是完整商业化闭环。

