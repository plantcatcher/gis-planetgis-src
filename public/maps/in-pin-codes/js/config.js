/* 印度邮政编码互动地图 · 配置
   着色：34 个邦/中央直辖区单元按五大地理分组（北部 / 东部与东北 / 南部 / 西部与中部 / 岛屿）。
   数据：印度邮政部 All India Pincode Directory（2026-07 镜像，GODL-India），
       19433 个 6 位 PIN / 729 个县 / 34 个单元，与 /learn/in-pin-codes 同源。
   边界：站内 ind-regions 的 35 个邦/直辖区合规 WGS84 边界（GADM 4.1，按中方主张界线处理）；
       达德拉-纳加尔哈维利与达曼和第乌合并展示，拉达克并入查谟和克什米尔单元，藏南不作呈现。 */
window.POSTAL_CONFIG = (function () {
  var TK = 'e92d8558a9a7eb0709e7f895801bdcc9';
  function tdt(layer) {
    var subs = ['0', '1', '2', '3', '4', '5', '6', '7'];
    return subs.map(function (s) {
      return 'https://t' + s + '.tianditu.gov.cn/' + layer + '_w/wmts?SERVICE=WMTS&REQUEST=GetTile' +
        '&VERSION=1.0.0&LAYER=' + layer + '&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles' +
        '&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=' + TK;
    });
  }

  var COLORS = {
    '北部': '#DC2626', '东部与东北': '#D97706', '南部': '#2563EB',
    '西部与中部': '#10A37C', '岛屿': '#9333EA'
  };

  var REGIONS = [
    { key: '北部', name: '北部', hint: 'Delhi · Uttar Pradesh · Punjab · Haryana · Jammu and Kashmir · 8 单元' },
    { key: '东部与东北', name: '东部与东北', hint: 'West Bengal · Bihar · Odisha · Assam · Sikkim · 11 单元' },
    { key: '南部', name: '南部', hint: 'Tamil Nadu · Kerala · Karnataka · Andhra Pradesh · Telangana · 7 单元' },
    { key: '西部与中部', name: '西部与中部', hint: 'Maharashtra · Gujarat · Madhya Pradesh · Rajasthan · 7 单元' },
    { key: '岛屿', name: '岛屿', hint: 'Andaman and Nicobar Islands · 1 单元' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'in-pin-codes',
    view: { center: [79.0, 22.5], zoom: 4.0, minZoom: 3.0, maxZoom: 11 },
    bounds: [67.6, 6.3, 96.5, 35.8],
    boundsMobile: [68.0, 6.6, 96.0, 35.5],
    extent: [64, 4, 98, 38],
    graticuleStep: 5,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 19433,
    TOTAL_PLACES: 729,
    TOTAL_AREAS: 402,
    T: {
      unit: '邦/直辖区', unitLevel: '邦与中央直辖区', child: '县 / 邮区',
      groupCap: '印度 · 五大地理分组',
      groupNote: '颜色代表地理分组，不表示 PIN 号段。点图例高亮某一分组；精确归属请点邦或用搜索。',
      hintClick: '点开看县与三位号段',
      segLen: 3, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 110001 或 新德里',
      searchPlaceholder: '输入 6 位 PIN、3 位号段或县名…',
      dtCodeLabel: '代表 PIN（靠近该地区中心 · 点击复制）',
      learnSlug: 'in-pin-codes', learnTitle: '印度邮政编码速查页',
      badgeZip: 'PIN', badgeCity: '县 / 邮区', badgeUnit: '邦', badgeSeg: '号段',
      labelMinZoom: 3.8, labelAllZoom: 5.4, labelLimit: 12
    }
  };
})();
