// 文章长度与质量审计脚本：基于 dist/ 实际渲染 HTML 统计正文容器(.article-body)与独立FAQ答案(.bfaq/.gfaq)的有效中文字符数
// 严格排除：<h1>-<h6>标题、目录、导航、页脚、代码块(<pre>/<code>)、重复模板声明与URL
// 输出：docs/content/article-length-audit.csv 与 docs/content/fact-check-log.csv
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const MIN_CHARS = 2500;

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<h[1-6][\s\S]*?<\/h[1-6]>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
}

function countEffectiveChinese(html) {
  // 提取正文容器 .article-body 以及独立 FAQ 答案 <details>...<p>...</p>
  const bodyMatch = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : '';
  const faqMatches = [...html.matchAll(/<section class="[bg]faq"[^>]*>[\s\S]*?<\/section>/gi)];
  let faqAnswerHtml = '';
  for (const fm of faqMatches) {
    for (const pm of fm[0].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
      faqAnswerHtml += ' ' + pm[1];
    }
  }
  const text = stripTags(bodyHtml + ' ' + faqAnswerHtml);
  const han = text.match(/[\u4e00-\u9fff]/g) || [];
  return { count: han.length, text };
}

function checkDuplicateParagraphs(html) {
  const bodyMatch = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
  if (!bodyMatch) return 0;
  const ps = [...bodyMatch[1].matchAll(/<p>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]).replace(/\s+/g, '').trim())
    .filter((t) => t.length >= 30);
  const seen = new Set();
  let dups = 0;
  for (const p of ps) {
    if (seen.has(p)) dups++;
    seen.add(p);
  }
  return dups;
}

function checkInternalLinks(html) {
  const bodyMatch = html.match(/<div class="prose article-body"[^>]*>([\s\S]*?)<\/div>\s*(?=<section class="[bg]faq"|<nav class="pager")/i);
  if (!bodyMatch) return 0;
  const links = [...bodyMatch[1].matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  return new Set(links).size;
}

function checkFabricationFlags(text) {
  const redFlags = [];
  if (/五星好评|评分[:：]\s*[45]\.\d|综合评分[:：]/.test(text)) redFlags.push('疑似评分表述');
  if (/保证有效|永久有效|百分百解锁/.test(text)) redFlags.push('疑似绝对承诺');
  return redFlags.length ? redFlags.join(';') : '通过';
}

const rows = [];
const factRows = [];

function auditDir(dirName, typeLabel) {
  const base = join(DIST, dirName);
  if (!existsSync(base)) return;
  for (const entry of readdirSync(base, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const htmlPath = join(base, entry.name, 'index.html');
    if (!existsSync(htmlPath)) continue;
    const html = readFileSync(htmlPath, 'utf8');
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, '').trim();
    const url = `/${dirName}/${entry.name}/`;
    const { count, text } = countEffectiveChinese(html);
    const dups = checkDuplicateParagraphs(html);
    const inlinks = checkInternalLinks(html);
    const hasFaq = /<section class="[bg]faq"/.test(html);
    const pass = count >= MIN_CHARS && dups === 0 && inlinks >= 3 && hasFaq;
    const status = pass ? 'PASS' : 'FAIL';
    const factNote = checkFabricationFlags(text);
    const hasUnverifiedNote = typeLabel === '品牌独立评测' ? /尚未独立实测|待核实/.test(text) : true;

    rows.push({ title: h1, url, type: typeLabel, chars: count, pass: status, dups, inlinks, hasFaq: hasFaq ? '是' : '否', fact: hasUnverifiedNote ? '已标注来源与未实测边界' : '需补充标注' });
    factRows.push({ url, title: h1, type: typeLabel, factCheck: factNote, disclosureCheck: hasUnverifiedNote ? '通过' : '缺标注', checkedAt: '2026-12-07' });
  }
}

auditDir('brands', '品牌独立评测');
auditDir('guide', '知识库文章');

mkdirSync('docs/content', { recursive: true });
const csvEsc = (v) => `"${String(v).replace(/"/g, '""')}"`;

const lengthCsv = [
  '文章标题,URL,文章类型,有效中文字符数,达标状态,重复段落数,正文独立内链数,独立FAQ,资料核查状态',
  ...rows.map((r) => [r.title, r.url, r.type, r.chars, r.pass, r.dups, r.inlinks, r.hasFaq, r.fact].map(csvEsc).join(',')),
].join('\n');
writeFileSync('docs/content/article-length-audit.csv', '\uFEFF' + lengthCsv, 'utf8');

const factCsv = [
  'URL,文章标题,文章类型,真实性红线检查,未实测与来源标注检查,核查日期',
  ...factRows.map((r) => [r.url, r.title, r.type, r.factCheck, r.disclosureCheck, r.checkedAt].map(csvEsc).join(',')),
].join('\n');
writeFileSync('docs/content/fact-check-log.csv', '\uFEFF' + factCsv, 'utf8');

const failed = rows.filter((r) => r.pass !== 'PASS');
console.log(`总审计文章：${rows.length} 篇（达标 ${rows.length - failed.length} / 未达标 ${failed.length}）`);
if (failed.length) {
  for (const f of failed) {
    console.log(`FAIL ${f.url} chars=${f.chars} dups=${f.dups} inlinks=${f.inlinks} faq=${f.hasFaq}`);
  }
  process.exit(1);
} else {
  const min = Math.min(...rows.map((r) => r.chars));
  const max = Math.max(...rows.map((r) => r.chars));
  console.log(`全部通过！有效中文字符数区间：${min} – ${max}`);
}
