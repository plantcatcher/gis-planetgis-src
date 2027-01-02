/* 西班牙邮政编码互动地图 · 配置
   着色：18 个自治区级单元按四大地理分组（北部与西北 / 中部高原 / 东部与地中海 / 南部与岛屿）。
   数据：GeoNames ES（CC BY 4.0），11150 个 5 位邮编 / 52 省 / 18 自治区单元，与 /learn/es-postal-codes 同源。
   边界：站内 esp-regions 的 GADM 4.1 行政边界（WGS84）；天地图底图同源无偏移。 */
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
    '北部与西北': '#10B981', '中部高原': '#D97706',
    '东部与地中海': '#2563EB', '南部与岛屿': '#DC2626'
  };

  var REGIONS = [
    { key: '北部与西北', name: '北部与西北', hint: 'Galicia · Asturias · País Vasco · Navarra · La Rioja · Cantabria · 6 单元' },
    { key: '中部高原', name: '中部高原', hint: 'Castilla y León · Castilla-La Mancha · Madrid · Aragón · Extremadura · 5 单元' },
    { key: '东部与地中海', name: '东部与地中海', hint: 'Cataluña · Comunidad Valenciana · Baleares · Murcia · 4 单元' },
    { key: '南部与岛屿', name: '南部与岛屿', hint: 'Andalucía · Canarias · Ceuta y Melilla · 3 单元' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'es-postal-codes',
    view: { center: [-6.5, 38.2], zoom: 4.6, minZoom: 3.6, maxZoom: 12 },
    bounds: [-18.3, 27.4, 4.5, 44.1],
    boundsMobile: [-18.3, 27.4, 4.5, 44.1],
    extent: [-22, 24, 9, 47],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 11150,
    TOTAL_PLACES: 52,
    TOTAL_AREAS: 52,
    T: {
      unit: '自治区', unitLevel: '自治区级', child: '省份',
      groupCap: '西班牙 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编号段。点图例高亮某一分组；精确归属请点自治区或用搜索。',
      hintClick: '点开看省份与邮编段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 28001 或 马德里',
      searchPlaceholder: '输入 5 位邮编、2 位省号或地名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'es-postal-codes', learnTitle: '西班牙邮政编码速查页',
      badgeZip: '邮编', badgeCity: '省份', badgeUnit: '自治区', badgeSeg: '省号',
      labelMinZoom: 4.6, labelAllZoom: 6.1, labelLimit: 10
    }
  };
})();
