/* 法国邮政编码互动地图 · 配置
   着色：13 个大区按四大地理分组（首都与北部 / 东部与阿尔卑斯 / 西部与西南 / 地中海与科西嘉）。
   数据：GeoNames FR（CC BY 4.0），6064 个 5 位邮编 / 96 省 / 13 大区，与 /learn/fr-postal-codes 同源。
   边界：站内 fra-regions 的 13 大区 WGS84 行政边界（GADM 4.1）；天地图底图同源无偏移。 */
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
    '首都与北部': '#DC2626', '东部与阿尔卑斯': '#D97706',
    '西部与西南': '#2563EB', '地中海与科西嘉': '#16A34A'
  };

  var REGIONS = [
    { key: '首都与北部', name: '首都与北部', hint: 'Île-de-France · Hauts-de-France · Normandie · 3 大区' },
    { key: '东部与阿尔卑斯', name: '东部与阿尔卑斯', hint: 'Grand Est · Bourgogne-Franche-Comté · Auvergne-Rhône-Alpes · 3 大区' },
    { key: '西部与西南', name: '西部与西南', hint: 'Bretagne · Pays de la Loire · Centre-Val de Loire · Nouvelle-Aquitaine · Occitanie · 5 大区' },
    { key: '地中海与科西嘉', name: '地中海与科西嘉', hint: "Provence-Alpes-Côte d'Azur · Corse · 2 大区" }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'fr-postal-codes',
    view: { center: [2.4, 46.6], zoom: 5.1, minZoom: 4.2, maxZoom: 12 },
    bounds: [-4.9, 41.2, 9.6, 51.0],
    boundsMobile: [-4.5, 41.6, 9.2, 50.7],
    extent: [-12, 38, 16, 54],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 6064,
    TOTAL_PLACES: 96,
    TOTAL_AREAS: 96,
    T: {
      unit: '大区', unitLevel: '大区级', child: '省份',
      groupCap: '法国 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编号段。点图例高亮某一分组；精确归属请点大区或用搜索。',
      hintClick: '点开看省份与邮编段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 75001 或 巴黎',
      searchPlaceholder: '输入 5 位邮编、2 位省号或地名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'fr-postal-codes', learnTitle: '法国邮政编码速查页',
      badgeZip: '邮编', badgeCity: '省份', badgeUnit: '大区', badgeSeg: '省号',
      labelMinZoom: 4.6, labelAllZoom: 6.0, labelLimit: 10
    }
  };
})();
