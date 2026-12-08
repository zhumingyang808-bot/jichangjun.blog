# 商业转化路径审计（Conversion Path Audit）｜jichangjun.blog

> 审计日期：2026-12-08

## 一、标准商业转化路径设计

```text
搜索入口文章（/guide/<slug>/）
   ↓ 上下文对比/推荐入口（不堆砌外链）
机场推荐专题（/recommend/）或 套餐价格分表（/prices/）或 优惠码页（/coupons/）
   ↓ 品牌名内链
品牌独立档案与评测（/brands/<slug>/）
   ↓ 核对缺失项、优惠码状态与推广披露
官网推广注册入口（rel="nofollow sponsored noopener" target="_blank"）
```

## 二、全站转化合规与数据一致性检查

1. **统一数据源**：首页（`StickyNotes`、`PriceTable`、`Ticker`）、`/recommend/`、`/brands/`、`/brands/[slug]/`、`/prices/`、`/coupons/`、`/search/` 全部直接引用 `src/data/brands.ts`，0 处硬编码价格/优惠码分叉。
2. **推广链接保护**：30 条原始推广链接 100% 原样保留，全部携带 `target="_blank" rel="nofollow sponsored noopener"`。
3. **禁止无差别堆叠推广链接**：新增 8 篇知识与对比文章正文内均不直接堆砌推广外链，而是按上下文自然引导至 `/recommend/`、`/prices/`、`/coupons/` 与对应 `/brands/<slug>/` 档案页，确保用户先看清待核实项再点击注册入口。
4. **推广披露完整性**：首页页脚、`/recommend/`、`/disclosure/`、`/about/` 与全部 30 家品牌档案页均清晰披露推广佣金关系与「商业展示顺序 ≠ 实测排名」。
5. **移动端 CTA 验收**：保留现有移动端布局与按钮规范（`min-height: 46px` / `.btn--sm` `38px`），经 390×844 视口实测无截断、无横向溢出。
