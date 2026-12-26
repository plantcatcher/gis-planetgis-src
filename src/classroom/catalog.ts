// 首页和课程目录只读这份轻量索引，实验与题库由课程路由加载。
const islandLessons = [
  {
    slug: 'tide',
    title: '海面升到 5 米，哪个镇会进水？',
    topic: '海拔与连通性',
    summary: '挖开海边的山口，观察海水能否到达低洼的小镇。',
    related: '/works/sealevel-lab',
    link: '海平面模拟实验室',
  },
  {
    slug: 'ebb',
    title: '海水退了，小镇就干了吗？',
    topic: '洼地排水',
    summary: '沿用上次挖出的山口，让海面慢慢退回原位。',
    related: '/maps/cn-basins',
    link: '中国盆地地图',
  },
  {
    slug: 'rain',
    title: '下了 10 厘米雨，水能积到 1 米吗？',
    topic: '汇水面积',
    summary: '给山谷下一场雨，看看大集水区怎样把雨水汇到小湖里。',
    related: '/maps/cn-rivers',
    link: '中国主要河流分布图',
  },
  {
    slug: 'ridge',
    title: '只隔一道山脊，雨滴会流向哪边？',
    topic: '分水岭',
    summary: '移动云朵，跟着雨滴穿过山坡，找出两条水路的分界。',
    related: '/maps/cn-dem-sandbox',
    link: '中国 3D 地形沙盘',
  },
  {
    slug: 'lake',
    title: '山谷里能留住多少水？',
    topic: '溢流与蓄水',
    summary: '调整水库溢流口，比较蓄水深度和流出的水量。',
    related: '/maps/world-hydro',
    link: '全球水电站地图',
  },
  {
    slug: 'pier',
    title: '海边的房子，要架多高？',
    topic: '相对高度',
    summary: '给海边小屋装上支柱，区分地面海拔、积水深度与地板高度。',
    related: '/maps/cn-city-elevation',
    link: '中国城市海拔地图',
  },
  {
    slug: 'town',
    title: '岛上要建新城，你选哪块地？',
    topic: '综合选址',
    summary: '带着第一天的地形，比较三处候选地在高水位下的表现。',
    related: '/maps/hist-imagery',
    link: '卫星历史影像地图',
  },
] as const;
const solarLessons = [
  {
    slug: 'tilt',
    title: '扶正地轴，夏天的白昼会缩短吗？',
    topic: '地轴与四季',
    summary: '改变地轴倾角，比较北纬 40° 在六月至日的昼长与正午太阳高度。',
    related: '/learn/seasons-earth-tilt',
    link: '地球为什么会四季更替？',
  },
  {
    slug: 'polar',
    title: '往北走多远，太阳才整天不升起？',
    topic: '极昼与极夜',
    summary: '冬至沿经线向北走，观察太阳何时退到地平线下。',
    related: '/learn/earth-latitude',
    link: '认识纬度',
  },
  {
    slug: 'shadow',
    title: '深圳的正午，影子能消失吗？',
    topic: '太阳直射与影长',
    summary: '移动太阳直射点，让深圳一根直立的标杆在地方正午藏起影子。',
    related: '/learn/seasons-earth-tilt',
    link: '太阳直射点与四季',
  },
] as const;

