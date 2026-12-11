/* 中国各省人口分布 · 表现层配置
   数据口径见 data/meta.json：31 省年末常住人口（万人，2000—2025），港澳台无同口径序列。 */
window.CNPOP_CONFIG = (function () {
  var TK = 'e92d8558a9a7eb0709e7f895801bdcc9';
  function tdt(layer) {
    var subs = ['0', '1', '2', '3', '4', '5', '6', '7'];
    return subs.map(function (s) {
      return 'https://t' + s + '.tianditu.gov.cn/' + layer + '_w/wmts?SERVICE=WMTS&REQUEST=GetTile' +
        '&VERSION=1.0.0&LAYER=' + layer + '&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles' +
        '&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=' + TK;
    });
  }

  var BREAKS = [2000, 4000, 6000, 8000, 10000];
  var COLORS = ['#1b3a54', '#2b6d8f', '#5aa9c4', '#e0cf8a', '#e8a13c', '#a4161a'];
  var NO_DATA = '#33404f';

  return {
    view: { center: [104.5, 34.6], zoom: 3.9, minZoom: 2.2, maxZoom: 9 },
    bounds: [73.0, 17.5, 135.5, 54.5],
    extent: [73.0, 17.5, 135.5, 54.5],
    boundsMobile: [75.5, 18, 135.5, 50.5],
    graticuleStep: 10,
    /* 默认卫星影像：人口大省与平原、海岸线、城市群的对应关系直接可见；
       影像压暗 + 填色略降透明度，保证色带仍是第一视觉层。 */
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.72, 'raster-brightness-min': 0.04, 'raster-saturation': -0.28, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    BREAKS: BREAKS,
    COLORS: COLORS,
    NO_DATA: NO_DATA,
    FILL_OP: 0.82
  };
})();
