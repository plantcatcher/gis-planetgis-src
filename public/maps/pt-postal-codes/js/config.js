/* 葡萄牙邮政编码互动地图 · 配置
   着色：20 个区按四大地理分组（北部 / 中部 / 南部与里斯本 / 岛屿）。
   数据：GeoNames PT（CC BY 4.0），197,772 个 7 位 Código postal（NNNN-NNN）/ 308 市镇 / 20 区，与 /learn/pt-postal-codes 同源。
   边界：站内 prt-regions 的 20 区 WGS84 行政边界（含亚速尔与马德拉）；天地图底图同源无偏移。 */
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
    '南部与里斯本': '#16A34A', '岛屿': '#2563EB'
  };

  var REGIONS = [
    { key: '北部', name: '北部', hint: 'Porto · Braga · Bragança · Viana do Castelo · Vila Real · 5 区' },
    { key: '中部', name: '中部', hint: 'Aveiro · Coimbra · Leiria · Santarém · Viseu · Guarda · Castelo Branco · 7 区' },
    { key: '南部与里斯本', name: '南部与里斯本', hint: 'Lisboa · Setúbal · Faro · Évora · Beja · Portalegre · 6 区' },
    { key: '岛屿', name: '岛屿', hint: 'Azores · Madeira · 2 区' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'pt-postal-codes',
    view: { center: [-17.0, 38.2], zoom: 4.3, minZoom: 3.4, maxZoom: 12 },
    bounds: [-31.6, 32.2, -6.0, 42.5],
    boundsMobile: [-31.6, 32.2, -6.0, 42.5],
    extent: [-35, 29, -3, 46],
    graticuleStep: 5,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 197772,
    TOTAL_PLACES: 308,
    TOTAL_AREAS: 79,
    T: {
      unit: '区', unitLevel: '区级', child: '市镇',
      groupCap: '葡萄牙 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编段。点图例高亮某一分组；精确归属请点区或用搜索。',
      hintClick: '点开看市镇与邮编段',
      segLen: 2, prefixLens: [4, 2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 1000-001 或 Lisboa',
      searchPlaceholder: '输入 7 位邮编（NNNN-NNN）、号段或市镇名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'pt-postal-codes', learnTitle: '葡萄牙邮政编码速查页',
      badgeZip: '邮编', badgeCity: '市镇', badgeUnit: '区', badgeSeg: '号段',
      labelMinZoom: 4.4, labelAllZoom: 6.0, labelLimit: 10
    }
  };
})();
