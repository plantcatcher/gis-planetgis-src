/* 日本铁路与车站分布互动地图 · 配置
   数据：国土交通省 国土数值信息 铁道数据 N02-25（2025 年度，基准日 2025-12-31，CC BY 4.0）
   底图：Esri World Imagery / World Shaded Relief（WGS84，无 GCJ-02 偏移） */
window.JRW_CONFIG = (function () {
  var INSTS = ['shinkansen', 'jr', 'public', 'private', 'third'];
  var TECHS = ['rail', 'subway', 'tram', 'monorail', 'agt', 'cable', 'maglev'];

  /* 颜色 = 事业者种别（N02_002）；线型 = 铁道类别（N02_001 + 地下铁线路表） */
  var INST_COLORS = {
    shinkansen: '#ff4d4f',
    jr: '#38bdf8',
    public: '#c084fc',
    private: '#34d399',
    third: '#fbbf24'
  };

  var L = {
    zh: {
      station: '车站', line: '线路',
      badgeSt: '站', badgeLn: '线',
      coords: '坐标（纬度, 经度）', pref: '都道府县', lines: '所属线路', operators: '运营公司',
      inst: '事业者种别', tech: '铁道类别', dataDate: '数据基准日', version: '数据版本',
      stations: '车站数', length: '营业里程', prefsOf: '途经都道府县', stId: '车站编号',
      note: '说明',
      unitLines: '线路', unitResults: '项', stationsUnit: '站', km: 'km',
      searchPh: '输入 東京 / Tokyo / 新宿 / 山手線 / JR東日本…',
      searchHint: '汉字优先 · 支持假名 / 罗马字',
      instAll: '全部事业者', techAll: '全部类别', allPrefs: '全部都道府县',
      noResult: '没有匹配的车站或线路',
      showMore: '显示更多',
      loading: '正在加载数据…', loadingHigh: '正在加载高精度线路…',
      loadFail: '数据加载失败，请刷新重试。',
      share: '分享', shareCopied: '链接已复制', copyFail: '复制失败，请手动复制地址栏链接',
      legendInst: '事业者种别', legendTech: '铁道类别',
      legendNote: '点击图例可筛选；颜色表示事业者种别，线型表示铁道类别。',
      techNote: '事业者种别与技术类别是两个独立维度：公营铁道不等于地铁（鹿儿岛市、熊本市、函馆市为路面电车），民营铁道也不等于普通铁道（东京地下铁、大阪地铁为地铁）。地铁标签仅用于有线路对照依据的 47 条线路。',
      mapNote: '颜色表示事业者种别，线型表示铁道类别；放大后显示车站。点选车站或线路查看详情，地址栏链接可直接分享当前视图。',
      stationNote: '以官方车站分组编码 N02_005g 合并同组记录，并以站内线路几何中点生成代表点；同名但不同位置的站点会分别列出。分组编码不代表实际换乘关系。',
      lineNote: '线路按线路名与运营公司归并；车站列表不代表运行顺序、方向或换乘关系。',
      srcFooter: '数据来源：国土交通省 国土数值信息 铁道数据 N02-25（基准日 2025-12-31，CC BY 4.0）',
      lineStationsLb: '沿线车站'
    },
    en: {
      station: 'Station', line: 'Line',
      badgeSt: 'STN', badgeLn: 'LINE',
      coords: 'Coordinates (lat, lon)', pref: 'Prefecture', lines: 'Lines served', operators: 'Operators',
      inst: 'Operator type', tech: 'Railway type', dataDate: 'Base date', version: 'Data version',
      stations: 'Stations', length: 'Route length', prefsOf: 'Prefectures', stId: 'Station ID',
      note: 'Note',
      unitLines: 'lines', unitResults: 'items', stationsUnit: 'stations', km: 'km',
      searchPh: 'Try Tokyo / 東京 / Shinjuku / Yamanote Line / JR East…',
      searchHint: 'Kanji first · kana & romaji supported',
      instAll: 'All operators', techAll: 'All types', allPrefs: 'All prefectures',
      noResult: 'No matching stations or lines',
      showMore: 'Show more',
      loading: 'Loading data…', loadingHigh: 'Loading high-detail lines…',
      loadFail: 'Failed to load data. Please refresh and try again.',
      share: 'Share', shareCopied: 'Link copied', copyFail: 'Copy failed — copy the URL from the address bar',
      legendInst: 'Operator type', legendTech: 'Railway type',
      legendNote: 'Click legend items to filter; colour = operator type, line pattern = railway type.',
      techNote: 'Operator type and railway type are independent: public railways are not all subways (Kagoshima, Kumamoto and Hakodate run trams), and private railways are not all conventional rail (Tokyo Metro and Osaka Metro are subways). The subway label applies only to the 47 lines with a verified line list.',
      mapNote: 'Colour shows operator type and line pattern shows railway type; stations appear as you zoom in. Click a station or line for details; the URL can be shared as-is.',
      stationNote: 'Records are merged by the official station group code N02_005g and represented by the midpoint of the station geometry; same-name stations at different places are listed separately. Group codes do not imply transfer connections.',
      lineNote: 'Lines are merged by line name and operator; the station list does not imply running order, direction or transfer connections.',
      srcFooter: 'Source: MLIT National Land Numerical Information, Railway Data N02-25 (base date 2025-12-31, CC BY 4.0)',
      lineStationsLb: 'Stations on this line'
    },
    ja: {
      station: '駅', line: '路線',
      badgeSt: '駅', badgeLn: '路線',
      coords: '座標（緯度, 経度）', pref: '都道府県', lines: '乗り入れ路線', operators: '運行事業者',
      inst: '事業者種別', tech: '鉄道種別', dataDate: 'データ基準日', version: 'データ版',
      stations: '駅数', length: '営業キロ', prefsOf: '都道府県', stId: '駅コード',
      note: '注記',
      unitLines: '路線', unitResults: '件', stationsUnit: '駅', km: 'km',
      searchPh: '東京 / Tokyo / 新宿 / 山手線 / JR東日本…',
      searchHint: '漢字優先・かな／ローマ字対応',
      instAll: 'すべての事業者', techAll: 'すべての種別', allPrefs: 'すべての都道府県',
      noResult: '該当する駅・路線はありません',
      showMore: 'さらに表示',
      loading: 'データを読み込み中…', loadingHigh: '高精度の路線データを読み込み中…',
      loadFail: 'データの読み込みに失敗しました。再読み込みしてください。',
      share: '共有', shareCopied: 'リンクをコピーしました', copyFail: 'コピーできませんでした。アドレスバーの URL をコピーしてください',
      legendInst: '事業者種別', legendTech: '鉄道種別',
      legendNote: '凡例をクリックすると絞り込めます。色は事業者種別、線種は鉄道種別を表します。',
      techNote: '事業者種別と鉄道種別は独立した区分です。公営鉄道はすべて地下鉄ではなく（鹿児島市・熊本市・函館市は路面電車）、民営鉄道もすべて普通鉄道ではありません（東京メトロ・大阪メトロは地下鉄）。地下鉄の表示は路線対照の根拠がある47路線に限っています。',
      mapNote: '色は事業者種別、線種は鉄道種別を表し、拡大すると駅が表示されます。駅や路線をクリックすると詳細を表示し、URL はそのまま共有できます。',
      stationNote: '公式の駅グループコード N02_005g でレコードを統合し、駅ジオメトリの中点を代表点としています。同名でも位置が異なる駅は別々に表示されます。グループコードは実際の乗換関係を示すものではありません。',
      lineNote: '路線は路線名と事業者で統合しています。駅一覧は運転順序・方向・乗換関係を示すものではありません。',
      srcFooter: '出典：国土交通省「国土数値情報 鉄道データ N02-25」（基準日 2025-12-31、CC BY 4.0）',
      lineStationsLb: '沿線の駅'
    },
    ko: {
      station: '역', line: '노선',
      badgeSt: '역', badgeLn: '노선',
      coords: '좌표(위도, 경도)', pref: '도도부현', lines: '운행 노선', operators: '운영 회사',
      inst: '사업자 구분', tech: '철도 종류', dataDate: '데이터 기준일', version: '데이터 버전',
      stations: '역 수', length: '영업 거리', prefsOf: '도도부현', stId: '역 코드',
      note: '참고',
      unitLines: '개 노선', unitResults: '건', stationsUnit: '개 역', km: 'km',
      searchPh: '도쿄 / Tokyo / 신주쿠 / 야마노테선 / JR동일본…',
      searchHint: '한자 우선 · 가나/로마자 지원',
      instAll: '전체 사업자', techAll: '전체 종류', allPrefs: '전체 도도부현',
      noResult: '일치하는 역이나 노선이 없습니다',
      showMore: '더 보기',
      loading: '데이터를 불러오는 중…', loadingHigh: '고정밀 노선 데이터를 불러오는 중…',
      loadFail: '데이터를 불러오지 못했습니다. 새로고침 후 다시 시도하세요.',
      share: '공유', shareCopied: '링크를 복사했습니다', copyFail: '복사하지 못했습니다. 주소창의 URL을 복사하세요.',
      legendInst: '사업자 구분', legendTech: '철도 종류',
      legendNote: '범례를 클릭하면 필터링됩니다. 색은 사업자 구분, 선 모양은 철도 종류를 나타냅니다.',
      techNote: '사업자 구분과 철도 종류는 별개의 기준입니다. 공영 철도가 모두 지하철은 아니며(가고시마시·구마모토시·하코다테시는 노면전차), 민영 철도가 모두 일반 철도도 아닙니다(도쿄 메트로·오사카 메트로는 지하철). 지하철 표기는 노선 대조 근거가 있는 47개 노선에만 적용했습니다.',
      mapNote: '색은 사업자 구분, 선 모양은 철도 종류를 나타내며 확대하면 역이 표시됩니다. 역이나 노선을 클릭하면 상세 정보가 열리고 주소창 링크를 그대로 공유할 수 있습니다.',
      stationNote: '공식 역 그룹 코드 N02_005g로 레코드를 통합하고 역 지오메트리의 중점을 대표점으로 사용합니다. 이름이 같아도 위치가 다른 역은 따로 표시됩니다. 그룹 코드는 실제 환승 관계를 뜻하지 않습니다.',
      lineNote: '노선은 노선명과 운영 회사로 통합했습니다. 역 목록은 운행 순서·방향·환승 관계를 뜻하지 않습니다.',
      srcFooter: '출처: 국토교통성 국토수치정보 철도 데이터 N02-25 (기준일 2025-12-31, CC BY 4.0)',
      lineStationsLb: '노선의 역'
    }
  };

  return {
    view: { center: [137.5, 36.8], zoom: 4.6, minZoom: 3.0, maxZoom: 13.5 },
    bounds: [122.6, 24.0, 146.2, 46.0],
    boundsMobile: [125.5, 24.0, 146.2, 46.5],
    extent: [121, 22, 148, 48],
    graticuleStep: 5,
    basemaps: {
      img: { tile: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' },
      vec: { tile: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}' }
    },
    imgAttr: 'Esri World Imagery',
    vecAttr: 'Esri World Shaded Relief',
    imgPaint: { 'raster-brightness-max': 0.60, 'raster-brightness-min': 0.05, 'raster-saturation': -0.40, 'raster-contrast': 0.08 },
    INSTS: INSTS,
    TECHS: TECHS,
    INST_COLORS: INST_COLORS,
    L: L,
    PAGE_SIZE: 60,
    HIGH_ZOOM: 8.0,
    STATION_MINZOOM: 7.2,
    LABEL_MINZOOM: 7.4
  };
})();
