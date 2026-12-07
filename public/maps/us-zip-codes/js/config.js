/* 美国邮政编码互动地图 · 配置
   着色：51 州与特区按 Census 九大分区分组（新英格兰/中大西洋/东中北/西中北/南大西洋/东中南/西中南/山地/太平洋）。
   数据：开源美国 ZIP 全表快照，41977 个州内 ZIP / 29977 城市 / 910 个前三位号段，
       与 /learn/us-zip-codes 同源。
   边界：WGS84 州级多边形，复用 usa-regions/data/provinces.geojson；天地图底图同源无偏移。
   视野：默认对准本土 48 州；阿拉斯加、夏威夷在视野外，点目录或搜索可飞过去。 */
window.USZC_CONFIG = (function () {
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
    '新英格兰': '#60A5FA', '中大西洋': '#818CF8', '东中北': '#2DD4BF',
    '西中北': '#4ADE80', '南大西洋': '#FBBF24', '东中南': '#FB923C',
    '西中南': '#F87171', '山地': '#C084FC', '太平洋': '#38BDF8'
  };

  var REGIONS = [
    { key: '新英格兰', name: '新英格兰', hint: 'New England · 6 州' },
    { key: '中大西洋', name: '中大西洋', hint: 'Middle Atlantic · 3 州' },
    { key: '东中北', name: '东中北', hint: 'East North Central · 5 州' },
    { key: '西中北', name: '西中北', hint: 'West North Central · 7 州' },
    { key: '南大西洋', name: '南大西洋', hint: 'South Atlantic · 9 州/特区' },
    { key: '东中南', name: '东中南', hint: 'East South Central · 4 州' },
    { key: '西中南', name: '西中南', hint: 'West South Central · 4 州' },
    { key: '山地', name: '山地', hint: 'Mountain · 8 州' },
    { key: '太平洋', name: '太平洋', hint: 'Pacific · 5 州' }
  ].map(function (g) { g.color = COLORS[g.key]; return g; });

  return {
    view: { center: [-98, 39], zoom: 3.4, minZoom: 2, maxZoom: 12 },
    bounds: [-125, 24.5, -66, 50],
    boundsMobile: [-124, 26, -68, 49],
    extent: [-180, 15, -50, 75],
    graticuleStep: 5,
    defaultBasemap: 'img',
    imgPaint: { 'raster-brightness-max': 0.62, 'raster-brightness-min': 0.05, 'raster-saturation': -0.35, 'raster-contrast': 0.06 },
    basemaps: {
      img: tdt('img'), vec: tdt('vec'),
      imgAttr: '天地图 · 卫星影像', vecAttr: '天地图 · 矢量'
    },
    COLORS: COLORS,
    REGIONS: REGIONS,
    TOTAL_ZIPS: 41977,
    TOTAL_MUNIS: 29977,
    TOTAL_AREAS: 910
  };
})();
