/* 韩国邮政编码互动地图 · 配置
   着色：17 个道市级单位按六大圈域分组（首都圈/忠清圈/湖南圈/岭南圈/江原圈/济州）。
   数据：GeoNames KR（CC BY 4.0），34249 个 5 位邮编 / 1540 个地名 / 17 个道市，
       与 /learn/korea-postal-codes 同源。
   边界：站内 kor-regions 的 17 个道市 WGS84 行政边界（GADM 4.1）；天地图底图同源无偏移。 */
window.KRPC_CONFIG = (function () {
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
    '首都圈': '#DC2626', '忠清圈': '#D97706', '湖南圈': '#7C3AED',
    '岭南圈': '#2563EB', '江原圈': '#16A34A', '济州': '#DB2777'
  };

  var REGIONS = [
    { key: '首都圈', name: '首都圈', hint: 'Capital Region · 首尔 · 仁川 · 京畿 · 3 道市' },
    { key: '忠清圈', name: '忠清圈', hint: 'Chungcheong · 大田 · 世宗 · 忠北 · 忠南 · 4 道市' },
    { key: '湖南圈', name: '湖南圈', hint: 'Honam · 光州 · 全北 · 全南 · 3 道市' },
    { key: '岭南圈', name: '岭南圈', hint: 'Yeongnam · 釜山 · 大邱 · 蔚山 · 庆北 · 庆南 · 5 道市' },
    { key: '江原圈', name: '江原圈', hint: 'Gangwon · 江原道 · 1 道' },
    { key: '济州', name: '济州', hint: 'Jeju · 济州特别自治道 · 1 道' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [127.8, 36.2], zoom: 5.6, minZoom: 4.5, maxZoom: 12 },
    bounds: [124, 32.8, 132.2, 38.8],
    boundsMobile: [125, 33.2, 131.8, 38.6],
    extent: [120, 30, 136, 44],
    graticuleStep: 2,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 34249,
    TOTAL_PLACES: 1540,
    TOTAL_AREAS: 452
  };
})();
