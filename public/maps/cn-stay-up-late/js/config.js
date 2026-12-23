/* 我国各省熬夜分布图 · 表现层配置
   数据口径见 data/meta.json：主口径为中国疾控中心 2026 全国睡眠时长五级色阶还原。 */
window.TD_CONFIG = (function () {
  var TK = 'e92d8558a9a7eb0709e7f895801bdcc9';
  function tdt(layer) {
    var subs = ['0', '1', '2', '3', '4', '5', '6', '7'];
    return subs.map(function (s) {
      return 'https://t' + s + '.tianditu.gov.cn/' + layer + '_w/wmts?SERVICE=WMTS&REQUEST=GetTile' +
        '&VERSION=1.0.0&LAYER=' + layer + '&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles' +
        '&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=' + TK;
    });
  }

  /* 红=睡眠最短/最易熬夜 → 蓝=睡眠最长 */
  var COLORS = ['#a4161a', '#e07a3f', '#e0cf8a', '#5aa9c4', '#1b3a54'];
  var NO_DATA = '#33404f';

  return {
    view: { center: [104.5, 34.6], zoom: 3.9, minZoom: 2.2, maxZoom: 9 },
    bounds: [73.0, 17.5, 135.5, 54.5],
    extent: [73.0, 17.5, 135.5, 54.5],
    boundsMobile: [75.5, 18, 135.5, 50.5],
    graticuleStep: 10,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.72, 'raster-brightness-min': 0.04, 'raster-saturation': -0.28, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    NO_DATA: NO_DATA,
    FILL_OP: 0.78
  };
})();
