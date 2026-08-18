# chinese-food 优先级行动计划

> 站点：chinesefoodtravelguide.com ｜ 当前健康评分 71/100
> 按 Critical > High > Medium > Low 排序，含具体文件与改动指引。

---

## Critical（阻断索引/导致惩罚，立即修复）

*无 Critical 级问题。当前站点未上线，无索引阻断项。*

---

## High（显著影响排名，1 周内修复）

### H1. 让 FAQPage schema 与页面可见 FAQ 严格对齐 ✅ 已修复

- **文件**：`src/data/site.ts`（新增统一 `faqs` 导出）、`src/components/Faq.astro`、`src/pages/index.astro`
- **结果**：抽出单一数据源（15 问），页面 FAQ 与 FAQPage schema 现引用同一数组，彻底消除漂移。

### H2. 决策单页 vs 多页架构 ✅ 已决策：保持单页

- **文件**：`src/pages/index.astro`（唯一页面）、`src/data/site.ts`（已含 dishes/cities/cuisines 结构化数据）
- **问题**：所有内容锚点承载，sitemap 仅 1 个 URL，无法为 `what to eat in beijing`、`sichuan cuisine guide`、`xiaolongbao guide` 等长尾词建独立落地页。
- **方案**：用 Astro 动态路由按 `site.ts` 程序化生成：
  - `/food-cities/[id]/`（6 个城市页）
  - `/dishes/[id]/`（12 个菜品页）
  - `/regional-cuisines/[name]/`（8 个菜系页）
  - 首页保留聚合入口，重建 URL 级内链矩阵，每页加 BreadcrumbList schema
- **若坚持单页**：明确接受长尾排名上限，并在后续评测中重新评估。

---

## Medium（优化机会，1 个月内）

### M1. 统一 canonical 与 sitemap 根路径尾斜杠 ✅ 已修复

- **文件**：`src/layouts/BaseLayout.astro`（canonical 已改为无斜杠）、`astro.config.mjs`（保持 `trailingSlash:'never'`）
- **结果**：canonical 与 sitemap 现均为 `https://chinesefoodtravelguide.com`（无尾斜杠），保持一致。

### M2. 尾斜杠处理 ⚠️ 纠正：不新建 `_redirects`

- **原建议已作废**：本项目 `trailingSlash:'never'` 由 Astro 内置机制自动处理尾斜杠重定向，**禁止**在 `public/_redirects` 添加额外尾斜杠 301 规则，否则会与框架内置重定向冲突、导致重定向循环。
- **结论**：无需新建 `_redirects`，仅需统一 canonical（已在 M1 完成）。

### M3. 强化 E-E-A-T

- **文件**：`src/components/WhyTrust.astro`、`src/pages/index.astro`（schema）
- **方案**：
  - 增加具名作者（Person schema + 页面作者卡片 + 资质一句话）
  - WhyTrust 加可见的"最后更新日期"文本（当前仅 schema 内 dateModified）
  - 补充价格/数据来源说明，提升可信度

### M4. 新增 `public/llms.txt` ✅ 已修复

- **文件**：新建 `public/llms.txt`
- **内容**：站点一句话定位 + 内容分区说明（cuisines/dishes/cities/planner/phrases）+ 关键事实块，提升 AI Overviews/ChatGPT 引用友好度。

---

## Low（锦上添花，进入 backlog）

### L1. 清理残留图片临时文件 ✅ 已修复

- 删除 `public/images` 下 `hero.webp.tmp`、`hero-test.webp`、`dishes/*.webp.tmp`（共 8 个）

### L2. 补全 Open Graph 字段 ✅ 已修复

- `src/layouts/BaseLayout.astro` 补 `og:site_name`、`og:locale=en_US`

### L3. 规范 Organization.logo

- `src/pages/index.astro`：`logo` 从 favicon.svg 换成 ≥112px 的 PNG/WebP

### L4. 移除 SpeakableSpecification ✅ 已修复

- `src/pages/index.astro`：删除非新闻页不适用该类型的 `SpeakableSpecification` 节点

### L5. 优化 Hero 图体积

- `hero.webp` 288KB → 直接用 `hero-test.webp`（212KB）或重压至 ~200KB

### L6. ItemList 补 url

- `src/pages/index.astro`：若拆分菜品详情页，为每个 ListItem 补 `url` 字段

---

## 上线后监控清单

- [ ] 提交 Search Console，验证 sitemap 抓取与索引
- [ ] PageSpeed Insights / CrUX 复测 LCP/INP/CLS
- [ ] 检查 canonical 与 sitemap 在线上的一致性
- [ ] 用 Rich Results Test 验证 FAQPage 富结果
- [ ] 定期刷新价格/季节内容，保持 dateModified 更新
