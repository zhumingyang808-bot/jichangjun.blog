/**
 * 机场君 30 家品牌唯一事实源（项目专属，仅限 jichangjun.blog）
 * 来源：用户资料 00机场品牌信息31.txt，读取日期 2026-12-07
 * 固定排名：1–6 名为用户指定顺序，7–30 名为本项目指定固定随机顺序（不得动态刷新随机）。
 * 商业展示顺序 ≠ 本站实测排名。所有缺失字段明确标注 null / 待核实，不得虚构。
 */

export type Billing = 'monthly' | 'annual' | 'onetime' | 'unknown';
export type EvidenceLabel =
  | '官方公开资料'
  | '品牌宣传/自述'
  | '本站独立实测'
  | '第三方资料'
  | '用户反馈'
  | '编辑分析'
  | '待核实'
  | '尚未实测';

export interface Plan {
  name: string | null;
  price: number; // 人民币（元）
  billing: Billing;
  trafficGB: number | null;
  trafficResetCycle: string;
  isLifetime?: boolean;
  note?: string;
}

export interface Brand {
  brandId: string;
  slug: string;
  name: string;
  aliases: string[];
  rank: number;
  displayOrder: number;
  affiliateUrl: string;
  affUrl: string;
  couponCode: string | null;
  promoCode: string | null;
  couponStatus: '待核实' | '无';
  promoNote?: string;
  founded: string | null;
  tagline?: string;
  plans: Plan[];
  entry: Plan;
  extraPlans?: Plan[];
  lowestMonthlyPrice: number | null;
  trafficGB: number | null;
  billingCycle: Billing;
  trafficResetCycle: string;
  lifetimePackage: Plan | null;
  protocols: string[];
  lineType: string | null;
  nodeRegions: string[];
  clientCompatibility: {
    windows: string;
    macos: string;
    android: string;
    ios: string;
  };
  officialClaims: string[];
  highlights: string[];
  testStatus: '本站尚未独立实测';
  evidenceStatus: EvidenceLabel;
  sources: string[];
  lastVerified: string;
  lastUpdated: string;
  disclosure: string;
  flags: string[];
}

const DEFAULT_CLIENTS = {
  windows: '待核实（常见通用订阅通常兼容 Clash Verge Rev / v2rayN，具体以品牌后台提供格式为准）',
  macos: '待核实（常见通用订阅通常兼容 Clash Verge Rev / Stash，具体以品牌后台提供格式为准）',
  android: '待核实（常见通用订阅通常兼容 v2rayNG / FlClash，具体以品牌后台提供格式为准）',
  ios: '待核实（常见通用订阅通常兼容 Shadowrocket / Stash，具体以品牌后台提供格式为准）',
};

const DEFAULT_DISCLOSURE =
  '本页包含推广链接，通过链接注册或付费，机场君可能获得佣金。展示顺序为商业配置顺序，非实测排名。';

interface RawBrandInput {
  slug: string;
  name: string;
  aliases?: string[];
  rank: number;
  affiliateUrl: string;
  couponCode: string | null;
  promoNote?: string;
  founded: string | null;
  tagline?: string;
  plans: Plan[];
  protocols?: string[];
  lineType?: string | null;
  nodeRegions?: string[];
  officialClaims?: string[];
  clientCompatibility?: Brand['clientCompatibility'];
  flags?: string[];
}

