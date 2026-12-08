# 关键词内耗审计（Cannibalization Audit）｜jichangjun.blog

> 审计日期：2026-12-07｜原则：同一搜索意图优先由一个主要 URL 承接。

## 1. 潜在内耗组与归属治理

| 内耗组 ID | 易冲突关键词 | 唯一主承接 URL | 关联辅助页 | 治理策略 |
|---|---|---|---|---|
| `G-recommend` | 机场推荐 / 机场排行榜 / 机场排名 | `/`（首页） | `/brands/`（30家品牌档案总览） | 首页承接“机场推荐/排行榜”总入口；`/brands/` 聚焦“30家品牌档案收录与独立评测目录”，不另开重复的 `/ranking/` 页 |
| `G-price` | 机场价格 / 机场套餐价格 / 便宜机场 / 性价比机场 | `/prices/` | 首页 `/#prices`（速查入口） | `/prices/` 承接完整分表对比与公式换算；首页表格定位为快速预览并链接到 `/prices/` |
| `G-pergb` | 机场每GB价格 / 每GB成本怎么算 | `/guide/how-to-calculate-per-gb-cost/` | `/prices/`（工具计算器） | 教程页承接“怎么算/避坑方法”信息意图；`/prices/` 承接“直接比价”商业调查意图，意图明确分离 |
| `G-onetime` | 不限时机场套餐 / 一次性流量套餐 | `/guide/what-is-lifetime-traffic-plan/` | `/prices/#onetime` | 知识页承接“是什么/有效期/限制”解释意图；`/prices/#onetime` 承接 4 家报价分表 |
| `G-coupon` | 机场优惠码 / 机场优惠码大全 / 优惠码怎么用 | `/coupons/`（汇总列表）与 `/guide/how-to-use-jichang-coupon/`（使用教程） | 各自品牌页 `/brands/<slug>/` | `/coupons/` 承接交易型查码需求；教程页承接操作型“怎么用/如何核实”需求；品牌页仅覆盖单品牌优惠码 |
| `G-choose` | 机场怎么选 / 机场购买指南 / 机场推荐应该看什么 | `/guide/how-to-choose-jichang/` | 首页 FAQ | 独立长文系统承接选购指标意图，首页 FAQ 仅做简答并指向教程 |
| `G-brands` | 30 家「品牌名 + 评测/价格/套餐/优惠码」 | 各自 `/brands/<slug>/` | `/prices/`、`/coupons/` | 严格一品牌一 URL，不拆分“品牌评测页”和“品牌优惠码页”两个薄页造成内耗 |
| `G-clients` | Clash Verge Rev / Shadowrocket / v2rayN 订阅导入 | 各自 `/guide/<client>-guide/` | `/guide/subscription-update-failed-fix/` | 按软件与系统拆独立操作页，排障意图统一归入两篇独立排障文章 |

## 2. 审计结论

- 当前全站 55 个可访问 HTML 页面（首页 + 4 专题/目录 + 2 信任页 + 30 品牌页 + 18 知识页，不含 404）中，**0 组未治理的重复意图页面**。
- 所有页面 Title、Meta Description、H1 经 `scripts/check-seo.mjs` 自动检测 100% 唯一。
