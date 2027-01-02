/* 芬兰邮政编码互动地图 · 配置
   着色：18 个现代区（maakunta）按四大地理分组（南部 / 西部 / 中部与东部 / 北部）。
   数据：GeoNames FI（CC BY 4.0），3576 个 5 位 postinumero / 67 市镇 / 18 区，与 /learn/fi-postal-codes 同源。
   边界：由站内 fin-regions 的 21 个 Maakunta 区面合并而成（18 个现代区 WGS84 边界）。 */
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
    '南部': '#DC2626', '西部': '#2563EB',
    '中部与东部': '#D97706', '北部': '#16A34A'
  };

  var REGIONS = [
    { key: '南部', name: '南部', hint: 'Uusimaa · Finland Proper · Pirkanmaa · Kymenlaakso · 8 区' },
    { key: '西部', name: '西部', hint: 'Ostrobothnia · Northern/Southern/Central Ostrobothnia · 4 区' },
    { key: '中部与东部', name: '中部与东部', hint: 'Central Finland · Savonia · Karelia · Kainuu · 5 区' },
    { key: '北部', name: '北部', hint: 'Lapland · 1 区' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'fi-postal-codes',
    view: { center: [26.0, 64.5], zoom: 4.4, minZoom: 3.6, maxZoom: 11 },
    bounds: [20.5, 59.7, 31.6, 70.1],
    boundsMobile: [20.7, 59.9, 31.4, 69.9],
    extent: [17, 58, 35, 72],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 3576,
    TOTAL_PLACES: 67,
    TOTAL_AREAS: 99,
    T: {
      unit: '区', unitLevel: '区级', child: '市镇',
      groupCap: '芬兰 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编段。点图例高亮某一分组；精确归属请点区或用搜索。',
      hintClick: '点开看市镇与邮编段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 00100 或 Helsinki',
      searchPlaceholder: '输入 5 位邮编、2 位号段或市镇名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'fi-postal-codes', learnTitle: '芬兰邮政编码速查页',
      badgeZip: '邮编', badgeCity: '市镇', badgeUnit: '区', badgeSeg: '号段',
      labelMinZoom: 4.2, labelAllZoom: 5.8, labelLimit: 10
    }
  };
})();
