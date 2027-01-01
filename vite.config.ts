import { defineConfig, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";
import { spawn } from "node:child_process";
import { cpSync, existsSync, readFileSync } from "node:fs";

/**
 * dev 专用：content 目录下任意 .md 变动时自动重建内容索引。
 *
 * 为什么需要：详情页的 frontmatter（title / summary / code / download / size / cover …）
 * 不来自 md 模块本身，而来自 src/data/content-index.json —— 它由
 * scripts/gen-content-index.mjs 生成，过去只在 `npm run dev` / `npm run build` 启动时跑一次。
 * 于是「改了 md 的 frontmatter，刷新浏览器不变，只能重启 dev server」。
 * 正文（md 的 ## 以下部分）不受影响：它走 import.meta.glob('?raw')，watcher 直接生效。
 *
 * 做法：md 增/删/改 → 防抖 300ms → 重跑索引脚本 → 失效模块图 + 通知浏览器整页刷新。
 * apply: 'serve' 保证只在 dev 生效；build 仍由 `npm run build` 前置那一步负责，不重复执行。
 */
function contentIndexAutoRebuild(): Plugin {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let running = false;
  let root = "";
  // Windows 下 chokidar 给的分隔符不统一，统一成正斜杠再比较
  const norm = (p: string) => (p || "").replace(/\\/g, "/");

  return {
    name: "planetgis:content-index-auto-rebuild",
    apply: "serve",
    configureServer(server) {
      root = server.config.root;
      const contentDir = norm(path.resolve(root, "content"));
      // 新增的 md 也要能触发（默认 watcher 未必覆盖未被引用的新文件）
      server.watcher.add(path.resolve(root, "content/**/*.md"));

      // 异步跑，不阻塞 dev server（同步 spawnSync 实测会让 Vite 卡住十几秒无响应）。
      const rebuild = () => {
        if (running) return;
        running = true;
        const t0 = Date.now();
        const child = spawn(process.execPath, ["scripts/gen-content-index.mjs"], {
          cwd: root,
          stdio: ["ignore", "pipe", "pipe"],
        });
        let out = "";
        // 形参显式标注：仓库未装 @types/node，不标注会落隐式 any
        child.stdout?.on("data", (d: unknown) => {
          out += String(d);
        });
        child.stderr?.on("data", (d: unknown) => {
          out += String(d);
        });
        child.on("close", (code: number | null) => {
          running = false;
          if (code !== 0) {
            server.config.logger.error(
              `[content-index] 重建失败（code ${code}），页面未刷新\n${out}`,
            );
            return;
          }
          // 让浏览器拿到新的 JSON：失效全部转换缓存 + 整页刷新
          server.moduleGraph.invalidateAll();
          server.ws.send({ type: "full-reload" });
          server.config.logger.info(
            `[content-index] 已重建（${Date.now() - t0}ms），页面已刷新`,
          );
        });
      };

      const schedule = () => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(rebuild, 300);
      };

      const onFile = (file: string) => {
        const f = norm(file);
        if (!f.startsWith(contentDir + "/") || !f.endsWith(".md")) return;
        schedule();
      };

      server.watcher.on("add", onFile);
      server.watcher.on("change", onFile);
      server.watcher.on("unlink", onFile);
    },
  };
}

/**
 * 把外置表格 JSON（src/data/table-data/**）发布到 dist/table-data，供 LazyTables 按需 fetch。
 * 构建期把文件拷到 outDir（并去掉内容 hash 後的 .json 同名保留）；dev 期由中间件直接服务源码目录。
 * 这些 JSON 与 manifest 产物不同，不走 import 图，所以必须显式提供。
 */
function tableDataAssets(): Plugin {
  const ROOT = process.cwd();
  let outDir = "dist";
  return {
    name: "planetgis:table-data-assets",
    enforce: "post",
    configResolved(config: ResolvedConfig) {
      // 记住实际 outDir（npm run build 用 dist；.rules/testBuild.sh 用 dist-check）。
      outDir = config.build.outDir;
    },
    closeBundle() {
      const src = path.resolve(ROOT, "src/data/table-data");
      if (existsSync(src)) cpSync(src, path.resolve(ROOT, outDir, "table-data"), { recursive: true });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const m = /^\/table-data\/(zh|en)\/([^/]+)\.json(\?.*)?$/.exec(req.url || "");
        if (!m) return next();
        // 仅允许 slug 形态，防目录穿越
        if (!/^[a-z0-9-]+$/.test(m[2])) return next();
        const file = path.resolve(server.config.root, "src/data/table-data", m[1], `${m[2]}.json`);
        if (!existsSync(file)) return next();
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(readFileSync(file));
      });
    },
  };
}

/**
 * 字体只保留 woff2 切片。
 *
 * @fontsource/noto-serif-sc 的 600.css / 700.css 每个 @font-face 都写了
 * `src: url(x.woff2) format('woff2'), url(x.woff) format('woff')` 两条。
 * Vite 会把两条都当资源产物输出 —— dist/assets 里因此多出 196 个 .woff（约 8.1MB），
 * 而所有现代浏览器（Chrome/Edge/Firefox/Safari 自 2016 起）都支持 woff2，
 * 永远不会去请求那些 .woff。这里在 CSS 转换阶段把 woff 回退项删掉。
 */
function woff2OnlyFonts(): Plugin {
  return {
    name: "planetgis:woff2-only-fonts",
    enforce: "pre",
    transform(code, id) {
      if (!id.includes("@fontsource/noto-serif-sc") || !id.endsWith(".css")) return null;
      const out = code.replace(
        /,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g,
        "",
      );
      return out === code ? null : { code: out, map: null };
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    woff2OnlyFonts(),
    contentIndexAutoRebuild(),
    tableDataAssets(),
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // 需要 true：dist 完全由本次构建重新产出。false 会让前几轮构建遗留的同名旧 chunk 一直堆在
    // /assets 里（本地实测 5 轮后 66MB），还会干扰 check-seo 等按目录扫描的脚本重复报旧文件的警。
    // 之所以先前设为 false 应是担心「public/ 整目录被删」——实测 Vite 只在 build 完成前清空
    // outDir，public/ 拷贝发生在其后，不会受影响。
    emptyOutDir: true,
    // 产出 dist/.vite/manifest.json：记录「源码文件 -> 产物 chunk 文件名」。
    // prerender 靠它查出每个详情页对应的正文 chunk，往 HTML 里写
    // <link rel="modulepreload">，让正文 chunk 与 main bundle 并行下载
    //（否则要等 main bundle 执行后才知道下载谁，多一个网络往返）。
    manifest: true,
    // 跨路由复用的 Lucide 图标合并缓存，避免每个小图标单独发起脚本请求。
    // 只被一个页面使用的图标继续跟随该页面加载。
    rollupOptions: {
      output: {
        advancedChunks: {
          groups: [
            { name: "icons", minShareCount: 2, test: /[\\/]node_modules[\\/]lucide-react[\\/]/ },
          ],
        },
      },
    },
    // 小于 4KB 的字体切片默认会被 Vite 内联成 base64 写进 CSS：
    // 一来 CSS 体积暴涨（实测 12 片共 43KB base64），二来 base64 字体无法被
    // 浏览器跨页缓存、也会阻塞 CSS 解析。字体一律走独立文件 + 长缓存，禁止内联；
    // 其它小资源维持 Vite 默认行为。
    assetsInlineLimit: (filePath) => (filePath.endsWith(".woff2") ? false : undefined),
  },
});

