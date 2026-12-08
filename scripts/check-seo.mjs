// 构建产物 SEO 检查：title/description/H1/canonical/robots/JSON-LD/sitemap/rss/外链 rel/站内死链
// 局限：只检查 dist 中的 HTML 静态结构，不验证 Google 富结果政策，也不检查外部链接在线状态。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const SITE = 'https://jichangjun.blog';
const errors = [];
const warns = [];
const seenTitle = new Map();
const seenDesc = new Map();

const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });

const pick = (html, re) => (html.match(re) || [])[1];

for (const file of walk(DIST)) {
  const rel = relative(DIST, file).split(sep).join('/');
  const url = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
  const html = readFileSync(file, 'utf8');
  const is404 = rel.startsWith('404');
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const robots = pick(html, /<meta name="robots" content="([^"]*)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) errors.push(`${url} 缺少 title`);
  else {
    if (seenTitle.has(title)) errors.push(`${url} title 与 ${seenTitle.get(title)} 重复`);
    seenTitle.set(title, url);
  }
  if (!desc) errors.push(`${url} 缺少 description`);
  else {
    if (seenDesc.has(desc)) errors.push(`${url} description 与 ${seenDesc.get(desc)} 重复`);
    seenDesc.set(desc, url);
  }
  if (h1s !== 1) errors.push(`${url} H1 数量为 ${h1s}`);
  if (!robots) errors.push(`${url} 缺少 robots meta`);
  const mustNoindex = is404 || url === '/search/';
  if (mustNoindex && !robots?.includes('noindex')) errors.push(`${url} 必须保持 noindex`);
  if (!mustNoindex && robots?.includes('noindex')) errors.push(`${url} 正式页面意外设置为 noindex`);
  if (!is404) {
    if (canonical !== SITE + url) errors.push(`${url} canonical 不匹配：${canonical}`);
    if (!html.includes('og:image')) errors.push(`${url} 缺少 og:image`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(m[1]);
      if (JSON.stringify(parsed).includes('AggregateRating')) {
        errors.push(`${url} JSON-LD 禁止包含 AggregateRating`);
      }
    } catch {
      errors.push(`${url} JSON-LD 解析失败`);
    }
  }
  for (const m of html.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) {
    if (m[1].startsWith(SITE)) continue;
    const tag = m[0];
    if (!/rel="[^"]*sponsored/.test(tag) || !/rel="[^"]*noopener/.test(tag)) {
      errors.push(`${url} 外链缺少 rel：${m[1]}`);
    }
  }
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const p = m[1];
    if (/\.(svg|xml|txt|png|ico|css|js|webp|jpg)$/.test(p)) {
      if (!existsSync(join(DIST, p))) errors.push(`${url} 资源不存在：${p}`);
      continue;
    }
    if (!existsSync(join(DIST, p, 'index.html')) && p !== '/') errors.push(`${url} 死链：${p}`);
  }
}

const smPath = join(DIST, 'sitemap-0.xml');
if (!existsSync(smPath)) errors.push('缺少 sitemap-0.xml');
else {
  const sm = readFileSync(smPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.some((l) => l.includes('404'))) errors.push('sitemap 包含 404');
  console.log(`sitemap URL 数量：${locs.length}`);
}
if (!existsSync(join(DIST, 'robots.txt'))) errors.push('缺少 robots.txt');
if (!existsSync(join(DIST, 'rss.xml'))) errors.push('缺少 rss.xml');

console.log(`检查页面：${seenTitle.size} | 警告：${warns.length} | 错误：${errors.length}`);
errors.forEach((e) => console.log('ERROR ' + e));
if (errors.length) process.exit(1);
