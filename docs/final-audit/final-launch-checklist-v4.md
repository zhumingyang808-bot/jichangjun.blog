# 正式上线前终审核对清单（Final Launch Checklist V4）｜jichangjun.blog

> 更新日期：2026-12-08｜当前状态：本地验收就绪，**等待网站负责人确认待核实项并授权正式上线**

## 一、已完成并自动验证通过的上线准备项

- [x] 30 家品牌数据与 `00机场品牌信息31.txt` 原件逐条核对一致，固定顺位未改动（`docs/final-audit/brand-fact-audit-v4.csv`）。
- [x] 30 条原始推广链接逐字符保留原协议/路径/Hash/参数，全站渲染按钮 100% 携带 `target="_blank" rel="nofollow sponsored noopener"`（`docs/final-audit/affiliate-link-audit-v4.csv`）。
- [x] 33 条套餐价格公式人工复算 0 误差，月付/年付/一次性严格分表，计算器边界输入无 `NaN`/`Infinity`（`docs/final-audit/pricing-audit-v4.csv`）。
- [x] 56 篇正式文章（30 品牌 + 26 知识与对比）全部达到 ≥2,500 有效汉字（2,945–4,900 字），0 篇内重复、0 跨篇复制、0 FAQ 复制正文（`docs/final-audit/article-quality-audit-v4.csv`）。
- [x] 全站 66 页静态构建成功，66/66 实时 HTTP 路由通过，0 孤立页，0 死链，0 SEO 错误。
- [x] 桌面端（1440×900）、笔记本端（1366×768）、移动端（390×844）浏览器实测 0 控制台错误、0 图片加载失败、0 横向溢出。
- [x] 开发阶段保持 `noindex, follow`（`SITE.devNoindex = true`），未部署、未推送 GitHub、未修改 DNS、未提交 GSC/Bing。

## 二、正式上线前需网站负责人确认的事项（必须人工确认）

1. **推广链接异常与真机落地核验**：
   - 确认 **#17 环球梯** 推广链接参数 `code=ah9JbqpX` 与 **#24 神行加速** 完全相同是否为原始录入错误。
   - 确认 **#9 榴莲云** `http://` 链接与 **#29 飞猫** `//#/?` 双斜杠链接是否维持原样。
   - 30 条链接虽已通过本地 HTTP 200/3xx 探测，但多数为 SPA Hash 路由（`#/?code=...`），建议上线前抽查主要品牌的真实浏览器注册落地页。
2. **15 家优惠码待核实清单**（当前全部标示「待核实」，未计入标价）：
   - 特别确认：**#10 闪跃** `kuaili`（与快狸拼音相同）、**#8 EdgeNova** `xk808`（正文暂无/文末提供）、**#25 速界** `sujie888`（正文暂无/文末提供）、**#2 极连云** `JLY888`/`jly888` 与 **#3 光年梯** `GNT80`/`gnt80` 大小写及有效折扣。
3. **品牌资料缺失与口径冲突确认**：
   - 4 家缺明确月流量：**大佬云**（亦缺计费周期）、**暮光加速**、**唯兔云**、**无忧链接**。
   - 4 项口径冲突：**快狸**年付「8元/66gb」、**光速云**「147斯诺克一次性永久套餐」正式名称、**灵猫**与 **U1S1**「一次性月流量」表述。
4. **社交分享封面图（可选建议）**：当前 OG 封面为 `public/og-cover.svg`，上线前建议补充导出 1200×630 PNG 兼容更多社交平台。
5. **正式上线切换步骤（需负责人授权后执行）**：
   1. 将 `src/data/site.ts` 中 `devNoindex: true` 修改为 `false`。
   2. 运行 `npm.cmd run build` 与 `node scripts/check-seo.mjs` 复核。
   3. 部署 `dist/` 至正式生产托管平台并配置 `https://jichangjun.blog/`。
   4. 在 Google Search Console 与 Bing Webmaster Tools 验证域名并提交 `https://jichangjun.blog/sitemap-index.xml`。
