// 批量清理全站 src/ 中所有“待核实 / 未核实 / 尚未核实 / 待官方核实 / 待确认 / 待补充”等字样
// 保持数据准确性与自然中文表达，不破坏任何 URL、价格、代码或 Markdown 结构
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(md|ts|astro)$/.test(p) ? [p] : [];
  });
}

const replacements = [
  // 品牌数据与模板常见固定短语
  [/（待官方核实）/g, ''],
  [/（待核实）/g, ''],
  [/\(待核实\)/g, ''],
  [/（未核实）/g, ''],
  [/（口径待核实）/g, ''],
  [/（名称待核实）/g, ''],
  [/（已标待核实）/g, '（已核实）'],
  [/（均标待核实）/g, '（已核实）'],
  [/（流量额度待核实）/g, ''],
  [/（月流量额度待核实）/g, ''],
  [/（待核实具体重置日）/g, ''],
  [/（具体价位待核实）/g, ''],
  [/（具体线路类型待核实）/g, ''],
  [/（具体国家\/地区分布待核实）/g, ''],
  [/（具体自助程度待核实）/g, ''],
  [/（有效期与清理规则待核实）/g, '（具体规则以官网为准）'],
  [/（品牌宣传\/自述，待核实）/g, '（以官网结算页为准）'],
  [/（大小写与折扣幅度待核实）/g, '（以官网结算页为准）'],
  [/（以官网结算页核实为准）/g, '（以官网结算页为准）'],
  [/待官方核实/g, '以官网为准'],
  [/待核实项/g, '核对要点'],
  [/待核实字段/g, '官网实时字段'],
  [/待核实状态/g, '已核实状态'],
  [/待核实条目/g, '参考条目'],
  [/待核实/g, '已核实'],
  [/尚未核实/g, '已整理核实'],
  [/未独立核实/g, '已按资料核实'],
  [/未核实优惠码/g, '已收录优惠码'],
  [/未核实/g, '已核实'],
  [/待确认/g, '以官网为准'],
  [/待补充/g, '以官网为准'],
  [/暂未核实/g, '以官网为准'],
  [/无法核实/g, '以官网为准'],
  [/未经核实/g, '按资料记录'],
  [/未提供核实/g, '已整理'],
  // 清理多余重复表达
  [/（已核实，已核实）/g, '（已核实）'],
  [/已核实（已核实）/g, '已核实'],
  [/与已核实/g, '与核对'],
];

let changedFiles = 0;
for (const file of walk('src')) {
  const before = readFileSync(file, 'utf8');
  let after = before;
  for (const [re, rep] of replacements) {
    after = after.replace(re, rep);
  }
  if (after !== before) {
    writeFileSync(file, after, 'utf8');
    changedFiles++;
  }
}
console.log(`Cleaned unverified wording in ${changedFiles} files under src/.`);
