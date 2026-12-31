// 内容加载层：在编译期通过 import.meta.glob 把所有 Markdown 打进 bundle。
// 每个内容文件由 frontmatter（卡片元数据）+ 正文（详情页内容）组成。
// 无需后端、无需额外依赖，纯前端 + 构建期即可驱动全站。
//
// 文件夹即类型：content 下的一级目录名直接决定 type 与详情页路径前缀，
//   works  ->  /works/:slug      模拟实验等独立作品
//   maps   ->  /maps/:slug       互动地图（本体在 /maps/:slug/full）
//   games  ->  /games/:slug      地理小游戏
//   tools  ->  /tools/:slug      地理小工具
//   learn      /learn/:slug      地理知识库
//   downloads  /downloads/:slug  资料下载
// 新增内容只需放进对应文件夹，不需要额外的归属字段。

// 页面热度（浏览量）：由 scripts/gen_heat.mjs 从 GA4 取数生成，构建期 baked 进静态数据。
import heatRaw from '../data/heat.json';
import type { Lang } from '@/i18n/config';
import { hasZhHantVersion, langFromPath, stripLang } from '@/i18n/config';
import { ensureHant, hant, toSimp } from './hant';
const HEAT: Record<string, number> = (heatRaw as unknown as Record<string, number>) || {};

// 内容元数据索引（不含正文）：由 scripts/gen-content-index.mjs 在 dev/build 前置生成。
// 过去这里是 eager glob 把全部 markdown（含正文，约 4MB）打进主 bundle，是首包 4.9MB 的主因；
// 之后改成静态 import 瘦身元数据，但中文索引（~690KB）+ 英文索引（~370KB）仍直接打进
// 主 bundle，拖慢入口解析。现在两份 JSON 改为动态 import（独立 chunk），由
// ensureContentIndex() 在首次渲染前加载——调用方见 main.tsx / preloadRoute / 构建脚本：
//   · 客户端：main.tsx 在 hydrateRoot() 之前 await preloadRoute()，索引与正文一起就绪；
//   · 预渲染：prerender.mjs 在 renderToString() 之前 await preloadRoute(url)；
//   · 构建脚本：site-routes.mjs / gen-sitemap.mjs 显式 await ensureContentIndex(true)。
// 中文索引是瘦身版（content-index.client.json）：资料详情页专用字段（验证码 / 下载链接 /
// 出版信息等）不常驻，改由 loadBody() 拉正文时从同一篇 md 的 frontmatter 补上（见 detailFields）。
//
// 英文索引（content-index.en.json）：content/en/<folder>/<slug>.md 的元数据（完整 frontmatter）。
// 英文正文与中文同 slug 对齐；详情页在 /en 路由下用这里的 title / summary / takeaways
// 覆盖中文同名字段（见 localizeItem），正文由 loadBody(type, slug, 'en') 按篇懒加载。
// 只有 /en 路由的渲染路径会读英文元数据（调用方都以 lang === 'en' 守卫），
// 所以中文路由不加载英文索引 chunk；hreflang 判断用的是 i18n/config.ts 的轻量键清单。

export type ContentType = 'work' | 'map' | 'game' | 'tool' | 'article' | 'learn' | 'resource';

/**
 * type -> URL 路径前缀。详情页与列表页路径的唯一映射来源，与 content 下的文件夹名一一对应。
 * ContentDetail / TagPage / learningService / 预渲染脚本都从这里取，不要再各写一份。
 */
export const BASE_PATH: Record<ContentType, string> = {
  work: 'works',
  map: 'maps',
  game: 'games',
  tool: 'tools',
  article: 'articles',
  learn: 'learn',
  resource: 'downloads',
};

/**
 * 英文 frontmatter 取值 → 中文规范值。
 *
 * 英文内容的分类字段写的是英文（`category: Spatial Planning`、`region: Nationwide`、
 * 省级标签 `Guangxi`…），而全站所有分类函数（resourceGroup / resourceDocType /
 * getAreaFacets / isProvinceTag…）都按中文规范值比较。英文站列表池一旦用英文值
 * 直接喂给这些函数，「标准规范」会被当成图书教材、区域轴的「中国」整组消失。
 *
 * 这张表只在**分类判断**里用，不参与显示：显示仍走 localizeLabel 把中文规范值
 * 译回英文，保证同一份状态值在中英两站行为一致。
 */
const CANONICAL: Record<string, string> = {
  // 资料分类（category）
  'Geographic Data': '地理数据',
  Standards: '标准规范',
  'Spatial Planning': '国土空间规划',
  'Books & Textbooks': '图书教材',
  'GIS & Remote Sensing': 'GIS与遥感',
  'Human Geography': '人文地理',
  'Physical Geography': '自然地理',
  'Cities & Regions': '城市与区域',
  'Computing & Programming': '计算机与编程',
  'Surveying & Earth Science': '测绘与地球科学',
  'High-School Geography': '高中地理',
  // 顶层分组（group）与资料性质（resourceDocType 的取值）
  Documents: '文献资料',
  'Spatial Plans': '规划文本',
  // 区域（region）
  Global: '全球',
  International: '国外',
  Nationwide: '国内',
  Other: '其他',
  'The Moon': '月球',
  Mars: '火星',
  // 地图 / 游戏地域范围（scope）
  China: '中国',
  World: '世界',
  Space: '太空',
  General: '通用',
  // 学科方向（subject）
  'Regional Geography': '区域地理',
  'Geoinformation Technology': '地理信息技术',
  // 知识库专题（category）
  'Sea Level': '海平面模拟',
  'Historical Geography': '历史地理',
  'Geography Basics': '地理基础',
  // 34 个省级行政区（英文标签 → 中文，供区域轴识别）
  北京: '北京', Beijing: '北京', 天津: '天津', Tianjin: '天津',
  河北: '河北', Hebei: '河北', 山西: '山西', Shanxi: '山西',
  内蒙古: '内蒙古', 'Inner Mongolia': '内蒙古',
  辽宁: '辽宁', Liaoning: '辽宁', 吉林: '吉林', Jilin: '吉林',
  黑龙江: '黑龙江', Heilongjiang: '黑龙江',
  上海: '上海', Shanghai: '上海', 江苏: '江苏', Jiangsu: '江苏',
  浙江: '浙江', Zhejiang: '浙江', 安徽: '安徽', Anhui: '安徽',
  福建: '福建', Fujian: '福建', 江西: '江西', Jiangxi: '江西',
  山东: '山东', Shandong: '山东',
  河南: '河南', Henan: '河南', 湖北: '湖北', Hubei: '湖北',
  湖南: '湖南', Hunan: '湖南', 广东: '广东', Guangdong: '广东',
  广西: '广西', Guangxi: '广西', 海南: '海南', Hainan: '海南',
  重庆: '重庆', Chongqing: '重庆', 四川: '四川', Sichuan: '四川',
  贵州: '贵州', Guizhou: '贵州', 云南: '云南', Yunnan: '云南',
  西藏: '西藏', Xizang: '西藏', Tibet: '西藏',
  陕西: '陕西', Shaanxi: '陕西', 甘肃: '甘肃', Gansu: '甘肃',
  青海: '青海', Qinghai: '青海', 宁夏: '宁夏', Ningxia: '宁夏',
  新疆: '新疆', Xinjiang: '新疆',
  台湾: '台湾', Taiwan: '台湾', 香港: '香港', 'Hong Kong': '香港',
  澳门: '澳门', Macao: '澳门', Macau: '澳门',
};

/**
 * 把中文规范值、英文等价值或繁体值折回简体中文规范值（查不到原样返回）。
 * 繁中站的内容视图会把分类/学科等字段显示为繁体，逻辑比较前先经此折回。
 */
export const canonical = (value?: string): string => {
  if (!value) return '';
  const direct = CANONICAL[value];
  if (direct) return direct;
  const simp = toSimp(value);
  return CANONICAL[simp] ?? simp;
};

