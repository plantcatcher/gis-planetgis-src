import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import ShareButton from '@/components/common/ShareButton';
import { useI18n } from '@/i18n/LocaleContext';
import { hant, hantDeep } from '@/lib/hant';

type GameKey = 'geoquiz' | 'geoshape' | 'geotype' | 'chinapuzzle' | 'geodaily' | 'japanpuzzle';

const META: Record<GameKey, { title: string; description: string }> = {
  geoquiz: {
    title: '卫星之眼 · 看卫星图猜城市',
    description:
      '从高空卫星影像辨认城市，考验你对地表纹理、水系与城市肌理的熟悉程度，在线免费玩。',
  },
  geoshape: {
    title: 'GeoShape · 看国家轮廓猜国家',
    description: '只看国界轮廓猜国家，锻炼你对世界版图的空间记忆，在线免费玩。',
  },
  geotype: {
    title: '地理人格测试 · 你属于哪一种地球人格',
    description:
      '通过地理环境与个人偏好，测出你属于哪一种地球居民——海洋型、山岳型还是星空型。',
  },
  chinapuzzle: {
    title: '中国地图拼图挑战 · 拼出你心中的中国',
    description: '拖动省级行政区拼出完整中国地图，在限时挑战中熟悉中国行政区划。',
  },
  geodaily: {
    title: '每日地理挑战 · 在地图上丢针标位置',
    description:
      '每天一道空间定位题：在地图上丢一个针标记出目标地的真实位置，按距离算分、按连击攒连胜，在线免费玩。',
  },
  japanpuzzle: {
    title: '日本拼图 · 拼出 47 都道府县',
    description:
      '拖动 47 个都道府县拼出日本地图，练习模式学名称，挑战模式计时比速度。',
  },
};

// 给搜索引擎 / 读屏器看的扩展说明：游戏壳页主体是一个整屏 iframe，
// 画面内没有可抓取文字，这里补充一段真实描述，不破坏游戏 UI。
const GAME_INTRO: Record<GameKey, string> = {
  geoquiz:
    '「卫星之眼」是一款以真实卫星影像为素材的地理辨认游戏。每一题会展示一张高空俯拍的卫星图，玩家需要从中分辨地表纹理、河流走向、海岸线与城市路网，判断它对应哪座城市。游戏旨在训练观察力与空间直觉，适合地理爱好者、旅行者与gis初学者在碎片时间里练习读图。所有影像均来自公开卫星底图，免费在线游玩，无需下载。',
  geoshape:
    '「GeoShape」是一款世界地理空间记忆游戏。系统给出某个国家的国界轮廓，玩家需仅凭形状判断它属于哪个国家。这能帮助你建立对世界版图的空间印象，区分轮廓相近的国家。游戏覆盖全球主要国家与地区，界面简洁、节奏轻快，是记忆世界地图轮廓的高效方式，支持免费在线游玩。',
  geotype:
    '「地理人格测试」是一份以地理视角切入的人格趣味测评。它会结合你喜欢的地理环境（海洋、山岳、星空、城市或原野）与个人偏好，把你归类为某一种「地球人格」，并解释这种人格背后的地理与心理含义。测试纯属趣味性质，用于科普地理与人的关系，结果仅供娱乐与自我探索，免费在线完成。',
  chinapuzzle:
    '「中国地图拼图挑战」是一款帮助记忆中国省级行政区划的拼图游戏。玩家需要在限时内把 34 个省级行政区（省、自治区、直辖市、特别行政区）拖动到正确位置，拼出完整的中国版图。游戏在趣味挑战中强化对中国政区位置、轮廓与相邻关系的认知，适合学生、地理爱好者与备考人群反复练习，免费在线游玩。',
  geodaily:
    '「每日地理挑战」是一款每日更新的空间定位游戏。系统每天给出一座城市或地点，玩家需在地图上拖动一个标记针到你认为它真实所在的位置；系统按标记点与真实坐标的距离自动算分，离得越近分越高，连续答对还能累加连击。题目由日期决定，全网同一天完全相同，方便好友之间比拼与分享成绩。游戏旨在训练你对经纬网格与地表位置的空间直觉，适合地理爱好者每天花一分钟练手，免费在线游玩。',
  japanpuzzle:
    '「日本拼图」是一款以日本都道府县边界为素材的地理拼图游戏。47 个都道府县被打散放在托盘里，玩家需要把它们逐一拖回日本地图中的正确位置，靠近目标轮廓时自动吸附。练习模式显示名称、不限时；挑战模式隐藏名称、计时并统计失误。完成拼图后还能查看每个都道府县的所在地方、县厅所在地和地理小知识，适合地理爱好者与学生练习日本行政区划，免费在线游玩。',
};

