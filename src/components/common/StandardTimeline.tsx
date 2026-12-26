import React from 'react';
import { useI18n, type DictKey } from '@/i18n/LocaleContext';
import { hantDeep } from '@/lib/hant';
import { Link } from 'react-router-dom';
import { ArrowUpRight, History } from 'lucide-react';

/**
 * 标准演进时间线：把同一主题下几份标准的替代 / 并存关系按时间排开。
 * 当前所在的那一份高亮标记，其余节点可点击跳转 —— 实现同主题资料之间的互相导流。
 *
 * 新增一个演进族：往 TIMELINES 里加一条，再在对应 md 的 frontmatter 写 `timeline: <key>`。
 */
type TimelineStatus = '现行' | '旧版' | '已废止';

type TimelineNode = {
  slug: string;
  code: string;
  title: string;
  date: string;
  org: string;
  status: TimelineStatus;
  note: string;
  /** 英文站展示的对应文案；缺省时回退中文（这些标准本身是中文文献） */
  en: { title: string; date: string; org: string; note: string };
};

const TIMELINES: Record<string, { label: string; labelEn: string; nodes: TimelineNode[] }> = {
  // 地籍调查：行业标准 → 整合多部调查规范的国家标准
  cadastral: {
    label: '地籍调查规程演进',
    labelEn: 'Cadastral survey regulation timeline',
    nodes: [
      {
        slug: 'tdt-1001-2012',
        code: 'TD/T 1001—2012',
        title: '地籍调查规程（行业标准）',
        date: '2012-09-01 实施',
        org: '国土资源部',
        status: '已废止',
        note: '代替 TD 1001-93《城镇地籍调查规程》，首次实现城镇与农村地籍调查同标准一体化推进，确立地籍总调查与日常地籍调查两大类型。已被 GB/T 42547—2023 整合代替。',
        en: {
          title: 'Regulations for Cadastral Survey (industry standard)',
          date: 'Effective 2012-09-01',
          org: 'Ministry of Land and Resources',
          note: 'Replaced TD 1001-93 and for the first time put urban and rural cadastral surveys under one standard, establishing the two categories of general and routine cadastral survey. Later consolidated and superseded by GB/T 42547—2023.',
        },
      },
      {
        slug: 'gbt-42547-2023',
        code: 'GB/T 42547—2023',
        title: '地籍调查规程（国家标准）',
        date: '2023-09-01 实施',
        org: '国家市场监督管理总局 / 国家标准化管理委员会',
        status: '现行',
        note: '整合吸收 TD/T 1001—2012 等 10 余部分散登记时期的调查规范，适用范围扩展到土地、海域（含无居民海岛）及房屋、林木等定着物，是现行地籍调查工作的唯一总依据。',
        en: {
          title: 'Regulations for Cadastral Survey (national standard)',
          date: 'Effective 2023-09-01',
          org: 'State Administration for Market Regulation / Standardization Administration of China',
          note: 'Consolidates more than ten survey specifications from the era of scattered registration, including TD/T 1001—2012. Its scope extends to land, sea areas (including uninhabited islands), and fixtures such as buildings and trees; it is the single governing basis for cadastral survey work today.',
        },
      },
    ],
  },
  // 河流编码：水利行业内部编码 → 跨部门地理实体统一编码
  'river-code': {
    label: '河流编码标准演进',
    labelEn: 'River coding standard timeline',
    nodes: [
      {
        slug: 'sl-249-1999',
        code: 'SL 249—1999',
        title: '中国河流名称代码',
        date: '2000-01-01 施行',
        org: '水利部 · 国家防总办公室主编',
        status: '已废止',
        note: '首部河流编码行业标准，依据 SL 213-98 编制，首次建立全国河流名称代码体系。',
        en: {
          title: 'China River Name Codes',
          date: 'In force from 2000-01-01',
          org: 'Ministry of Water Resources · Office of the State Flood Control and Drought Relief Headquarters (lead editors)',
          note: 'The first industry standard for river coding, drafted under SL 213-98, and the first nationwide system of river name codes.',
        },
      },
      {
        slug: 'sl-249-2012',
        code: 'SL 249—2012',
        title: '中国河流代码',
        date: '2012-11-01 实施',
        org: '水利部 · 中国水利水电科学研究院主编',
        status: '已废止',
        note: '全部代替 SL 249-1999；扩充 2000 余条河流，确立 ABTFFSSY 代码格式并增加汇流关系列表。2025-11-05 废止。',
        en: {
          title: 'China River Codes',
          date: 'Effective 2012-11-01',
          org: 'Ministry of Water Resources · China Institute of Water Resources and Hydropower Research (lead editor)',
          note: 'Fully replaced SL 249-1999, added more than 2,000 rivers, established the ABTFFSSY code format and introduced a confluence-relationship table. Withdrawn on 2025-11-05.',
        },
      },
      {
        slug: 'gbt-40760-2021',
        code: 'GB/T 40760—2021',
        title: '地理实体编码 河流',
        date: '2021-10-11 实施',
        org: '国家市场监督管理总局 / 国家标准化管理委员会',
        status: '现行',
        note: '跳出水利单一行业，面向地理信息公共基底数据，给出跨部门通用的河流地理实体编码。',
        en: {
          title: 'Geographic Entity Coding — Rivers',
          date: 'Effective 2021-10-11',
          org: 'State Administration for Market Regulation / Standardization Administration of China',
          note: 'Moves beyond the water-resources sector to geographic-information base data, giving a cross-departmental code for river geographic entities.',
        },
      },
    ],
  },
  // 行政区划标准地图审图号演进：自然资源部标准地图 → 天地图行政区划数据
  'admin-map': {
    label: '行政区划标准地图演进',
    labelEn: 'Administrative-division standard map timeline',
    nodes: [
      {
        slug: 'gs-2024-0650-shp',
        code: 'GS(2024)0650',
        title: '标准地图矢量数据包（省 / 市 / 县 + 南海十段线）',
        date: '2024 年版',
        org: '自然资源部标准地图服务',
        status: '旧版',
        note: '省 34 / 市 375 / 县 2891，南海诸岛十段线 7 段独立图层，仅 SHP 格式。县级要素含重庆江北区、渝北区。',
        en: {
          title: 'Standard Map Vector Package (province / city / county + South China Sea ten-dash line)',
          date: '2024 edition',
          org: 'Standard Map Service, Ministry of Natural Resources',
          note: '34 provinces / 375 cities / 2,891 counties, with the ten-dash line of the South China Sea islands as 7 separate layers, SHP only. County features still include Jiangbei and Yubei districts of Chongqing.',
        },
      },
      {
        slug: 'gs-2026-4921',
        code: 'GS(2026)4921',
        title: '行政区划矢量数据包（省 / 市 / 县 + 南海断续线）',
        date: '2026-10 更新',
        org: '国家地理信息公共服务平台「天地图」',
        status: '现行',
        note: '省 34 / 市 375 / 县 2850，境界线 8 要素三级通用，SHP + GeoJSON 双格式。重庆撤江北区、渝北区，新增两江新区并调整北碚区界。',
        en: {
          title: 'Administrative Division Vector Package (province / city / county + South China Sea dashed line)',
          date: 'Updated 2026-10',
          org: 'National Platform for Common Geospatial Information Services (Tianditu)',
          note: '34 provinces / 375 cities / 2,850 counties; 8 boundary-line features shared by all three levels; both SHP and GeoJSON. Chongqing has abolished Jiangbei and Yubei districts, added Liangjiang New Area and adjusted the Beibei boundary.',
        },
      },
    ],
  },
};

