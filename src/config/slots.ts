/**
 * 广告位配置（Adsterra）
 *
 * 用法：在 Adsterra 后台为每个广告位各建一个广告单元，把后台给出的「整段代码」
 * 原样粘贴到下面对应的 code 里（含 <script> 与 <div id="container-…">）。
 * code 留空 = 该广告位关闭：不渲染、不占位、不加载任何第三方脚本。
 *
 * 广告代码在同源的 /embed/slot 页面里执行（见 InlineSlot 组件），与主站 DOM / 全局变量隔离：
 * - Display Banner 的 atOptions 是全局变量，同页多个横幅会互相覆盖，iframe 隔离后互不影响；
 * - 单页应用切换路由时，iframe 随组件重建即可拿到一条新广告，不用操心脚本重复执行。
 *
 * 后台建议：站点类型选 Mainstream（非成人），并屏蔽成人 / 博彩类素材。
 */

export type SlotId =
  | 'detail-end'
  | 'detail-top'
  | 'detail-sidebar'
  | 'home-sidebar'
  | 'learn-sidebar'
  | 'download-end'
  | 'map-panel'
  | 'mobile-detail'
  | 'social-bar';

export interface SlotUnit {
  /** Adsterra 后台给出的整段广告代码；留空即关闭此广告位 */
  code: string;
  /**
   * native：原生横幅，宽度跟随容器，高度由 iframe 内容自动撑开；
   * banner：固定尺寸横幅，按 width × height 渲染。
   */
  kind: 'native' | 'banner' | 'script';
  width?: number;
  height?: number;
  /** 原生横幅加载前预留的高度（px）；当前已改为「先隐身、出广告才显形」，仅作记录 */
  reserve?: number;
}

// NativeBanner_1（32602732）：详情页文末与下载页共用（两者不会同页出现，且各在独立 iframe 里）
const NATIVE_BANNER_1 = `<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/0dc7b493303c5a334ff942413db23107"></script>
<div id="container-0dc7b493303c5a334ff942413db23107"></div>`;

// Banner 160x300_1（32602738）
const BANNER_160X300_1 = `<script>
  atOptions = {
    'key' : '7814842ae7e660f4715c6f8b528955cb',
    'format' : 'iframe',
    'height' : 300,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/7814842ae7e660f4715c6f8b528955cb"></script>`;


// Banner 320x50_1（32602739）：互动地图「图层与显示」面板底部
const BANNER_320X50_1 = `<script>
  atOptions = {
    'key' : 'ad512205d8a863d84ae6be31ec74c9bf',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/ad512205d8a863d84ae6be31ec74c9bf"></script>`;

// Banner 300x250_1（32602736）：移动端详情页，要点速览之后
const BANNER_300X250_1 = `<script>
  atOptions = {
    'key' : '8bf53b77e2714627c2bad9b158150e0b',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/8bf53b77e2714627c2bad9b158150e0b"></script>`;

// Banner 468x60_1：正文顶部，桌面 / 平板。放在标题区（h1 + 署名）之下、封面之前。
// 468 宽落在 42rem 正文栏内（md 起最窄也有 704px），不用出栏、不溢出，居中即可。
const BANNER_468X60_1 = `<script>
  atOptions = {
    'key' : 'adfb310361a6f9e8fecfc0685be0be50',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/adfb310361a6f9e8fecfc0685be0be50"></script>`;

// SocialBar_1（32602733）：左下角浮动吸底条，直接注入主页面（不进 iframe）。
// 2026-12-22 起隐藏（code 置空 → isSlotEnabled=false，不再注入脚本）；
// 恢复时把下行 script 重新填回 code 即可：
// `<script data-cfasync="false" src="https://bauval.org/14/2faadb9a864d07166ad67a209f50fe37"></script>`
const SOCIAL_BAR_1 = ``;

// Smartlink_1（32602734）：伪装成站内卡片的"赞助商内容"链接，点进新页签跳广告落地页。
// 放在知识库 / 资料下载列表页的第 7 个位置，明确标注广告。
export const SMARTLINK_URL = 'https://araplhn.org/4/b634bba96203d0df5993c2bdb4121fb6';

export const SLOTS: Record<SlotId, SlotUnit> = {
  // 知识库 / 互动地图详情页：正文结束、相关推荐之前（原生横幅）
  'detail-end': {
    kind: 'native',
    reserve: 180,
    code: NATIVE_BANNER_1,
  },
  // 知识库 / 文章详情页：标题区（h1 + 署名）正下方、封面与导语之前，468×60。
  // 所有正文页都插（不分字数，首屏位置曝光最高）；md 以下由外层 hidden md:block
  // 隐藏——468 放不进手机窄栏，移动端已有「要点速览之后」的 300×250 位。
  'detail-top': {
    kind: 'banner',
    width: 468,
    height: 60,
    code: BANNER_468X60_1,
  },
  // 知识库 / 互动地图详情页：桌面端右侧栏，信息卡下方（160×300 竖幅）
  'detail-sidebar': {
    kind: 'banner',
    width: 160,
    height: 300,
    code: BANNER_160X300_1,
  },
  // 首页左侧栏：搜索框与目录之间（160×300 竖幅），仅 lg 及以上渲染。
  // 侧栏内容宽 199px，160 居中后左右各留约 19px；这是首页唯一稳定落在首屏的广告位。
  'home-sidebar': {
    kind: 'banner',
    width: 160,
    height: 300,
    code: BANNER_160X300_1,
  },
  // 地理知识库列表页左侧栏：搜索框与学科筛选之间（160×300 竖幅），仅 lg 及以上渲染。
  // 与首页侧栏共用同一个广告单元，各自在独立 iframe 里，不会互相覆盖。
  'learn-sidebar': {
    kind: 'banner',
    width: 160,
    height: 300,
    code: BANNER_160X300_1,
  },
  // 资料下载详情页：下载区之后、「相关资料」之前（原生横幅）
  'download-end': {
    kind: 'native',
    reserve: 180,
    code: NATIVE_BANNER_1,
  },
  // 互动地图「图层与显示」面板底部（320×50）。
  // 渲染不在主站：public/shared/slot.js 在每个地图 app 里注入 /embed/slot iframe，
  // 广告代码经 top.__pgSlots 读取（地图在主站 iframe 内，同源）。
  'map-panel': {
    kind: 'banner',
    width: 320,
    height: 50,
    code: BANNER_320X50_1,
  },
  // 移动端详情页：要点速览之后（300×250），桌面端不显示
  'mobile-detail': {
    kind: 'banner',
    width: 300,
    height: 250,
    code: BANNER_300X250_1,
  },
  // 吸底条：kind=script，由 InlineSlot 直接把 <script> 注入页面 head，
  // 不进 iframe（吸底必须粘在顶层视口），AppShell 里全屏页不渲染。
  'social-bar': {
    kind: 'script',
    code: SOCIAL_BAR_1,
  },
};

export const isSlotEnabled = (id: SlotId): boolean => SLOTS[id].code.trim() !== '';