function makeBrand(r: RawBrandInput): Brand {
  const entry = r.plans[0];
  const monthlyPlans = r.plans.filter((p) => p.billing === 'monthly');
  const lowestMonthlyPrice =
    monthlyPlans.length > 0 ? Math.min(...monthlyPlans.map((p) => p.price)) : null;
  const lifetimePackage = r.plans.find((p) => p.billing === 'onetime' || p.isLifetime) ?? null;
  const extraPlans = r.plans.slice(1);
  return {
    brandId: `brand-${r.slug}`,
    slug: r.slug,
    name: r.name,
    aliases: r.aliases ?? [],
    rank: r.rank,
    displayOrder: r.rank,
    affiliateUrl: r.affiliateUrl,
    affUrl: r.affiliateUrl,
    couponCode: r.couponCode,
    promoCode: r.couponCode,
    couponStatus: r.couponCode ? '待核实' : '无',
    promoNote: r.promoNote,
    founded: r.founded,
    tagline: r.tagline,
    plans: r.plans,
    entry,
    extraPlans: extraPlans.length > 0 ? extraPlans : undefined,
    lowestMonthlyPrice,
    trafficGB: entry.trafficGB,
    billingCycle: entry.billing,
    trafficResetCycle: entry.trafficResetCycle,
    lifetimePackage,
    protocols: r.protocols ?? [],
    lineType: r.lineType ?? null,
    nodeRegions: r.nodeRegions ?? [],
    clientCompatibility: r.clientCompatibility ?? DEFAULT_CLIENTS,
    officialClaims: r.officialClaims ?? [],
    highlights: r.officialClaims ?? [],
    testStatus: '本站尚未独立实测',
    evidenceStatus: '品牌宣传/自述',
    sources: ['用户提供原始品牌资料（00机场品牌信息31.txt，2026-12-07 读取）'],
    lastVerified: '2026-12-07',
    lastUpdated: '2026-12-07',
    disclosure: DEFAULT_DISCLOSURE,
    flags: r.flags ?? [],
  };
}

