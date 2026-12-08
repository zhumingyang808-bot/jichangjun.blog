# 机场君（jichangjun.blog）第三轮搜索增长与商业转化最终报告

> 交付日期：2026-12-08｜本地预览：`http://localhost:4322/`｜发布状态：开发阶段保持 `noindex, follow`（未部署、未 Git Push、未改 DNS）

## 一、本轮升级总览

在严格遵守 12 条冻结红线（不改首页设计、不改色系/Logo/字体/顶栏导航/现有模板、不改 30 家品牌固定顺位与原始推广链接）的前提下，本轮完成了从“48 篇合格内容站”向“**56 篇深度内容 + 5 大核心专题枢纽 + 闭环商业转化路径**”的搜索增长平台升级：

- **全站静态规模**：由 57 页扩充至 **66 个静态页面**（Sitemap 收录 **64 个正式 URL**，`/404.html` 与 `/search/` 永久排除并 `noindex`）。
- **正式文章总数**：由 48 篇扩充至 **56 篇**（30 篇品牌独立评测 + 26 篇知识库与横向对比长文），**56/56 篇全部 PASS**，有效中文字符数区间 **2,945 – 4,900 字**，**0 篇内重复、0 跨篇复制段落**。
- **核心枢纽补齐**：新增 **`/recommend/`** 机场推荐专题页，并与 `/brands/`、`/prices/`、`/coupons/`、`/guide/` 形成双向内链闭环。

## 二、关键词研究与覆盖结果

- **本轮真实 SERP 研究**（`2026-12-08`，Google 中文 SERP，详见 `docs/growth/serp-competitor-research.md` 与 `docs/growth/keyword-expansion-v3.csv`，共 58 组映射；搜索量/KD 均标 `unknown` 不编造）：
  - **新发现并落地承接的关键词**：`低价机场推荐`、`机场100GB套餐`、`机场200GB套餐`、`机场一次性套餐`、`机场买多少流量合适`、`快狸和光速云对比`、`极连云和光年梯对比`、`机场流量倍率是什么`、`机场套餐到期怎么办`、`TUN模式`、`DNS分流`、`Mihomo配置`。
  - **已强化承接的核心大词**：`机场推荐` / `机场排行榜` / `机场排名`（新增独立支柱页 `/recommend/` 协同首页）、`机场评测` / `机场对比`（强化 `/brands/`）、`机场价格` / `便宜机场` / `性价比机场`（强化 `/prices/`）。
  - **仍刻意保留的合理缺口（不硬凑薄页或无证据页面）**：① 无独立实测支撑的“速度/延迟/解锁排行榜”（待实测后立项）；② 专门的“年付机场横向对比”（当前原始资料仅快狸 1 条口径待核实年付，暂由 `/guide/monthly-annual-onetime-plans/` 与 `/prices/#annual` 承接）；③ 其他双品牌组合对比（待有真实测速或更多品牌条款后再扩）。

## 三、新增 8 篇正式文章与实际字数验收（100% PASS）

> 口径：基于 `dist/` 实际渲染 HTML 统计正文容器 + 独立 FAQ 答案纯汉字数（扣除 H1–H6 标题、代码块、导航、页脚与 URL）。全部 56 篇逐篇明细见 `docs/growth/updated-content-audit.csv`。

| 编号 | 文章标题 | URL | 实测有效中文字符数 | 正文内链 | 验收状态 |
|---:|---|---|---:|---:|---|
| 19 | 20元以下低价机场套餐对比：14家入门报价与每GB成本拆解 | `/guide/budget-20-cny-jichang-comparison/` | 4,370 | 22 | PASS |
| 20 | 100GB机场套餐价格比较：7家同流量月付报价与核查清单 | `/guide/100gb-jichang-plan-comparison/` | 3,557 | 16 | PASS |
| 21 | 150GB到200GB大流量机场套餐对比：微风、逐光云等9家报价拆解 | `/guide/150gb-200gb-jichang-plan-comparison/` | 3,717 | 18 | PASS |
| 22 | 4家一次性流量机场套餐横向比较：快狸、灵猫、光速云与U1S1报价拆解 | `/guide/onetime-jichang-4-brands-comparison/` | 3,662 | 12 | PASS |
| 23 | 快狸 vs 光速云套餐对比：月付入门与一次性不限时方案怎么选？ | `/guide/kuaili-vs-guangsuyun-comparison/` | 4,191 | 11 | PASS |
| 24 | 极连云 vs 光年梯对比：同为18元月付套餐，100GB与110GB怎么核实？ | `/guide/jilianyun-vs-guangnianti-comparison/` | 3,446 | 15 | PASS |
| 25 | 机场流量倍率是什么？套餐到期与流量用完后怎么处理？ | `/guide/traffic-multiplier-and-expiry-guide/` | 4,024 | 13 | PASS |
| 26 | TUN模式与DNS分流是什么？Clash/Mihomo代理规则进阶配置指南 | `/guide/tun-mode-and-dns-routing-guide/` | 3,613 | 11 | PASS |

