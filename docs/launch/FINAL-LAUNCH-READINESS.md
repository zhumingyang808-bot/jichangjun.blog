# 正式上线准备度与发布闸门报告（FINAL LAUNCH READINESS）｜jichangjun.blog

> 生成日期：2026-12-08｜域名：`https://jichangjun.blog/`｜本地预览：`http://localhost:4322/`
> **当前发布闸门状态：`PENDING`（技术层全项 `PASS`，商业数据存在需负责人确认项，开发期 `noindex` 保护继续生效）**

---

## 一、全站上线准备度总览（PASS / PENDING / BLOCKED）

| 检查维度 | 状态 | 实测依据与说明 |
|---|---|---|
| **1. 技术架构与静态构建** | **PASS** | Astro 7.4.14 静态构建成功，66 页 0 错误；原有首页、主题色、Logo、导航、模板、URL 100% 冻结未改 |
| **2. 品牌资料确认情况** | **PENDING** | 30 家品牌与 `00机场品牌信息31.txt` 逐条核对一致、顺位固定、全标「本站尚未独立实测」；但 4 家缺流量、4 项套餐口径冲突需负责人确认（当前均已标注「待核实」） |
| **3. 推广链接确认情况** | **PENDING** | 30 条原始链接逐字符保留且全站按钮 100% 含 `nofollow sponsored noopener`，HTTP 探测 30/30 可达；但 **#17 环球梯**（`code=ah9JbqpX` 与神行加速相同）存在佣金归属/错录风险，**#9 榴莲云** `http://` 与 **#29 飞猫** `//#/?` 及 SPA 注册落地页需负责人确认 |
| **4. 优惠码确认情况** | **PENDING** | 15 条优惠码已与推广链接完全分离并全部标示「待核实」，未计入任何标价；已修复 `Columns.astro` 中“可用优惠码”措辞为“优惠码记录（均标待核实）”。闪跃 `kuaili`、EdgeNova `xk808`、速界 `sujie888` 及大小写需后续核验 |
| **5. 套餐价格确认情况** | **PASS（公式）/ PENDING（缺失口径）** | 33 条套餐公式人工与脚本复算 0 误差，月付→年付→一次性严格分表，计算器边界无 `NaN`/`Infinity`；缺失流量/周期与 4 项口径冲突均不强算并标「待核实」 |
| **6. 文章质量状态** | **PASS** | 56/56 篇正式文章（30 品牌独立评测 + 26 知识与对比）全部达到 ≥2,500 有效汉字（2,945–4,900 字），0 篇内重复、0 跨篇复制、0 FAQ 复制正文 |
| **7. SEO / GEO / AEO 状态** | **PASS** | `check-seo.mjs` 66 页 0 错误 0 警告；Title/Description/H1 唯一；Canonical 统一为 `https://jichangjun.blog/.../`；Sitemap 收录 64 正式 URL（排除 `/404.html` 与 `/search/`）；`robots.txt` 与 `/rss.xml` 正常；JSON-LD 合法且 0 伪造评分 |
| **8. 移动端与多视口状态** | **PASS** | 1440×900、1366×768、390×844 三视口实测 0 控制台错误、0 破损图片、0 横向溢出；键盘 `Tab` 焦点、筛选、排序、11 组站内搜索、计算器与 CTA 全部通过 |
| **9. 搜索引擎上线准备状态** | **PASS（待切换开关）** | 全部基础架构就绪；当前 `src/data/site.ts` 中 `devNoindex: true` 保持开启（全站 66/66 页输出 `noindex, follow`），未部署、未 Push、未改 DNS、未提交 GSC/Bing |
| **10. 阻断级技术缺陷** | **无（0 BLOCKED）** | 无技术阻断；商业侧仅 **#17 环球梯推广参数同码** 与 **主要品牌 SPA 注册落地页抽查** 建议在正式对外引流前优先确认 |

---

## 二、7 项最终商业数据问题逐项处置明细

