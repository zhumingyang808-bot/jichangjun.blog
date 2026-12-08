# 第三轮 SERP 竞争研究记录（SERP Competitor Research）｜jichangjun.blog

> 真实研究日期：2026-12-08｜搜索引擎：Google 中文 SERP｜搜索量 / KD / CPC：统一标记 `unknown`（无第三方付费工具数据，绝不编造）

## 一、本轮 4 组重点词 SERP 观察汇总

| 查询词 | 观察日期 | 搜索意图 | 主流竞争页面类型 | 竞争页面常见结构 | 观察到的内容缺口 | 本站承接 URL 与策略 |
|---|---|---|---|---|---|---|
| `低价机场推荐 100GB机场套餐 200GB机场套餐 2026` | 2026-12-08 | 商业调查 | 评测博客导购页、GitHub 榜单仓库、YouTube 视频配文 | 按 100GB/200GB 分段罗列 3–4 家机场价格 + 泛泛避坑提醒 | 很少把同一流量档（如 7 家 100GB 或 9 家 150–200GB）全部拉通做统一每 GB 单价与待核实项对比，且常把推广词写成实测 | 新建 `/guide/budget-20-cny-jichang-comparison/`、`/guide/100gb-jichang-plan-comparison/`、`/guide/150gb-200gb-jichang-plan-comparison/` + 强化 `/prices/` |
| `机场流量倍率是什么 机场套餐到期怎么办` | 2026-12-08 | 信息 / 操作 | 个人博客问答文、V2EX 讨论帖、客服帮助页 | 分别解释 0.1x/1x/5x 倍率含义，简述续费或买加油包 | 缺少“倍率如何改变每 GB 真实单价”的算术对照表，且较少把“到期续费、提前用完、跑路失联”做成可执行的分场景决策树 | 新建 `/guide/traffic-multiplier-and-expiry-guide/` |
| `Clash Mihomo TUN模式 DNS分流 规则配置` | 2026-12-08 | 信息 / 操作 | MetaCubeX 官方文档、GitHub 教程、技术博客 | 贴整段 YAML 模板（`tun`、`dns`、`rules`），偏开发者视角 | 对新手缺少“系统代理 vs TUN 虚拟网卡”直观差异、Fake-IP 与 Redir-Host 触发国内银行/局域网异常的排障步骤 | 新建 `/guide/tun-mode-and-dns-routing-guide/`，并与 Clash Verge Rev 指南双向互链 |
| `机场价格为什么不同 机场买多少流量合适` | 2026-12-08 | 信息 / 商业调查 | 科普评测博客、GitHub 选购指南 | 按线路成本（直连/中转/专线）和轻/中/重度流量分档 | 缺少结合真实报价样本（¥12–¥30 月付、¥99–¥168 一次性）演示“轻中重度用户该选哪一档才不浪费”的实算案例 | 融入 `/guide/budget-20-cny-jichang-comparison/`、`/guide/150gb-200gb-jichang-plan-comparison/` 与 `/recommend/` |

## 二、既有第一轮 SERP 观察延续（2026-12-07）

- `机场推荐 2026 机场排行榜` → 本轮新增独立支柱专题 `/recommend/`，与首页 `/` 分工：首页主打快速报价与六张便签，`/recommend/` 承接完整选购依据、分档对比与商业披露。
- `便宜机场 性价比机场 一次性流量套餐` → 本轮新增 `/guide/onetime-jichang-4-brands-comparison/` 与两篇双品牌横向对比，补齐“品牌对比”与“四家一次性深度比较”缺口。
