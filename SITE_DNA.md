# SITE_DNA｜机场君（jichangjun.blog）V1.0.0

## 1. 跨博客设计记忆读取范围（2026-12-07）

| 来源 | 结果 |
|---|---|
| `C:\Users\Lenovo\.antigravity\portfolio-design-registry\PORTFOLIO_DESIGN_REGISTRY.md` | 读取成功：3 站（jichangwang.homes、v2rayjichang.homes、jichangbaike.cloud） |
| `C:\Users\Lenovo\Documents\Antigravity-Shared\Portfolio-Design-Registry\PORTFOLIO_DESIGN_REGISTRY.md` | 读取成功：8 站（tizipro、fastairport、kuaijichang、kuaitizi、feijichang、jichangcloud、mofashu、tiziku），仅摘要级 |
| 同级目录 `SITE_DNA.md` | 读取成功：jichangbaike.cloud、fanqiangbang.click、xiaohuojian.click；其余同级目录无 `SITE_DNA.md` 或不可访问（shell 沙箱无法列目录） |

**比较局限：** 仅基于文档摘要，未对历史站点做截图级比较。

### 历史站点高频特征（本站主动避开）
- 暖白/纸面底 + 宋体衬线大标题（xiaohuojian、jichangbaike、mofashu、v2rayjichang）
- 橙/朱红/砖红作为行动色（jichangwang、v2rayjichang、xiaohuojian、tiziku）
- 深色封面 Hero（fanqiangbang 深紫金、tizipro 深空、v2rayjichang Atlas Dark）
- 航空调度台/航路图隐喻（kuaijichang、feijichang、jichangwang）
- 左右 7:5 分栏 Hero、居中搜索 Hero

## 2. 三套方向比选

| | A｜荧光批注专栏（选定） | B｜值机登机牌 | C｜深夜电台控制台 |
|---|---|---|---|
| 隐喻 | "机场君"这个人拿荧光笔在报价单上做批注、贴便签 | 登机牌/行李牌 | 深夜调频电台、旋钮 |
| 配色 | 灰绿纸 + 墨黑 + 松针绿 + 荧光柠檬 + 樱桃粉贴纸 | 白 + 航空蓝 + 黄 | 黑 + 琥珀 + 青 |
| Hero | 全宽排版海报 + 右侧页边批注栏 | 一张巨型登机牌 | 仪表盘 |
| 导航 | 描边标签条 + 移动端底部 Tab | 顶栏 | 侧栏 |
| 放弃原因 | — | 与 kuaijichang/feijichang 航空隐喻重叠 | 深色 Hero 已被 3 站使用，且长文可读性弱 |

选 A：最能体现 `.blog` 的个人编辑人格（"君"），且在配色、字体、容器、导航四个维度与已登记站点都不同。

## 3. 选定 DNA

- **视觉概念：** 荧光批注专栏（Highlighter Margin Notes）——主风格 Neo-Brutalism 轻量版 60% + 个人手账 25% + 数据表 15%
- **品牌承诺：** "先看清，再下单。"——把 30 家机场的入门价、流量、优惠码摊开批注，不替用户做虚假的"实测结论"。
- **情绪关键词：** 直接、有态度、透明、好查
- **记忆点：** 荧光笔划线动效的超大标题 + 圆形"君"字印章 + 倾斜便签墙 + 优惠码跑马灯

### 配色（tokens 见 `src/styles/tokens.css`）

| Token | HEX | 用途 | 比例 |
|---|---|---|---|
| `--paper` | `#EDF0E8` | 页面底（冷灰绿纸，非暖白） | 50% |
| `--sheet` | `#FBFCF8` | 内容面板 | 12% |
| `--ink` | `#101613` | 正文、2px 结构描边、硬阴影 | 20% |
| `--ink-2` | `#46504B` | 次级文字 | — |
| `--pine` | `#12463A` | 品牌主色：印章、页脚、激活态 | 10% |
| `--lime` | `#D4F25C` | 荧光笔划线、高亮底（只作背景，不作文字色） | 6% |
| `--cherry` | `#FF5C8A` | 优惠码贴纸、推广标记 | 2% |
| `--line` | `#C5CCC2` | 弱分隔线 | — |

对比度：`--ink` on `--paper` ≈ 16:1；`--ink-2` on `--paper` ≈ 7.6:1；`--ink` on `--lime` ≈ 15:1；`--ink` on `--cherry` ≈ 6.4:1；白字 on `--pine` ≈ 10:1。

### 字体
- 全站无衬线（刻意不用宋体）：`"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif`
- 标题 900 字重、负字距 `-0.02em`；正文 17px / 1.8 / 最大 68ch
- 数字/价格/优惠码：`"JetBrains Mono","Cascadia Mono",Consolas,ui-monospace,monospace`
- 不加载远程字体（性能 + 无外部依赖）

### 容器与组件语言
- 直角 + 2px 墨线描边 + `4px 4px 0` 硬阴影；悬停上移、按下阴影归零（"按键感"）
- 便签：轻微旋转（-1.5°~1.5°），顶部胶带条
- 表格：墨线表头 + 斑马行，移动端转为卡片行
- 不使用毛玻璃、不使用柔和大圆角阴影卡

### 导航
- 桌面：吸顶白底条，左侧"君"印章 Logo，右侧描边标签条
- 移动：顶部仅 Logo，主导航改为**底部固定 Tab 栏**（4 项）

### 动效
- 首屏荧光笔划线 `background-size` 0→100%（600ms，逐行延迟）
- 优惠码跑马灯（悬停/聚焦暂停）
- 便签悬停抬起；按钮按压
- `prefers-reduced-motion`：全部关闭，跑马灯改为静态可横向滚动

## 4. 首页结构（与历史站点不同的顺序）

1. 优惠码跑马灯（顶部细条）
2. 排版海报 Hero + 页边批注栏 + 三个"我是谁"入口
3. 机场君的六张便签（Top 6）
4. 30 家入门价速查（可筛选计费方式、预算，可按价格 / 每 GB 排序）
5. 机场君的三条规矩（方法与披露）
6. 笔记目录（规划中的专栏，未上线不加链接）
7. 选购问答 FAQ
8. 松针绿页脚

## 5. 相似度自评（V6.2 §7 权重法，基于文档摘要）

| 对比站点 | 主要相似点 | 分数 |
|---|---|---|
| fanqiangbang.click | 同为机场榜单商业站、前六名相同（同一品牌资料） | 22 / 100 |
| xiaohuojian.click | 浅色阅读底 | 14 / 100 |
| jichangbaike.cloud | 浅色底、价格总览表 | 18 / 100 |
| jichangwang.homes | 价格速查功能 | 20 / 100 |

全部 < 30，初审通过。最高相似维度为"首页板块结构"（榜单 + 价格表是同类业务必需），已通过便签墙形态与批注式 Hero 区隔。
