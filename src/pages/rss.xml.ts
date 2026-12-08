import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { GUIDES } from '../data/guides';
import { BRANDS } from '../data/brands';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const pubDate = new Date(`${SITE.dataAsOf}T00:00:00+08:00`).toUTCString();
  const items = [
    ...GUIDES.map((g) => ({
      title: g.title,
      link: `${SITE.url}/guide/${g.slug}/`,
      desc: g.description,
    })),
    ...BRANDS.map((b) => ({
      title: `${b.name}机场档案与套餐资料核查`,
      link: `${SITE.url}/brands/${b.slug}/`,
      desc: `${b.name}入门价与优惠码记录，资料核查日期 ${b.lastVerified}，本站尚未独立实测。`,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${SITE.url}/</link>
    <description>${esc(SITE.description)}</description>
    <language>${SITE.lang}</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
${items
  .map(
    (it) => `    <item>
      <title>${esc(it.title)}</title>
      <link>${it.link}</link>
      <guid>${it.link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${esc(it.desc)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
