# 头部大词与长尾覆盖 SEO 战略（jichangjun.blog）

> 核查日期：2026-12-07｜搜索引擎实地观察：Google 中文 SERP｜搜索量/KD：unknown（无第三方付费工具数据，绝不虚构）

## 1. SERP 实地观察记录（2026-12-07）

| 查询词 | 观察到的主流页面类型 | 竞品共性问题 / 内容缺口 | 机场君差异化承接 |
|---|---|---|---|
| `机场推荐 2026 机场排行榜` | 评测博客榜单页、GitHub 榜单仓库、VPN/机场导航页 | 多数榜单将推广合作与所谓"实测"混写；缺少透明的每 GB 单价横向对比与待核实字段披露 | 首页 `/` + `/brands/` 明确区分商业展示顺位与未实测状态，直接呈现 30 家报价速查表 |
| `便宜机场 性价比机场 一次性流量套餐` | 个人博客导购文、按量计费推荐页 | 很少把月付、年付、一次性套餐严格分表并用统一公式算单价；常模糊"不限时"与"无限流量"边界 | `/prices/` 严格按月付→年付→一次性分表并配透明公式计算器；`/guide/what-is-lifetime-traffic-plan/` 专门拆解限制 |
| `Clash Verge Rev 订阅导入 Shadowrocket 教程` | 软件官网文档、教程博客、论坛问答 | 多数教程未讲清 YAML 与 Base64/URI 订阅格式差异，缺少导入失败与节点超时的系统排查链路 | `/guide/clash-verge-rev-windows-guide/`、`/guide/shadowrocket-iphone-guide/` 与两篇排障长文互链 |
| `IEPL IPLC BGP CN2 区别 机场线路` | 网络科普博客、VPS 评测站 | 偏重概念背诵，缺少"如何把线路宣传放回价格区间里核查"的实操判断方法 | `/guide/iepl-iplc-bgp-cn2-differences/` + `/guide/how-to-judge-line-stability/` 结合价格核查视角 |

## 2. 关键词金字塔与页面职责

- **P0 核心大词**：`机场推荐`、`机场排行榜`、`机场排名` → 首页 `/`；`机场价格`、`机场套餐价格`、`便宜机场`、`性价比机场` → `/prices/`；`机场评测`、`机场对比` → `/brands/`；`机场优惠码` → `/coupons/`；`机场怎么选`、`机场购买指南` → `/guide/how-to-choose-jichang/`。
- **P1 商业比较词**：`月付机场推荐`、`年付机场推荐` → `/guide/monthly-annual-onetime-plans/` 与 `/prices/#monthly`；`不限时机场套餐`、`一次性流量套餐` → `/guide/what-is-lifetime-traffic-plan/` 与 `/prices/#onetime`；`机场每GB价格` → `/guide/how-to-calculate-per-gb-cost/`。
- **P2 品牌实体词**：30 家品牌各自独立由 `/brands/<slug>/` 承接「品牌名 + 机场 / 评测 / 价格 / 套餐 / 优惠码 / 官网 / 优缺点」。
- **P3 客户端与排障词**：由 `/guide/` 下第 14–18 篇独立承接。
- **P4 网络知识词**：由 `/guide/` 下第 1–3、9–13 篇独立承接。

## 3. 内链权威网络

- 商业决策链路：首页 `/` → 品牌总览 `/brands/` → 30 家品牌独立档案 `/brands/<slug>/` ↔ 套餐价格分表 `/prices/` ↔ 优惠码记录 `/coupons/`。
- 知识与排障链路：知识库目录 `/guide/` → 18 篇独立深度文章 ↔ 对应价格页与品牌档案页。
- 信任与合规链路：全站页脚与正文 → `/about/`（编辑方法）与 `/disclosure/`（推广披露）。