const STATUS_KEY: Record<TimelineStatus, DictKey> = {
  现行: 'timeline.status.current',
  旧版: 'timeline.status.old',
  已废止: 'timeline.status.withdrawn',
};

const StandardTimeline: React.FC<{ timeline: string; current: string }> = ({ timeline, current }) => {
  const { t: tr, lang } = useI18n();
  const rawT = TIMELINES[timeline];
  if (!rawT) return null;
  const t = lang === 'zh-hant' ? hantDeep(rawT) : rawT;
  const en = lang === 'en' || lang === 'ja' || lang === 'ko';

  return (
    <section className="mt-10 rounded-2xl border border-border bg-muted/40 p-5 md:p-6">
      <div className="mb-5 flex items-center gap-2">
        <History className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold">{en ? t.labelEn : t.label}</h2>
      </div>

      <ol className="relative space-y-3 pl-8">
        {/* 时间轴竖线 */}
        <span className="absolute left-4 top-5 bottom-5 w-px bg-border" aria-hidden="true" />

        {t.nodes.map((n) => {
          const isCurrent = n.slug === current;
          const alive = n.status === '现行';
          return (
            <li key={n.slug} className="relative">
              {/* 节点圆点 */}
              <span
                className={`absolute -left-6 top-[14px] h-4 w-4 rounded-full border-2 ${
                  isCurrent ? 'border-primary bg-primary' : 'border-border bg-background'
                }`}
                aria-hidden="true"
              />

              <div
                className={`rounded-xl border p-4 transition-colors ${
                  isCurrent
                    ? 'border-primary/40 bg-primary/[0.06]'
                    : 'border-border bg-background hover:border-primary/30 hover:bg-primary/[0.03]'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold">{n.code}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      alive
                        ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {tr(STATUS_KEY[n.status])}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {tr('timeline.current')}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm font-medium">{en ? n.en.title : n.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {en ? n.en.date : n.date} · {en ? n.en.org : n.org}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {en ? n.en.note : n.note}
                </p>

                {!isCurrent && (
                  <Link
                    to={`/downloads/${n.slug}`}
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {tr('timeline.view')}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default StandardTimeline;
