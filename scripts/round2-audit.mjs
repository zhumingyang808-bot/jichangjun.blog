// 第二轮全站深度审计脚本：
// 覆盖 §02 品牌逐家核查、§03 48篇文章质量与相似度审计、§04 关键词覆盖、
// §05 价格公式复算、§06 Sitemap与索引、§07 全站内链与孤立页、§09 全部57路由实测
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { BRANDS, BILLING_LABEL, perGB, fmtPrice } from '../src/data/brands.ts';
import { GUIDES } from '../src/data/guides.ts';

const DIST = 'dist';
const SITE = 'https://jichangjun.blog';
const RAW_FILE = 'c:\\Users\\Lenovo\\Desktop\\资料\\反重力指令\\00机场品牌信息31.txt';
const BASE_URL = 'http://localhost:4322';
const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

mkdirSync('docs/audit', { recursive: true });

// 读取原始品牌文件（只读）
const rawText = existsSync(RAW_FILE) ? readFileSync(RAW_FILE, 'utf8') : '';

// ---------- 1. §02 30家品牌逐家核查 ----------
const expectedTop6 = ['快狸', '极连云', '光年梯', '大佬云', '光速云', '暮光加速'];
const expectedRest = [
  '跨界', 'EdgeNova', '榴莲云', '闪跃', '梯子云 LadderCloud', '灵猫', '浪网 WaveNet',
  '云界线', '逐光云', '灵动云', '环球梯', '二猫云', '飞V', '隐形人', '唯兔云',
  '星岛梦', '微风', '神行加速', '速界', '无忧链接', '闪电鼠', '全球云', '飞猫', 'U1S1',
];
const expectedOrder = [...expectedTop6, ...expectedRest];

const brandAuditRows = [];
let brandIssues = 0;

for (let i = 0; i < BRANDS.length; i++) {
  const b = BRANDS[i];
  const mdPath = `src/content/brands/${b.slug}.md`;
  const md = existsSync(mdPath) ? readFileSync(mdPath, 'utf8') : '';
  const rankOk = b.rank === i + 1 && b.name === expectedOrder[i];
  const urlInRaw = rawText ? rawText.includes(b.affiliateUrl) : false;
  const codeInRaw = !b.couponCode || (rawText ? rawText.toLowerCase().includes(b.couponCode.toLowerCase()) : false);
  const priceInMd = md.includes(fmtPrice(b.entry.price));
  const falseTestClaim = /本站实测(速度|延迟|下载|解锁|结果)|经本站独立实测通过/.test(md);
  const hasUnverifiedLabel = /本站尚未独立实测/.test(md);
  const crossMix = BRANDS.filter((other) => other.slug !== b.slug && md.includes(other.affiliateUrl)).length;
  const issues = [];
  if (!rankOk) issues.push(`顺位或名称不符(预期:${expectedOrder[i]})`);
  if (!urlInRaw) issues.push('推广链接未在原始文件中原样匹配');
  if (!codeInRaw) issues.push('优惠码未在原始文件中匹配');
  if (!priceInMd) issues.push('正文未包含入门标价');
  if (falseTestClaim) issues.push('疑似误用实测表述');
  if (!hasUnverifiedLabel) issues.push('缺少“本站尚未独立实测”标注');
  if (crossMix > 0) issues.push(`疑似混入其他品牌推广链接(${crossMix})`);
  if (issues.length) brandIssues++;

  brandAuditRows.push([
    b.rank,
    b.name,
    b.slug,
    rankOk ? '正确' : '异常',
    urlInRaw ? '完全一致' : '异常',
    b.couponCode ? `${b.couponCode}（${b.couponStatus}）` : '无',
    `¥${fmtPrice(b.entry.price)}/${BILLING_LABEL[b.entry.billing]}`,
    b.entry.trafficGB ? `${b.entry.trafficGB}GB` : '待核实',
    b.lifetimePackage ? `有（¥${fmtPrice(b.lifetimePackage.price)}/${b.lifetimePackage.trafficGB}GB）` : '无',
    b.lineType ? '品牌自述' : '待核实',
    b.nodeRegions.length ? '品牌自述' : '待核实',
    b.clientCompatibility.windows.includes('待核实') ? '待核实' : '部分自述/待核实',
    falseTestClaim ? '异常' : '无误用（已标未实测）',
    crossMix === 0 ? '无混用' : '异常',
    issues.join('；') || '通过',
    b.flags.join('；') || '无',
  ]);
}

