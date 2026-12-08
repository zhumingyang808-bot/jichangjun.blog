// 站点级配置：所有页面的品牌、域名、默认 SEO 从这里读取
export const SITE = {
  name: '机场君',
  nameEn: 'JichangJun',
  url: 'https://jichangjun.blog',
  locale: 'zh_CN',
  lang: 'zh-CN',
  slogan: '先看清，再下单。',
  description:
    '机场君提供机场推荐、30家机场入门价速查、月付/年付/一次性套餐对比、优惠码记录、品牌独立档案与科学上网选购知识库。报价透明、来源清晰，推荐顺序为商业展示顺序，非实测排名。',
  ogImage: '/og-cover.svg',
  themeColor: '#12463A',
  // 经负责人明确授权正式开放搜索引擎索引（/404/ 与 /search/ 仍保持永久 noindex）
  devNoindex: false,
  dataAsOf: '2026-12-07',
  publishedAt: '2026-12-07',
} as const;

export type NavItem = { label: string; href: string; short?: string };

// 冻结现有导航名称与排列（不新增一级导航）
export const NAV: NavItem[] = [
  { label: '六张便签', short: '榜单', href: '/#picks' },
  { label: '价格速查', short: '价格', href: '/#prices' },
  { label: '选购问答', short: '问答', href: '/#faq' },
  { label: '关于机场君', short: '关于', href: '/about/' },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: '机场推荐专题', href: '/recommend/' },
  { label: '30家品牌档案', href: '/brands/' },
  { label: '套餐价格对比', href: '/prices/' },
  { label: '优惠码记录', href: '/coupons/' },
  { label: '选购与知识库', href: '/guide/' },
  { label: '站内搜索', href: '/search/' },
  { label: '关于机场君与评测方法', href: '/about/' },
  { label: '推广披露', href: '/disclosure/' },
  { label: 'RSS 订阅', href: '/rss.xml' },
];
