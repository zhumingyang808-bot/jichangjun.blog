// 从 src/data/brands.ts 与 src/data/guides.ts 自动导出：
// 1. docs/brand/brand-data-audit.csv（30家品牌完整核查表）
// 2. docs/seo/keyword-map.csv（完整 P0/P1/P2(30家)/P3/P4 关键词映射表，符合 §05 全部字段）
import { writeFileSync, mkdirSync } from 'node:fs';
import { BRANDS, BILLING_LABEL, perGB, fmtPrice } from '../src/data/brands.ts';
import { GUIDES } from '../src/data/guides.ts';

const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const TODAY = '2026-12-07';

// 1. docs/brand/brand-data-audit.csv
mkdirSync('docs/brand', { recursive: true });
const brandHeaders = [
  'rank', 'brandId', 'name', 'slug', 'url', 'orderType', 'entryPlan', 'billingCycle',
  'entryPriceCNY', 'entryTrafficGB', 'perGB_CNY', 'hasLifetimePlan', 'lifetimeDetail',
  'couponCode', 'couponStatus', 'affiliateUrlPreserved', 'founded', 'testStatus',
  'evidenceStatus', 'flags', 'lastVerified',
];
const brandRows = BRANDS.map((b) => {
  const g = perGB(b.entry);
  const lt = b.lifetimePackage
    ? `${b.lifetimePackage.name} ¥${fmtPrice(b.lifetimePackage.price)}/${b.lifetimePackage.trafficGB ?? '待核实'}GB`
    : '无';
  return [
    b.rank,
    b.brandId,
    b.name,
    b.slug,
    `/brands/${b.slug}/`,
    b.rank <= 6 ? '用户指定前六名' : '本项目固定随机顺序',
    b.entry.name ?? '入门套餐',
    BILLING_LABEL[b.entry.billing],
    fmtPrice(b.entry.price),
    b.entry.trafficGB ?? '待核实',
    g !== null ? g.toFixed(2) : '待核实',
    b.lifetimePackage ? '是' : '否',
    lt,
    b.couponCode ?? '无',
    b.couponStatus,
    b.affiliateUrl,
    b.founded ?? '待核实',
    b.testStatus,
    b.evidenceStatus,
    b.flags.join('；') || '无',
    b.lastVerified,
  ].map(esc).join(',');
});
writeFileSync('docs/brand/brand-data-audit.csv', '\uFEFF' + [brandHeaders.join(','), ...brandRows].join('\n'), 'utf8');

// 2. docs/seo/keyword-map.csv
mkdirSync('docs/seo', { recursive: true });
const kwHeaders = [
  'keyword', 'keywordVariant', 'searchIntent', 'priority', 'audience', 'topicCluster',
  'targetTitle', 'targetURL', 'parentPage', 'relatedPages', 'evidenceSource',
  'observedDate', 'searchVolume', 'difficulty', 'contentStatus', 'cannibalizationGroup',
];