## 四、旧文章更新与核心专题优化结果

- **3 篇旧文章增量扩充**（补齐指向 `/recommend/` 与新对比/进阶指南的上下文内链，不改原意、不重复建页）：
  1. `/guide/how-to-choose-jichang/`
  2. `/guide/how-to-calculate-per-gb-cost/`
  3. `/guide/clash-verge-rev-windows-guide/`
- **3 个核心专题页优化**：
  1. **`/recommend/`（新建）**：统一调用 `src/data/brands.ts`，展示前 6 名商业顺位表、4 组预算/流量分档入口、2 组双品牌对比入口、资料核查说明、完整推广披露与 4 项 FAQ（含 `ItemList` + `FAQPage` JSON-LD）。
  2. **`/brands/`**：导语补齐通向 `/recommend/`、`/prices/`、`/coupons/`、选购指标与品牌对比的上下文入口。
  3. **`/prices/`**：导语补齐通向 `/recommend/` 及 20 元以下、100GB、4 家一次性对比长文的上下文入口。
- **首页与页脚衔接**：`Columns.astro`「机场推荐总榜」指向 `/recommend/`、知识库计数更新为 `26 篇`；`FOOTER_LINKS` 首位新增 `/recommend/`；顶栏 4 项一级导航严格保持冻结不变。

## 五、商业转化路径与工程验收结果

- **商业转化路径**：全站严格落实「搜索文章 → `/recommend/` 或 `/prices/` → `/brands/<slug>/` 档案核查 → 官网推广链接（`rel="nofollow sponsored noopener"`）」，新增 8 篇文章正文 0 处堆砌推广外链，全部数据统一读取 `src/data/brands.ts`。
- **全量构建与自动化审计**：
  - `npm.cmd run build`：退出码 `0`（**66 页**，3.39s）。
  - `node scripts/check-seo.mjs`：退出码 `0`（66 页 **0 错误、0 警告**，全站保持 `noindex, follow`）。
  - `node scripts/audit-content.mjs`：退出码 `0`（**56/56 篇 PASS**，2,945–4,900 有效汉字）。
  - `node scripts/round2-audit.mjs`：退出码 `0`（30 家品牌 0 异常、33 条套餐公式 0 误差、0 孤立页、0 跨篇复制段落、**66/66 实时 HTTP 路由全通过**）。
- **桌面端与移动端浏览器 QA**（`http://localhost:4322/`）：
  - `/recommend/`（1440×900 与 390×844）：0 控制台错误、0 横向溢出，前六名表、4 张分档 CTA 卡片与 FAQ 均正常显示。
  - `/guide/budget-20-cny-jichang-comparison/`（390×844）：0 控制台错误、0 横向溢出，14 家对比主表在滚动容器内清晰可读。
  - `/search/`：实测搜索 `100GB`（命中 11 条，含新 100GB 对比文）与 `TUN`（命中 3 条，含新 TUN/DNS 指南），0 控制台错误。

## 六、本轮 8 份交付文件清单

1. `docs/growth/keyword-expansion-v3.csv`（58 组关键词与竞争缺口映射）
2. `docs/growth/serp-competitor-research.md`
3. `docs/growth/content-gap-v3.md`
4. `docs/growth/content-expansion-plan.md`
5. `docs/growth/conversion-path-audit.md`
6. `docs/growth/internal-link-expansion.md`
7. `docs/growth/updated-content-audit.csv`（全部 56 篇正式文章审计记录）
8. `docs/growth/third-round-final-report.md`（本报告）

- **本地预览地址**：http://localhost:4322/ （推荐专题：http://localhost:4322/recommend/ ）
- **发布保护**：全站保持 `noindex, follow`，未部署、未推送 GitHub、未修改 DNS，等待负责人最终验收。
