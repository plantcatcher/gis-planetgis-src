/* 墨西哥邮政编码互动地图 · 配置
   着色：32 个州按四大地理分组（北部与西北 / 中部高原 / 南部 / 东南与尤卡坦）。
   数据：GeoNames MX（CC BY 4.0），32,448 个 5 位 código postal / 2,457 个市镇 / 32 州，与 /learn/mx-postal-codes 同源。
   边界：站内 mex-regions 的 32 州 WGS84 行政边界（GADM 4.1）；天地图底图同源无偏移。 */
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
    '北部与西北': '#DC2626', '中部高原': '#D97706',
    '南部': '#16A34A', '东南与尤卡坦': '#2563EB'
  };

  var REGIONS = [
    { key: '北部与西北', name: '北部与西北', hint: 'Sonora · Chihuahua · Nuevo León · Baja California · 10 州' },
    { key: '中部高原', name: '中部高原', hint: 'Jalisco · Guanajuato · México · Puebla · Veracruz · 15 州' },
    { key: '南部', name: '南部', hint: 'Guerrero · Oaxaca · Chiapas · 3 州' },
    { key: '东南与尤卡坦', name: '东南与尤卡坦', hint: 'Campeche · Yucatán · Quintana Roo · Tabasco · 4 州' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    slug: 'mx-postal-codes',
    view: { center: [-102.5, 23.8], zoom: 4.0, minZoom: 3.2, maxZoom: 11 },
    bounds: [-118.5, 14.4, -86.6, 32.8],
    boundsMobile: [-118.2, 14.6, -86.9, 32.6],
    extent: [-122, 11, -83, 36],
    graticuleStep: 5,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 32448,
    TOTAL_PLACES: 2457,
    TOTAL_AREAS: 96,
    T: {
      unit: '州', unitLevel: '州级', child: '市镇',
      groupCap: '墨西哥 · 四大地理分组',
      groupNote: '颜色代表地理分组，不表示邮编段。点图例高亮某一分组；精确归属请点州或用搜索。',
      hintClick: '点开看市镇与邮编段',
      segLen: 2, prefixLens: [2, 1],
      areaNameKeys: ['nameZh', 'nameEn', 'nameLocal'],
      searchHint: '如 01000 或 Guadalajara',
      searchPlaceholder: '输入 5 位邮编、2 位州号段或市镇名…',
      dtCodeLabel: '代表邮编（靠近该地区中心 · 点击复制）',
      learnSlug: 'mx-postal-codes', learnTitle: '墨西哥邮政编码速查页',
      badgeZip: '邮编', badgeCity: '市镇', badgeUnit: '州', badgeSeg: '号段',
      labelMinZoom: 4.2, labelAllZoom: 5.8, labelLimit: 10
    }
  };
})();