const staticKws = [
  ['机场推荐', '机场推荐2026|好用的机场|稳定机场推荐', '商业调查', 'P0', '新手/比价用户', '推荐总榜', '机场推荐 2026：30 家机场价格速查与优惠码｜机场君', '/', '/', '/brands/|/prices/|/guide/how-to-choose-jichang/', 'Google SERP实地观察(2026-12-07)+项目定位', TODAY, 'unknown', 'unknown', 'live', 'G-recommend'],
  ['机场排行榜', '机场排名|机场榜单|机场天梯榜', '商业调查', 'P0', '全部用户', '推荐总榜', '机场推荐 2026：30 家机场价格速查与优惠码｜机场君', '/', '/', '/brands/|/about/', 'Google SERP实地观察(2026-12-07)', TODAY, 'unknown', 'unknown', 'live', 'G-recommend'],
  ['机场评测', '机场对比|机场品牌对比|机场品牌档案', '商业调查', 'P0', '比价决策者', '品牌档案', '30家机场品牌档案与深度评测汇总｜机场君', '/brands/', '/', '/|/prices/', 'Google SERP实地观察(2026-12-07)', TODAY, 'unknown', 'unknown', 'live', 'G-brands-hub'],
  ['机场价格', '机场套餐价格|便宜机场|性价比机场|低价机场推荐', '商业调查', 'P0', '性价比用户', '价格速查', '机场套餐价格对比 2026：月付、年付与一次性不限时每GB成本总表｜机场君', '/prices/', '/', '/|/guide/how-to-calculate-per-gb-cost/|/coupons/', 'Google SERP实地观察(2026-12-07)', TODAY, 'unknown', 'unknown', 'live', 'G-price'],
  ['机场优惠码', '机场优惠码大全|机场折扣码', '交易/商业调查', 'P0', '准备下单用户', '优惠码', '2026机场优惠码记录（15家）：使用方法与核实清单｜机场君', '/coupons/', '/', '/prices/|/guide/how-to-use-jichang-coupon/', '项目品牌资料(15家优惠码)', TODAY, 'unknown', 'unknown', 'live', 'G-coupon'],
  ['机场怎么选', '机场购买指南|机场新手推荐|机场备用方案', '商业调查/信息', 'P0', '新手用户', '选购指南', '机场怎么选？购买前必须核实的8项关键指标与避坑清单｜机场君', '/guide/how-to-choose-jichang/', '/guide/', '/prices/|/guide/monthly-annual-onetime-plans/', '项目定位+通用框架', TODAY, 'unknown', 'unknown', 'live', 'G-choose'],
  ['月付机场推荐', '年付机场推荐|月付还是年付', '商业调查', 'P1', '新手/比价用户', '价格与周期', '机场月付、年付和一次性套餐有什么区别？优缺点与适用人群对比｜机场君', '/guide/monthly-annual-onetime-plans/', '/guide/', '/prices/|/guide/what-is-lifetime-traffic-plan/', 'Google SERP实地观察(2026-12-07)', TODAY, 'unknown', 'unknown', 'live', 'G-cycle'],
  ['不限时机场套餐', '一次性流量套餐|按量计费机场', '商业调查/信息', 'P1', '轻度/备用用户', '价格与周期', '机场不限时流量包是什么？有效期、清理规则与一次性套餐避坑｜机场君', '/guide/what-is-lifetime-traffic-plan/', '/guide/', '/prices/#onetime|/brands/kuaili/|/brands/guangsuyun/|/brands/lingmao/|/brands/u1s1/', 'Google SERP实地观察(2026-12-07)', TODAY, 'unknown', 'unknown', 'live', 'G-onetime'],
  ['机场每GB价格', '机场套餐性价比|机场流量对比', '商业调查/信息', 'P1', '性价比用户', '价格与周期', '机场每GB成本怎么算？月付、年付、一次性套餐公式与比价陷阱｜机场君', '/guide/how-to-calculate-per-gb-cost/', '/guide/', '/prices/|/guide/how-to-choose-jichang/', '项目定位+报价数据', TODAY, 'unknown', 'unknown', 'live', 'G-pergb'],
];

const brandKws = BRANDS.map((b) => [
  `${b.name}机场`,
  `${b.name}评测|${b.name}价格|${b.name}套餐|${b.name}优惠码|${b.name}官网|${b.name}优缺点`,
  '导航/商业调查',
  'P2',
  '品牌查询者',
  '品牌独立档案',
  `${b.name}怎么样？2026套餐价格、优惠码与资料核查｜机场君`,
  `/brands/${b.slug}/`,
  '/brands/',
  '/prices/|/coupons/|/guide/how-to-choose-jichang/',
  '项目专属品牌资料(00机场品牌信息31.txt)',
  TODAY,
  'unknown',
  'unknown',
  'live',
  `G-brand-${b.slug}`,
]);

const guideKws = GUIDES.filter(
  (g) => !['how-to-choose-jichang', 'monthly-annual-onetime-plans', 'what-is-lifetime-traffic-plan', 'how-to-calculate-per-gb-cost'].includes(g.slug),
).map((g) => [
  g.primaryKeyword,
  g.title,
  g.group === 'clients' || g.group === 'troubleshooting' ? '操作' : '信息',
  g.group === 'clients' || g.group === 'troubleshooting' ? 'P3' : 'P4',
  g.group === 'basics' ? '新手' : '进阶/通用用户',
  g.groupName,
  g.seoTitle,
  `/guide/${g.slug}/`,
  '/guide/',
  '/guide/|/prices/|/brands/',
  'SERP观察+通用知识库框架',
  TODAY,
  'unknown',
  'unknown',
  'live',
  `G-guide-${g.slug}`,
]);

const allKws = [...staticKws, ...brandKws, ...guideKws].map((r) => r.map(esc).join(','));
writeFileSync('docs/seo/keyword-map.csv', '\uFEFF' + [kwHeaders.join(','), ...allKws].join('\n'), 'utf8');
console.log(`Generated brand-data-audit.csv (${BRANDS.length} brands) and keyword-map.csv (${allKws.length} keyword groups).`);