| # | 问题项 | 原始资料证据 | 本轮处置 | 上线评级 |
|---:|---|---|---|---|
| 1 | **#17 环球梯推广链接参数** | 原件为 `https://123pps01.huanqiutiaff.com/#/?code=ah9JbqpX`，与 #24 神行加速 `code=ah9JbqpX` 完全相同 | 无新证据，**原样保留不擅自篡改**；档案页与数据表已明确提示待确认 | **BLOCKED（商业佣金风险，强烈建议上线前由负责人核对是否录错）** |
| 2 | **#9 榴莲云 HTTP 链接** | 原件为 `http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g` | 严禁未经核实改写 HTTPS，**原样保留**；档案页已提示传输安全与待核实 | **PENDING（建议上线前确认官网是否支持 HTTPS，可带待核实上线）** |
| 3 | **#29 飞猫 Hash 路由双斜杠** | 原件为 `https://flycat1.flycatvipaff.cc//#/?code=8WRuZkm8` | **原样保留**；HTTP 探测可达，SPA 落地页需真机抽查 | **PENDING（建议真机点开确认注册页正常，可带待核实上线）** |
| 4 | **15 条待核实优惠码** | 来自原件正文与文末清单，无实时结算页核验记录 | 全部标示「待核实」，不计入标价；已修正首页专栏摘要“可用优惠码”措辞为“优惠码记录（均标待核实）” | **PENDING（已合规披露，可带待核实上线）** |
| 5 | **闪跃 / EdgeNova / 速界优惠码冲突** | 闪跃 `kuaili` 与快狸同名；EdgeNova `xk808`、速界 `sujie888` 正文写“暂无”而文末有码 | **全部原样保留**，档案页与 `/coupons/` 已逐条写明冲突原因并标「待核实」 | **PENDING（已透明披露，可带待核实上线）** |
| 6 | **4 家品牌缺失流量资料** | 大佬云（缺周期与流量）、暮光加速/唯兔云/无忧链接（缺月流量） | 不猜不补，页面统一显示「待核实」，不强算每 GB 成本 | **PENDING（已透明披露，可带待核实上线）** |
| 7 | **4 项套餐口径冲突** | 快狸年付「8元/66gb」、光速云「147斯诺克一次性永久套餐」名称、灵猫与 U1S1「一次性月流量」 | 不按月流量误算、不强算年付折合价，均已标注「口径待核实」 | **PENDING（已透明披露，可带待核实上线）** |

---

## 三、正式上线需修改的配置与完整操作步骤（仅在负责人授权后执行）

### 需修改的唯一核心配置
- 文件：`src/data/site.ts`
- 变更：将 `devNoindex: true` 修改为 `devNoindex: false`（仅此一处即自动将 64 个正式页面切为 `index, follow, max-image-preview:large, max-snippet:-1`，同时 `/404.html` 与 `/search/` 因显式传入 `noindex` 属性仍永久保持 `noindex, follow`）。

### 正式上线完整步骤
1. **负责人确认商业项**：核对 #17 环球梯推广链接、抽查 Top 6 品牌 SPA 注册落地页，决定是否同步更新 `src/data/brands.ts` 中的冲突项。
2. **（可选）补 PNG 社交封面**：将 `public/og-cover.svg` 另存为 `public/og-cover.png`（1200×630）并更新 `SITE.ogImage`。
3. **关闭开发期 `noindex`**：经负责人明确授权后，修改 `src/data/site.ts` 中 `devNoindex: false`。
4. **生产构建与终验**：运行 `ASTRO_TELEMETRY_DISABLED=1 npm.cmd run build`、`node scripts/check-seo.mjs`、`node scripts/audit-content.mjs`。
5. **部署生产环境**：将 `dist/` 发布至选定静态托管平台（如 Cloudflare Pages / Nginx），绑定 `https://jichangjun.blog/` 并启用 HTTPS 及 `www → 非 www` 301 跳转。
6. **线上抽查与提交索引**：线上核验 `/robots.txt`、`/sitemap-index.xml`、`/rss.xml`、`/404/` 与 `/search/`（确认仍为 `noindex`），随后在 Google Search Console 与 Bing Webmaster Tools 完成验证并提交 `https://jichangjun.blog/sitemap-index.xml`。
