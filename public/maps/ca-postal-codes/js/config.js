/* 加拿大邮政编码互动地图 · 配置
   着色：13 个省与地区按四大编辑分组（西部/中部/大西洋/北部）。
   数据：GeoNames CA_full，899779 个唯一 postal code / 7324 个地名 / 1665 个 FSA，
       与 /learn/ca-postal-codes 同源。
   边界：站内 can-regions 的 13 省与地区 WGS84 边界（魁北克 iso 纠正为 QC）。
   视野：默认对准加拿大主要人口带；天地图底图同源无偏移。 */
window.CAPC_CONFIG = (function () {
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
    '西部': '#38BDF8', '中部': '#22D3EE', '大西洋': '#5EEAD4', '北部': '#A3E635'
  };

  var REGIONS = [
    { key: '西部', name: '西部', hint: 'Western Canada · 4 省' },
    { key: '中部', name: '中部', hint: 'Central Canada · 2 省' },
    { key: '大西洋', name: '大西洋', hint: 'Atlantic Canada · 4 省' },
    { key: '北部', name: '北部', hint: 'Northern Canada · 3 地区' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [-104, 56], zoom: 2.9, minZoom: 2.2, maxZoom: 12 },
    bounds: [-141, 41, -52, 84],
    boundsMobile: [-140, 42, -54, 82],
    extent: [-175, 32, -40, 90],
    graticuleStep: 10,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_POSTCODES: 899779,
    TOTAL_DISTRICTS: 7324,
    TOTAL_AREAS: 1665
  };
})();