export interface ContentItem {
  slug: string;
  type: ContentType;
  title: string;
  cover?: string;
  summary?: string;
  link?: string;
  order: number;
  date?: string;
  /** 内容更新日期（YYYY-MM-DD）：有值且与 date 不同时，详情页 byline 展示「更新于」，sitemap lastmod 与 dateModified 优先取它 */
  updated?: string;
  /** 学习/作品等内容的「专题栏目」（如海平面模拟 / 历史地理 / 区域地理）。 */
  category?: string;
  /** 学科方向（仅 learn 使用）：自然地理 / 人文地理 / 区域地理 / 地理信息技术。 */
  subject?: string;
  /**
   * 主题标签（细分分类，仅 maps / games 使用）：比 category（互动地图 / 地理游戏）
   * 更细的一层，一条目可归多个主题，逗号分隔。用于 /maps、/games 的筛选。
   */
  topics?: string[];
  /**
   * 地域范围（仅 maps / games 使用）：中国 / 世界 / 太空 / 通用。
   * 与 topics（主题）正交，是 /maps、/games 的第二道筛选。
   * 只允许这四个值——更细的地理粒度（美国 / 日本 / 南极 / 月球…）写进 topics，
   * 否则筛选 chip 会退化成一堆只含一两条的孤岛。
   */
  scope?: string;
  tags?: string[];
  /** 核心要点（GEO）：frontmatter `takeaways: 要点一 | 要点二 | 要点三`，竖线分隔。
   *  详情页在导语下渲染为「要点速览」框，Article JSON-LD 的 abstract 也取它——
   *  给 AI 搜索引擎一段可直接引用的结论，而不是故事式导语。 */
  takeaways?: string[];
  body: string;
  /** 资料下载专用：关注公众号后获取的专属验证码（大小写不敏感） */
  code?: string;
  /** 资料下载专用：实际下载链接（仅在验证码验证通过后才展示） */
  download?: string;
  /** 资料下载专用：文件格式，如 PDF / GeoJSON / ZIP / JPG */
  format?: string;
  /** 资料下载专用：文件大小，如 12.4 MB */
  size?: string;
  /** 资料下载专用：图书出版信息（书籍类资料使用） */
  /** 作者 / 主编，如「赵英时 主编」 */
  author?: string;
  /** 出版社，如「科学出版社」 */
  publisher?: string;
  /** ISBN 书号，如 9787030108132 */
  isbn?: string;
  /** 出版年份，如 2003 */
  pubYear?: string;
  /** 资料下载专用：访问方式。open=直接下载（如地图图片）；gated=需公众号验证码（默认：有 code 即门禁） */
  access?: 'open' | 'gated';
  /** 资料下载专用：资料来源/发布机构（如「中华人民共和国水利部」），展示在详情页信息卡「来源」处 */
  source?: string;
  /** 资料下载专用：所属「标准演进时间线」key（如 river-code）。同一 key 的几份标准会在详情页以时间线互链展示 */
  timeline?: string;
  /** 资料下载专用：用户向公众号发送的「专属代码」，用于换取下载验证码（缺省则提示回复资料名） */
  trigger?: string;
  /** 资料下载专用：公众号后台配置的额外关键词（中文别名等），与 trigger 等价，半匹配命中。逗号分隔 */
  keywordAliases?: string[];
  /** 资料下载专用：下载方式。direct=本站直链（默认）；baidu=百度网盘（展示网盘链接+提取码）；
   *  external=第三方外链（如地方自然资源主管部门 gov 直链，文件由对方服务器提供，本站不托管） */
  downloadType?: 'direct' | 'baidu' | 'external';
  /** 资料下载专用：在线观看地址（官方在线阅读页，如 nrsis 标准全文阅读）。有值则在下载区追加「在线观看」按钮 */
  viewUrl?: string;
  /** 资料下载专用：官方入口兜底链接（如 openstd 国家标准全文公开系统 / 自然资源标准化信息服务平台） */
  officialUrl?: string;
  /** 资料下载专用：官方入口名称，缺省则直接显示链接文本 */
  officialName?: string;
  /** 资料下载专用（标准规范类）：标准号，如 TD/T 1055-2019，展示在信息卡 */
  standardNo?: string;
  /** 资料下载专用（标准规范类）：标准状态，如「现行」「已废止（被 GB/T 42547—2023 代替）」 */
  stdStatus?: string;
  /** 资料下载专用（标准规范类）：发布 / 实施日期，如「2019-01-28 发布 · 2019-02-01 实施」 */
  stdDate?: string;
  /** 资料下载专用（标准规范类）：总页数，如 135 页 */
  pages?: string;
  /** 资料下载专用：百度网盘提取码（downloadType=baidu 时展示） */
  panCode?: string;
  /** 资料下载专用：备用下载地址（主链接不可用时的兜底渠道，弱化展示在主下载入口下方） */
  downloadAlt?: string;
  /** 资料下载专用：备用下载方式。direct=直链（默认）；baidu=百度网盘 */
  downloadAltType?: 'direct' | 'baidu';
  /** 资料下载专用：备用下载的百度网盘提取码（downloadAltType=baidu 时展示） */
  downloadAltCode?: string;
  /** 首页资料下载区专用：设为 true 则该资料优先显示在首页资料区（精选） */
  home?: boolean;
  /** 首页精选排序：数字越小越靠前；缺省按 date 倒序。仅 home:true 时生效 */
  homeOrder?: number;
  /** 资料下载专用：顶层分组（文献资料 / 地理数据），用于下载页双轴筛选。缺省由 category 推导 */
  group?: string;
  /** 资料下载专用：地理数据的区域范围（国内 / 国外 / 全球 / 其他） */
  region?: string;
  /** 资料下载专用：地理数据的格式类型（SHP / GeoTIFF / 影像 / 其他），由 format 归一化而来 */
  dataFormat?: string;
  /** 参考/速查页开关：为 true 时详情页在正文上方渲染表格搜索框（筛选 .md-body 内所有 tbody tr） */
  tableSearch?: boolean;
  /** 该页搜索框的定制提示语（frontmatter `tableSearchPlaceholder`），缺省用词典通用文案 */
  tableSearchPlaceholder?: string;
  /** 页面热度：近 30 天 GA4 浏览量（构建期从 heat.json 注入，缺省 0） */
  heat?: number;
  /**
   * 正文字数（去空白）。由 scripts/gen-content-index.mjs 在构建期预计算并写入元数据索引，
   * 列表卡片据此展示「N 字」而无需加载正文。
   */
  words?: number;
  /** 预计阅读时长（分钟，由 words 按 350 字/分钟推导，构建期预计算） */
  readingMin?: number;
  /** 卡片导语：无 summary 时的正文摘录（构建期预计算，前 72 字）；有 summary 时为空 */
  lead?: string;
  /**
   * 资料访问方式（构建期预计算）：gated=需验证码 / view=仅在线观看 / open=直接下载。
   * 列表与首页徽标靠它判断，因为 code / download / viewUrl 只在详情加载后才有。
   */
  acc?: 'gated' | 'view' | 'open';
}

interface Frontmatter {
  [key: string]: string;
}

interface IndexRow {
  folder: string;
  filename: string;
  fm: Record<string, string>;
  words: number;
  lead?: string;
  /** 资料访问方式（仅 downloads），构建期预计算，见 gen-content-index.mjs 的 accessKind */
  acc?: ContentItem['acc'];
}

