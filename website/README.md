# HUMANO project website

Use Node.js 22.12 or newer. From this directory run `npm ci` and `npm run dev` to preview the homepage and Task Explorer. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to inspect the built site.

Edit the two HTML entry points, presentation content in `src/content.json`, styles and interactions in `src/`. Update task metadata, paired demonstrations and evaluation scores in the repository’s `assets/data/`. The scores shown correspond to the published Per-Suite Protocol results.

The directories in `public/assets/` link to the shared branding, images, videos and OOD examples at the repository root. Keep the relative links when cloning. The build packages these files into the deployed site. Record media attribution in `public/THIRD_PARTY_NOTICES.md`.

## GitHub Pages

For the public `Symbiosis-Robotics/HUMANO` repository, select **Settings → Pages → Source → GitHub Actions**. Changes to the website or its shared resources on `main` trigger the Pages workflow. It can also be run manually. The workflow builds the same site in the development repository and limits publication to the public repository.

## Benchmark 成绩维护（v5）

完整说明见 [BENCHMARK-MAINTENANCE.md](BENCHMARK-MAINTENANCE.md)。本文档中的 `benchmark-data.js` 在当前 Vite 项目中位于 `public/benchmark-data.js`。

1. 在 `submissions` 增加提交元信息：团队、日期、来源与评测说明。
2. 在相应成绩数组添加模型行（`model`、`scores`、`reportedAverage`、`submissionId`）：
   - Per-Suite ID：`published.idResults.rows`
   - Per-Suite OOD：`published.oodResults.rows`
   - Joint ID：`benchmark.joint.id.rows`
   - Joint OOD：`benchmark.joint.ood.rows`
3. 在 `updatesFeed` 添加更新记录，保留发布时的成绩快照。
4. 运行 `node scripts/validate-data.cjs`，再运行 `npm run build` 并预览。首页 Top 3 与完整榜单自动读取同一份数据，不需要手改 HTML。

8 个 ID 和 7 个 OOD 图标直接复用 Overview 的 SVG 图标，`metricIcons` 指向 `public/assets/illustrations/` 下的对应素材。后续更换素材时同步维护对应路径。
