// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式域名：无 www、强制尾斜杠，与 Canonical 保持一致
export default defineConfig({
  site: 'https://jichangjun.blog',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // 404 与站内搜索页不进入 sitemap
      filter: (page) => !page.includes('/404') && !page.includes('/search/'),
      changefreq: 'weekly',
      lastmod: new Date('2026-12-07'),
    }),
  ],
});
