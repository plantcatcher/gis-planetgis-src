// 生成日本拼图游戏数据（日本都道府县拼图）
//
// 单一权威数据源：public/games/japanpuzzle/data/japanPaths.source.js
//   （@svg-maps/japan v2.0.0，CC BY 4.0；基于 MapSVG 日本地图，47 都道府县）
//
// 本脚本把源 SVG 路径转成游戏可直接 fetch 的 JSON，剔除 id/name 以外的属性，
// 并补齐中文名称、罗马字、所在地方、首府与地理知识卡片。坐标保持原 viewBox，
// 避免投影后与源形状发生偏差。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'public/games/japanpuzzle/data/japanPaths.source.js');
const OUTPUT = path.join(ROOT, 'public/games/japanpuzzle/data/prefectures.json');

const raw = fs.readFileSync(SOURCE, 'utf8');
const map = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));

const META = {
  aichi: { zh: '爱知', capital: '名古屋', region: '中部', romaji: 'Aichi', fact: '丰田汽车总部所在地，名古屋是本州中部最大的城市。' },
  akita: { zh: '秋田', capital: '秋田', region: '东北', romaji: 'Akita', fact: '以稻田、米酒和雪景闻名，冬季降水极多。' },
  aomori: { zh: '青森', capital: '青森', region: '东北', romaji: 'Aomori', fact: '本州最北端，弘前樱花与睡魔祭是著名名片。' },
  chiba: { zh: '千叶', capital: '千叶', region: '关东', romaji: 'Chiba', fact: '东京迪士尼乐园与成田国际机场都在本县。' },
  ehime: { zh: '爱媛', capital: '松山', region: '四国', romaji: 'Ehime', fact: '濑户内海沿岸的柑橘之乡，松山城保存完好。' },
  fukui: { zh: '福井', capital: '福井', region: '中部', romaji: 'Fukui', fact: '恐龙化石出土丰富，永平寺是曹洞宗大本山。' },
  fukuoka: { zh: '福冈', capital: '福冈', region: '九州', romaji: 'Fukuoka', fact: '九州最大城市，博多拉面与太宰府天满宫广为人知。' },
  fukushima: { zh: '福岛', capital: '福岛', region: '东北', romaji: 'Fukushima', fact: '2011 年东北大地震与福岛第一核电站事故的发生地。' },
  gifu: { zh: '岐阜', capital: '岐阜', region: '中部', romaji: 'Gifu', fact: '以岐阜城、长良川鸬鹚捕鱼和名古屋周边产业带著称。' },
  gunma: { zh: '群马', capital: '前桥', region: '关东', romaji: 'Gunma', fact: '内陆县，草津温泉等温泉资源非常丰富。' },
  hiroshima: { zh: '广岛', capital: '广岛', region: '中国', romaji: 'Hiroshima', fact: '1945 年原子弹爆炸地，和平纪念公园是世界遗产。' },
  hokkaido: { zh: '北海道', capital: '札幌', region: '北海道', romaji: 'Hokkaido', fact: '日本最北、面积最大的都道府县，冬季雪量极大。' },
  hyogo: { zh: '兵库', capital: '神户', region: '近畿', romaji: 'Hyogo', fact: '神户港与阪神地区核心，姬路城是著名世界遗产。' },
  ibaraki: { zh: '茨城', capital: '水户', region: '关东', romaji: 'Ibaraki', fact: '筑波科学城所在地，拥有日本最大的湖泊霞关。' },
  ishikawa: { zh: '石川', capital: '金泽', region: '中部', romaji: 'Ishikawa', fact: '加贺百万石文化中心，兼六园是日本三大名园之一。' },
  iwate: { zh: '岩手', capital: '盛冈', region: '东北', romaji: 'Iwate', fact: '日本面积最大的都道府县之一，北上高地纵贯内陆。' },
  kagawa: { zh: '香川', capital: '高松', region: '四国', romaji: 'Kagawa', fact: '面积最小的都道府县之一，以赞岐乌冬面闻名。' },
  kagoshima: { zh: '鹿儿岛', capital: '鹿儿岛', region: '九州', romaji: 'Kagoshima', fact: '樱岛活火山就在市区对面，萨摩文化影响深远。' },
  kanagawa: { zh: '神奈川', capital: '横滨', region: '关东', romaji: 'Kanagawa', fact: '横滨港与镰仓古都所在地，箱根温泉也属本县。' },
  kochi: { zh: '高知', capital: '高知', region: '四国', romaji: 'Kochi', fact: '四国南部，以高知城、土佐犬和鲣鱼料理闻名。' },
  kumamoto: { zh: '熊本', capital: '熊本', region: '九州', romaji: 'Kumamoto', fact: '熊本城与阿苏火山是本县地标， Kumamon 吉祥物风靡全国。' },
  kyoto: { zh: '京都', capital: '京都', region: '近畿', romaji: 'Kyoto', fact: '日本古都，千年寺院与神社密集，是传统文化中心。' },
  mie: { zh: '三重', capital: '津', region: '近畿', romaji: 'Mie', fact: '伊势神宫所在地，以海鲜与茶产业著称。' },
  miyagi: { zh: '宫城', capital: '仙台', region: '东北', romaji: 'Miyagi', fact: '仙台是东北最大城市，松岛湾是日本三景之一。' },
  miyazaki: { zh: '宫崎', capital: '宫崎', region: '九州', romaji: 'Miyazaki', fact: '位于九州东南海岸，气候温暖，以日向海滩与神乐闻名。' },
  nagano: { zh: '长野', capital: '长野', region: '中部', romaji: 'Nagano', fact: '1998 年冬奥会举办地，善光寺与日本阿尔卑斯山著名。' },
  nagasaki: { zh: '长崎', capital: '长崎', region: '九州', romaji: 'Nagasaki', fact: '幕末锁国时期唯一开放的港口之一，长崎蛋糕广为人知。' },
  nara: { zh: '奈良', capital: '奈良', region: '近畿', romaji: 'Nara', fact: '古都之一，东大寺大佛与奈良公园的鹿群闻名世界。' },
  niigata: { zh: '新潟', capital: '新潟', region: '中部', romaji: 'Niigata', fact: '日本海沿岸产米大县，佐渡岛也属于本县。' },
  oita: { zh: '大分', capital: '大分', region: '九州', romaji: 'Oita', fact: '温泉之乡，别府八汤与由布院是著名温泉地。' },
  okayama: { zh: '冈山', capital: '冈山', region: '中国', romaji: 'Okayama', fact: '晴日多、物产丰，后乐园是日本三大名园之一。' },
  okinawa: { zh: '冲绳', capital: '那霸', region: '冲绳', romaji: 'Okinawa', fact: '琉球群岛主岛，美军基地众多，海洋文化独特。' },
  osaka: { zh: '大阪', capital: '大阪', region: '近畿', romaji: 'Osaka', fact: '关西经济与美食中心，大阪城与道顿堀是地标。' },
  saga: { zh: '佐贺', capital: '佐贺', region: '九州', romaji: 'Saga', fact: '九州西北部，有明海沿岸以海苔与陶瓷闻名。' },
  saitama: { zh: '埼玉', capital: '浦和', region: '关东', romaji: 'Saitama', fact: '东京都市圈的重要住宅与产业腹地，人口密度很高。' },
  shiga: { zh: '滋贺', capital: '大津', region: '近畿', romaji: 'Shiga', fact: '日本最大湖泊琵琶湖所在地，京都的近郊水乡。' },
  shimane: { zh: '岛根', capital: '松江', region: '中国', romaji: 'Shimane', fact: '出云大社与松江城所在地，神话色彩浓厚。' },
  shizuoka: { zh: '静冈', capital: '静冈', region: '中部', romaji: 'Shizuoka', fact: '富士山南侧，茶园与温泉众多，新干线经过全县。' },
  tochigi: { zh: '栃木', capital: '宇都宫', region: '关东', romaji: 'Tochigi', fact: '日光东照宫是世界遗产，宇都宫以饺子闻名。' },
  tokushima: { zh: '德岛', capital: '德岛', region: '四国', romaji: 'Tokushima', fact: '阿波舞与鸣门漩涡是德岛最亮眼的名片。' },
  tokyo: { zh: '东京', capital: '东京', region: '关东', romaji: 'Tokyo', fact: '日本首都与最大都市，全球人口最多的都会区之一。' },
  tottori: { zh: '鸟取', capital: '鸟取', region: '中国', romaji: 'Tottori', fact: '鸟取沙丘是日本最大的沙漠地貌，人口稀少。' },
  toyama: { zh: '富山', capital: '富山', region: '中部', romaji: 'Toyama', fact: '立山黑部阿尔卑斯路线穿越本县，富山湾海产丰富。' },
  wakayama: { zh: '和歌山', capital: '和歌山', region: '近畿', romaji: 'Wakayama', fact: '纪伊半岛南部，白滨温泉与高野山是世界遗产区域。' },
  yamagata: { zh: '山形', capital: '山形', region: '东北', romaji: 'Yamagata', fact: '最上川流经县内，藏王温泉与葡萄、樱桃闻名。' },
  yamaguchi: { zh: '山口', capital: '山口', region: '中国', romaji: 'Yamaguchi', fact: '本州最西端，下关海峡与萩市有重要历史地位。' },
  yamanashi: { zh: '山梨', capital: '甲府', region: '中部', romaji: 'Yamanashi', fact: '富士北麓，河口湖与葡萄、葡萄酒产业著名。' },
};

const prefectures = map.locations.map((loc) => {
  const meta = META[loc.id];
  if (!meta) throw new Error(`Missing metadata for ${loc.id}`);
  return {
    id: loc.id,
    name: meta.zh,
    en: loc.name,
    romaji: meta.romaji,
    region: meta.region,
    capital: meta.capital,
    fact: meta.fact,
    path: loc.path,
  };
});

const out = {
  viewBox: map.viewBox,
  label: { size: 5.2, offset: 6.5 },
  credit: {
    title: 'Japan map paths',
    author: 'Victor Cazanave / MapSVG',
    source: 'https://github.com/VictorCazanave/svg-maps/tree/master/packages/japan',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    modified: 'removed non-path fields, added Chinese metadata',
  },
  prefectures,
};

fs.writeFileSync(OUTPUT, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(`WROTE ${path.relative(ROOT, OUTPUT)} | prefectures: ${prefectures.length}`);
