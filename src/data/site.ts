// 站点级配置：所有页面的品牌、域名、分类导航与默认 SEO 从这里读取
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

export interface NavGroup {
  heading: string;
  items: NavItem[];
}

export interface TopNavEntry {
  label: string;
  href: string;
  mega?: boolean;
  groups?: NavGroup[];
}

// 顶部分类导航：直接聚合机场推荐、价格优惠、分门别类的全部知识库文章标题、搜索与关于
export const TOP_NAV: TopNavEntry[] = [
  {
    label: '机场推荐',
    href: '/recommend/',
    groups: [
      {
        heading: '榜单与档案',
        items: [
          { label: '2026 机场推荐专题', href: '/recommend/' },
          { label: '30家机场品牌档案', href: '/brands/' },
          { label: '首页六张便签', href: '/#picks' },
          { label: '快狸 vs 光速云对比', href: '/guide/kuaili-vs-guangsuyun-comparison/' },
          { label: '极连云 vs 光年梯对比', href: '/guide/jilianyun-vs-guangnianti-comparison/' },
        ],
      },
    ],
  },
  {
    label: '价格与优惠',
    href: '/prices/',
    groups: [
      {
        heading: '比价与查码',
        items: [
          { label: '30家套餐价格对比与计算器', href: '/prices/' },
          { label: '15家机场优惠码汇总', href: '/coupons/' },
          { label: '20元以下低价套餐对比', href: '/guide/budget-20-cny-jichang-comparison/' },
          { label: '100GB月付套餐价格比较', href: '/guide/100gb-jichang-plan-comparison/' },
          { label: '150GB-200GB大流量对比', href: '/guide/150gb-200gb-jichang-plan-comparison/' },
          { label: '4家一次性流量包横评', href: '/guide/onetime-jichang-4-brands-comparison/' },
        ],
      },
    ],
  },
  {
    label: '知识库',
    href: '/guide/',
    mega: true,
    groups: [
      {
        heading: '入门基础',
        items: [
          { label: '机场是什么？订阅与节点关系', href: '/guide/what-is-jichang/' },
          { label: '机场、VPN和代理的区别', href: '/guide/jichang-vs-vpn-proxy/' },
          { label: '订阅链接与YAML配置区别', href: '/guide/what-is-subscription-link/' },
        ],
      },
      {
        heading: '选购与计费',
        items: [
          { label: '机场怎么选？8项关键指标', href: '/guide/how-to-choose-jichang/' },
          { label: '月付、年付和一次性区别', href: '/guide/monthly-annual-onetime-plans/' },
          { label: '每GB成本怎么算与比价法', href: '/guide/how-to-calculate-per-gb-cost/' },
          { label: '不限时流量包与使用限制', href: '/guide/what-is-lifetime-traffic-plan/' },
          { label: '机场优惠码怎么使用', href: '/guide/how-to-use-jichang-coupon/' },
          { label: '流量倍率与套餐到期处理', href: '/guide/traffic-multiplier-and-expiry-guide/' },
        ],
      },
      {
        heading: '线路与指标',
        items: [
          { label: '节点数量越多越好吗？', href: '/guide/does-more-nodes-mean-better/' },
          { label: 'IEPL、IPLC、BGP和CN2区别', href: '/guide/iepl-iplc-bgp-cn2-differences/' },
          { label: '中转、直连与专线区别', href: '/guide/relay-direct-dedicated-line/' },
          { label: '延迟、带宽、丢包和抖动', href: '/guide/latency-bandwidth-packet-loss-jitter/' },
          { label: '机场线路稳定性怎么看？', href: '/guide/how-to-judge-line-stability/' },
        ],
      },
      {
        heading: '客户端与排障',
        items: [
          { label: 'Clash Verge Rev 导入指南', href: '/guide/clash-verge-rev-windows-guide/' },
          { label: 'Shadowrocket 小火箭指南', href: '/guide/shadowrocket-iphone-guide/' },
          { label: 'v2rayN Windows 配置指南', href: '/guide/v2rayn-windows-guide/' },
          { label: 'TUN模式与DNS分流进阶', href: '/guide/tun-mode-and-dns-routing-guide/' },
          { label: '订阅更新失败逐步排查', href: '/guide/subscription-update-failed-fix/' },
          { label: '节点超时与晚高峰排查', href: '/guide/node-timeout-evening-peak-fix/' },
        ],
      },
    ],
  },
  { label: '搜索', href: '/search/' },
  {
    label: '关于',
    href: '/about/',
    groups: [
      {
        heading: '站点说明',
        items: [
          { label: '关于机场君与编辑方法', href: '/about/' },
          { label: '商业推广披露', href: '/disclosure/' },
        ],
      },
    ],
  },
];

// 移动端底部快捷 Tab 栏
export const NAV: NavItem[] = [
  { label: '机场推荐', short: '推荐', href: '/recommend/' },
  { label: '价格对比', short: '价格', href: '/prices/' },
  { label: '知识库', short: '知识库', href: '/guide/' },
  { label: '站内搜索', short: '搜索', href: '/search/' },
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
