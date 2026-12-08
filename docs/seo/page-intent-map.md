# 页面—意图映射表（Page Intent Map）｜jichangjun.blog

> 更新日期：2026-12-07｜发布状态：开发阶段保持 `noindex, follow`（`SITE.devNoindex = true`）

## 1. 全站页面结构与职责

| 层级 | URL | 页面类型 | 主要承接意图 | 结构化数据 (JSON-LD) |
|---|---|---|---|---|
| 首页 | `/` | 综合入口 / 速查 | 机场推荐、机场排行榜、快速报价速查 | Organization, WebSite, CollectionPage, BreadcrumbList, ItemList(Top6), FAQPage |
| 专题目录 | `/brands/` | 品牌目录 | 机场评测、机场品牌对比、30家收录总览 | Organization, WebSite, CollectionPage, BreadcrumbList, ItemList(30家) |
| 专题对比 | `/prices/` | 价格对比专题 | 机场价格、便宜机场、月付/年付/一次性分表与计算 | Organization, WebSite, CollectionPage, BreadcrumbList, FAQPage |
| 专题汇总 | `/coupons/` | 优惠码汇总 | 机场优惠码大全、优惠码核实记录 | Organization, WebSite, CollectionPage, BreadcrumbList |
| 知识目录 | `/guide/` | 知识库目录 | 机场选购指南、客户端教程与网络科普入口 | Organization, WebSite, CollectionPage, BreadcrumbList |
| 品牌深评 | `/brands/<slug>/`（30页） | 品牌独立评测 | 单品牌评测、价格、套餐、优惠码、官网核查 | Organization, WebSite, WebPage, BlogPosting, BreadcrumbList, FAQPage |
| 知识文章 | `/guide/<slug>/`（18页） | 深度知识/教程 | 单一概念、比价公式、线路对比、客户端导入、故障排查 | Organization, WebSite, WebPage, BlogPosting, BreadcrumbList, FAQPage |
| 信任与合规 | `/about/`、`/disclosure/` | 关于 / 披露 | 编辑方法、资料来源、商业推广披露 | Organization, WebSite, AboutPage/WebPage, BreadcrumbList |
| 订阅与爬虫 | `/rss.xml`、`/sitemap-index.xml`、`/robots.txt` | 技术设施 | 爬虫发现与内容聚合 | — |
| 错误页 | `/404.html` | 404 | 引导回首页（不进入 sitemap） | — |

## 2. 导航与内链原则

- 一级导航严格冻结为现有 4 项（`六张便签`、`价格速查`、`选购问答`、`关于机场君`），不新增一级导航。
- 全站所有专题页与 48 篇深度文章通过首页专栏模块、品牌便签、价格速查表、页脚及文章正文内链（每篇 3–8 条）完整连通，无孤立页面。