// 正文按篇懒加载：非 eager 的 glob 让每个 .md 成为独立 chunk，仅在需要时拉取。
// key 形如 `../../content/<folder>/<filename>.md`，loadBody 用它取到对应 loader。
// content/en/<folder>/<filename>.md（英文正文）也在 `**` 覆盖范围内，同样是懒加载
// chunk——中文 loader 按两段式 key 查找（folder 无 en），英文按三段式 key（en/folder/file），
// 同一 glob 两套键空间，互不干扰。
const bodyGlob = import.meta.glob('../../content/**/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

// changelog.md 供首页「动态与规划」实时读取（getChangelog / 时间线 / 规划卡片），
// 保持 eager——仅一个文件，体积可忽略，但必须同步可得。
const changelogGlob = import.meta.glob('../../content/changelog.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, content: raw };
  const data: Frontmatter = {};
  for (const line of m[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    val = val.replace(/^["']|["']$/g, '');
    if (val) data[key] = val;
  }
  return { data, content: raw.slice(m[0].length) };
}

/**
 * 详情页专用字段：不在瘦身索引里（gen-content-index.mjs 的 DETAIL_KEYS），
 * loadBody() 拉到整篇 md 后从其 frontmatter 解析补上。两处列表需保持一致。
 */
function detailFields(data: Frontmatter): Partial<ContentItem> {
  return {
    code: data.code,
    takeaways: data.takeaways ? data.takeaways.split('|').map((s) => s.trim()).filter(Boolean) : undefined,
    download: data.download,
    author: data.author,
    publisher: data.publisher,
    isbn: data.isbn,
    pubYear: data.pubYear,
    source: data.source,
    timeline: data.timeline,
    trigger: data.trigger,
    keywordAliases: data.keywordAliases ? data.keywordAliases.split(',').map((s) => s.trim()).filter(Boolean) : [],
    downloadType: data.downloadType as ContentItem['downloadType'],
    viewUrl: data.viewUrl,
    officialUrl: data.officialUrl,
    officialName: data.officialName,
    standardNo: data.standardNo,
    stdStatus: data.stdStatus,
    stdDate: data.stdDate,
    pages: data.pages,
    panCode: data.panCode,
    downloadAlt: data.downloadAlt,
    downloadAltType: data.downloadAltType as ContentItem['downloadAltType'],
    downloadAltCode: data.downloadAltCode,
  };
}

const items: ContentItem[] = [];

/** 目录名 -> 内容类型。与 content 下的一级目录一一对应；preloadRoute 也复用。 */
const folderToType = (folder: string): ContentType =>
  folder === 'works'
    ? 'work'
    : folder === 'maps'
      ? 'map'
      : folder === 'games'
        ? 'game'
        : folder === 'tools'
          ? 'tool'
          : folder === 'learn'
            ? 'learn'
            : folder === 'downloads'
              ? 'resource'
              : 'article';

// ===== 多语言内容（content/en/、content/ja/、content/ko/）=====
// 各内容语言与中文版同 slug 对齐：content/ja/learn/xxx.md 就是 /ja/learn/xxx 的日文正文。
// 「某篇有没有该语言版」的唯一判据就是文件存在与否，不需要 frontmatter 开关。
interface LocaleIndexRow {
  folder: string;
  filename: string;
  fm: Record<string, string>;
}
/** 各内容语言的索引行（ensureContentIndex(lang) 之后填充） */
const localeDetailRows: Record<ContentLang, LocaleIndexRow[]> = { en: [], ja: [], ko: [] };

/** `type:slug` -> 该语言的索引行（folder/filename/完整 frontmatter） */
const localeIndexByKey: Record<ContentLang, Record<string, LocaleIndexRow>> = { en: {}, ja: {}, ko: {} };
type ContentLang = 'en' | 'ja' | 'ko';

// ===== 繁体内容视图（/zh-hant）=====
// 繁中站没有单独的 content/zh-hant 内容源，而是把简中内容在「显示边界」转换一次：
// 标题 / 摘要 / 要点 / 标签 / 分类等文本字段转繁体，slug / 链接 / 日期 / 验证码等
// 语言中性字段保持原样。转换结果按原 item 缓存（WeakMap），同一篇不会二次转换
//（OpenCC s2twp 不幂等：長征 → 長徵 只应发生一次）。
const hantViewCache = new WeakMap<ContentItem, ContentItem>();
const hantViews = new WeakSet<ContentItem>();

const HANT_TEXT_FIELDS = [
  'title',
  'summary',
  'lead',
  'category',
  'subject',
  'scope',
  'format',
  'size',
  'author',
  'publisher',
  'stdStatus',
  'stdDate',
  'pages',
  'source',
  'officialName',
  'standardNo',
  'trigger',
  'tableSearchPlaceholder',
] as const;

const HANT_LIST_FIELDS = ['takeaways', 'topics', 'tags', 'keywordAliases'] as const;

/** 简体 item → 繁体展示副本（缓存；逻辑字段保持原值）。 */
export function hantItem(item: ContentItem): ContentItem {
  if (hantViews.has(item)) return item;
  const hit = hantViewCache.get(item);
  if (hit) return hit;
  const out: ContentItem = { ...item };
  const rec = out as unknown as Record<string, unknown>;
  for (const k of HANT_TEXT_FIELDS) {
    const v = item[k];
    if (typeof v === 'string' && v) rec[k] = hant(v);
  }
  for (const k of HANT_LIST_FIELDS) {
    const v = item[k];
    if (Array.isArray(v) && v.length) rec[k] = v.map((s) => hant(s));
  }
  hantViewCache.set(item, out);
  hantViews.add(out);
  return out;
}

/** 繁体列表池：逐条换成繁体展示视图（zh 原样）。 */
export function hantPool(list: ContentItem[]): ContentItem[] {
  return list.map((i) => hantItem(i));
}

/** 该篇是否有该语言版（content/<lang>/ 下存在同 slug 的 md） */
export const hasLocalizedContent = (lang: ContentLang, type: ContentType, slug: string): boolean =>
  `${type}:${slug}` in localeIndexByKey[lang];

/** 兼容英文调用：该篇是否有英文版 */
export const hasEnglishContent = (type: ContentType, slug: string): boolean =>
  hasLocalizedContent('en', type, slug);

/** 取该篇某语言的 frontmatter（无该语言版时 undefined）。值为 frontmatter 原始字符串。 */
export const getLocalizedFrontmatter = (
  lang: ContentLang,
  type: ContentType,
  slug: string,
): Record<string, string> | undefined => localeIndexByKey[lang][`${type}:${slug}`]?.fm;

/** 取该篇的英文 frontmatter（无英文版时 undefined）。 */
export const getEnFrontmatter = (type: ContentType, slug: string): Record<string, string> | undefined =>
  getLocalizedFrontmatter('en', type, slug);

/** 供预渲染枚举某语言的所有详情页路径（形如 /learn/<slug>，不带语言前缀） */
export const getLocalizedDetailPaths = (lang: ContentLang): string[] =>
  localeDetailRows[lang].map((row) => `/${row.folder}/${row.fm.slug || row.filename}`);

/** 兼容英文调用：所有英文详情页路径 */
export const getEnDetailPaths = (): string[] => getLocalizedDetailPaths('en');

/**
 * 各内容语言正文渲染前的站内链接重写：把指向「确有该语言版详情页」的链接补上 /<lang> 前缀，
 * 让读者留在当前语言站。
 *
 * 为什么在这里而不是写死在 md 文件里：内容是增量翻译的——A 文翻译时 B 文可能还没有该语言版，
 * 链接只能先指中文版；等 B 有了译文，所有指向它的链接理应自动升级，不需要回头逐篇改旧文。
 * 渲染期重写一次到位，源文件永远写与语言无关的裸路径。
 *
 * 只重写 /learn|maps|tools|works|downloads/<slug> 单段详情路径：
 * /maps/<slug>/full（全屏壳）、/catalog、/tag/x 等本就没有该语言版本，不动；
 * 没有该语言版的篇目保持指向中文版。
 */
export function rewriteInternalLinksForLang(md: string, lang: ContentLang): string {
  const rewrite = (path: string): string => {
    const m = path.match(/^\/(learn|maps|tools|works|downloads)\/([^/?#\s]+)([?#].*)?$/);
    if (!m) return path;
    const type = folderToType(m[1]);
    const slug = m[2];
    if (!type || !hasLocalizedContent(lang, type, decodeURIComponent(slug))) return path;
    return `/${lang}/${m[1]}/${slug}${m[3] || ''}`;
  };
  // Markdown 链接（排除前面有 ! 的图片语法：用 (?<!!) 逆序否定）
  let out = md.replace(/(?<!!)\]\(\s*(\/[^)\s]+)\s*\)/g, (_m, p) => `](${rewrite(p)})`);
  // 手写 HTML 链接
  out = out.replace(/href="(\/[^"\s]+)"/g, (_m, p) => `href="${rewrite(p)}"`);
  return out;
}

/** 兼容英文调用：英文正文渲染前的站内链接重写 */
export function rewriteInternalLinksForEn(md: string): string {
  return rewriteInternalLinksForLang(md, 'en');
}

/** 繁中站正文渲染前的站内链接重写：给站内根相对链接补上 /zh-hant 前缀（独立地图子页保留简中地址）。 */
export function rewriteInternalLinks(md: string, lang: Lang): string {
  if (lang === 'zh-hant') return rewriteInternalLinksForHant(md);
  if (lang === 'en' || lang === 'ja' || lang === 'ko') return rewriteInternalLinksForLang(md, lang);
  return md;
}

/**
 * 繁中正文渲染前的站内链接重写：给站内根相对链接补上 /zh-hant 前缀，
 * 让繁中读者点击正文里的引用链接后仍留在繁中站（独立地图子页保留简中地址）。
 * 外链、锚点、图片/文件等静态资源、以及已带语言前缀的链接不动。
 */
export function rewriteInternalLinksForHant(md: string): string {
  const rewrite = (path: string): string => {
    if (!path.startsWith('/') || path.startsWith('//')) return path;
    if (/^\/(en|zh-hant|ja|ko)(\/|$)/.test(path)) return path;
    if (/\.(png|jpe?g|gif|webp|svg|pdf|zip|geojson|json|csv|xlsx?|docx?|pptx?)($|[?#])/i.test(path)) return path;
    return hasZhHantVersion(path) ? `/zh-hant${path}` : path;
  };
  let out = md.replace(/(?<!!)\]\(\s*(\/[^)\s]+)\s*\)/g, (_m, p) => `](${rewrite(p)})`);
  out = out.replace(/href="(\/[^"\s]+)"/g, (_m, p) => `href="${rewrite(p)}"`);
  return out;
}

/**
 * 英文 frontmatter 覆盖中文同名字段后的展示用副本（详情页在 /en 路由下使用）。
 * 只覆盖「有语言」的字段：标题 / 摘要 / 导语 / 要点 / 标签 / 分类等；
 * 日期、封面、下载链接等语言中性的字段沿用中文原版，英文 md 不需要重复填写。
 * 无英文版或 lang 为 zh 时原样返回（不做拷贝）。
 */
/** 英文 md 中允许覆盖中文同名字段的资料元数据（纯展示文本，结构字段另行处理）。 */
const RESOURCE_TEXT_FIELDS = [
  'format', 'size', 'source', 'officialName', 'stdStatus', 'stdDate', 'pages',
  'author', 'publisher', 'pubYear', 'isbn', 'standardNo',
] as const;

/**
 * 详情页专用但**语言中性**的字段：下载链接、验证码、时间线 key 等，中英 frontmatter 同值。
 *
 * 为什么要在这里覆盖：这些字段不在瘦身索引（DETAIL_KEYS）里，中文页靠 loadBody(zh)
 * 把 detailFields 合并进共享 item 才拿得到；而英文正文走 enBodyCache、不碰 item，
 * 于是 /en 详情页上 `item.code` 恒为 undefined —— 验证码永远输不对、标准演进时间线
 * 也不渲染（预渲染 HTML 里出现过时间线，只是碰巧中文页先渲染、共享单例已被填充）。
 * 英文 frontmatter 同样写了这些字段（已核对 223 篇全部齐全），直接覆盖即可。
 */
const RESOURCE_DETAIL_FIELDS = [
  'code', 'download', 'viewUrl', 'officialUrl', 'downloadType',
  'panCode', 'downloadAlt', 'downloadAltType', 'downloadAltCode',
  'timeline', 'trigger',
] as const;

export function localizeItem(item: ContentItem, lang: Lang, localizedBody?: string): ContentItem {
  if (lang === 'zh-hant') {
    const view = hantItem(item);
    return localizedBody ? { ...view, body: localizedBody } : view;
  }
  if (lang !== 'en' && lang !== 'ja' && lang !== 'ko') return item;
  const row = localeIndexByKey[lang][`${item.type}:${item.slug}`];
  if (!row) return item;
  const fm = row.fm;
  const merged: ContentItem = { ...item };
  if (fm.title) merged.title = fm.title;
  if (fm.summary) merged.summary = fm.summary;
  if (fm.category) merged.category = fm.category;
  if (fm.subject) merged.subject = fm.subject;
  if (fm.tags) merged.tags = fm.tags.split(',').map((s) => s.trim()).filter(Boolean);
  if (fm.takeaways) merged.takeaways = fm.takeaways.split('|').map((s) => s.trim()).filter(Boolean);
  // 地图 / 游戏的细分主题与地域：英文 md 同样写了 topics / scope，
  // 不覆盖的话英文卡片与筛选 chip 会一边英文标题一边中文主题。
  if (fm.topics) merged.topics = fm.topics.split(',').map((s) => s.trim()).filter(Boolean);
  if (fm.scope) merged.scope = fm.scope;
  if (fm.tableSearch) merged.tableSearch = fm.tableSearch === 'true' || fm.tableSearch === '1';
  if (fm.tableSearchPlaceholder) merged.tableSearchPlaceholder = fm.tableSearchPlaceholder;
  // 资料元数据（信息卡 / 下载区 / 筛选轴显示的值）：英文 md 里写的是英文就覆盖，
  // 没写的字段保持中文原值（宁缺毋滥，不做机器翻译）。
  for (const k of RESOURCE_TEXT_FIELDS) {
    const v = fm[k];
    if (v) (merged as unknown as Record<string, unknown>)[k] = v;
  }
  for (const k of RESOURCE_DETAIL_FIELDS) {
    const v = fm[k];
    if (v) (merged as unknown as Record<string, unknown>)[k] = v;
  }
  // keywordAliases 在 ContentItem 里是数组，frontmatter 是逗号分隔串
  if (fm.keywordAliases) {
    merged.keywordAliases = fm.keywordAliases.split(',').map((s) => s.trim()).filter(Boolean);
  }
  if (fm.group) merged.group = fm.group;
  if (fm.region) merged.region = fm.region;
  if (fm.dataFormat) merged.dataFormat = fm.dataFormat;
  if (localizedBody) merged.body = localizedBody;
  return merged;
}


/**
 * 列表卡片的语言本地化视图（列表页 / 首页卡片共用）：
 * 条目有英文版时，卡片文字用英文 frontmatter；无英文版保持中文卡片。
 * zh 站下恒等于原样返回。
 *
 * ⚠️ react-router 的 <Link> **不要**手动拼 hrefPrefix——英文站整体挂在
 *    basename /en 之下（见 App.tsx），Router 会自动补前缀，再拼一次会变成 /en/en/xx。
 *    hrefPrefix 只服务于「绕过 Router 的原生 <a>」场景（目前无此用法）。
 * 注意：仅用于展示层；item 本体仍是中英共享单例，不要改写它。
 */
export function localizedView(item: ContentItem, lang: Lang): { view: ContentItem; hrefPrefix: string } {
  if (lang === 'zh-hant') return { view: hantItem(item), hrefPrefix: '/zh-hant' };
  const isLocalized =
    (lang === 'en' || lang === 'ja' || lang === 'ko') &&
    hasLocalizedContent(lang, item.type, item.slug);
  const prefix = lang === 'zh' ? '' : `/${lang}`;
  return {
    view: isLocalized ? localizeItem(item, lang) : item,
    hrefPrefix: isLocalized ? prefix : '',
  };
}

/**
 * 多语言列表池：只保留**有该语言正文**的条目，并逐条换成该语言展示视图。
 *
 * 英文 / 日文 / 韩文站的列表页 / 首页 / 分页都应以它为数据源——否则会混进大量
 * 只有中文的卡片。简体中文站返回原列表；繁中站返回全量繁体视图。
 *
 * ⚠️ 池内条目的分类字段可能是译文（category: Spatial Planning …），凡是要拿它做
 *    分类判断的地方，都必须过 canonical() 折回中文规范值。
 */
export function localizedPool(lang: Lang, list: ContentItem[]): ContentItem[] {
  if (lang === 'zh-hant') return hantPool(list);
  if (lang !== 'en' && lang !== 'ja' && lang !== 'ko') return list;
  return list
    .filter((i) => hasLocalizedContent(lang, i.type, i.slug))
    .map((i) => localizeItem(i, lang));
}

/** 兼容英文调用：只保留有英文正文的条目并换成英文视图 */
export function englishPool(list: ContentItem[]): ContentItem[] {
  return localizedPool('en', list);
}

/** `type:slug` -> 该篇正文的 loader（供 loadBody 按篇拉取） */
const loaderByKey: Record<string, () => Promise<string>> = {};

function buildItems(rows: IndexRow[]): void {
  for (const row of rows) {
    const data = row.fm;
    const type = folderToType(row.folder);
    const slug = data.slug || row.filename;

    const loader = bodyGlob[`../../content/${row.folder}/${row.filename}.md`];
    if (loader) loaderByKey[`${type}:${slug}`] = loader;

    items.push({
      slug,
      type,
      title: data.title || row.filename,
      cover: data.cover,
      summary: data.summary,
      link: data.link,
      order: data.order ? Number(data.order) : 999,
      date: data.date,
      updated: data.updated,
      category: data.category,
      subject: data.subject,
      topics: data.topics ? data.topics.split(',').map((s) => s.trim()).filter(Boolean) : [],
      scope: data.scope,
      tags: data.tags ? data.tags.split(',').map((s) => s.trim()).filter(Boolean) : [],
      // 正文不在此常驻：初始为空，由 loadBody() 在需要时（hydration 前 / 预渲染前 / 站内跳转时）填入。
      body: '',
      words: row.words,
      readingMin: Math.max(1, Math.ceil(row.words / 350)),
      lead: row.lead || undefined,
      access: data.access as ContentItem['access'],
      format: data.format,
      size: data.size,
      ...detailFields(data),
      acc: row.acc,
      home: data.home === 'true' || data.home === '1',
      homeOrder: data.homeOrder ? Number(data.homeOrder) : undefined,
      group: data.group,
      region: data.region,
      dataFormat: data.dataFormat,
      tableSearch: data.tableSearch === 'true' || data.tableSearch === '1',
      tableSearchPlaceholder: data.tableSearchPlaceholder,
      heat: HEAT[slug] || 0,
    });
  }
}

// ===== 索引按需加载 =====
// 中文索引常驻（所有路由都要用）；内容语言索引（en / ja / ko）按需拉取。
// 幂等：并发调用共享同一个 Promise；加载失败时清掉缓存的 rejected Promise，允许重试。
let indexLoading: Promise<void> | null = null;
const localeIndexLoading: Partial<Record<ContentLang, Promise<void>>> = {};
const localeIndexImporters: Record<ContentLang, () => Promise<{ default: unknown }>> = {
  en: () => import('../data/content-index.en.json'),
  ja: () => import('../data/content-index.ja.json'),
  ko: () => import('../data/content-index.ko.json'),
};

export function ensureContentIndex(include: boolean | Lang = false): Promise<void> {
  const langs: ContentLang[] =
    include === true
      ? ['en', 'ja', 'ko']
      : include === 'en' || include === 'ja' || include === 'ko'
        ? [include]
        : [];
  for (const l of langs) {
    if (!localeIndexLoading[l]) localeIndexLoading[l] = loadLocaleIndex(l);
  }
  if (!indexLoading) {
    indexLoading = import('../data/content-index.client.json')
      .then((mod) => {
        buildItems((mod.default as unknown as IndexRow[]) || []);
      })
      .catch((err) => {
        indexLoading = null;
        throw err;
      });
  }
  return Promise.all([indexLoading, ...langs.map((l) => localeIndexLoading[l])]).then(
    () => undefined,
  );
}

async function loadLocaleIndex(lang: ContentLang): Promise<void> {
  try {
    const mod = await localeIndexImporters[lang]();
    const rows = (mod.default as unknown as LocaleIndexRow[]) || [];
    localeDetailRows[lang] = rows;
    for (const row of rows) {
      const slug = row.fm.slug || row.filename;
      localeIndexByKey[lang][`${folderToType(row.folder)}:${slug}`] = row;
    }
  } catch (err) {
    delete localeIndexLoading[lang];
    // 索引缺失（例如该语言尚无译文）不阻断渲染，按空索引处理
    localeDetailRows[lang] = [];
    console.warn(`[content] ${lang} 内容索引加载失败，按空索引处理`, err);
  }
}

// ===== 正文懒加载 =====
// 正文（全站约 4MB）不进主 bundle，按篇拆成独立 chunk。为了不破坏 SSG + hydrateRoot
// 的 DOM 一致性，会在「第一次渲染之前」预载当前路由的正文：
//   · 客户端：main.tsx 在 hydrateRoot() 之前 await preloadRoute(location.pathname)；
//   · 预渲染：prerender.mjs 在 renderToString() 之前 await preloadRoute(url)。
// 这样首屏渲染拿到的正文与服务端完全一致；只有站内客户端跳转到另一篇时才走异步补载。
const bodyLoading = new Map<string, Promise<void>>();

// 内容语言正文缓存：`type:slug` -> { body }。不进 item.body——item 是各语言共享的
// 单例，译文正文写进去会污染中文路由（同一 item 对象多个语言版本都要渲染）。
const localeBodyCache: Record<ContentLang, Map<string, { body: string }>> = {
  en: new Map(),
  ja: new Map(),
  ko: new Map(),
};

/** 已缓存的某语言正文（未加载时 undefined；无该语言版时也 undefined，用 hasLocalizedContent 区分） */
export const getLocalizedBody = (
  lang: ContentLang,
  type: ContentType,
  slug: string,
): string | undefined => localeBodyCache[lang].get(`${type}:${slug}`)?.body;

/** 已缓存的英文正文（兼容旧调用） */
export const getEnBody = (type: ContentType, slug: string): string | undefined =>
  getLocalizedBody('en', type, slug);

// 繁体正文缓存：简中正文转换一次后单独存（不写回 item.body，避免污染简中路由）。
const hantBodyCache = new Map<string, string>();

/** 已缓存的繁体正文（未加载时 undefined） */
export const getHantBody = (type: ContentType, slug: string): string | undefined =>
  hantBodyCache.get(`${type}:${slug}`);

/**
 * 载入某篇正文（幂等；并发调用复用同一 Promise）。
 * lang='zh'：写入共享 item.body（中文是默认语言，原有行为）。
 * lang='zh-hant'：先确保简中正文已载入，再把正文转换一次存入 hantBodyCache。
 * lang='en'|'ja'|'ko'：写入对应语言的正文缓存，前提是 content/<lang>/ 下确有该篇 md。
 */
export function loadBody(type: ContentType, slug: string, lang: Lang = 'zh'): Promise<void> {
  const key = `${type}:${slug}`;

  if (lang === 'zh-hant') {
    if (hantBodyCache.has(key)) return Promise.resolve();
    const cacheKey = `hant:${key}`;
    const existing = bodyLoading.get(cacheKey);
    if (existing) return existing;
    const p = loadBody(type, slug, 'zh')
      .then(() => {
        const item = getItem(type, slug);
        if (item && item.body) hantBodyCache.set(key, hant(item.body));
      })
      .finally(() => bodyLoading.delete(cacheKey));
    bodyLoading.set(cacheKey, p);
    return p;
  }

  if (lang === 'en' || lang === 'ja' || lang === 'ko') {
    const cache = localeBodyCache[lang];
    if (cache.has(key)) return Promise.resolve();
    const row = localeIndexByKey[lang][key];
    if (!row) return Promise.resolve();
    const cacheKey = `${lang}:${key}`;
    const existing = bodyLoading.get(cacheKey);
    if (existing) return existing;
    const loader = bodyGlob[`../../content/${lang}/${row.folder}/${row.filename}.md`];
    if (!loader) return Promise.resolve();
    const p = loader()
      .then((raw) => {
        const { content } = parseFrontmatter(raw);
        cache.set(key, { body: content.trim() });
      })
      .finally(() => bodyLoading.delete(cacheKey));
    bodyLoading.set(cacheKey, p);
    return p;
  }

  const item = items.find((i) => i.type === type && i.slug === slug);
  if (!item || item.body) return Promise.resolve();
  const existing = bodyLoading.get(key);
  if (existing) return existing;
  const loader = loaderByKey[key];
  if (!loader) return Promise.resolve();
  const p = loader()
    .then((raw) => {
      const { data, content } = parseFrontmatter(raw);
      Object.assign(item, detailFields(data));
      item.body = content.trim();
    })
    .finally(() => bodyLoading.delete(key));
  bodyLoading.set(key, p);
  return p;
}

/**
 * 按 URL 路径预载正文——仅详情页路径会命中（`/<板块>/<slug>`，如 /learn/xxx）。
 * 列表页 / 首页 / 多级路径（/maps/x/full 等）不需要正文，直接返回。
 * 带语言前缀的路径预载对应语言正文（content/<lang>/），其余预载中文正文；
 * 该语言 md 不存在时安静跳过（这种详情页本就不会被预渲染，只会出现在
 * 客户端手动拼 URL 的场景，由页面按无该语言版处理）。
 */
export async function preloadRoute(pathname: string): Promise<void> {
  const lang = langFromPath(pathname);
  if (lang === 'zh-hant') await ensureHant();
  await ensureContentIndex(lang === 'en' || lang === 'ja' || lang === 'ko' ? lang : false);
  const bare = stripLang(pathname);
  const m = /^\/(works|maps|games|tools|articles|learn|downloads)\/([^/]+?)\/?$/.exec(bare);
  if (!m) return;
  let slug = m[2];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* 非法编码则按原样查 */
  }
  await loadBody(folderToType(m[1]), slug, lang);
}

export const getWorks = (): ContentItem[] =>
  items
    .filter((i) => i.type === 'work')
    .sort((a, b) => a.order - b.order);

/**
 * 按 type 取某一类内容——文件夹即归属，/maps、/games、/works 等汇总页的唯一数据源。
 * 以前靠 frontmatter 的 series 字段区分，现在 type 本身就表达归属。
 */
export const getByType = (type: ContentType): ContentItem[] =>
  items
    .filter((i) => i.type === type)
    .sort((a, b) => a.order - b.order);

/** 互动地图：content/maps（113 条），本体在 /maps/<slug>/full */
export const getMaps = (): ContentItem[] => getByType('map');

/** 地理小游戏：content/games，本体是站内 GameEmbed 路由 */
export const getGames = (): ContentItem[] => getByType('game');

export const getTools = (): ContentItem[] =>
  items
    .filter((i) => i.type === 'tool')
    .sort((a, b) => a.order - b.order);

export const getArticles = (): ContentItem[] =>
  items
    .filter((i) => i.type === 'article')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

export const getLearns = (): ContentItem[] =>
  items
    .filter((i) => i.type === 'learn')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

// 资料下载板块：按更新时间倒序（最新的在前）
export const getResources = (): ContentItem[] =>
  items
    .filter((i) => i.type === 'resource')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

/**
 * 首页资料下载区数据源：支持「精选」优先。
 * - frontmatter 加 `home: true` 的资料排在首页最前面；
 * - 可选 `homeOrder`（数字，越小越靠前）控制精选内部顺序，缺省按 date 倒序；
 * - 精选不足 limit 时，自动用最新资料补齐，保证首页始终有 limit 条；
 * - 不设置任何 home 字段时，等价于按 date 倒序取前 limit 条（向后兼容）。
 */
export const getHomeResources = (limit = 6): ContentItem[] => {
  const all = getResources();
  const featured = all.filter((i) => i.home);
  featured.sort((a, b) => {
    const oa = a.homeOrder ?? 999;
    const ob = b.homeOrder ?? 999;
    if (oa !== ob) return oa - ob;
    return (b.date || '').localeCompare(a.date || '');
  });
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = all.filter((i) => !i.home);
  return [...featured, ...rest].slice(0, limit);
};

/** 资料是否需公众号验证码门禁：显式 gated，或（未标记 open 且带 code）视为门禁 */
export const isResourceGated = (i: ContentItem): boolean =>
  i.acc
    ? i.acc === 'gated'
    : i.access === 'gated' || (i.access !== 'open' && !!(i.code && i.code.trim()));

/** 资料是否可直接下载（无需验证码）：地图图片等 */
export const isResourceOpen = (i: ContentItem): boolean => !isResourceGated(i);

/**
 * 仅提供在线阅读外链、不提供整本文件下载（如 nrsis 官方在线阅读页）。
 * 用于 /downloads 卡片徽标与「访问方式」筛选的三态区分：
 * 需验证码（gated） / 在线观看（view-only） / 直接下载（其余 open）。
 */
export const isResourceViewOnly = (i: ContentItem): boolean =>
  i.acc ? i.acc === 'view' : !isResourceGated(i) && !!i.viewUrl && !i.download;

// 地理学习板块的「专题栏目」分类，按固定顺序返回，便于列表页生成筛选。
// 注意：category 的语义是「专题栏目」（海平面模拟 / 历史地理 / 区域地理 / 地理基础），
// 与 subject（学科方向）正交——不要把学科值塞进 category。
const LEARN_CATEGORY_ORDER = ['海平面模拟', '历史地理', '区域地理', '地理基础'];
/** 知识库专题列表。传 pool 时按该池聚合（英文站传 englishPool 结果，值是英文专题名）。 */
export const getLearnCategories = (pool?: ContentItem[]): string[] => {
  const src = pool ?? items.filter((i) => i.type === 'learn');
  // 池内取值原样聚合（英文池是 Sea Level Simulation / Historical Geography），
  // chip 值必须与条目字段一致才能命中；仅排序时折回中文规范名查固定顺序。
  const cats = Array.from(new Set(src.map((i) => i.category).filter(Boolean) as string[]));
  return cats.sort((a, b) => {
    const ia = LEARN_CATEGORY_ORDER.indexOf(canonical(a));
    const ib = LEARN_CATEGORY_ORDER.indexOf(canonical(b));
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
};

// 地理学习板块的学科方向（与专题 category 正交）。
// 沿用《中国大百科全书（第三版）·地理学》四大板块：自然地理学 / 人文地理学 /
// 区域地理学 / 地理信息科学——也是中小学到高考地理的通用分法，对自助学习受众最友好。
export const LEARN_SUBJECTS = ['自然地理', '人文地理', '区域地理', '地理信息技术'] as const;
export const SUBJECT_META: Record<string, { desc: string; icon: string }> = {
  自然地理: { desc: '地貌、气候、水文、土壤、植被——地球自然面貌的成因与规律', icon: 'Mountain' },
  人文地理: { desc: '人口、城市、农业、工业、交通、文化——人类活动与地理空间', icon: 'Users' },
  区域地理: { desc: '中国地理、世界地理、乡土地理——不同区域的特征与联系', icon: 'Map' },
  地理信息技术: { desc: 'GIS、遥感 RS、卫星定位——用技术丈量与认知地球', icon: 'Satellite' },
};
/**
 * 学科方向及其条数。传 pool 时按该池统计（英文站传 englishPool 结果）；
 * 英文 subject 值（Human Geography…）先折回中文规范名再比对，
 * 于是筛选 chip 的状态值始终是中文（显示走 localizeLabel 译成英文）。
 */
export const getLearnSubjects = (pool?: ContentItem[]) => {
  const src = pool ?? items.filter((i) => i.type === 'learn');
  return LEARN_SUBJECTS.map((name) => ({
    name,
    desc: SUBJECT_META[name]?.desc || '',
    icon: SUBJECT_META[name]?.icon || 'Globe',
    count: src.filter((i) => canonical(i.subject) === name).length,
  }));
};

/**
 * 作品的真实子分类（category）聚合，用于 /works 页筛选。
 * 作品 category 是「互动地图 / 地理游戏 / 模拟实验 / 趣味测试」这类真实子类，
 * 不是恒定的板块名——写什么就筛什么，改 md 即生效。
 */
export const getWorkCategories = (pool?: ContentItem[]): { name: string; count: number }[] => {
  const map = new Map<string, number>();
  for (const w of pool ?? getWorks()) {
    // 池内取值原样聚合（英文池就是 Simulations / Terrain Analysis），筛选与本池一致；
    // 不做 canonical 折算，否则 chip 值（中文）与条目字段（英文）对不上。
    const c = w.category || '未分类';
    map.set(c, (map.get(c) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
};

/**
 * 某一类（map / game）的「主题标签」聚合，用于 /maps、/games 的细分筛选。
 * 比 category（互动地图 / 地理游戏）更细：一条目可归多个主题，写什么就筛什么。
 * 排序：出现次数多的在前，同次数按中文拼音（localeCompare zh）稳定排列。
 */
export const getWorkTopics = (type: 'map' | 'game', pool?: ContentItem[]): { name: string; count: number }[] => {
  const map = new Map<string, number>();
  for (const w of pool ?? getByType(type)) {
    // 池内取值原样聚合：英文池的主题就是英文（Administrative Divisions…），
    // chip 值必须与条目字段一致，筛选才能命中。
    for (const t of w.topics || []) map.set(t, (map.get(t) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-Hans-CN'));
};

/**
 * 地域范围的展示顺序（固定：中国 → 世界 → 太空 → 通用，其余按出现次数兜底）。
 * 这四个值是受控词表：content/maps、content/games 的 scope 字段只应写这四个之一，
 * 更细的粒度放 topics。未知值仍会显示（不至于丢数据），但会排在最后。
 */
const SCOPE_ORDER = ['中国', '世界', '太空', '通用'];

/**
 * 某一类（map / game）的「地域范围」聚合，用于第二道筛选。
 * scope 与 topics 正交——一个是「画的是什么主题」，一个是「画的是哪儿」。
 */
export const getWorkScopes = (type: 'map' | 'game', pool?: ContentItem[]): { name: string; count: number }[] => {
  const map = new Map<string, number>();
  for (const w of pool ?? getByType(type)) {
    // 英文 scope（China / World / Space / General）折回中文规范值，展示时再译回英文。
    const s = canonical(w.scope);
    if (s) map.set(s, (map.get(s) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => {
      const ia = SCOPE_ORDER.indexOf(a.name);
      const ib = SCOPE_ORDER.indexOf(b.name);
      if (ia !== ib) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return b.count - a.count;
    });
};

export const getItem = (type: ContentType, slug: string): ContentItem | undefined =>
  items.find((i) => i.type === type && i.slug === slug);

// 同类型内的相关推荐（用于详情页内部互链，利于 SEO / AdSense）。
// 优先返回同分类条目，不足时再用其他条目补齐。
export const getRelated = (type: ContentType, slug: string, limit = 6, pool?: ContentItem[]): ContentItem[] => {
  const current = getItem(type, slug);
  const others = (pool ?? items).filter((i) => i.type === type && i.slug !== slug);
  if (!current) return others.slice(0, limit);
  // 标签按中文规范值比较：英文条目的标签是英文（rivers），中文条目是中文（河流），
  // 折回后「同义标签」也能互相加分，不会因为语言不同而永远零相关。
  const curTags = new Set((current.tags || []).map(canonical));
  const curCat = canonical(current.category);
  // 相关性打分：同分类权重高，标签重合越多越相关。
  const score = (i: ContentItem): number => {
    let s = 0;
    if (canonical(i.category) === curCat) s += 10;
    for (const t of i.tags || []) if (curTags.has(canonical(t))) s += 1;
    return s;
  };
  return others
    .map((i) => ({ i, s: score(i) }))
    .sort((a, b) => b.s - a.s || a.i.title.localeCompare(b.i.title, 'zh'))
    .slice(0, limit)
    .map((x) => x.i);
};

// 更新日志：content/changelog.md 单文件（eager，见 changelogGlob）
const changelogRaw = changelogGlob['../../content/changelog.md'];

export const getChangelog = (lang: Lang = 'zh'): ContentItem | null => {
  if (!changelogRaw) return null;
  const { data, content } = parseFrontmatter(changelogRaw);
  const isHant = lang === 'zh-hant';
  const title = data.title || '更新日志';
  return {
    slug: 'changelog',
    type: 'article',
    title: isHant ? hant(title) : title,
    summary: data.summary ? (isHant ? hant(data.summary) : data.summary) : undefined,
    order: 0,
    body: isHant ? hant(content.trim()) : content.trim(),
  };
};

export interface TimelineEntry {
  date: string;
  title: string;
}

// 从 changelog 正文提取「**YYYY-MM-DD**：标题」格式的最近更新时间线
export const getChangelogTimeline = (limit = 6, lang: Lang = 'zh'): TimelineEntry[] => {
  if (!changelogRaw) return [];
  const { content } = parseFrontmatter(changelogRaw);
  const entries: TimelineEntry[] = [];
  const re = /\*\*(\d{4}-\d{2}-\d{2})\*\*[：:]\s*(.+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    const title = m[2].trim();
    entries.push({ date: m[1], title: lang === 'zh-hant' ? hant(title) : title });
  }
  return entries.slice(0, limit);
};

export interface PlanEntry {
  title: string;
  desc: string;
}

// 从 changelog 正文「## 规划中」小节提取「- **标题**：说明」，与 /changelog 同源，
// 首页「动态与规划」的规划卡片直接由此渲染，改 md 即两处同步。
export const getChangelogPlans = (lang: Lang = 'zh'): PlanEntry[] => {
  if (!changelogRaw) return [];
  const { content } = parseFrontmatter(changelogRaw);
  const sec = content.match(/##\s*规划中([\s\S]*?)(?=\n##\s|$)/);
  if (!sec) return [];
  const out: PlanEntry[] = [];
  const re = /^-\s*\*\*(.+?)\*\*\s*[：:]\s*(.+)$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(sec[1])) !== null) {
    const title = m[1].trim();
    const desc = m[2].trim();
    out.push(
      lang === 'zh-hant' ? { title: hant(title), desc: hant(desc) } : { title, desc },
    );
  }
  return out;
};

// 供预渲染脚本枚举所有详情页路由
export const getAllDetailPaths = (): string[] => {
  const paths: string[] = [];
  for (const it of items) {
    paths.push(`/${BASE_PATH[it.type]}/${it.slug}`);
  }
  if (changelogRaw) paths.push('/changelog');
  return paths;
};

/**
 * 供 gen-sitemap.mjs 使用：路由 -> 内容真实发布日期（YYYY-MM-DD）。
 *
 * 之前 sitemap 的 <lastmod> 一律填构建当天，等于告诉搜索引擎「全站每天都在更新」，
 * 是失真信号（Google 发现 lastmod 不可信后会直接忽略该字段）。改成真实日期后，
 * 搜索引擎才能据此安排抓取优先级：新内容优先抓，老内容降低频次。
 */
export const getDetailLastmodMap = (): Record<string, string> => {
  const map: Record<string, string> = {};
  for (const it of items) {
    // 路径前缀的唯一来源是 BASE_PATH（map→maps、game→games…），不要再手写一份。
    // 旧实现用 if/else 且漏掉了 map / game 两类，它们落到默认分支被写成
    // /articles/<slug>，于是 /maps/*、/games/* 在 sitemap 里取不到真实日期、
    // 退化成构建当天——正是本函数要消除的「全站每天都在更新」失真信号。
    const base = BASE_PATH[it.type];
    const d = (it.updated || it.date || '').slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) map[`/${base}/${it.slug}`] = d;
  }
  return map;
};

// 标签聚合：返回所有标签及其出现次数（降序），用于「地理」等专题落地页与 sitemap。
export interface TagCount {
  tag: string;
  count: number;
}

export const getTags = (): TagCount[] => {
  const map = new Map<string, number>();
  for (const it of items) {
    // 同一篇内重复写的标签只计一次，避免计数虚高
    for (const t of new Set(it.tags || [])) {
      map.set(t, (map.get(t) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
};

export const getItemsByTag = (tag: string): ContentItem[] => {
  // 标签 URL 可能来自繁体站（繁体标签），用 canonical 折回简体规范值比较
  const target = canonical(tag);
  return items
    .filter((i) => (i.tags || []).some((t) => canonical(t) === target))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
};

// 标签聚合（限定范围）：统计给定资料集合内的标签出现次数（降序）。
// 列表页的标签栏必须用本函数基于「本页资料」统计——直接用 getTags() 会把
// 其它板块（科普文章 / 作品）的计数带进来，使标签后的数字与点击筛选后的结果对不上。
export const countTags = (list: ContentItem[]): TagCount[] => {
  const map = new Map<string, number>();
  for (const it of list) {
    // 一篇资料内重复写的标签只计一次，保证数字 = 点击后筛出的条数
    for (const t of new Set(it.tags || [])) {
      map.set(t, (map.get(t) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
};

// ===== 资料下载页的「省份」筛选轴 =====
// 「国土空间规划」类资料按行政区组织，tags 里带有省级标签（广西 / 安徽 / 四川 / 广东…）。
// 这里用一份省级行政区白名单把这些标签识别出来，供下载页提供一独立筛选轴，
// 同时把省份标签从「标签」栏剔除——同一个维度不在两处重复出现，标签栏也能让出位置给语义标签。
export const PROVINCE_ORDER = [
  '北京', '天津', '河北', '山西', '内蒙古',
  '辽宁', '吉林', '黑龙江',
  '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东',
  '河南', '湖北', '湖南', '广东', '广西', '海南',
  '重庆', '四川', '贵州', '云南', '西藏',
  '陕西', '甘肃', '青海', '宁夏', '新疆',
  '台湾', '香港', '澳门',
] as const;

const PROVINCE_SET = new Set<string>(PROVINCE_ORDER);

/** 某个标签是否为省级行政区标签（用于标签栏剔除省份、区域轴识别省份）。
 *  英文站标签写的是 Guangxi / Inner Mongolia，先折回中文规范值再判。 */
export const isProvinceTag = (tag: string): boolean => PROVINCE_SET.has(canonical(tag));

// ===== 资料下载页的分类体系（2026-10-13 重构）=====
// 设计原则：**顶层取共性，第二层才是个性**。
// 所有资料的共同属性是「文件形态」——要么是文本（PDF/Word），要么是数据集（SHP/GeoTIFF），
// 这一层互斥、稳定、不随内容漂移，所以作为主分类；各类内部再挂自己的维度。
//
//   主分类：文献资料 407 ｜ 地理数据 65
//     ├ 图书教材 82  → 学科（自然地理 / 人文地理 / 城市与区域 / GIS与遥感 / 高中地理…）
//     ├ 标准规范 19  → 级别（国家标准 / 行业标准 / 地方标准）
//     ├ 规划文本 306 → 层级（省级 / 市级）
//     └ 地理数据 65  → 格式（SHP / GeoTIFF / 影像）
//   区域（全局横切）：世界（全球 / 国外） ｜ 中国（全国 / 各省·自治区·直辖市）
//   访问方式（全局横切）：直接下载 / 在线观看 / 需验证码
//   标签（最底层）：跨分类的语义关键词
//
// 除 group 外全部由现有字段推导，不改 md——将来若要显式覆盖，加同名 frontmatter 字段即可。

export const DL_GROUP_LITERATURE = '文献资料';
export const DL_GROUP_DATA = '地理数据';

/** 顶层分类。显式 group 字段优先，缺省按 category 推导（数据类恒为「地理数据」，其余为「文献资料」）。 */
export const resourceGroup = (i: ContentItem): string => {
  const g = canonical(i.group);
  if (g === DL_GROUP_DATA || g === DL_GROUP_LITERATURE) return g;
  return canonical(i.category) === DL_GROUP_DATA ? DL_GROUP_DATA : DL_GROUP_LITERATURE;
};

export const DL_GROUP_ORDER = [DL_GROUP_LITERATURE, DL_GROUP_DATA] as const;

/**
 * 第二层「资料性质」：仅文献资料内部细分，地理数据不再分性质（返回其自身）。
 * - 标准规范（GB/T、TD/T、SL、地方细则）
 * - 规划文本（各级国土空间规划文本与配套图集）
 * - 图书教材（教材、专著、论文、题库笔记等技术书刊）
 */
export const resourceDocType = (i: ContentItem): string => {
  const g = resourceGroup(i);
  if (g === DL_GROUP_DATA) return DL_GROUP_DATA;
  const c = canonical(i.category);
  if (c === '标准规范') return '标准规范';
  if (c === '国土空间规划') return '规划文本';
  return '图书教材';
};

/** 文献资料内部的资料性质顺序（图书教材 → 标准规范 → 规划文本） */
export const DL_DOC_TYPES = ['图书教材', '标准规范', '规划文本'] as const;

/** 图书教材的「学科」展示顺序；不在表内的按出现顺序排在最后。 */
const DL_SUBJECT_ORDER = ['自然地理', '人文地理', '城市与区域', 'GIS与遥感', '测绘与地球科学', '计算机与编程', '高中地理'];

export const sortSubjects = (names: string[]): string[] =>
  [...names].sort((a, b) => {
    // 英文池的学科是英文（Human Geography），先折回中文规范名再查固定顺序。
    const ia = DL_SUBJECT_ORDER.indexOf(canonical(a));
    const ib = DL_SUBJECT_ORDER.indexOf(canonical(b));
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

/** 标准规范的「级别」：按标准号前缀判定，缺号时回退到 slug 前缀。 */
export const resourceStdLevel = (i: ContentItem): string => {
  // 标准级别只看标准号 / slug，与语言无关，英文条目同样适用。
  const no = (i.standardNo || '').trim();
  const slug = i.slug || '';
  if (no.startsWith('GB/T') || slug.startsWith('gbt')) return '国家标准';
  if (no.startsWith('TD/T') || slug.startsWith('tdt')) return '行业标准';
  if (slug.startsWith('sl-') || slug === 'sl') return '行业标准';
  return '地方标准';
};

export const DL_STD_LEVELS = ['国家标准', '行业标准', '地方标准'] as const;

// 省级行政区拼音（slug 前缀）。规划文本的 slug 统一为 `<拼音>-guotu-kongjian-guihua[-后缀]`，
// 去掉规划后缀后命中本表即省级规划，否则为市级（地级市 / 自治州 / 盟）。
const PROVINCE_SLUGS = new Set([
  'beijing', 'tianjin', 'hebei', 'shanxi', 'neimenggu',
  'liaoning', 'jilin', 'heilongjiang',
  'shanghai', 'jiangsu', 'zhejiang', 'anhui', 'fujian', 'jiangxi', 'shandong',
  'henan', 'hubei', 'hunan', 'guangdong', 'guangxi', 'hainan',
  'chongqing', 'sichuan', 'guizhou', 'yunnan', 'xizang',
  'shaanxi', 'gansu', 'qinghai', 'ningxia', 'xinjiang',
  'taiwan', 'xianggang', 'aomen',
]);

/** 规划文本的「层级」：省级 / 市级。 */
export const resourcePlanLevel = (i: ContentItem): string => {
  const base = (i.slug || '').replace(/-guotu-kongjian-guihua.*$/, '');
  return PROVINCE_SLUGS.has(base) ? '省级' : '市级';
};

export const DL_PLAN_LEVELS = ['省级', '市级'] as const;

/** 地理数据「格式」归一化：修掉大小写不一致（如 shp / SHP），缺省归「其他」。 */
export const normDataFormat = (raw?: string): string => {
  const s = (raw || '').trim();
  if (!s) return '其他';
  const low = s.toLowerCase();
  if (low === 'shp' || low === 'shapefile') return 'SHP';
  if (low === 'geotiff' || low === 'tif' || low === 'tiff') return 'GeoTIFF';
  return s;
};

/**
 * 区域轴（全局横切）：把地理数据的 region 字段（世界）与省级标签（中国）合成一根轴。
 * 值编码为 `R:<region>`（世界）或 `P:<省>`（中国），供 URL 与筛选共用。
 * 显示上分两组：世界（全球 / 国外）→ 中国（全国 / 各省·自治区·直辖市）。
 */
export interface AreaFacet {
  group: '世界' | '中国';
  name: string;
  value: string;
  count: number;
}

const REGION_ORDER = ['全球', '国外', '国内'];
const REGION_LABEL: Record<string, string> = { 国内: '全国' };

export const getAreaFacets = (list: ContentItem[]): AreaFacet[] => {
  const world = new Map<string, number>();
  const china = new Map<string, number>();
  for (const it of list) {
    // 中英两版都折回中文规范值：英文站的 region 是 Nationwide / International，
    // 省份标签是 Guangxi / Inner Mongolia，不折回就会与世界组/中国组都对不上。
    const region = canonical(it.region);
    if (region) world.set(region, (world.get(region) || 0) + 1);
    for (const t of new Set(it.tags || [])) {
      const p = canonical(t);
      if (PROVINCE_SET.has(p)) china.set(p, (china.get(p) || 0) + 1);
    }
  }
  const out: AreaFacet[] = [];
  const rest = Array.from(world.keys()).filter((k) => !REGION_ORDER.includes(k)).sort();
  for (const k of [...REGION_ORDER, ...rest]) {
    if (world.has(k)) {
      out.push({ group: '世界', name: REGION_LABEL[k] || k, value: `R:${k}`, count: world.get(k)! });
    }
  }
  for (const p of PROVINCE_ORDER) {
    if (china.has(p)) out.push({ group: '中国', name: p, value: `P:${p}`, count: china.get(p)! });
  }
  return out;
};

/** 区域筛选：`R:<region>` 匹配 region 字段，`P:<省>` 匹配省级标签。 */
export const matchArea = (i: ContentItem, value: string): boolean => {
  // 轴值恒为中文规范值（R:国内 / P:广西），英文条目的英文值先折回再比。
  if (value.startsWith('R:')) return canonical(i.region) === value.slice(2);
  if (value.startsWith('P:')) return (i.tags || []).some((t) => canonical(t) === value.slice(2));
  return true;
};

/** 区域轴取值 → 显示名（`R:国内` → 全国，`P:广东` → 广东）。 */
export const areaLabel = (value: string): string => {
  if (value.startsWith('R:')) {
    const k = value.slice(2);
    return REGION_LABEL[k] || k;
  }
  return value.slice(2);
};

// 供预渲染 / sitemap 枚举所有标签专题页路由（中文标签做 URL 编码）。
export const getAllTagPaths = (): string[] =>
  getTags().map((t) => `/tag/${encodeURIComponent(t.tag)}`);
