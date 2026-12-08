// 生成第三轮增长交付 CSV：
// 1. docs/growth/keyword-expansion-v3.csv（含§四要求的全部12列）
// 2. docs/growth/updated-content-audit.csv（含全部56篇正式文章：30品牌+26知识/对比，标明新增/扩充/保持及实测有效字数）
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { BRANDS } from '../src/data/brands.ts';
import { GUIDES } from '../src/data/guides.ts';

mkdirSync('docs/growth', { recursive: true });
const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const TODAY = '2026-12-08';

// 从刚跑完的 docs/content/article-length-audit.csv 读取全部 56 篇实测数据
const lenLines = readFileSync('docs/content/article-length-audit.csv', 'utf8')
  .replace(/^\uFEFF/, '')
  .trim()
  .split('\n')
  .slice(1);

const newSlugs = new Set([
  'budget-20-cny-jichang-comparison',
  '100gb-jichang-plan-comparison',
  '150gb-200gb-jichang-plan-comparison',
  'onetime-jichang-4-brands-comparison',
  'kuaili-vs-guangsuyun-comparison',
  'jilianyun-vs-guangnianti-comparison',
  'traffic-multiplier-and-expiry-guide',
  'tun-mode-and-dns-routing-guide',
]);
const updatedSlugs = new Set([
  'how-to-choose-jichang',
  'how-to-calculate-per-gb-cost',
  'clash-verge-rev-windows-guide',
]);

const updatedRows = lenLines.map((line) => {
  // 简单 CSV 解析（所有列双引号包裹）
  const cols = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
  const [title, url, type, chars, pass, dups, inlinks, hasFaq, fact] = cols;
  const slug = url.split('/').filter(Boolean).pop();
  let round3Status = '既有保留（通过复核）';
  if (url.startsWith('/guide/') && newSlugs.has(slug)) round3Status = '第三轮新增';
  else if (url.startsWith('/guide/') && updatedSlugs.has(slug)) round3Status = '第三轮内链扩充';
  return [title, url, type, round3Status, chars, pass, dups, inlinks, hasFaq, fact, TODAY].map(esc).join(',');
});

writeFileSync(
  'docs/growth/updated-content-audit.csv',
  '\uFEFF' + [
    '文章标题,URL,文章类型,第三轮变更状态,有效中文字符数,字数达标,重复段落数,正文独立内链数,独立FAQ,资料核查状态,审计日期',
    ...updatedRows,
  ].join('\n'),
  'utf8',
);

