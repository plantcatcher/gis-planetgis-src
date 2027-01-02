/* 意大利邮政编码互动地图 · 配置
   着色：20 个大区按 ISTAT 四大宏观区（北部 / 中部 / 南部 / 岛屿）。
   数据：GeoNames IT（CC BY 4.0），4736 个 5 位 CAP / 107 省 / 20 大区，与 /learn/it-postal-codes 同源。
   边界：站内 ita-regions 的 20 大区 WGS84 行政边界（GADM 4.1）；天地图底图同源无偏移。 */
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
    '北部': '#DC2626', '中部': '#D97706',
    '南部': '#16A34A', '岛屿': '#2563EB'
  };

  var REGIONS = [
    { key: '北部', name: '北部', hint: 'Piemonte · Lombardia · Veneto · Emilia-Romagna · 8 大区' },
    { key: '中部', name: '中部', hint: 'Toscana · Umbria · Marche · Lazio · 4 大区' },
    { key: '南部', name: '南部', hint: 'Abruzzo · Molise · Campania · Puglia · Basilicata · Calabria · 6 大区' },
    { key: '岛屿', name: '岛屿', hint: 'Sicilia · Sardegna · 2 大区' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'it-postal-codes',
    view: { center: [12.5, 42.8], zoom: 5.2, minZoom: 4.3, maxZoom: 12 },
    bounds: [6.5, 35.3, 18.7, 47.2],
    boundsMobile: [6.7, 35.5, 18.5, 47.0],
    extent: [3, 33, 22, 50],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 4736,
    TOTAL_PLACES: 107,
    TOTAL_AREAS: 93,
    T: {
      unit: '大区', unitLevel: '大区级', child: '省份',
      groupCap: '意大利 · ISTAT 四大宏观区',
      groupNote: '颜色代表 ISTAT 宏观区，不表示邮编段。点图例高亮某一分组；精确归属请点大区或用搜索。',
      hintClick: '点开看省份与 CAP 号段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 00100 或 罗马',
      searchPlaceholder: '输入 5 位 CAP、2 位号段或地名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'it-postal-codes', learnTitle: '意大利邮政编码速查页',
      badgeZip: 'CAP', badgeCity: '省份', badgeUnit: '大区', badgeSeg: '号段',
      labelMinZoom: 4.8, labelAllZoom: 6.4, labelLimit: 10
    }
  };
})();