/**
 * 游戏内嵌壳页：以 iframe 渲染 public/games/<game>/index.html。
 *
 * - 用 iframe 隔离各游戏自带的全局 CSS / JS，避免污染主站。
 * - src 用「/games/<game>/index.html」显式命中 public 复制的游戏文件，
 *   避开 Cloudflare 对目录 /games/<game>/ 的 308 重定向歧义。
 *   游戏源码统一收在 public/games/ 下，与 public/maps/ 对称：
 *   对外 URL 仍是 /<game>（本页路由），静态资源路径变了、网页地址不变。
 * - 游戏文件与主站同源（planetgis.cn），后续可直接读游戏 localStorage 做成绩打通。
 */
const GameEmbed: React.FC<{ game: GameKey }> = ({ game }) => {
  const { lang } = useI18n();
  const meta = lang === 'zh-hant' ? hantDeep(META[game]) : META[game];
  const intro = lang === 'zh-hant' ? hantDeep(GAME_INTRO[game]) : GAME_INTRO[game];
  const { search } = useLocation();
  // 英文 locale：给独立游戏应用追加 ?lang=en，触发共享运行时英译层
  // （public/shared/map-i18n.js）。中文站不加任何参数，零副作用。
  // 每日地理挑战还要透传 ?vs=（好友对战的城市 id 列表）与 ?s=（发起人总分）：
  // iframe 不继承父页查询串，必须手动带上，否则对战链接打开后仍是每日题 / 看不到对手分数。
  const query: string[] = [];
  if (lang === 'en') query.push('lang=en');
  else if (lang === 'zh-hant') query.push('lang=zh-hant');
  const params = new URLSearchParams(search);
  const vs = params.get('vs');
  if (game === 'geodaily' && vs) {
    query.push('vs=' + encodeURIComponent(vs));
    const s = params.get('s');
    if (s) query.push('s=' + encodeURIComponent(s));
  }
  const src = `/games/${game}/index.html${query.length ? '?' + query.join('&') : ''}`;
  return (
    <div className="w-full bg-[#060912]" style={{ height: '100dvh' }}>
      {/* 壳页也要有 title / description：浏览器标签页、搜索引擎与 GA4 的
          page_title 都取自这里，缺了会让游戏页在统计里变成空白标题。 */}
      <PageMeta
        title={`${meta.title} · ${lang === 'zh-hant' ? hant('星球小捕手') : '星球小捕手'}`}
        description={meta.description}
        canonical={`https://planetgis.cn/${game}`}
      />
      <iframe
        src={src}
        title={meta.title}
        loading="eager"
        className="w-full h-full border-0 block"
      />
      {/* 对爬虫 / 读屏器可见、但不在游戏画面上显示的说明文字 */}
      <section className="sr-only" aria-label={meta.title}>
        <h1>{meta.title}</h1>
        <p>{intro}</p>
      </section>
      <Link
        to="/games"
        aria-label={lang === 'zh-hant' ? hant('全部游戏') : '全部游戏'}
        className="hidden sm:inline-flex fixed bottom-4 right-4 z-50 items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black/75"
      >
        <LayoutGrid className="h-4 w-4" />
        <span>{lang === 'zh-hant' ? hant('全部游戏') : '全部游戏'}</span>
      </Link>
      <ShareButton
        title={meta.title}
        path={`/${game}`}
        contentType="game"
        contentSlug={game}
        className="hidden sm:flex fixed bottom-4 left-4 z-50 rounded-full bg-black/55 px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm hover:bg-black/75"
      />
    </div>
  );
};

export default GameEmbed;
