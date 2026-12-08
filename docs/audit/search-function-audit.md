# 站内搜索全面测试审计报告（Search Function Audit）｜jichangjun.blog

> 审计日期：2026-12-08｜测试地址：`http://localhost:4322/search/`｜视觉设计：保持不变｜索引状态：`noindex, follow`（已排除出 Sitemap）

## 一、本轮发现与修复

- **发现问题**：第一轮 `/search/` 的检索索引字段（`hay`）仅覆盖品牌名称、别名、优惠码、线路、套餐名称，未收录**套餐价格数值、计费周期标签（月付/年付/一次性/不限时）、流量数值**，也未收录知识库文章中的扩展技术词（如 `Mihomo`、`TUN`、`DNS`、`卡顿`、`故障`）。
- **直接修复**：在不改动页面视觉与结构的前提下，于 `src/pages/search/index.astro` 补全品牌价格/周期/流量检索词与知识库技术同义词，重新构建后全部实测通过。

## 二、11 组桌面端（1440×900）专项实测结果

| # | 测试维度 | 输入关键词 | 命中数 | 首条结果与目标 URL | 控制台错误 | 结果 |
|---:|---|---|---:|---|---:|---|
| 1 | 品牌中文名 | `快狸` | 2 | 快狸（#1）→ `/brands/kuaili/` | 0 | PASS |
| 2 | 品牌别名 | `LadderCloud` | 1 | 梯子云 LadderCloud（#11）→ `/brands/tiziyun/` | 0 | PASS |
| 3 | 优惠码 | `kl888` | 1 | 快狸（#1）→ `/brands/kuaili/` | 0 | PASS |
| 4 | 套餐名称 | `白银纪元` | 1 | 隐形人（#20）→ `/brands/yinxingren/` | 0 | PASS |
| 5 | 价格 | `19.88` | 3 | 云界线（#14）→ `/brands/yunjiexian/` | 0 | PASS |
| 6 | 线路关键词 | `IEPL` | 3 | 快狸（#1）→ `/brands/kuaili/` | 0 | PASS |
| 7 | 客户端 | `Clash` | 1 | Clash Verge Rev如何导入机场订阅？→ `/guide/clash-verge-rev-windows-guide/` | 0 | PASS |
| 8 | 客户端内核 | `Mihomo` | 1 | Clash Verge Rev如何导入机场订阅？→ `/guide/clash-verge-rev-windows-guide/` | 0 | PASS |
| 9 | iOS 客户端 | `Shadowrocket` | 1 | Shadowrocket如何导入机场订阅？→ `/guide/shadowrocket-iphone-guide/` | 0 | PASS |
| 10 | 故障关键词 | `超时` | 1 | 机场节点超时怎么办？→ `/guide/node-timeout-evening-peak-fix/` | 0 | PASS |
| 11 | 无结果边界 | `不存在的测试词xyz999` | 0 | 显示无结果提示并附 `/brands/`、`/guide/` 返回入口 | 0 | PASS |

## 三、移动端（390×844）搜索体验验收

- **HTTP 状态与控制台**：HTTP 200，控制台错误 `0`。
- **横向溢出检测**：无横向溢出（`html` / `body` 宽度 `374.67px <= 390px`）。
- **布局与交互**：搜索框全宽适配，结果列表清晰可读，底部 4 项固定 Tab 栏无遮挡。
