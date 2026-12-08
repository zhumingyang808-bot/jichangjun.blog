// 第四轮上线前真实性核验与终审脚本（V4.0）
// 输出：
// 1. docs/final-audit/brand-fact-audit-v4.csv
// 2. docs/final-audit/affiliate-link-audit-v4.csv（含逐字符比对、全站渲染按钮核查、HTTP 可达性探测与 SPA 落地页说明）
// 3. docs/final-audit/pricing-audit-v4.csv
// 4. docs/final-audit/article-quality-audit-v4.csv
// 5. 终端输出完整汇总 JSON（含 localhost/图片alt/JSON-LD/noindex 上线前核查）
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { BRANDS, BILLING_LABEL, perGB, fmtPrice } from '../src/data/brands.ts';

const DIST = 'dist';
const SITE = 'https://jichangjun.blog';
const RAW_FILE = 'c:\\Users\\Lenovo\\Desktop\\资料\\反重力指令\\00机场品牌信息31.txt';
const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

mkdirSync('docs/final-audit', { recursive: true });
const rawText = existsSync(RAW_FILE) ? readFileSync(RAW_FILE, 'utf8') : '';

const walkHtml = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walkHtml(p) : p.endsWith('.html') ? [p] : [];
  });

const htmlFiles = walkHtml(DIST).map((f) => ({
  file: f,
  rel: relative(DIST, f).split(sep).join('/'),
  html: readFileSync(f, 'utf8'),
}));

// ---------- 1. 30家品牌真实性核验 ----------
const brandV4Rows = BRANDS.map((b) => {
  const urlExact = rawText.includes(b.affiliateUrl);
  const codeExact = !b.couponCode || rawText.toLowerCase().includes(b.couponCode.toLowerCase());
  const hasTraffic = b.entry.trafficGB !== null;
  return [
    b.rank,
    b.brandId,
    b.name,
    b.aliases.join(' / '),
    urlExact ? '原件一致' : '异常',
    b.couponCode ?? '无',
    b.couponStatus,
    b.promoNote ?? '待官方核实',
    `¥${fmtPrice(b.entry.price)}`,
    BILLING_LABEL[b.entry.billing],
    hasTraffic ? `${b.entry.trafficGB}GB` : '待官方核实',
    '待官方核实',
    b.lineType ? `${b.lineType}` : '待官方核实',
    b.nodeRegions.length ? b.nodeRegions.join('；') : '待官方核实',
    b.clientCompatibility.windows.includes('自研') ? '品牌自述有自研端/其余待官方核实' : '待官方核实',
    b.testStatus,
    b.disclosure ? '已披露' : '缺失',
    b.flags.join('；') || '无',
    b.lastVerified,
  ];
});

writeFileSync(
  'docs/final-audit/brand-fact-audit-v4.csv',
  '\uFEFF' + [
    '顺位,brandId,品牌名称,品牌别名,推广链接原件比对,优惠码,优惠码状态,优惠码适用条件,入门价格,计费周期,入门流量,流量倍率,线路类型,节点地区,客户端兼容性,实测状态,商业推广披露,待核实与冲突项,核查日期',
    ...brandV4Rows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 2. 30家推广链接专项检查（原件比对 + 渲染按钮校验 + 真实 HTTP 探测） ----------
async function probeUrl(url) {
  const isSpaHash = url.includes('#/');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': 'Mozilla/5.0' } });
    clearTimeout(timer);
    return { status: res.status, finalUrl: res.url, isSpaHash, note: isSpaHash ? 'HTTP可达，但属SPA Hash路由，注册落地页需人工/真机核验' : 'HTTP可达' };
  } catch (err) {
    clearTimeout(timer);
    return { status: 'ERR', finalUrl: '-', isSpaHash, note: `本地网络探测失败或超时(${err?.name || 'Error'})，属跨境/地区网络限制或源站波动，需人工复核` };
  }
}

const probeResults = await Promise.all(BRANDS.map((b) => probeUrl(b.affiliateUrl)));

let renderedButtonIssues = 0;
const affRows = BRANDS.map((b, idx) => {
  const urlExact = rawText.includes(b.affiliateUrl);
  const proto = b.affiliateUrl.startsWith('https://') ? 'HTTPS' : 'HTTP（原样保留）';
  const hasHash = b.affiliateUrl.includes('#/');
  const hasCode = b.affiliateUrl.includes('code=');
  // 检查全站所有渲染 HTML 中指向该品牌推广链接的 <a> 标签
  let btnCount = 0;
  let relOk = true;
  for (const f of htmlFiles) {
    for (const m of f.html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>/g)) {
      if (m[1] === b.affiliateUrl) {
        btnCount++;
        if (!/rel="[^"]*sponsored/.test(m[0]) || !/rel="[^"]*nofollow/.test(m[0]) || !/rel="[^"]*noopener/.test(m[0]) || !/target="_blank"/.test(m[0])) {
          relOk = false;
        }
      }
    }
  }
  if (!urlExact || btnCount === 0 || !relOk) renderedButtonIssues++;
  const pr = probeResults[idx];
  return [
    b.rank,
    b.name,
    b.affiliateUrl,
    urlExact ? '逐字符一致' : '不一致',
    proto,
    hasHash ? '保留(#/)' : '无',
    hasCode ? '保留(code=)' : '无',
    btnCount,
    relOk ? '合规(nofollow sponsored noopener + _blank)' : '异常',
    String(pr.status),
    pr.finalUrl,
    pr.note,
  ];
});