const weatherLessons = [
  {
    slug: 'breeze',
    title: '同一座灯塔，风为什么掉头了？',
    topic: '海陆风',
    summary: '给海边的陆地降温，观察灯塔上的风向袋和海湾上空的环流。',
    related: '/maps/world-currents',
    link: '全球洋流运动地图',
  },
  {
    slug: 'fog',
    title: '清晨，灯塔怎么消失了？',
    topic: '辐射雾与露点',
    summary: '让港湾边的地面逐渐冷却，找出近地空气开始饱和的那一刻。',
    related: '/classroom/cloud',
    link: '云底高度实验',
  },
  {
    slug: 'cloud',
    title: '能让云降低一千米吗？',
    topic: '抬升凝结高度',
    summary: '改变海边空气的初始露点，看看一团空气要爬多高才开始成云。',
    related: '/classroom/slope',
    link: '迎风坡成云实验',
  },
  {
    slug: 'slope',
    title: '把山抬高，哪边先钻进云里？',
    topic: '地形雨与雨影',
    summary: '升高挡在海风前的山脉，比较迎风坡和背风坡的水汽变化。',
    related: '/maps/cn-dem-sandbox',
    link: '中国 3D 地形沙盘',
  },
  {
    slug: 'foehn',
    title: '明明翻过了雪山，风怎么更热了？',
    topic: '焚风效应',
    summary: '跟随一团空气翻过三千米高山，追踪上坡降温和下坡增温的全过程。',
    related: '/maps/cn-plateaus',
    link: '中国主要高原分布图',
  },
  {
    slug: 'front',
    title: '冷锋追来，气象站先测到什么？',
    topic: '冷锋过境',
    summary: '让冷空气从西向东推进，对比同一座气象站在锋前、锋面附近和锋后的读数。',
    related: '/classroom/breeze',
    link: '海湾风向实验',
  },
] as const;

const oceanLessons = [
  {
    slug: 'drift',
    title: '漂流瓶几小时后抵达灯船？',
    topic: '洋流与漂移',
    summary: '在海湾放下一只漂流瓶，沿向东的表层洋流追踪它的位置。',
    related: '/maps/world-currents',
    link: '全球洋流运动地图',
  },
  {
    slug: 'ferry',
    title: '明明向北开，怎么错过了码头？',
    topic: '横流与航迹',
    summary: '沿用上一课的东向洋流，调整渡船向西的分速度，让航迹对准北岸。',
    related: '/maps/world-ports',
    link: '全球港口分布地图',
  },
  {
    slug: 'upwell',
    title: '表层海水离开海岸，谁来补位？',
    topic: '沿岸上升流',
    summary: '改变表层海水的输送方向，追踪冷水和营养盐从哪里来。',
    related: '/maps/world-currents',
    link: '全球洋流运动地图',
  },
  {
    slug: 'brine',
    title: '加多少淡水，海水样品才浮起来？',
    topic: '盐度与密度',
    summary: '把淡水逐次加入海水样品，再放到另一片水中，观察它的浮沉趋势。',
    related: '/maps/world-currents',
    link: '全球洋流运动地图',
  },
] as const;

export const lessons = [...islandLessons, ...solarLessons, ...weatherLessons, ...oceanLessons] as const;
export type Lesson = (typeof lessons)[number];
export type Slug = Lesson['slug'];
export type WeatherSlug = (typeof weatherLessons)[number]['slug'];
export type OceanSlug = (typeof oceanLessons)[number]['slug'];
export const isWeather = (slug: Slug): slug is WeatherSlug => weatherLessons.some((l) => l.slug === slug);
export const isOcean = (slug: Slug): slug is OceanSlug => oceanLessons.some((l) => l.slug === slug);

export const tracks = [
  { id: 'island', name: '小岛七日', intro: '连载实验 · 每天改变一点地形', items: islandLessons },
  { id: 'solar', name: '地球与太阳', intro: '天文实验 · 追着阳光走', items: solarLessons },
  { id: 'weather', name: '海湾气象站', intro: '大气实验 · 跟着海风翻山', items: weatherLessons },
  { id: 'ocean', name: '洋流漂流记', intro: '海洋实验 · 追踪海水的去向', items: oceanLessons },
] as const;
export const series = tracks.map((track) => track.name);
export const seriesOf = (lesson: Lesson) =>
  tracks.findIndex((track) => track.items.some((l) => l.slug === lesson.slug));
export const lessonPath = (lesson: Lesson) => '/classroom/' + lesson.slug;
export const chapter = (lesson: Lesson) => {
  const track = tracks[seriesOf(lesson)];
  const n = track.items.findIndex((l) => l.slug === lesson.slug) + 1;
  return track.id === 'island' ? `第 ${n} 天` : `第 ${n} 课`;
};