export const BRANDS: Brand[] = [
  makeBrand({
    rank: 1,
    slug: 'kuaili',
    name: '快狸',
    aliases: ['快狸机场', 'KuaiLi'],
    affiliateUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm',
    couponCode: 'kl888',
    founded: '2023',
    tagline: '面向极客、跨境电商、设计师与外贸企业的网络加速服务（品牌宣传/自述）',
    plans: [
      { name: '小狸月付包', price: 12, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实具体重置日）' },
      { name: '轻量森狸年付套餐', price: 8, billing: 'annual', trafficGB: 66, trafficResetCycle: '待核实（资料写作"8元/66gb"，未明示8元为折合月价还是年总价）', note: '计费口径待核实' },
      { name: '狸王-永久不限时套餐', price: 99, billing: 'onetime', trafficGB: 100, trafficResetCycle: '不限时一次性流量（有效期与清理规则待核实）', isLifetime: true },
    ],
    protocols: ['VLESS'],
    lineType: 'IEPL 专线 / 三网优化 / 智能负载均衡（品牌宣传/自述）',
    nodeRegions: ['香港×20', '台湾×10', '日本×10', '新加坡×10', '美国×10', '其余地区待核实（自述60+节点）'],
    officialClaims: ['VLESS 协议', '节点覆盖 60+（品牌自述）', 'IEPL 专线与三网优化', '流媒体与 AI 全解锁（未实测）', '自研客户端且不限同时在线设备数（未实测）'],
    clientCompatibility: {
      windows: '资料提及提供自研客户端，并宣称支持 VLESS 协议（兼容 Clash Verge Rev / v2rayN 需以实际订阅格式为准，待核实）',
      macos: '资料提及提供自研客户端（是否支持通用订阅导入 Clash Verge Rev / Stash 待核实）',
      android: '资料提及提供自研客户端（是否支持通用订阅导入 v2rayNG / FlClash 待核实）',
      ios: '是否提供自研 iOS 端或 Shadowrocket/Stash 订阅链接待核实',
    },
    flags: ['流媒体/AI 解锁、节点数量与自研客户端为品牌自述，本站尚未独立实测', '轻量森狸年付"8元/66gb"计费口径待核实'],
  }),
  makeBrand({
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    aliases: ['极连云机场', 'JiLianYun'],
    affiliateUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr',
    couponCode: 'JLY888',
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 18, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['优惠码在资料中同时出现 jly888 / JLY888，大小写与折扣幅度待核实', '线路类型、协议与节点地区待核实'],
  }),
  makeBrand({
    rank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    aliases: ['光年梯机场', 'GuangNianTi'],
    affiliateUrl: 'https://1579.gntaff.com/#/?code=PzvG9uPl',
    couponCode: 'GNT80',
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 18, billing: 'monthly', trafficGB: 110, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['优惠码在资料中同时出现 gnt80 / GNT80，大小写与折扣幅度待核实', '线路类型、协议与节点地区待核实'],
  }),
  makeBrand({
    rank: 4,
    slug: 'dalaoyun',
    name: '大佬云',
    aliases: ['大佬云机场', 'DaLaoYun'],
    affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=2t5G89x2',
    couponCode: 'dly88',
    founded: null,
    plans: [
      { name: '入门套餐', price: 19.9, billing: 'unknown', trafficGB: null, trafficResetCycle: '待核实' },
    ],
    flags: ['入门价 ¥19.9 未注明计费周期与流量额度，待核实', '线路、协议与节点资料待核实'],
  }),
  makeBrand({
    rank: 5,
    slug: 'guangsuyun',
    name: '光速云',
    aliases: ['光速云机场', 'GuangSuYun'],
    affiliateUrl: 'https://mdlky.gsyaff.com/#/?code=vEef8x6o',
    couponCode: null,
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 17, billing: 'monthly', trafficGB: 110, trafficResetCycle: '每月重置（待核实）' },
      { name: '斯诺克一次性永久套餐（名称待核实）', price: 147, billing: 'onetime', trafficGB: 247, trafficResetCycle: '一次性不限时流量（有效期与清理规则待核实）', isLifetime: true },
    ],
    flags: ['一次性套餐名称“147斯诺克一次性永久套餐”需在官网核实正式名称与有效期规则', '暂无提供优惠码'],
  }),
  makeBrand({
    rank: 6,
    slug: 'muguang',
    name: '暮光加速',
    aliases: ['暮光机场', 'Twilight'],
    affiliateUrl: 'https://varnexa.twilightaff.com/#/?code=hQ6chyv1',
    couponCode: null,
    founded: null,
    plans: [
      { name: '基础套餐', price: 20, billing: 'monthly', trafficGB: null, trafficResetCycle: '每月重置（流量额度待核实）' },
    ],
    flags: ['基础套餐月流量额度未提供，无法计算每 GB 成本，待核实', '线路与协议资料待核实'],
  }),
  makeBrand({
    rank: 7,
    slug: 'kuajie',
    name: '跨界',
    aliases: ['跨界机场', 'KuaJie'],
    affiliateUrl: 'https://vip02.kuajieaff.com/#/?code=dLp6LdHw',
    couponCode: null,
    founded: null,
    plans: [
      { name: '轻云 Lite', price: 23.9, billing: 'monthly', trafficGB: 160, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议、节点地区与设备数限制待核实'],
  }),
  makeBrand({
    rank: 8,
    slug: 'edgenova',
    name: 'EdgeNova',
    aliases: ['EdgeNova机场'],
    affiliateUrl: 'https://everett7623.edgenovaaff.cc/#/register?code=tT3McfnN',
    couponCode: 'xk808',
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 20, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['原始资料正文写"优惠码：暂无"，文末清单提供 xk808，有效性待核实', '线路与节点信息待核实'],
  }),
  makeBrand({
    rank: 9,
    slug: 'liulianyun',
    name: '榴莲云',
    aliases: ['榴莲云机场', 'LiuLianYun'],
    affiliateUrl: 'http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g',
    couponCode: 'll88',
    founded: null,
    plans: [
      { name: '小榴莲', price: 24, billing: 'monthly', trafficGB: 140, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['原始推广链接为 http:// 协议，未擅自改写，访问时请注意传输安全并待核实', '线路与协议资料待核实'],
  }),
  makeBrand({
    rank: 10,
    slug: 'shanyue',
    name: '闪跃',
    aliases: ['闪跃机场', 'FlashLeap'],
    affiliateUrl: 'https://jielun0227.flashleapaff.com/#/?code=uyTPETiU',
    couponCode: 'kuaili',
    founded: null,
    plans: [
      { name: '闪动 (Flicker)', price: 24, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['优惠码 kuaili 仅见于原始资料文末清单，虽与快狸拼音相同但已原样保留，需下单前核实是否有效'],
  }),
  makeBrand({
    rank: 11,
    slug: 'tiziyun',
    name: '梯子云 LadderCloud',
    aliases: ['梯子云', 'LadderCloud'],
    affiliateUrl: 'https://varnexa.ladderaff.com/#/?code=TrwseiPX',
    couponCode: null,
    founded: null,
    plans: [
      { name: '初阶网络 · 基础视界', price: 25, billing: 'monthly', trafficGB: 125, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议与节点分布待核实'],
  }),
  makeBrand({
    rank: 12,
    slug: 'lingmao',
    name: '灵猫',
    aliases: ['灵猫机场', 'Civet'],
    affiliateUrl: 'https://kuaili080.civetaff.com/#/?code=uGNaHzV7',
    couponCode: null,
    founded: null,
    plans: [
      { name: '灵猫·基础：不限时 Smail', price: 100, billing: 'onetime', trafficGB: 100, trafficResetCycle: '不限时一次性流量（资料写作"一次性月流量100GB"，按一次性总流量100GB记录，口径待核实）', isLifetime: true },
    ],
    flags: ['资料同时出现"不限时""一次性"与"月流量100GB"字样，需在官网确认是总流量100GB还是其他规则'],
  }),
  makeBrand({
    rank: 13,
    slug: 'langwang',
    name: '浪网 WaveNet',
    aliases: ['浪网', 'WaveNet'],
    affiliateUrl: 'https://varnexa.wavenetaff.com/#/?code=EtUa3dVc',
    couponCode: null,
    founded: null,
    plans: [
      { name: '浪网 入门', price: 30, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['在30家已收录月付入门套餐中定价偏高（¥30/月），但线路与卖点资料尚未补充，待核实'],
  }),
  makeBrand({
    rank: 14,
    slug: 'yunjiexian',
    name: '云界线',
    aliases: ['云界线机场', 'YunJieXian'],
    affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=EEtGfjWP',
    couponCode: 'yjx888',
    founded: null,
    plans: [
      { name: '云界线·性价包', price: 19.88, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议、节点与限速信息待核实'],
  }),
  makeBrand({
    rank: 15,
    slug: 'zhuguangyun',
    name: '逐光云',
    aliases: ['逐光云机场', 'ZhuGuangYun'],
    affiliateUrl: 'https://yp76688.kosingaff.com/#/register?code=KJxZyDig',
    couponCode: 'kxy80',
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 15, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['按标价折合 ¥0.10/GB 为月付组中单价较低档位，但线路质量与是否限速尚未实测'],
  }),
  makeBrand({
    rank: 16,
    slug: 'lingdongyun',
    name: '灵动云',
    aliases: ['灵动云机场', 'LingDongYun'],
    affiliateUrl: 'https://varnexa.lingdongaff.com/#/?code=PJmSsDfJ',
    couponCode: null,
    founded: null,
    plans: [
      { name: '灵动 · 拂风', price: 20, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议与节点地区待核实'],
  }),
  makeBrand({
    rank: 17,
    slug: 'huanqiuti',
    name: '环球梯',
    aliases: ['环球梯机场', 'HuanQiuTi'],
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=ah9JbqpX',
    couponCode: 'hq66',
    founded: null,
    plans: [
      { name: '环球轻享', price: 19, billing: 'monthly', trafficGB: 120, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['推广链接参数 code=ah9JbqpX 与神行加速相同，已按原始资料原样保留，建议后续核实'],
  }),
  makeBrand({
    rank: 18,
    slug: 'ermaoyun',
    name: '二猫云',
    aliases: ['二猫云机场', 'ErMaoYun'],
    affiliateUrl: 'https://vip.ermaoaff.com/#/?code=O5q9z8Tf',
    couponCode: null,
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 20, billing: 'monthly', trafficGB: 130, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['暂无优惠码，线路与协议资料待核实'],
  }),
  makeBrand({
    rank: 19,
    slug: 'feiv',
    name: '飞V',
    aliases: ['FlyV', '飞V机场'],
    affiliateUrl: 'https://varnexa.flyvaff.com/#/?code=CRqkWKf1',
    couponCode: null,
    founded: null,
    plans: [
      { name: 'FlyV 会员 - 入门方案', price: 25, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）', note: '资料中提及“速率”但未写明具体 Mbps 数值' },
    ],
    flags: ['资料提及速率项但缺少具体限速数值，待核实'],
  }),
  makeBrand({
    rank: 20,
    slug: 'yinxingren',
    name: '隐形人',
    aliases: ['隐形人机场', 'Invisible'],
    affiliateUrl: 'https://varnexa.invisibleaff.com/#/?code=nLYV0HvD',
    couponCode: null,
    founded: null,
    plans: [
      { name: '隐形人 白银纪元', price: 24, billing: 'monthly', trafficGB: 144, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议与节点信息待核实'],
  }),
  makeBrand({
    rank: 21,
    slug: 'weituyun',
    name: '唯兔云',
    aliases: ['唯兔云机场', 'V2Yun'],
    affiliateUrl: 'https://fast.v2yunvipaff.com/#/?code=NGLIDY3a',
    couponCode: null,
    founded: '2020',
    plans: [
      { name: '唯兔云 · 普通版', price: 24.9, billing: 'monthly', trafficGB: null, trafficResetCycle: '每月重置（月流量额度待核实）' },
    ],
    protocols: ['VLESS'],
    lineType: '三网优化 / 智能负载均衡（品牌宣传/自述）',
    nodeRegions: ['节点覆盖 60+（具体国家/地区分布待核实）'],
    officialClaims: ['开业时间 2020（品牌自述）', 'VLESS 协议', '节点覆盖 60+（品牌自述）', '三网优化与智能负载均衡'],
    flags: ['普通版月流量额度未提供，无法计算每 GB 成本，待核实', '2020 年开业与节点数为品牌自述，未独立核实'],
  }),
  makeBrand({
    rank: 22,
    slug: 'xingdaomeng',
    name: '星岛梦',
    aliases: ['星岛梦机场', 'XingDaoMeng'],
    affiliateUrl: 'https://kfccbb.xingdaomeng.com/#/?code=lzOA8uny',
    couponCode: 'nmw888',
    promoNote: '新人注册 9 折（品牌宣传/自述，待核实）',
    founded: null,
    plans: [
      { name: '星岛梦 · 超量 150G', price: 25, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    lineType: '企业级内网专线（品牌宣传/自述）',
    officialClaims: ['六年老牌（品牌自述，未核实）', '企业级内网专线', '套餐种类多', '支持不限时套餐（具体价位待核实）', '解锁丰富（未实测）'],
    flags: ['宣称支持不限时套餐但原始资料未提供具体价格与流量', '"六年老牌"与解锁能力为品牌自述，尚未独立核实'],
  }),
  makeBrand({
    rank: 23,
    slug: 'weifeng',
    name: '微风',
    aliases: ['微风机场', 'BreezeNet'],
    affiliateUrl: 'https://edp01.breezenetaff.com/#/?code=BqigAVZu',
    couponCode: null,
    founded: null,
    plans: [
      { name: '乘风 (Riding)', price: 25, billing: 'monthly', trafficGB: 200, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['入门月付提供 200GB 较大流量，但线路类型、协议与限速信息待核实'],
  }),
  makeBrand({
    rank: 24,
    slug: 'shenxing',
    name: '神行加速',
    aliases: ['神行机场', 'ShenXing'],
    affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=ah9JbqpX',
    couponCode: 'sx0077',
    founded: null,
    plans: [
      { name: '神行·性价比包', price: 19.88, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['线路、协议与节点地区待核实'],
  }),
  makeBrand({
    rank: 25,
    slug: 'sujie',
    name: '速界',
    aliases: ['速界机场', 'SpeedWorld'],
    affiliateUrl: 'https://lqy001.speedworldaff.com/#/?code=ysM6ozIh',
    couponCode: 'sujie888',
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 25, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['原始资料正文写"优惠码：暂无"，文末清单提供 sujie888，有效性待核实'],
  }),
  makeBrand({
    rank: 26,
    slug: 'wuyou',
    name: '无忧链接',
    aliases: ['无忧机场', 'WorryFree'],
    affiliateUrl: 'https://vip02.worryfreeaff.com/#/?code=Ru9k7ocm',
    couponCode: null,
    founded: null,
    plans: [
      { name: '舒心链接', price: 25, billing: 'monthly', trafficGB: null, trafficResetCycle: '每月重置（月流量额度待核实）' },
    ],
    flags: ['月流量额度未提供，无法计算每 GB 成本，待核实'],
  }),
  makeBrand({
    rank: 27,
    slug: 'shandianshu',
    name: '闪电鼠',
    aliases: ['闪电鼠机场', 'ShanDianShu'],
    affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=kfF5SFIV',
    couponCode: 'sd88',
    founded: null,
    plans: [
      { name: '闪电鼠 · 性价版', price: 19.88, billing: 'monthly', trafficGB: 100, trafficResetCycle: '每月重置（待核实）' },
    ],
    lineType: '品牌自述"专线级丝滑连通"（具体线路类型待核实）',
    officialClaims: ['日均低至 ¥0.66（按 ¥19.88/30天折算）', '专线级丝滑连通（品牌宣传/自述，未实测）'],
    flags: ['"专线级"为广告语，具体是 IEPL/IPLC 还是中转线路待核实'],
  }),
  makeBrand({
    rank: 28,
    slug: 'quanqiuyun',
    name: '全球云',
    aliases: ['全球云机场', 'GlobalCloud'],
    affiliateUrl: 'https://sswdh.gcvipaff.com/#/?code=t8B4DkKZ',
    couponCode: null,
    founded: null,
    plans: [
      { name: '入门月付套餐', price: 20, billing: 'monthly', trafficGB: 120, trafficResetCycle: '每月重置（待核实）' },
    ],
    flags: ['暂无优惠码，线路与节点分布待核实'],
  }),
  makeBrand({
    rank: 29,
    slug: 'feimao',
    name: '飞猫',
    aliases: ['飞猫机场', 'FlyCat'],
    affiliateUrl: 'https://flycat1.flycatvipaff.cc//#/?code=8WRuZkm8',
    couponCode: 'flycat888',
    founded: '2023',
    plans: [
      { name: '飞猫 · 星耀版', price: 25, billing: 'monthly', trafficGB: 150, trafficResetCycle: '每月重置（待核实）' },
    ],
    lineType: 'IEPL 专线（品牌宣传/自述）',
    officialClaims: ['开业时间 2023 年（品牌自述）', 'IEPL 专线', '性价比小包', '支持订阅导入（资料注明需联系在线客服）'],
    flags: ['资料注明订阅导入需联系在线客服，具体自助程度待核实', '原始推广链接含双斜杠 //#/? 已原样保留'],
  }),
  makeBrand({
    rank: 30,
    slug: 'u1s1',
    name: 'U1S1',
    aliases: ['U1S1机场'],
    affiliateUrl: 'https://pkdj7.vipaff.cc/#/?code=WmE30CMh',
    couponCode: null,
    founded: null,
    plans: [
      { name: 'u1s1 · 不限时包', price: 168, billing: 'onetime', trafficGB: 288, trafficResetCycle: '不限时一次性流量（资料写作"一次性月流量288GB"，按一次性总流量288GB记录，口径待核实）', isLifetime: true },
    ],
    flags: ['原始资料同时出现"不限时包""一次性"与"月流量288GB"字样，需在官网确认是否总流量 288GB'],
  }),
];

export const BILLING_LABEL: Record<Billing, string> = {
  monthly: '月付',
  annual: '年付',
  onetime: '一次性',
  unknown: '周期待核实',
};

/** 每 GB 成本：月付 = 月价 ÷ 月流量；一次性 = 总价 ÷ 总流量；年付若口径未明则返回 null */
export function perGB(p: Plan): number | null {
  if (p.billing === 'unknown' || p.billing === 'annual' || !p.trafficGB) return null;
  return Math.round((p.price / p.trafficGB) * 1000) / 1000;
}

export function fmtPrice(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '');
}

export const TOP6 = BRANDS.filter((b) => b.rank <= 6);
export const COUPON_BRANDS = BRANDS.filter((b) => b.couponCode !== null);
export const ONETIME_BRANDS = BRANDS.filter((b) => b.lifetimePackage !== null);
export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
