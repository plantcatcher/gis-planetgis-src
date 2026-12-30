/* 中国雅思考点分布图 · 表现层配置（底图、视野与色阶）
   数据来源与口径见 data/meta.json 及页面说明。 */
window.IE_CONFIG = (function () {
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
    view: { center: [104.5, 34.6], zoom: 3.8, minZoom: 2.2, maxZoom: 11 },
    bounds: [73.0, 17.5, 135.5, 54.5],
    extent: [73.0, 17.5, 135.5, 54.5],
    boundsMobile: [75.5, 18, 135.5, 50.5],
    graticuleStep: 10,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.66, 'raster-brightness-min': 0.04, 'raster-saturation': -0.3, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    FILL_OP: { img: 0.58, none: 0.78, vec: 0.7 },
    NO_DATA: '#283747',
    // 省级考点数 6 档：0 档贴近背景，中间偏青，头部才进金色
    STEPS: [
      { max: 0, color: '#283747', label: '无考点' },
      { max: 2, color: '#1c4a5f', label: '1—2 个' },
      { max: 5, color: '#136b7d', label: '3—5 个' },
      { max: 9, color: '#0e9aa8', label: '6—9 个' },
      { max: 14, color: '#38c8d4', label: '10—14 个' },
      { max: 999, color: '#e7b85c', label: '15 个及以上' }
    ],
    FMT_COLOR: {
      '机考': '#38bdf8',
      '纸笔': '#f5b841',
      '生活技能类': '#c084fc',
      '名称未注明': '#a5c8e8'
    }
  };
})();
