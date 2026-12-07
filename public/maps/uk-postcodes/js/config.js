/* 英国邮政编码互动地图 · 配置
   着色：121 个邮政区（postal area）按七大编辑分组（伦敦/英格兰南部/中部/北部/苏格兰/威尔士/北爱尔兰）。
   数据：ONSPD 2025-11 快照，1779666 个 postcode / 2953 个外向码 / 121 个邮政区，
       与 /learn/uk-postcodes 同源。
   边界：由邮政区中心点生成 Voronoi 图后裁剪到英国国界，是近似示意，不是真实投递范围。
   视野：默认对准英国全境；天地图底图同源无偏移。 */
window.UKPC_CONFIG = (function () {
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
    '伦敦': '#F472B6', '英格兰南部': '#60A5FA', '英格兰中部': '#2DD4BF',
    '英格兰北部': '#4ADE80', '苏格兰': '#FBBF24', '威尔士': '#FB923C',
    '北爱尔兰': '#C084FC'
  };

  var REGIONS = [
    { key: '伦敦', name: '伦敦', hint: 'Greater London · 20 邮政区' },
    { key: '英格兰南部', name: '英格兰南部', hint: 'Southern England · 30 邮政区' },
    { key: '英格兰中部', name: '英格兰中部', hint: 'Midlands · 27 邮政区' },
    { key: '英格兰北部', name: '英格兰北部', hint: 'Northern England · 22 邮政区' },
    { key: '苏格兰', name: '苏格兰', hint: 'Scotland · 16 邮政区' },
    { key: '威尔士', name: '威尔士', hint: 'Wales · 5 邮政区' },
    { key: '北爱尔兰', name: '北爱尔兰', hint: 'Northern Ireland · 1 邮政区' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [-2.2, 54.0], zoom: 4.3, minZoom: 3, maxZoom: 12 },
    bounds: [-8.6, 49.9, 1.8, 60.6],
    boundsMobile: [-8.3, 50.2, 1.5, 60.3],
    extent: [-12, 47, 5, 63],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_POSTCODES: 1779666,
    TOTAL_DISTRICTS: 2953,
    TOTAL_AREAS: 121
  };
})();