writeFileSync(
  'docs/final-audit/affiliate-link-audit-v4.csv',
  '\uFEFF' + [
    '顺位,品牌,原始推广链接,原件逐字符比对,协议保留,Hash路由保留,查询参数保留,全站渲染按钮数,rel与target合规,HTTP探测状态,探测落地URL,SPA与可达性核验说明',
    ...affRows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 3. 33条套餐价格终审 ----------
let pricingIssues = 0;
const pricingV4Rows = [];
for (const b of BRANDS) {
  for (const p of b.plans) {
    const sys = perGB(p);
    let check = '通过';
    let manual = '待核实';
    let annualAvg = '不适用';
    if (p.billing === 'monthly' && p.trafficGB) {
      const m = Math.round((p.price / p.trafficGB) * 1000) / 1000;
      manual = `¥${m.toFixed(3)}/GB`;
      if (sys !== m) { check = '误差'; pricingIssues++; }
    } else if (p.billing === 'onetime' && p.trafficGB) {
      const m = Math.round((p.price / p.trafficGB) * 1000) / 1000;
      manual = `¥${m.toFixed(3)}/GB（总流量口径）`;
      if (sys !== m) { check = '误差'; pricingIssues++; }
    } else if (p.billing === 'annual') {
      annualAvg = '口径待官方核实（不强算）';
      if (sys !== null) { check = '不应强算'; pricingIssues++; }
    } else {
      if (sys !== null) { check = '不应强算'; pricingIssues++; }
    }
    pricingV4Rows.push([
      b.rank,
      b.name,
      p.name ?? '入门套餐',
      BILLING_LABEL[p.billing],
      `¥${fmtPrice(p.price)}`,
      p.trafficGB ? `${p.trafficGB}GB` : '待官方核实',
      p.trafficResetCycle,
      '待官方核实',
      annualAvg,
      p.isLifetime ? '有效期与清理规则待官方核实' : '不适用',
      sys !== null ? `¥${sys.toFixed(3)}/GB` : '待官方核实',
      manual,
      b.couponCode ? `${b.couponCode}（待核实，未计入标价）` : '无',
      check,
    ]);
  }
}

writeFileSync(
  'docs/final-audit/pricing-audit-v4.csv',
  '\uFEFF' + [
    '顺位,品牌,套餐名称,计费类型,标价,流量,重置周期,流量倍率,年付折合月均,一次性有效期说明,系统每GB,人工复算每GB,优惠码折扣处理,核验状态',
    ...pricingV4Rows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 4. 56篇文章质量终审 ----------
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

const artList = [];
for (const [dir, type] of [['brands', '品牌独立评测'], ['guide', '知识与对比文章']]) {
  const base = join(DIST, dir);
  for (const e of readdirSync(base, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const html = readFileSync(join(base, e.name, 'index.html'), 'utf8');
    const url = `/${dir}/${e.name}/`;
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    const h1s = (html.match(/<h1[\s>]/g) || []).length;
    const h2s = (html.match(/<h2[\s>]/g) || []).length;
    const bodyMatch = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
    const bodyHtml = bodyMatch ? bodyMatch[1] : '';
    const faqHtml = [...html.matchAll(/<section class="[bg]faq"[^>]*>[\s\S]*?<\/section>/gi)]
      .map((x) => [...x[0].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((p) => p[1]).join(' '))
      .join(' ');
    const chars = (stripHtml(bodyHtml + ' ' + faqHtml).match(/[\u4e00-\u9fff]/g) || []).length;
    const paras = [...bodyHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((x) => stripHtml(x[1]).replace(/\s+/g, '').trim())
      .filter((t) => t.length >= 35);
    const faqParas = [...faqHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((x) => stripHtml(x[1]).replace(/\s+/g, '').trim())
      .filter((t) => t.length >= 35);
    const bodySet = new Set(paras);
    const faqCopyBody = faqParas.filter((fp) => bodySet.has(fp)).length;
    const inlinks = new Set([...bodyHtml.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1])).size;
    const hasDate = /2026-12-0[78]/.test(html);
    const hasSource = /来源|资料|核查/.test(bodyHtml);
    artList.push({ url, type, title, desc, h1s, h2s, chars, paras, faqCopyBody, inlinks, hasDate, hasSource, hasFaq: faqHtml.length > 0 });
  }
}

const pMap = new Map();
for (const a of artList) {
  for (const p of a.paras) {
    if (!pMap.has(p)) pMap.set(p, new Set());
    pMap.get(p).add(a.url);
  }
}

let articleV4Issues = 0;
const artV4Rows = artList.map((a) => {
  const selfDup = a.paras.length - new Set(a.paras).size;
  const crossDup = a.paras.filter((p) => (pMap.get(p)?.size ?? 0) > 1).length;
  const ok = a.title && a.desc && a.h1s === 1 && a.h2s >= 4 && a.chars >= 2500 && selfDup === 0 && crossDup === 0 && a.faqCopyBody === 0 && a.inlinks >= 3 && a.hasFaq && a.hasDate && a.hasSource;
  if (!ok) articleV4Issues++;
  return [
    a.title,
    a.url,
    a.type,
    a.h1s,
    a.h2s,
    a.chars,
    selfDup,
    crossDup,
    a.faqCopyBody,
    a.inlinks,
    a.hasFaq ? '有' : '缺',
    a.hasSource ? '有' : '缺',
    a.hasDate ? '有' : '缺',
    ok ? 'PASS' : '需核查',
  ];
});

writeFileSync(
  'docs/final-audit/article-quality-audit-v4.csv',
  '\uFEFF' + [
    'Title,URL,类型,H1数,H2数,有效中文字符数,篇内重复段,跨篇复制段,FAQ复制正文段,正文独立内链,独立FAQ,来源说明,更新时间,终审状态',
    ...artV4Rows.map((r) => r.map(esc).join(',')),
  ].join('\n'),
  'utf8',
);

// ---------- 5. 上线前技术与搜索引擎安全检查 ----------
let localhostRefs = 0;
let missingImgAlt = 0;
let nonNoindexPages = 0;
let badSchema = 0;
const schemaTypes = new Set();

for (const f of htmlFiles) {
  if (/localhost:|127\.0\.0\.1/.test(f.html)) localhostRefs++;
  for (const im of f.html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt="/i.test(im[0])) missingImgAlt++;
  }
  const robots = (f.html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  if (!robots.includes('noindex')) nonNoindexPages++;
  for (const sm of f.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const obj = JSON.parse(sm[1]);
      const str = JSON.stringify(obj);
      if (str.includes('AggregateRating') || str.includes('"@type":"Review"')) badSchema++;
      for (const tm of str.matchAll(/"@type":"([^"]+)"/g)) schemaTypes.add(tm[1]);
    } catch {
      badSchema++;
    }
  }
}

const http200Count = probeResults.filter((r) => typeof r.status === 'number' && r.status >= 200 && r.status < 400).length;
const httpErrCount = probeResults.length - http200Count;

console.log(JSON.stringify({
  brandsAudited: brandV4Rows.length,
  renderedButtonIssues,
  affiliateProbeHttpOk: http200Count,
  affiliateProbeErrOrTimeout: httpErrCount,
  pricingPlansAudited: pricingV4Rows.length,
  pricingIssues,
  articlesAudited: artV4Rows.length,
  articleV4Issues,
  htmlPagesChecked: htmlFiles.length,
  localhostRefs,
  missingImgAlt,
  nonNoindexPages,
  badSchema,
  schemaTypes: [...schemaTypes],
}, null, 2));
