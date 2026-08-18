# chinese-food 全站 SEO 审计报告

> 站点：chinesefoodtravelguide.com（`d:\workspaces\website\chinese-food`）
> 类型：旅游美食指南（内容资讯站 + 互动工具站，Astro SSG 单页）
> 审计方式：上线前本地源码 + `dist/` 构建产物审计（域名尚未解析上线，DNS 查询失败）
> 审计日期：2026-08-18

## 一、执行摘要

- **SEO 健康评分：71 / 100**
- **业务类型**：旅游美食指南站（travel intent），非本地餐饮/外卖/食谱站
- **架构现状**：纯单页（仅 `index.astro` 一个 URL），全部内容以锚点承载
- **核心结论**：技术基础扎实（robots、sitemap、schema、图片 alt 均到位），内容质量高且非薄内容，但存在三个关键短板——**单页架构限制了长尾词排名空间**、**canonical 与 sitemap 尾斜杠不一致**、**FAQPage schema 与可见内容不一致**。

### Top 5 关键问题

| # | 严重度 | 问题 |
|---|--------|------|
| 1 | High | 单页架构：全部内容仅 1 个 URL，无法用独立落地页吃城市/菜品/菜系长尾词 |
| 2 | High | FAQPage 结构化数据 20 问，页面可见 FAQ 仅 15 问（schema 与内容不一致） |
| 3 | Medium | canonical（带 `/`）与 sitemap（不带 `/`）根路径尾斜杠不一致 |
| 4 | Medium | E-E-A-T 偏弱：匿名 Organization 作者、无署名编辑、无外部权威引用 |
| 5 | Medium | 缺少 `llms.txt`，AI 爬虫友好度待补 |

### Top 5 快速见效项

1. 删除 `public/images` 下所有 `.webp.tmp` 与 `hero-test.webp` 残留文件
2. 统一 canonical 与 sitemap 根路径斜杠
3. 让 FAQPage schema 与页面可见 FAQ 一一对应
4. 统一 canonical 为无斜杠（⚠️ 勿添加 `_redirects` 尾斜杠规则，会与 Astro 内置重定向冲突导致循环）
5. 新增 `public/llms.txt` + 补充 og:site_name/og:locale

## 二、技术 SEO（评分 70 / 100）

**已做对**
- `robots.txt` 正确：`Allow: /` + 引用 `sitemap-index.xml`
- sitemap 正常生成（`sitemap-index.xml` → `sitemap-0.xml`）
- `<html lang="en">`、viewport、theme-color、favicon 齐全
- canonical、og:*、twitter:* 均输出，og:image 为绝对 URL

**问题**

| 严重度 | 问题 | 证据 | 建议 |
|--------|------|------|------|
| Medium | canonical 与 sitemap 尾斜杠不一致 ✅ 已修复 | `BaseLayout.astro` 硬编码 `https://chinesefoodtravelguide.com/`（带斜杠）；`astro.config.mjs` 设 `trailingSlash:'never'`，`sitemap-0.xml` 输出 `https://chinesefoodtravelguide.com`（不带斜杠） | 统一两者（改为无斜杠）；勿在 `_redirects` 添加斜杠规则 |
| Medium | 尾斜杠已统一（✅ 已修复） | canonical 带 `/` vs sitemap 不带 `/`；注意 `trailingSlash:'never'` 已由 Astro 自动处理，禁止添加 `_redirects` 尾斜杠规则 | 改 canonical 为无斜杠 |
| Low | 残留临时文件进 dist | `public/images` 有 `hero.webp.tmp`、`hero-test.webp`、dishes 下 6 个 `.webp.tmp`，均被打包进 `dist/` | 清理残留文件 |

## 三、内容质量（评分 76 / 100）

**已做对**
- 内容非薄：12 道菜、6 城、8 菜系、11 句点餐短语，均含价格/吃法/避坑/地点
- 用户意图覆盖强：双入口（Planning a trip / In China now）、决策树、行程模板、季节推荐
- 竞品对比模块强化差异化
- FAQ 答案具体可执行

**问题**