// keyword-expansion-v3.csv
const kwRows = [
  ['机场推荐', '商业调查', '榜单博客/GitHub仓库', 'wallmama/github榜单', '分梯队推荐+避坑', '商业与实测混写/缺透明单价', '是', '/recommend/', '否（新建核心专题）', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场排行榜', '商业调查', '榜单博客/导航站', 'wallmama/tuijianvpn', '按梯队排序', '未公开排序依据与未实测标注', '是', '/recommend/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场排名', '商业调查', '榜单博客', 'gfwoff/github', '老牌与性价比列表', '商业合作关系不透明', '是', '/recommend/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场评测', '商业调查', '评测博客', 'kerrynotes/vpsknow', '单品牌介绍', '缺少30家统一口径资料档案', '是', '/brands/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场对比', '商业调查', '对比文章', '同类评测站', '多品牌参数表', '缺少同预算/同流量直接对比', '是', '/brands/', '是（新增6篇对比）', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场价格', '商业调查', '价格对比页', '导购博客', '仅列起步价', '未按月付/年付/一次性分表', '是', '/prices/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场套餐', '商业调查', '导购博客', '导购博客', '泛介绍套餐', '缺重置周期与倍率说明', '是', '/prices/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['便宜机场', '商业调查', '低价榜单', 'github/kerrynotes', '罗列低价入门', '未拆解低价限速与超售风险', '是', '/guide/budget-20-cny-jichang-comparison/', '是（第三轮新增）', '否', 'P0', TODAY, 'unknown', 'unknown'],
  ['性价比机场', '商业调查', '导购博客', 'kejixiaolu/tuijianvpn', '按月价推荐', '缺每GB公式与闲置浪费核算', '是', '/prices/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场购买指南', '信息/商业调查', '选购攻略', 'github指南', '注意事项清单', '缺少可逐项打勾的8项核查表', '是', '/guide/how-to-choose-jichang/', '否', '是', 'P0', TODAY, 'unknown', 'unknown'],
  ['机场月付推荐', '商业调查', '导购博客', 'kerrynotes', '强调月付避坑', '缺月付/年付/一次性系统对比', '是', '/guide/monthly-annual-onetime-plans/', '否', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场年付推荐', '商业调查', '导购博客', '同类博客', '强调低折合月价', '弱化跑路风险与折合口径说明', '是', '/guide/monthly-annual-onetime-plans/', '否（数据不足不单开薄页）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['低价机场推荐', '商业调查', '低价榜单', 'github/tuijianvpn', '10-20元推荐', '缺少全部14家≤20元统一单价对比', '是', '/guide/budget-20-cny-jichang-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场100GB套餐', '商业调查', '导购文章', 'gptvpnhelper/kerrynotes', '零散列3-4家', '缺少7家同为100GB月付拉通核查', '是', '/guide/100gb-jichang-plan-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场200GB套餐', '商业调查', '导购文章', 'kejixiaolu', '零散列大流量', '缺少150-200GB9家对比与用量测算', '是', '/guide/150gb-200gb-jichang-plan-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场流量价格', '商业调查', '比价文章', '同类博客', '仅给标价', '缺统一公式与倍率折算', '是', '/guide/how-to-calculate-per-gb-cost/', '否', '是', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场每GB多少钱', '信息/商业调查', '比价文章', '同类博客', '简单除法', '未区分月付/年付/一次性口径', '是', '/guide/how-to-calculate-per-gb-cost/', '否', '是', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场一次性套餐', '商业调查', '按量推荐页', 'ermao/kerrynotes', '推荐1-2家老牌', '缺少4家一次性横评与口径冲突拆解', '是', '/guide/onetime-jichang-4-brands-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场不限时流量', '信息/商业调查', '科普/推荐', 'clashx.pro', '解释按量计费', '未明示“不限时≠无限流量”及清理条款', '是', '/guide/what-is-lifetime-traffic-plan/', '否', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场优惠码大全', '交易', '优惠汇总页', '同类导航站', '堆砌过期优惠码', '未区分推广code与优惠码/未标待核实', '是', '/coupons/', '否', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['快狸和光速云对比', '商业调查', '品牌对比', '无专门对比页', '空白', 'Top6两家同时含月付+一次性品牌缺少横评', '是', '/guide/kuaili-vs-guangsuyun-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['极连云和光年梯对比', '商业调查', '品牌对比', '无专门对比页', '空白', '同为18元月付Top3品牌缺少核查对照', '是', '/guide/jilianyun-vs-guangnianti-comparison/', '是（第三轮新增）', '否', 'P1', TODAY, 'unknown', 'unknown'],
  ['机场流量倍率是什么', '信息', '科普/论坛帖', 'v2ex/ygbks', '概念简述', '缺倍率对每GB真实单价的算术折算表', '是', '/guide/traffic-multiplier-and-expiry-guide/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ['机场套餐到期怎么办', '操作/信息', '帮助页/博客', 'tawk.help/mahu.blog', '提示续费', '缺提前用完、续费不重置与跑路止损步骤', '是', '/guide/traffic-multiplier-and-expiry-guide/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ['机场买多少流量合适', '信息/商业调查', '选购攻略', 'github指南', '轻中重度估算', '缺结合真实月付/一次性样本的测算', '是', '/guide/150gb-200gb-jichang-plan-comparison/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ['TUN模式', '信息/操作', '官方文档/技术博客', 'metacubex.one/github', '贴YAML配置', '缺少系统代理对比与新手排障步骤', '是', '/guide/tun-mode-and-dns-routing-guide/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ['DNS分流', '信息/操作', '技术博客', 'argsment/metacubex', 'Fake-IP代码片段', '缺少国内网站异常与防泄露核验指南', '是', '/guide/tun-mode-and-dns-routing-guide/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ['Mihomo配置', '操作', '官方文档', 'metacubex.one', '参数文档', '缺少面向普通机场用户的进阶分流解释', '是', '/guide/tun-mode-and-dns-routing-guide/', '是（第三轮新增）', '否', 'P2', TODAY, 'unknown', 'unknown'],
  ...BRANDS.map((b) => [
    `${b.name}（机场/价格/评测/套餐/优惠码/流量/优缺点）`,
    '导航/商业调查',
    '品牌档案页',
    '零散评测页',
    '单页介绍',
    '缺统一报价来源与未实测边界标注',
    '是',
    `/brands/${b.slug}/`,
    '否（已有独立档案）',
    '否',
    'P2',
    TODAY,
    'unknown',
    'unknown',
  ]),
];

writeFileSync(
  'docs/growth/keyword-expansion-v3.csv',
  '\uFEFF' + [
    '搜索关键词,搜索意图,搜索结果类型,主要竞争页面,竞争页面内容结构,内容缺口,当前本站是否已有对应页面,目标URL,是否需要新建文章,是否需要扩充现有文章,优先级,研究日期,搜索量,难度KD',
    ...kwRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

console.log(`Generated updated-content-audit.csv (${updatedRows.length} articles) and keyword-expansion-v3.csv (${kwRows.length} keyword rows).`);