writeFileSync(
  'docs/audit/brand-fact-audit.csv',
  '\uFEFF' + [
    '顺位,品牌名,Slug,名称与顺位核查,推广链接与原件比对,优惠码及状态,入门价格与周期,入门流量,一次性套餐,线路来源,节点来源,客户端兼容性依据,实测表述核查,跨品牌混用核查,核查结论,待核实事项',
    ...brandAuditRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 2. §03 48篇文章质量与跨篇相似度审计 ----------
function stripHtml(h) {
  return h
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<h[1-6][\s\S]*?<\/h[1-6]>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
}

function getParagraphs(html) {
  const m = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
  if (!m) return [];
  return [...m[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((x) => stripHtml(x[1]).replace(/\s+/g, '').trim())
    .filter((t) => t.length >= 35);
}

const articleEntries = [];
for (const [dir, type] of [['brands', '品牌独立评测'], ['guide', '知识库文章']]) {
  const base = join(DIST, dir);
  for (const e of readdirSync(base, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const html = readFileSync(join(base, e.name, 'index.html'), 'utf8');
    const url = `/${dir}/${e.name}/`;
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, '').trim();
    const bodyMatch = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
    const bodyHtml = bodyMatch ? bodyMatch[1] : '';
    const faqHtml = [...html.matchAll(/<section class="[bg]faq"[^>]*>[\s\S]*?<\/section>/gi)]
      .map((x) => [...x[0].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((p) => p[1]).join(' '))
      .join(' ');
    const chars = (stripHtml(bodyHtml + ' ' + faqHtml).match(/[\u4e00-\u9fff]/g) || []).length;
    const paras = getParagraphs(html);
    const inlinks = new Set([...bodyHtml.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1])).size;
    const hasFaq = /<section class="[bg]faq"/.test(html);
    const hasDate = /2026-12-07/.test(html);
    const hasSource = /来源|资料|核查/.test(bodyHtml);
    const hasFakeExp = /亲测极速|我用了半年非常稳|实测秒开4K/.test(bodyHtml);
    articleEntries.push({ url, slug: e.name, type, h1, chars, paras, inlinks, hasFaq, hasDate, hasSource, hasFakeExp });
  }
}

// 计算跨篇完全相同段落数（检测机械复制）
const paraOwner = new Map();
for (const a of articleEntries) {
  for (const p of a.paras) {
    if (!paraOwner.has(p)) paraOwner.set(p, new Set());
    paraOwner.get(p).add(a.url);
  }
}

const qualityRows = articleEntries.map((a) => {
  const sharedParas = a.paras.filter((p) => (paraOwner.get(p)?.size ?? 0) > 1).length;
  const selfDups = a.paras.length - new Set(a.paras).size;
  const ok = a.chars >= 2500 && selfDups === 0 && sharedParas === 0 && a.inlinks >= 3 && a.hasFaq && a.hasDate && a.hasSource && !a.hasFakeExp;
  return [
    a.h1,
    a.url,
    a.type,
    a.chars,
    a.chars >= 2500 ? '达标' : '不达标',
    selfDups,
    sharedParas,
    a.inlinks,
    a.hasFaq ? '有' : '缺',
    a.hasSource ? '有' : '缺',
    a.hasDate ? '2026-12-07' : '缺',
    a.hasFakeExp ? '发现疑似虚构体验' : '无',
    ok ? 'PASS' : '需关注',
  ];
});

writeFileSync(
  'docs/audit/article-quality-audit.csv',
  '\uFEFF' + [
    '文章标题,URL,类型,有效中文字符数,字数达标,篇内重复段落,跨篇复制段落,正文独立内链数,独立FAQ,资料来源,更新时间,虚构体验检查,综合状态',
    ...qualityRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 3. §05 价格数据库与公式人工复算 ----------
const pricingRows = [];
let priceFormulaErrors = 0;
for (const b of BRANDS) {
  for (const p of b.plans) {
    const fnVal = perGB(p);
    let manualPerGb = '待核实';
    let annualMonthly = '不适用';
    let checkStatus = '通过';

    if (p.billing === 'monthly') {
      if (p.trafficGB) {
        const expected = Math.round((p.price / p.trafficGB) * 1000) / 1000;
        manualPerGb = `¥${expected.toFixed(3)}/GB`;
        if (fnVal !== expected) { checkStatus = '公式偏差'; priceFormulaErrors++; }
      }
    } else if (p.billing === 'onetime') {
      if (p.trafficGB) {
        const expected = Math.round((p.price / p.trafficGB) * 1000) / 1000;
        manualPerGb = `¥${expected.toFixed(3)}/GB（按总流量）`;
        if (fnVal !== expected) { checkStatus = '公式偏差'; priceFormulaErrors++; }
      }
    } else if (p.billing === 'annual') {
      annualMonthly = '口径待核实（原件写作8元/66gb）';
      if (fnVal !== null) { checkStatus = '未明口径不应强算'; priceFormulaErrors++; }
    } else {
      if (fnVal !== null) { checkStatus = '未知周期不应强算'; priceFormulaErrors++; }
    }

    pricingRows.push([
      b.rank,
      b.name,
      p.name ?? '入门套餐',
      BILLING_LABEL[p.billing],
      `¥${fmtPrice(p.price)}`,
      p.trafficGB ? `${p.trafficGB}GB` : '待核实',
      p.trafficResetCycle,
      annualMonthly,
      fnVal !== null ? `¥${fnVal.toFixed(3)}/GB` : '待核实',
      manualPerGb,
      b.couponCode ? `${b.couponCode}（${b.couponStatus}，未计入标价）` : '无',
      checkStatus,
    ]);
  }
}

writeFileSync(
  'docs/audit/pricing-calculation-audit.csv',
  '\uFEFF' + [
    '顺位,品牌,套餐名称,计费周期,标价,流量,流量重置周期,年付折合月价,系统计算每GB,人工复算每GB,优惠码状态,复算状态',
    ...pricingRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 4. §06 Sitemap与索引 + §07 全站内链与孤立页 ----------
const walkHtml = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walkHtml(p) : p.endsWith('.html') ? [p] : [];
  });

const smXml = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
const smSet = new Set([...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

const allPages = [];
const inboundMap = new Map();
const outboundMap = new Map();

for (const file of walkHtml(DIST)) {
  const rel = relative(DIST, file).split(sep).join('/');
  const url = rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  const absUrl = url === '/404.html' ? `${SITE}/404/` : `${SITE}${url}`;
  const inSitemap = smSet.has(absUrl);

  // 收集站内页面链接
  const out = new Set();
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const target = m[1];
    if (/\.(svg|xml|txt|png|ico|css|js|webp|jpg)$/.test(target)) continue;
    out.add(target);
    if (!inboundMap.has(target)) inboundMap.set(target, new Set());
    inboundMap.get(target).add(url);
  }
  outboundMap.set(url, out);

  let reason = '开发期全站保持 noindex，上线开放索引后应允许索引';
  let prodPolicy = '上线后允许索引';
  if (url === '/404.html') {
    prodPolicy = '永久 noindex（排除出 Sitemap）';
    reason = '404 错误页不应被搜索引擎收录';
  } else if (url === '/search/') {
    prodPolicy = '永久 noindex（排除出 Sitemap）';
    reason = '站内搜索结果页，避免抓取无限参数与薄内容';
  }

  allPages.push({ url, absUrl, title, desc, h1s, canonical, robots, inSitemap, prodPolicy, reason });
}

writeFileSync(
  'docs/audit/sitemap-index-audit.csv',
  '\uFEFF' + [
    '页面URL,完整URL,当前Robots(开发保护),是否在Sitemap中,Canonical是否正确,正式上线索引策略,排除/收录原因',
    ...allPages.map((p) =>
      [
        p.url,
        p.absUrl,
        p.robots,
        p.inSitemap ? '是' : '否',
        p.canonical === p.absUrl ? '正确' : `不匹配(${p.canonical})`,
        p.prodPolicy,
        p.reason,
      ].map(esc).join(','),
    ),
  ].join('\n'),
  'utf8',
);

const linkRows = allPages.map((p) => {
  const ins = inboundMap.get(p.url)?.size ?? 0;
  const outs = outboundMap.get(p.url)?.size ?? 0;
  const isOrphan = p.url !== '/404.html' && p.url !== '/' && ins === 0;
  return [p.url, ins, outs, isOrphan ? '是（孤立页）' : '否', isOrphan ? '需补充入口' : '正常'];
});
writeFileSync(
  'docs/audit/internal-link-audit.csv',
  '\uFEFF' + [
    '页面URL,入链页面数,出链页面数,是否孤立页,状态',
    ...linkRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 5. §04 关键词覆盖审计 ----------
const targetKws = [
  ['机场推荐', 'P0大词', '/', '首页'],
  ['机场排行榜', 'P0大词', '/', '首页（六张便签）'],
  ['机场排名', 'P0大词', '/', '首页（六张便签）'],
  ['机场评测', 'P0大词', '/brands/', '30家品牌档案总览'],
  ['机场对比', 'P0大词', '/brands/', '30家品牌档案总览 + /prices/'],
  ['机场价格', 'P0大词', '/prices/', '套餐价格对比页'],
  ['机场套餐', 'P0大词', '/prices/', '套餐价格对比页'],
  ['便宜机场', 'P0大词', '/prices/', '套餐价格对比页'],
  ['性价比机场', 'P0大词', '/prices/', '套餐价格对比页'],
  ['机场优惠码', 'P0大词', '/coupons/', '15家优惠码记录页'],
  ['机场购买指南', 'P0大词', '/guide/how-to-choose-jichang/', '选购指标长文'],
  ['机场怎么选', 'P0大词', '/guide/how-to-choose-jichang/', '选购指标长文'],
  ['月付机场', '中腰部/长尾', '/guide/monthly-annual-onetime-plans/', '三种计费周期长文 + /prices/#monthly'],
  ['年付机场', '中腰部/长尾', '/guide/monthly-annual-onetime-plans/', '三种计费周期长文 + /prices/#annual'],
  ['一次性机场套餐', '中腰部/长尾', '/guide/what-is-lifetime-traffic-plan/', '不限时流量包长文 + /prices/#onetime'],
  ['不限时流量', '中腰部/长尾', '/guide/what-is-lifetime-traffic-plan/', '不限时流量包长文'],
  ['机场每GB成本', '中腰部/长尾', '/guide/how-to-calculate-per-gb-cost/', '每GB成本公式长文 + /prices/计算器'],
  ['机场优惠码怎么使用', '中腰部/长尾', '/guide/how-to-use-jichang-coupon/', '优惠码使用长文'],
  ['机场套餐如何比较', '中腰部/长尾', '/guide/how-to-calculate-per-gb-cost/', '每GB成本公式长文'],
  ['机场订阅是什么', '中腰部/长尾', '/guide/what-is-subscription-link/', '订阅链接长文'],
  ['Clash订阅导入', '中腰部/长尾', '/guide/clash-verge-rev-windows-guide/', 'Clash Verge Rev指南'],
  ['Shadowrocket订阅', '中腰部/长尾', '/guide/shadowrocket-iphone-guide/', 'Shadowrocket指南'],
  ['机场节点超时', '中腰部/长尾', '/guide/node-timeout-evening-peak-fix/', '节点超时与晚高峰排查长文'],
];

const kwAuditRows = targetKws.map(([kw, tier, url, desc]) => {
  const file = url === '/' ? join(DIST, 'index.html') : join(DIST, url.slice(1), 'index.html');
  const html = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, '').trim();
  const inTitle = title.includes(kw.replace(/怎么使用|如何比较/, '').slice(0, 4));
  const inBody = html.includes(kw.slice(0, 4));
  return [kw, tier, url, desc, title, h1, inTitle ? '是' : '部分/语义覆盖', inBody ? '已覆盖' : '待加强', 'unknown', 'unknown', '2026-12-07'];
});
writeFileSync(
  'docs/audit/keyword-coverage-audit.csv',
  '\uFEFF' + [
    '目标关键词,层级,主承接URL,页面角色,当前Title,当前H1,Title覆盖,正文覆盖,搜索量,难度KD,核查日期',
    ...kwAuditRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 6. §09 全部57个路由 HTTP 实时检查 ----------
const routeRows = [];
let routeFails = 0;
for (const p of allPages) {
  const reqPath = p.url === '/404.html' ? '/non-existent-audit-404-check/' : p.url;
  let status = 0;
  let bytes = 0;
  let httpOk = false;
  try {
    const res = await fetch(BASE_URL + reqPath);
    status = res.status;
    const text = await res.text();
    bytes = Buffer.byteLength(text, 'utf8');
    httpOk = p.url === '/404.html' ? status === 404 : status === 200 && bytes > 1500;
  } catch (err) {
    status = -1;
  }
  const ok = httpOk && p.title.length > 0 && p.desc.length > 0 && p.h1s === 1 && p.canonical === p.absUrl;
  if (!ok) routeFails++;
  routeRows.push([
    p.url,
    reqPath,
    status,
    bytes,
    p.title,
    p.h1s,
    p.canonical === p.absUrl ? '正确' : '异常',
    p.robots,
    outboundMap.get(p.url)?.size ?? 0,
    ok ? 'PASS' : 'FAIL',
  ]);
}
writeFileSync(
  'docs/audit/route-audit.csv',
  '\uFEFF' + [
    '生成路由,实测路径,HTTP状态,响应字节,Title,H1数量,Canonical,Robots,站内出链数,结果',
    ...routeRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// 汇总输出
const sharedParaPages = qualityRows.filter((r) => r[6] > 0).length;
const orphanCount = linkRows.filter((r) => r[3].startsWith('是')).length;
console.log(JSON.stringify({
  brandsChecked: brandAuditRows.length,
  brandIssues,
  articlesChecked: qualityRows.length,
  articlesPassed: qualityRows.filter((r) => r[12] === 'PASS').length,
  sharedParaPages,
  pricingRowsChecked: pricingRows.length,
  priceFormulaErrors,
  totalPages: allPages.length,
  sitemapUrls: smSet.size,
  orphanCount,
  routeFails,
}, null, 2));
