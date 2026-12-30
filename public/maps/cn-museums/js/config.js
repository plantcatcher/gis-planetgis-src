/* 我国的博物院分布图 · 表现层配置（底图与视野）
   备案数量、代表馆与年份口径见 data/meta.json。 */
window.CM_CONFIG = (function () {
  var TK = 'e92d8558a9a7eb0709e7f895801bdcc9';
  function tdt(layer) {
    var subs = ['0', '1', '2', '3', '4', '5', '6', '7'];
    return subs.map(function (s) {
      return 'https://t' + s + '.tianditu.gov.cn/' + layer + '_w/wmts?SERVICE=WMTS&REQUEST=GetTile' +
        '&VERSION=1.0.0&LAYER=' + layer + '&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles' +
        '&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=' + TK;
    });
  }
  return {
    view: { center: [104.5, 34.6], zoom: 3.9, minZoom: 2.2, maxZoom: 11 },
    bounds: [73.0, 17.5, 135.5, 54.5],
    extent: [73.0, 17.5, 135.5, 54.5],
    boundsMobile: [75.5, 18, 135.5, 50.5],
    graticuleStep: 10,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.68, 'raster-brightness-min': 0.04, 'raster-saturation': -0.32, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    FILL_OP: { img: 0.58, none: 0.78, vec: 0.7 },
    NO_DATA: '#33404f'
  };
})();
