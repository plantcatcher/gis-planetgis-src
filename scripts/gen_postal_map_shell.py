"""生成新增邮编互动地图的 index.html 外壳（法/西/澳/印）。

四张地图共用 public/maps/_shared/thematic/{thematic.css,postal.css,postal-app.js}
与各国 js/config.js，本脚本只把各国文案填入统一 HTML 骨架，避免四份页面漂移。
用法：python3 scripts/gen_postal_map_shell.py
"""
import html
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, 'public', 'maps')

COUNTRIES = [
    {
        'slug': 'fr-postal-codes',
        'title': '法国邮政编码地图 · 13 大区 · 按 5 位邮编查省份互动查询',
        'description': '点一下法国地图上的大区，右侧就是它的省份与邮编段——13 个大区、96 个省、6064 个 5 位邮编（Code postal）。支持按邮编或地名即时搜索，例如 75001 或 巴黎。与法国邮政编码速查页互链。',
        'keywords': '法国邮政编码,法国邮编,Code postal,5位邮编,互动地图,大区,省份,postal code,法国邮编查询,GIS',
        'overview': '法国总览',
        'barTitle': '法国邮编地图',
        'eyebrow': 'POSTAL CODE · 5 DIGITS',
        'h1a': '法国邮政编码', 'h1b': '大区地图',
        'lead': '法国 5 位邮编的前两位，就是投递所在省份的编号。点一下任意大区，右侧就是它的省份、邮编段与代表邮编；颜色是四大地理分组。',
        'f1': '邮政编码', 'f2': '省份', 'f3': '省号段',
        'segTitle': '邮编段（按前 2 位省号）',
        'searchHint': '如 75001 或 巴黎',
        'placeholder': '输入 5 位邮编、2 位省号或地名…',
        'listHint': '点击定位到大区',
        'source': 'GeoNames FR（CC BY 4.0，2027 年 1 月快照），6064 个 5 位邮编 / 96 个省，与<a href="/learn/fr-postal-codes" target="_top">法国邮政编码速查页</a>同源。大区边界为站内 fra-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；CEDEX 企业专用后缀码不计入独立邮编，23 个跨省邮编按名录多数归属。',
        'learnSlug': 'fr-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '2° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中大区后退色 + 白色描边，地址栏带 <b>#u/11</b> 可直接分享某个大区。',
    },
    {
        'slug': 'es-postal-codes',
        'title': '西班牙邮政编码地图 · 17 自治区 · 按 5 位邮编查省份互动查询',
        'description': '点一下西班牙地图上的自治区，右侧就是它的省份与邮编段——17 个自治区、52 个省、约 1.1 万个 5 位邮编（Código postal）。支持按邮编或地名即时搜索，例如 28001 或 马德里。与西班牙邮政编码速查页互链。',
        'keywords': '西班牙邮政编码,西班牙邮编,Código postal,5位邮编,互动地图,自治区,省份,postal code,西班牙邮编查询,GIS',
        'overview': '西班牙总览',
        'barTitle': '西班牙邮编地图',
        'eyebrow': 'POSTAL CODE · 5 DIGITS',
        'h1a': '西班牙邮政编码', 'h1b': '自治区地图',
        'lead': '西班牙 5 位邮编的前两位，就是 INE 省代码（01–52）。点一下任意自治区，右侧就是它的省份、邮编段与代表邮编；颜色是四大地理分组。',
        'f1': '邮政编码', 'f2': '省份', 'f3': '省号段',
        'segTitle': '邮编段（按前 2 位省号）',
        'searchHint': '如 28001 或 马德里',
        'placeholder': '输入 5 位邮编、2 位省号或地名…',
        'listHint': '点击定位到自治区',
        'source': 'GeoNames ES（CC BY 4.0，2027 年 1 月快照），约 1.1 万个 5 位邮编 / 52 个省，与<a href="/learn/es-postal-codes" target="_top">西班牙邮政编码速查页</a>同源。自治区边界为站内 esp-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；休达与梅利利亚两座自治市合并为一个地图单元。',
        'learnSlug': 'es-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '2° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中自治区后退色 + 白色描边，地址栏带 <b>#u/AN</b> 可直接分享某个自治区。',
    },
    {
        'slug': 'au-postcodes',
        'title': '澳大利亚邮政编码地图 · 8 州领地 · 按 4 位邮编查郊区互动查询',
        'description': '点一下澳大利亚地图上的州或领地，右侧就是它的郊区与邮编段——8 个州/领地、16069 个郊区与 2645 个 4 位邮编（Postcode）。支持按邮编或郊区名即时搜索，例如 2000 或 Sydney。与澳大利亚邮政编码速查页互链。',
        'keywords': '澳大利亚邮政编码,澳大利亚邮编,澳洲邮编,Postcode,4位邮编,互动地图,州,郊区,postal code,邮编查询,GIS',
        'overview': '澳大利亚总览',
        'barTitle': '澳大利亚邮编地图',
        'eyebrow': 'POSTAL CODE · 4 DIGITS',
        'h1a': '澳大利亚邮政编码', 'h1b': '州与领地地图',
        'lead': '澳大利亚 4 位邮编的前 1–2 位大致锁定州或领地，北领地还保留 08xx 这样的前导零。点一下任意州，右侧就是它的郊区、邮编段与代表邮编。',
        'f1': '邮政编码', 'f2': '郊区 / 地名', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 2000 或 Sydney',
        'placeholder': '输入 4 位邮编、2 位号段或郊区名…',
        'listHint': '点击定位到州/领地',
        'source': 'Australian Postcodes（MIT 社区整理，2026-05 快照，基于澳大利亚邮政与 ABS 公开资料），约 1.6 万条郊区与 4 位邮编（含代表点坐标），与<a href="/learn/au-postcodes" target="_top">澳大利亚邮政编码速查页</a>同源。州与领地边界为站内 au-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；PO Box 专用邮编与境外领地不计入。',
        'learnSlug': 'au-postcodes', 'learnTitle': '邮编速查页',
        'graticule': '5° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中州后退色 + 白色描边，地址栏带 <b>#u/NSW</b> 可直接分享某个州。',
    },
    {
        'slug': 'in-pin-codes',
        'title': '印度邮政编码地图 · 34 邦与中央直辖区 · 按 6 位 PIN 查县互动查询',
        'description': '点一下印度地图上的邦或中央直辖区，右侧就是它的县与邮编段——34 个邦/直辖区单元、729 个县/邮区、19433 个 6 位 PIN Code。支持按 PIN 或县名即时搜索，例如 110001 或 New Delhi。与印度邮政编码速查页互链。',
        'keywords': '印度邮政编码,印度邮编,PIN Code,PINCODE,6位邮编,互动地图,邦,县,postal code,印度邮编查询,GIS',
        'overview': '印度总览',
        'barTitle': '印度邮编地图',
        'eyebrow': 'POSTAL CODE · 6 DIGITS',
        'h1a': '印度邮政编码', 'h1b': '邦与直辖区地图',
        'lead': '印度 6 位 PIN 的第一位代表大邮区，前两位大致指向邦或中央直辖区。点一下任意邦，右侧就是它的县、三位号段与代表 PIN；颜色是五大地理分组。',
        'f1': '邮政编码', 'f2': '县 / 邮区', 'f3': '三位号段',
        'segTitle': '邮编段（按前 3 位号段）',
        'searchHint': '如 110001 或 新德里',
        'placeholder': '输入 6 位 PIN、3 位号段或县名…',
        'listHint': '点击定位到邦/直辖区',
        'source': '印度邮政部 All India Pincode Directory（2026-07 镜像，GODL-India），19433 个民用 6 位 PIN / 729 个县，与<a href="/learn/in-pin-codes" target="_top">印度邮政编码速查页</a>同源。邦与直辖区边界为站内 ind-regions 的合规 WGS84 边界，底图为天地图；军事邮件（APS CIRCLE / 9xxxxx）与邦名缺失记录不计入，拉达克并入查谟和克什米尔，达德拉-纳加尔哈维利与达曼和第乌合并为 DH 单元；遵循中国法律法规与地图编制规范，藏南地区（印方所谓「阿鲁纳恰尔邦」）整体属于中国领土，本图不作呈现、对应 PIN 亦整体剔除，正式制图请使用自然资源部标准地图服务官方数据。',
        'learnSlug': 'in-pin-codes', 'learnTitle': '邮编速查页',
        'graticule': '5° 经纬网格',
        'panelNote': '色块按<b>五大地理分组</b>划分。选中邦后退色 + 白色描边，地址栏带 <b>#u/DL</b> 可直接分享某个邦或直辖区。',
    },
    {
        'slug': 'it-postal-codes',
        'title': '意大利邮政编码地图 · 20 大区 · 按 5 位 CAP 查省份互动查询',
        'description': '点一下意大利地图上的大区，右侧就是它的省份与邮编段——20 个大区、107 个省、4736 个 5 位邮编（CAP）。支持按邮编或地名即时搜索，例如 00100 或 罗马。与意大利邮政编码速查页互链。',
        'keywords': '意大利邮政编码,意大利邮编,CAP,Codice di avviamento postale,5位邮编,互动地图,大区,省份,postal code,意大利邮编查询,GIS',
        'overview': '意大利总览',
        'barTitle': '意大利邮编地图',
        'eyebrow': 'POSTAL CODE · 5 DIGITS',
        'h1a': '意大利邮政编码', 'h1b': '大区地图',
        'lead': '意大利 5 位 CAP 的前两位大致对应省号。点一下任意大区，右侧就是它的省份、邮编段与代表邮编；颜色是 ISTAT 四大宏观区。',
        'f1': '邮政编码', 'f2': '省份', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 00100 或 罗马',
        'placeholder': '输入 5 位 CAP、2 位号段或地名…',
        'listHint': '点击定位到大区',
        'source': 'GeoNames IT（CC BY 4.0，2027 年 1 月快照），4736 个 5 位 CAP / 107 个省，与<a href="/learn/it-postal-codes" target="_top">意大利邮政编码速查页</a>同源。大区边界为站内 ita-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；2 个跨大区 CAP 按名录多数归属。',
        'learnSlug': 'it-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '2° 经纬网格',
        'panelNote': '色块按<b>ISTAT 四大宏观区</b>划分。选中大区后退色 + 白色描边，地址栏带 <b>#u/09</b> 可直接分享伦巴第大区。',
    },
    {
        'slug': 'pt-postal-codes',
        'title': '葡萄牙邮政编码地图 · 20 区 · 按 7 位邮编查市镇互动查询',
        'description': '点一下葡萄牙地图上的区，右侧就是它的市镇与邮编段——20 个区、308 个市镇、约 19.8 万个 7 位邮编（NNNN-NNN）。支持按邮编或市镇名即时搜索，例如 1000-001 或 Lisboa。与葡萄牙邮政编码速查页互链。',
        'keywords': '葡萄牙邮政编码,葡萄牙邮编,Código postal,7位邮编,互动地图,区,市镇,postal code,葡萄牙邮编查询,GIS',
        'overview': '葡萄牙总览',
        'barTitle': '葡萄牙邮编地图',
        'eyebrow': 'POSTAL CODE · 4+3 DIGITS',
        'h1a': '葡萄牙邮政编码', 'h1b': '区地图',
        'lead': '葡萄牙 7 位邮编写作 NNNN-NNN，前两位号段大致对应邮区。点一下任意区，右侧就是它的市镇、邮编段与代表邮编；颜色是四大地理分组。',
        'f1': '邮政编码', 'f2': '市镇', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 1000-001 或 Lisboa',
        'placeholder': '输入 7 位邮编、号段或市镇名…',
        'listHint': '点击定位到区',
        'source': 'GeoNames PT（CC BY 4.0，2027 年 1 月快照），197,772 个 7 位邮编 / 308 个市镇，与<a href="/learn/pt-postal-codes" target="_top">葡萄牙邮政编码速查页</a>同源。区边界为站内 prt-regions 的 GADM 4.1 行政边界（含亚速尔与马德拉），底图为天地图；0 个邮编跨区，连字符可省略搜索。',
        'learnSlug': 'pt-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '5° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中区后退色 + 白色描边，地址栏带 <b>#u/14</b> 可直接分享里斯本区。',
    },
    {
        'slug': 'mx-postal-codes',
        'title': '墨西哥邮政编码地图 · 32 州 · 按 5 位邮编查市镇互动查询',
        'description': '点一下墨西哥地图上的州，右侧就是它的市镇与邮编段——32 个州、2457 个市镇、32448 个 5 位邮编（Código postal）。支持按邮编或地名即时搜索，例如 01000 或 Guadalajara。与墨西哥邮政编码速查页互链。',
        'keywords': '墨西哥邮政编码,墨西哥邮编,Código postal,5位邮编,互动地图,州,市镇,postal code,墨西哥邮编查询,GIS',
        'overview': '墨西哥总览',
        'barTitle': '墨西哥邮编地图',
        'eyebrow': 'POSTAL CODE · 5 DIGITS',
        'h1a': '墨西哥邮政编码', 'h1b': '州地图',
        'lead': '墨西哥 5 位邮编的前两位按州连续分配、互不重叠，看号段就能锁定州（但号段数字不等于 INE 州号）。点一下任意州，右侧就是它的市镇、邮编段与代表邮编；颜色是四大地理分组。',
        'f1': '邮政编码', 'f2': '市镇', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 01000 或 Guadalajara',
        'placeholder': '输入 5 位邮编、2 位号段或市镇名…',
        'listHint': '点击定位到州',
        'source': 'GeoNames MX（CC BY 4.0，2027 年 1 月快照），32,448 个 5 位邮编 / 2,457 个市镇，与<a href="/learn/mx-postal-codes" target="_top">墨西哥邮政编码速查页</a>同源。州边界为站内 mex-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；96 个两位号段全部纯属一州、0 个跨州邮编，但号段数字不等于 INE 州号（如墨西哥城占 01–16，INE 州号为 09）。',
        'learnSlug': 'mx-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '5° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中州后退色 + 白色描边，地址栏带 <b>#u/09</b> 可直接分享墨西哥城。',
    },
    {
        'slug': 'ch-postal-codes',
        'title': '瑞士邮政编码地图 · 26 州 · 按 4 位 PLZ 查区互动查询',
        'description': '点一下瑞士地图上的州，右侧就是它的区与邮编段——26 个州、149 个区、3358 个 4 位邮编（PLZ）。支持按邮编或地名即时搜索，例如 8001 或 Zürich。与瑞士邮政编码速查页互链。',
        'keywords': '瑞士邮政编码,瑞士邮编,PLZ,4位邮编,互动地图,州,语言区,postal code,瑞士邮编查询,GIS',
        'overview': '瑞士总览',
        'barTitle': '瑞士邮编地图',
        'eyebrow': 'POSTAL CODE · 4 DIGITS',
        'h1a': '瑞士邮政编码', 'h1b': '州地图',
        'lead': '瑞士 4 位 PLZ 的前两位大致对应邮区，但常跨州服务。点一下任意州，右侧就是它的区、邮编段与代表邮编；颜色按四大语言区划分。',
        'f1': '邮政编码', 'f2': '区', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 8001 或 Zürich',
        'placeholder': '输入 4 位 PLZ、2 位号段或地名…',
        'listHint': '点击定位到州',
        'source': 'GeoNames CH（CC BY 4.0，2027 年 1 月快照），3358 个 4 位 PLZ / 149 个区，与<a href="/learn/ch-postal-codes" target="_top">瑞士邮政编码速查页</a>同源。州边界为站内 che-regions 的 GADM 4.1 行政边界（WGS84），底图为天地图；19 个跨州 PLZ 按名录多数归属。',
        'learnSlug': 'ch-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '1° 经纬网格',
        'panelNote': '色块按<b>四大语言区</b>划分（伯尔尼、弗里堡、瓦莱为双语州）。选中州后退色 + 白色描边，地址栏带 <b>#u/ZH</b> 可直接分享苏黎世州。',
    },
    {
        'slug': 'fi-postal-codes',
        'title': '芬兰邮政编码地图 · 18 区 · 按 5 位邮编查市镇互动查询',
        'description': '点一下芬兰地图上的区，右侧就是它的市镇与邮编段——18 个现代区、67 个市镇、3576 个 5 位邮编（postinumero）。支持按邮编或市镇名即时搜索，例如 00100 或 Helsinki。与芬兰邮政编码速查页互链。',
        'keywords': '芬兰邮政编码,芬兰邮编,postinumero,5位邮编,互动地图,区,市镇,postal code,芬兰邮编查询,GIS',
        'overview': '芬兰总览',
        'barTitle': '芬兰邮编地图',
        'eyebrow': 'POSTAL CODE · 5 DIGITS',
        'h1a': '芬兰邮政编码', 'h1b': '区地图',
        'lead': '芬兰 5 位邮编的前两位大致对应投递大区。点一下任意区，右侧就是它的市镇、邮编段与代表邮编；颜色是四大地理分组。',
        'f1': '邮政编码', 'f2': '市镇', 'f3': '两位号段',
        'segTitle': '邮编段（按前 2 位号段）',
        'searchHint': '如 00100 或 Helsinki',
        'placeholder': '输入 5 位邮编、2 位号段或市镇名…',
        'listHint': '点击定位到区',
        'source': 'GeoNames FI（CC BY 4.0，2027 年 1 月快照），3576 个 5 位邮编 / 67 个市镇，与<a href="/learn/fi-postal-codes" target="_top">芬兰邮政编码速查页</a>同源。边界由站内 fin-regions 的 21 个 Maakunta 区面合并为 18 个现代区（WGS84），底图为天地图；Eastern Uusimaa 并入 Uusimaa，0 个邮编跨区。',
        'learnSlug': 'fi-postal-codes', 'learnTitle': '邮编速查页',
        'graticule': '2° 经纬网格',
        'panelNote': '色块按<b>四大地理分组</b>划分。选中区后退色 + 白色描边，地址栏带 <b>#u/01</b> 可直接分享新地区。',
    },
]

