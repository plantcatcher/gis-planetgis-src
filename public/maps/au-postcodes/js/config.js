/* 澳大利亚邮政编码互动地图 · 配置
   着色：8 个州与领地按四大地理分组（东部沿海 / 南部与塔斯马尼亚 / 西部 / 北部与内陆）。
   数据：Australian Postcodes（MIT 社区整理，2026-05 快照），2645 个 4 位邮编 / 16069 个郊区，
       与 /learn/au-postcodes 同源。
   边界：站内 au-regions 的 8 州与领地 GADM 4.1 行政边界（WGS84）；天地图底图同源无偏移。 */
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
    '东部沿海': '#DC2626', '南部与塔斯马尼亚': '#D97706',
    '西部': '#2563EB', '北部与内陆': '#10A37C'
  };

  var REGIONS = [
    { key: '东部沿海', name: '东部沿海', hint: 'NSW · ACT · QLD · 2xx / 4xx 号段 · 3 单元' },
    { key: '南部与塔斯马尼亚', name: '南部与塔斯马尼亚', hint: 'VIC · SA · TAS · 3xxx / 5xxx / 7xxx 号段 · 3 单元' },
    { key: '西部', name: '西部', hint: 'WA · 6xxx 号段 · 1 单元' },
    { key: '北部与内陆', name: '北部与内陆', hint: 'NT · 08xx 号段 · 1 单元' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'au-postcodes',
    view: { center: [134.0, -25.5], zoom: 3.6, minZoom: 2.6, maxZoom: 11 },
    bounds: [112.5, -44.0, 154.5, -10.0],
    boundsMobile: [113.0, -43.5, 154.0, -10.5],
    extent: [105, -47, 162, -7],
    graticuleStep: 5,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 2645,
    TOTAL_PLACES: 16069,
    TOTAL_AREAS: 53,
    T: {
      unit: '州/领地', unitLevel: '州与领地', child: '郊区',
      groupCap: '澳大利亚 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编号段。点图例高亮某一分组；精确归属请点州或用搜索。',
      hintClick: '点开看郊区与邮编段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 2000 或 Sydney',
      searchPlaceholder: '输入 4 位邮编、2 位号段或郊区名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'au-postcodes', learnTitle: '澳大利亚邮政编码速查页',
      badgeZip: '邮编', badgeCity: '郊区', badgeUnit: '州/领地', badgeSeg: '号段',
      labelMinZoom: 3.4, labelAllZoom: 5.0, labelLimit: 10
    }
  };
})();
