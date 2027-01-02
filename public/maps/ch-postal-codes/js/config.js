/* 瑞士邮政编码互动地图 · 配置
   着色：26 个州按主要通行语言分四组（德语区 / 法语区 / 意大利语区 / 多语区）。
   数据：GeoNames CH（CC BY 4.0），3358 个 4 位 PLZ / 149 区 / 26 州，与 /learn/ch-postal-codes 同源。
   边界：站内 che-regions 的 26 州 WGS84 行政边界（GADM 4.1）；天地图底图同源无偏移。 */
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
    '德语区': '#2563EB', '法语区': '#DC2626',
    '意大利语区': '#16A34A', '多语区': '#D97706'
  };

  var REGIONS = [
    { key: '德语区', name: '德语区', hint: 'Zürich · Bern · Basel · Luzern · 17 州' },
    { key: '法语区', name: '法语区', hint: 'Genève · Vaud · Valais · Fribourg · Neuchâtel · Jura · 7 州（含双语州）' },
    { key: '意大利语区', name: '意大利语区', hint: 'Ticino · 1 州' },
    { key: '多语区', name: '多语区', hint: 'Graubünden（德语/罗曼什语/意大利语）· 1 州' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'ch-postal-codes',
    view: { center: [8.2, 46.8], zoom: 6.7, minZoom: 5.8, maxZoom: 12 },
    bounds: [5.9, 45.75, 10.55, 47.85],
    boundsMobile: [5.95, 45.8, 10.5, 47.8],
    extent: [4, 44.8, 12, 48.8],
    graticuleStep: 1,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 3358,
    TOTAL_PLACES: 149,
    TOTAL_AREAS: 83,
    T: {
      unit: '州', unitLevel: '州级', child: '区',
      groupCap: '瑞士 · 四大语言区',
      groupNote: '颜色按主要通行语言分组（伯尔尼、弗里堡、瓦莱为双语州），不代表邮编段。点图例高亮某一分组。',
      hintClick: '点开看区与 PLZ 号段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 8001 或 Zürich',
      searchPlaceholder: '输入 4 位 PLZ、2 位号段或地名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'ch-postal-codes', learnTitle: '瑞士邮政编码速查页',
      badgeZip: 'PLZ', badgeCity: '区', badgeUnit: '州', badgeSeg: '号段',
      labelMinZoom: 6.4, labelAllZoom: 7.6, labelLimit: 12
    }
  };
})();
