/* 德国邮政编码互动地图 · 配置
   着色：16 个联邦州按四大编辑分组（北部/西部/南部/东部）。
   数据：GeoNames 派生邮编表，8320 个州内 PLZ / 14235 个地名 / 96 个两位邮政区，
       与 /learn/de-postal-codes 同源。
   边界：站内 deu-regions 的 16 州 WGS84 边界，无近似处理。
   视野：默认对准德国全境；天地图底图同源无偏移。 */
window.DEPC_CONFIG = (function () {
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
    '北部': '#38BDF8', '西部': '#22D3EE', '南部': '#5EEAD4', '东部': '#A3E635'
  };

  var REGIONS = [
    { key: '北部', name: '北部', hint: 'Northern Germany · 5 州' },
    { key: '西部', name: '西部', hint: 'Western Germany · 4 州' },
    { key: '南部', name: '南部', hint: 'Southern Germany · 2 州' },
    { key: '东部', name: '东部', hint: 'Eastern Germany · 5 州' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [10.4, 51.0], zoom: 5.1, minZoom: 4, maxZoom: 12 },
    bounds: [5.8, 47.2, 15.1, 55.1],
    boundsMobile: [6.0, 47.4, 14.9, 54.9],
    extent: [3, 45, 18, 57],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_POSTCODES: 8320,
    TOTAL_DISTRICTS: 14235,
    TOTAL_AREAS: 96
  };
})();
