# 第三轮内容缺口分析（Content Gap V3）｜jichangjun.blog

> 分析日期：2026-12-08｜基准：现有 48 篇（30 品牌档案 + 18 知识库）+ 57 静态页面

## 一、从现有 48 篇中识别出的 7 类真实缺口

| 缺口类型 | 具体表现（第二轮末） | 本轮处理方式 | 目标 URL |
|---|---|---|---|
| 1. 核心推荐专题独立承接不足 | `机场推荐 / 机场排行榜` 仅靠首页承接，缺少系统性的选择依据、分档入口与专题披露页 | 新建 `/recommend/` 机场推荐专题（复用现有模板，不改顶栏） | `/recommend/` |
| 2. 缺按预算/流量切分的横向对比页 | 用户搜“低价机场”“100GB套餐”“200GB套餐”“一次性对比”只能看整张 30 家大表，缺少按档位深拆 | 基于真实品牌数据库新建 4 篇对比长文（14家≤20元、7家100GB、9家150–200GB、4家一次性） | `/guide/budget-20-cny-jichang-comparison/` 等 4 篇 |
| 3. 缺同档品牌直接对比页 | 用户在同价位/同结构品牌间犹豫（如快狸 vs 光速云、极连云 vs 光年梯），此前需来回切两个档案页 | 新建 2 篇双品牌客观资料与套餐对比文（严禁无实测性能结论） | `/guide/kuaili-vs-guangsuyun-comparison/`、`/guide/jilianyun-vs-guangnianti-comparison/` |
| 4. 缺流量倍率与套餐到期独立解答 | 流量倍率仅在比价文里附带提及，套餐到期/提前用完无独立操作指南 | 新建 1 篇综合深度问答长文 | `/guide/traffic-multiplier-and-expiry-guide/` |
| 5. 缺 TUN 模式与 DNS 分流进阶教程 | Clash Verge Rev 教程已覆盖基础导入，但 TUN/Fake-IP/DNS 防泄露缺少独立深度页 | 新建 1 篇进阶配置指南，与现有客户端教程互链 | `/guide/tun-mode-and-dns-routing-guide/` |
| 6. 旧文章缺少指向新专题与对比页的延伸路径 | `how-to-choose-jichang`、`how-to-calculate-per-gb-cost`、`clash-verge-rev-windows-guide` 未链向 `/recommend/` 与新对比页 | 扩充 3 篇旧文章的延伸专题与实操对比入口 | 3 篇旧文章增量更新 |
| 7. 核心专题页缺少转化与知识双向桥梁 | `/brands/` 与 `/prices/` 未互通 `/recommend/` 与分档对比长文 | 增量补充上下文入口链接（不改模板与视觉） | `/brands/`、`/prices/` |

## 二、仍刻意保留不做（避免重复与无证据内容）的缺口

1. **无实测支撑的“速度/解锁排行榜”**：30 家品牌均尚未独立实测，本轮绝不建“2026最稳/最快/解锁最好机场排行”。
2. **数据量不足的“年付机场专门对比”**：当前 30 家原始资料中仅快狸有 1 条口径待核实的年付记录，单开年付对比页会沦为薄页，继续由 `/guide/monthly-annual-onetime-plans/` 与 `/prices/#annual` 承接。
3. **重复的选购指南/每GB计算页**：既有 `how-to-choose-jichang`、`how-to-calculate-per-gb-cost`、`monthly-annual-onetime-plans`、`what-is-lifetime-traffic-plan`、`how-to-use-jichang-coupon` 已覆盖，只做内链扩充，不重复建页。