TEMPLATE = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <script src="/shared/ga-bridge.js"></script>
  <script src="/shared/map-i18n.js"></script>
  <script src="/shared/slot.js"></script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content="{description}" />
  <meta name="keywords" content="{keywords}" />
  <meta name="author" content="PlanetGIS" />
  <link rel="icon" href="data:," />
  <link rel="stylesheet" href="/maps/_shared/maplibre-gl.css" />
  <link rel="stylesheet" href="/maps/_shared/thematic/thematic.css" />
  <link rel="stylesheet" href="/maps/_shared/thematic/postal.css" />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="https://planetgis.cn/maps/{slug}" />
</head>
<body>

  <div id="map"></div>
  <div id="labels"></div>

  <aside class="intro" id="intro">
    <div class="intro-head">
      <a class="btn-back" href="/maps/{slug}" target="_top"><i>&#8249;</i> 作品介绍</a>
      <button class="btn-overview" id="btnOverview" type="button"><i>&#9673;</i> {overview}</button>
    </div>

    <div class="intro-bar" id="introBar" role="button" tabindex="0" aria-expanded="true">
      <i class="ic-eq"></i>
      <b>{barTitle}</b>
      <span><em id="introBarText">收起</em><i class="caret"></i></span>
    </div>

    <div class="intro-body" id="introBody">
      <small class="eyebrow"><i class="ic-eq"></i> {eyebrow}</small>
      <h1><span>{h1a}</span><b>{h1b}</b></h1>
      <p class="lead">{lead}</p>

      <div class="facts">
        <span><small>{f1}</small><b><span class="v"><em id="fZip">—</em></span><i>个</i></b></span>
        <span><small>{f2}</small><b><span class="v"><em id="fMuni">—</em></span><i>个</i></b></span>
        <span><small>{f3}</small><b><span class="v"><em id="fArea">—</em></span><i>段</i></b></span>
      </div>

      <section class="block">
        <header><small>按邮编或地名搜索</small><small class="hint-n">{searchHint}</small></header>
        <div class="searchbox">
          <input type="search" id="searchInput" placeholder="{placeholder}" autocomplete="off" spellcheck="false" />
        </div>
        <div class="search-results" id="searchResults"></div>
      </section>

      <section class="block">
        <header><small>目录</small><small class="hint-n" id="listHint">{listHint}</small></header>
        <div class="unit-list" id="unitList"></div>
      </section>

      <section class="block src">
        <p><b>数据来源</b>：{source}</p>
      </section>

      <div class="intro-nav">
        <a href="/maps/{slug}" target="_top">作品介绍</a>
        <a href="/learn/{learnSlug}" target="_top">{learnTitle}</a>
        <a href="/maps" target="_top">全部地图</a>
      </div>
    </div>
  </aside>

  <aside class="detail" id="detail" hidden>
    <header>
      <small id="dtLevel">—</small>
      <div class="dt-actions"><button type="button" id="dtClose" title="关闭">✕</button></div>
    </header>
    <h2 id="dtName">—</h2>
    <p id="dtSub">—</p>

    <div class="dt-code" id="dtCodeBox">
      <small id="dtCodeLabel">代表邮编（靠近该地区中心 · 点击复制）</small>
      <b id="dtCode">—</b>
      <button type="button" id="dtCopy" title="复制邮编">复制</button>
    </div>

    <div class="dt-meta" id="dtMeta"></div>

    <section class="dt-desc">
      <small id="dtChildrenLabel">地名（按邮编数排序）</small>
      <div class="zip-list" id="muniList"></div>
    </section>

    <section class="dt-desc">
      <small id="dtSegLabel">{segTitle}</small>
      <div class="zip-list" id="segList"></div>
    </section>

    <footer id="dtFooter">—</footer>
  </aside>

  <button class="panel-gear" id="panelGear" type="button" title="图层与底图设置" aria-label="图层与底图设置">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1 1 0 0 1-1 1V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  </button>

  <div class="panel closed" id="panel">
    <button type="button" id="panelClose" class="panel-close" title="收起">✕</button>
    <div class="panel-body" id="panelBody">
      <label class="row"><input type="checkbox" id="ckLabel" checked /><span>名称标注</span></label>
      <label class="row"><input type="checkbox" id="ckGraticule" /><span>{graticule}</span></label>
      <div class="divider"></div>
      <div class="bm-title">底图</div>
      <div class="bm-seg">
        <label class="bm-opt"><input type="radio" name="basemap" value="img" checked /><span>卫星影像</span></label>
        <label class="bm-opt"><input type="radio" name="basemap" value="vec" /><span>矢量路网</span></label>
        <label class="bm-opt"><input type="radio" name="basemap" value="none" /><span>深色</span></label>
      </div>
      <div class="divider"></div>
      <p class="panel-note">{panelNote}</p>
    </div>
  </div>

  <script src="/maps/_shared/maplibre-gl.js"></script>
  <script src="/maps/_shared/thematic/thematic.js"></script>
  <script src="js/config.js"></script>
  <script src="/maps/_shared/thematic/postal-app.js"></script>
</body>
</html>
'''


def main():
    for c in COUNTRIES:
        out = os.path.join(MAPS, c['slug'])
        os.makedirs(os.path.join(out, 'js'), exist_ok=True)
        os.makedirs(os.path.join(out, 'data'), exist_ok=True)
        text = TEMPLATE.format(**{k: html.escape(v, quote=False) if isinstance(v, str) else v for k, v in c.items()})
        # 允许 source 中的站内 <a> 与 panelNote 中的 <b> 原样保留
        text = (text.replace('&lt;a href=', '<a href=')
                    .replace('target="_top"&gt;', 'target="_top">')
                    .replace('&lt;/a&gt;', '</a>')
                    .replace('&lt;b&gt;', '<b>')
                    .replace('&lt;/b&gt;', '</b>'))
        with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(text)
        print('html:', c['slug'], len(text))


if __name__ == '__main__':
    main()
