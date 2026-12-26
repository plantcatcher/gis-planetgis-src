// 大表格按需加载：正文中只留 <div data-lazy-table="N">，hydration 之后由本组件
// fetch 对应 JSON 并渲染成与原来一致的 <div class="admin-table-wrapper"><table>。
//
// 为什么不在 SSR / preloadRoute 阶段注入：表格行是「数据」（最大的单表 42,510 行 / 9MB），
// 随正文进 HTML/JS 会让首屏 DOM 解析与主包体积暴涨。放到 hydration 之后加载，
// 两端首帧 DOM 一致（都只有占位 div），且 JSON 是可长缓存的独立静态资源。
//
// 数据就绪后调用 onReady()：TableSearch 借此重新跑一遍当前查询，否则
// 「先输入关键词、表格后加载完成」时筛选不会应用。
import { useEffect } from 'react';
import { hantDeep } from '@/lib/hant';
import type { Lang } from '@/i18n/config';

type Cell = [html: string, className?: string];
type Row = Cell[] | { c: string; d: Cell[] };
interface TableData {
  h: string[];
  r: Row[];
}

interface Props {
  /** 当前正文（外置后不含表格行）；变化时重新扫描占位节点。 */
  body: string;
  bodyRef: React.RefObject<HTMLElement | null>;
  /** 数据文件键，如 `zh/learn/china-postal-codes`。 */
  dataKey: string;
  /** 当前语言：繁体站拉简体数据文件后在客户端转繁体 */
  lang?: Lang;
  onReady?: () => void;
}

const cache = new Map<string, Promise<TableData[]>>();

/** 日/韩译文暂时没有独立的外置大表时：优先回退英文表，其次简体中文表。 */
function tableCandidates(key: string): string[] {
  const slash = key.indexOf('/');
  if (slash > 0) {
    const lang = key.slice(0, slash);
    const rest = key.slice(slash + 1);
    if (lang === 'ja' || lang === 'ko') return [key, `en/${rest}`, `zh/${rest}`];
  }
  return [key];
}

async function fetchTable(key: string): Promise<TableData[]> {
  let lastErr: unknown;
  for (const candidate of tableCandidates(key)) {
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}table-data/${candidate}.json`);
      if (res.ok) return (await res.json()) as TableData[];
      lastErr = new Error(`table-data ${candidate}: HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(`table-data ${key}: unavailable`);
}

function loadTableData(key: string): Promise<TableData[]> {
  let p = cache.get(key);
  if (!p) {
    p = fetchTable(key);
    // 失败不缓存：下次路由回到本页可以重试。
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}

function cellsHtml(cells: Cell[]): string {
  return cells.map(([html, cls]) => (cls ? `<td class="${cls}">${html}</td>` : `<td>${html}</td>`)).join('');
}

function tableHtml(t: TableData): string {
  const head = t.h.map((h) => `<th>${h}</th>`).join('');
  const body = t.r
    .map((row) => {
      if (Array.isArray(row)) return `<tr>${cellsHtml(row)}</tr>`;
      return `<tr class="${row.c}">${cellsHtml(row.d)}</tr>`;
    })
    .join('');
  return `<div class="admin-table-wrapper"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

/**
 * 无 DOM 结构的副作用组件：等待正文里的 `[data-lazy-table]` 占位节点出现，
 * 拉取数据后用 innerHTML 写入。用 DOM 写入而非 React 渲染，是为了让 4 万行的
 * 表格不经过 React 的 VDOM diff；内容为我们自建、单元格 HTML 由 gen-table-data.mjs
 * 从本站 markdown 原样抽取（不是用户输入），与 renderMarkdown 的 dangerouslySetInnerHTML 同源。
 */
export default function LazyTables({ body, bodyRef, dataKey, lang, onReady }: Props) {
  useEffect(() => {
    const container = bodyRef.current;
    if (!container) return;
    const holders = [...container.querySelectorAll<HTMLElement>('[data-lazy-table]')];
    if (!holders.length) return;
    let cancelled = false;
    loadTableData(dataKey)
      .then((rawTables) => {
        if (cancelled) return;
        const tables = lang === 'zh-hant' ? hantDeep(rawTables) : rawTables;
        let changed = false;
        holders.forEach((holder) => {
          if (holder.dataset.lazyTableLoaded) return;
          const t = tables[Number(holder.dataset.lazyTable)];
          if (!t) return;
          // tableHtml 自带 <div class="admin-table-wrapper"> 外层，占位节点无需再加 class。
          holder.innerHTML = tableHtml(t);
          holder.dataset.lazyTableLoaded = '1';
          changed = true;
        });
        if (changed) onReady?.();
      })
      .catch(() => {
        /* 数据缺失时安静降级：正文其余部分照常可读 */
      });
    return () => {
      cancelled = true;
    };
  }, [body, bodyRef, dataKey, lang, onReady]);

  return null;
}
