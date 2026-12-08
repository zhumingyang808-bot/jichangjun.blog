# 第三轮全站内链扩展记录（Internal Link Expansion）｜jichangjun.blog

> 更新日期：2026-12-08

## 一、新增核心枢纽与内链拓扑

1. **首页 `/` → `/recommend/`**：`Columns.astro` 第一项「机场推荐总榜」由原 `/brands/` 升级指向专属推荐专题 `/recommend/`；页脚 `FOOTER_LINKS` 首位新增「机场推荐专题」入口（顶栏 4 项一级导航保持冻结不变）。
2. **`/recommend/` 双向枢纽**：
   - 向上回链：面包屑 → `/`；
   - 横向互通：`/prices/`、`/brands/`、`/coupons/`、`/about/`、`/disclosure/`；
   - 向下分发：前 6 名品牌档案 `/brands/<slug>/` + 6 篇新对比文章（20元以下、100GB、150–200GB、4家一次性、快狸 vs 光速云、极连云 vs 光年梯）+ 选购 8 项指标长文。
3. **`/brands/` 与 `/prices/` 增强**：顶部导语补齐通向 `/recommend/` 与对应分档对比长文的上下文内链。
4. **3 篇旧支柱文章增量回链**：
   - `how-to-choose-jichang.md` → `/recommend/`、`budget-20-cny-jichang-comparison`、`100gb-jichang-plan-comparison`、`traffic-multiplier-and-expiry-guide`；
   - `how-to-calculate-per-gb-cost.md` → `budget-20-cny-jichang-comparison`、`jilianyun-vs-guangnianti-comparison`、`100gb-jichang-plan-comparison`、`150gb-200gb-jichang-plan-comparison`、`onetime-jichang-4-brands-comparison`、`kuaili-vs-guangsuyun-comparison`、`/prices/`；
   - `clash-verge-rev-windows-guide.md` → `tun-mode-and-dns-routing-guide`、`/recommend/`、`/brands/`。
5. **8 篇新文章内部互链**：每篇包含 6–15 条真实站内上下文内链，形成“搜索文章 → 推荐/比价专题 → 品牌档案”的完整闭环，无任何孤立页面或 404 内链。