| 严重度 | 问题 | 建议 |
|--------|------|------|
| High | 单页架构承载全部内容，长尾词无独立 URL | 按 `site.ts` 数据拆分城市页/菜品页/菜系页（程序化生成） |
| Medium | E-E-A-T 偏弱：匿名作者、无署名编辑、无外部引用 | 增加具名作者 + Person schema + 数据来源 |

## 四、On-Page SEO（评分 72 / 100）

**已做对**
- Title：`Chinese Food Travel Guide: What to Eat & Where (2026)`（53 字符，含核心词+年份）
- Meta description：~160 字符，行动导向
- 单 H1，H2/H3 层级清晰
- 所有 img 均含 alt

**问题**

| 严重度 | 问题 | 建议 |
|--------|------|------|
| Medium | 内链全部为 `#` 锚点，无 URL 级内链网络 | 拆分多页后重建内链矩阵 |
| Low | 缺 og:site_name、og:locale | 在 BaseLayout 补齐 |

## 五、Schema / 结构化数据（评分 66 / 100）

**已做对**
- JSON-LD `@graph` 结构丰富：Article / FAQPage / ItemList / City / HowTo / WebSite / Organization
- datePublished / dateModified 已声明

**问题**

| 严重度 | 问题 | 证据 | 建议 |
|--------|------|------|------|
| High | FAQPage schema 20 问 vs 页面可见 15 问 | `index.astro` schema 的 `faqs` 数组 20 条；`Faq.astro` 组件仅渲染 15 条。5 问（xiaolongbao / Sichuan vs Hunan / healthy / halal / Beijing）只在 schema 中 | 让两者严格对齐 |
| Low | SpeakableSpecification 用于非新闻页 | 指向 `#phrases` | 移除 |
| Low | Organization.logo 指向 194 字节 favicon.svg | — | 换规范 logo（≥112px） |
| Low | ItemList 的 ListItem 缺 url | 仅含 name | 补 url |

## 六、性能 / CWV（评分 74 / 100）

**已做对**
- 图片全 WebP/SVG，宽高属性齐全，无 CLS 风险
- 非首屏图 `loading=lazy`
- 字体自托管（@fontsource）
- Hero 图 `fetchpriority=high`
- 无第三方追踪脚本

**问题**

| 严重度 | 问题 | 建议 |
|--------|------|------|
| Low | hero.webp 288KB（LCP 元素） | 压至 ~200KB（hero-test.webp 已 212KB 可直接采用） |
| Low | source-sans-3 打包 7 个子集 woff2 | 可选：仅保留 latin/latin-ext |

> 注：无线上 CWV 现场数据（站点未上线）。上线后建议用 PageSpeed Insights / CrUX 复测。

## 七、图片（评分 78 / 100）

**已做对**
- 全部图片有 alt，语义准确（含中英文）
- WebP + width/height，无布局偏移
- 城市图 36-66KB、菜品图多数 <180KB

**问题**

| 严重度 | 问题 | 建议 |
|--------|------|------|
| Low | hotpot.svg 与其他菜品图格式不一致 | 统一 WebP 或保留（体积最小） |
| Low | 残留 .tmp 文件 | 清理 |

## 八、AI 搜索可读性 / GEO（评分 60 / 100）

**已做对**
- 标题层级清晰、FAQ 结构化，利于 AI 引用
- 价格/地点/吃法以明确字段呈现，可段落级引用

**问题**

| 严重度 | 问题 | 建议 |
|--------|------|------|
| Medium | 缺 `llms.txt` / `llms-full.txt` | 新增 |
| Medium | 权威信号不足（无署名作者、无可见更新日期） | 补署名 + 可见"最后更新日期" |

## 九、评分权重明细

| 类别 | 权重 | 得分 | 加权 |
|------|------|------|------|
| Technical SEO | 22% | 70 | 15.40 |
| Content Quality | 23% | 76 | 17.48 |
| On-Page SEO | 20% | 72 | 14.40 |
| Schema | 10% | 66 | 6.60 |
| Performance | 10% | 74 | 7.40 |
| AI Search Readiness | 10% | 60 | 6.00 |
| Images | 5% | 78 | 3.90 |
| **合计** | **100%** | — | **71.18 ≈ 71** |
