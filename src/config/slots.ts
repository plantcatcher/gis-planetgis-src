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

export type SlotId = 'detail-end' | 'detail-sidebar' | 'download-end';

export interface SlotUnit {
  /** Adsterra 后台给出的整段广告代码；留空即关闭此广告位 */
  code: string;
  /**
   * native：原生横幅，宽度跟随容器，高度由 iframe 内容自动撑开；
   * banner：固定尺寸横幅，按 width × height 渲染。
   */
  kind: 'native' | 'banner';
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

export const SLOTS: Record<SlotId, SlotUnit> = {
  // 知识库 / 互动地图详情页：正文结束、相关推荐之前（原生横幅）
  'detail-end': {
    kind: 'native',
    reserve: 180,
    code: NATIVE_BANNER_1,
  },
  // 知识库 / 互动地图详情页：桌面端右侧栏，信息卡下方（160×300 竖幅）
  'detail-sidebar': {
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
};

export const isSlotEnabled = (id: SlotId): boolean => SLOTS[id].code.trim() !== '';
