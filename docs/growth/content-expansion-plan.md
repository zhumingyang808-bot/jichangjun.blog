# 第三轮内容扩展计划（Content Expansion Plan）｜jichangjun.blog

> 制定与执行日期：2026-12-08｜本轮新增：1 个核心专题页（`/recommend/`）+ 8 篇 ≥2,500 字独立深度文章（#19–#26）+ 3 篇旧文章增量扩充 + 2 个既有专题强化

## 一、新增核心专题页（1 页）

- **`/recommend/`**（2026 机场推荐与选购专题）：统一从 `src/data/brands.ts` 读取前 6 名顺位与各档位品牌计数，提供按预算（≤20元）、按流量（100GB / 150–200GB）、按计费（4 家一次性）的分档入口、双品牌对比入口、资料核查说明、商业推广披露与独立 FAQ。

## 二、新增 8 篇独立文章清单（严格基于真实品牌数据库，0 重复意图）

| 编号 | Slug | 标题 | 目标主词 | 涉及真实品牌数 |
|---:|---|---|---|---:|
| 19 | `budget-20-cny-jichang-comparison` | 20元以下低价机场套餐对比：14家入门报价与每GB成本拆解 | 低价机场推荐 | 14 家（+大佬云待核实说明） |
| 20 | `100gb-jichang-plan-comparison` | 100GB机场套餐价格比较：7家同流量月付报价与核查清单 | 机场100GB套餐 | 7 家 |
| 21 | `150gb-200gb-jichang-plan-comparison` | 150GB到200GB大流量机场套餐对比：微风、逐光云等9家报价拆解 | 机场200GB套餐 | 9 家 |
| 22 | `onetime-jichang-4-brands-comparison` | 4家一次性流量机场套餐横向比较：快狸、灵猫、光速云与U1S1报价拆解 | 机场一次性套餐 | 4 家 |
| 23 | `kuaili-vs-guangsuyun-comparison` | 快狸 vs 光速云套餐对比：月付入门与一次性不限时方案怎么选？ | 快狸和光速云对比 | 2 家 |
| 24 | `jilianyun-vs-guangnianti-comparison` | 极连云 vs 光年梯对比：同为18元月付套餐，100GB与110GB怎么核实？ | 极连云和光年梯对比 | 2 家 |
| 25 | `traffic-multiplier-and-expiry-guide` | 机场流量倍率是什么？套餐到期与流量用完后怎么处理？ | 机场流量倍率是什么 | 通用 + 引用站内样本 |
| 26 | `tun-mode-and-dns-routing-guide` | TUN模式与DNS分流是什么？Clash/Mihomo代理规则进阶配置指南 | TUN模式 / DNS分流 | 客户端技术专题 |

## 三、既有页面与文章增量扩充

- 专题页：`/brands/`、`/prices/` 增加指向 `/recommend/` 与新对比长文的上下文入口；首页 `Columns.astro` 与页脚接入 `/recommend/` 与最新 26 篇知识库计数。
- 旧文章：扩充 `how-to-choose-jichang.md`、`how-to-calculate-per-gb-cost.md`、`clash-verge-rev-windows-guide.md`，补齐与新专题、新对比页和进阶配置页的内链闭环。
