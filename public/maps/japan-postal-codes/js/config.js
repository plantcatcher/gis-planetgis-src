/* 日本邮政编码互动地图 · 配置
   着色：47 都道府县按八大地区分组（北海道/东北/关东/中部/关西/中国/四国/九州·冲绳）。
   数据：日本邮政官方 2026-11 版 UTF-8 邮编全表，与 /learn/japan-postal-codes 同源。
   边界：WGS84 都道府县多边形，复用 japan-rivers/data/pref.geojson；天地图底图同源无偏移。 */
window.JPPC_CONFIG = (function () {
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
    '北海道': '#4FA8FF', '东北': '#7B8CFF', '关东': '#2FD9C5', '中部': '#4FD88A',
    '关西': '#F2C14E', '中国地方': '#FF9F45', '四国': '#FF6B6B', '九州·冲绳': '#C77DFF'
  };

  var REGIONS = [
    { key: '北海道', name: '北海道', hint: 'Hokkaido' },
    { key: '东北', name: '东北', hint: 'Tohoku · 6 县' },
    { key: '关东', name: '关东', hint: 'Kanto · 7 都县' },
    { key: '中部', name: '中部', hint: 'Chubu · 9 县' },
    { key: '关西', name: '关西', hint: 'Kansai · 7 府县' },
    { key: '中国地方', name: '中国地方', hint: 'Chugoku · 5 县' },
    { key: '四国', name: '四国', hint: 'Shikoku · 4 县' },
    { key: '九州·冲绳', name: '九州·冲绳', hint: 'Kyushu · 8 县' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [137.5, 37.2], zoom: 4.0, minZoom: 3, maxZoom: 12 },
    bounds: [126.5, 25.5, 146.5, 46.0],
    boundsMobile: [128, 27, 144, 44],
    extent: [120, 22, 148, 48],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 120725,
    TOTAL_MUNIS: 1892,
    TOTAL_AREAS: 948
  };
})();
