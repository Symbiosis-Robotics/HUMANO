# HUMANO project website

Use Node.js 22.12 or newer. From this directory run `npm ci` and `npm run dev` to preview the homepage and Task Explorer. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to inspect the built site.

Edit the three HTML entry points, presentation content in `src/content.json`, styles and interactions in `src/`. Update task metadata, paired demonstrations and evaluation scores in the repository’s `assets/data/`. The dedicated leaderboard shows both published Per-Suite and Joint Protocol results.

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
4. 运行 `node scripts/validate-data.cjs`，再运行 `npm run build` 并预览。首页榜单默认显示 Per-Suite，可切换到 Joint。两个协议都展示 ID 和 OOD 的前三名，并从提交记录读取贡献方。首页和完整榜单共用成绩数据。

8 个 ID 和 7 个 OOD 图标直接复用 Overview 的 SVG 图标，`metricIcons` 指向 `public/assets/illustrations/` 下的对应素材。后续更换素材时同步维护对应路径。

## Homepage News and model logos

Homepage News merges `updatesFeed` (shared leaderboard updates) and `projectNews` (project-only news), newest first. Edit both in `public/benchmark-data.js`; do not duplicate the same announcement in both arrays. News appears after the hero and scrolls when it exceeds the panel height. `projectNews` entries support date, type, title, description, organization and source URL.

`modelOrigins` supplies model origins and optional logos, separate from the evaluation contributor. Add official logo files under `public/assets/model-logos/` and set each entry's `logo` path. Model logos are included; see `public/assets/model-logos/README.md` for provenance. Missing logos display only the model name. Existing Overview metric icons and ID/OOD Avg colors are retained.

Homepage rankings show model logos from the same data as the leaderboard; evaluation contributors are shown on the dedicated leaderboard. Optional `displaySymbol` and `displaySubscript` in `modelOrigins` control mathematical name formatting without changing model identifiers.

## Mountain overview (Leaderboard V1)

The mountain lives only on `benchmark.html`. Run the preview commands above and open `/benchmark.html#leaderboard`. The Per-Suite / Joint selector and the shared HUMANO / HUMANO-Plus buttons update the mountain and table together. The distribution buttons stay below the site header as you scroll through the leaderboard. The URL stores the selected protocol and distribution in `protocol` and `split`.

- **Add a result.** Follow [the submission guide](BENCHMARK-MAINTENANCE.md). Edit only `public/benchmark-data.js` for scores. Use a unique versioned model name per board as required by the data validator. Use identical `model`, optional `version` and `submissionId` on the two rows for a paired submission. For results published separately for the same policy, retain both submission IDs and assign both rows the same explicit `comparisonId`. Add its local logo to `modelOrigins` if available. An unpublished split may be absent. Leave a missing score as null. A published zero is valid.
- **Scoring.** Both views use complete records with numeric percentages from 0 through 100. The mountain reads `reportedAverage` (ID task average or OOD average), keeps full precision for ordering, shares ranks for ties, and displays one decimal. The ID suite average remains in the table. A dash indicates an unavailable paired result. Check the browser console for out-of-range scores.
- **Change artwork.** Replace `public/assets/mountain/sun.webp` and `storm.webp` together. The current pair is 1880 × 836. Start with a clean sun image, keep the same skyline and edit weather, light and the ice in the central cirque for the storm, and check a 50% overlay. Keep the summit at 50.2% across and 14.4% down, and the foot of the scree slope at 96% down. Both views use the same center crop, including on phones. The rugged terrain consists of natural ridges, broken ledges, scree gullies and glacier crevasses. Keep flags, lettering, trails, logos and scores out of the artwork. The flag and both backgrounds are styled in `src/mountain.css`.
- **Tune layout.** In `src/mountain-layout.js`, `altitude` maps 0% to the foot at 96% of the plot height and 100% to the flag base. `placePoints` controls horizontal bounds. `labelLimit` caps labels at 10 or 8 by plot width. Labels that do not fit appear below the plot. Points remain interactive. Identical scores may share a numbered point. Click to pin and scroll through its members, then select an individual method. Press Escape or click outside to dismiss.
- **Jump and compare.** Open a point or label and choose **View in table** to reveal its result. The table clears search only when the query hides the target. Use the mountain icon beside a model name to bring its point into view. The card icon opens the model profile. When both averages are available, the dashed marker shows the paired score at its own height and the card shows the signed ID minus OOD gap in percentage points.
- **Emphasize new methods.** Publish a `NEW MODEL` entry in `updatesFeed` for the model, protocol and distributions to highlight. Optional `version` and `submissionId` narrow the match. The indicator expires 14 days after the UTC release date.
- **Tune weather.** Adjust `src/mountain-weather.css` for flag motion, drifting cloud layers, snow and localized lightning. Weather effects start off on every page load. Use the wind button to turn them on. The sunny scene loads the transparent cloud asset at `public/assets/mountain/day-cloud.webp` when its motion is enabled. Weather motion is paused outside the viewport or in a hidden tab and follows the system reduced-motion setting.
- **Tune score-driven scenery.** Edit the reference levels in `src/mountain-progress.js` and the fog and lighting colors in `src/mountain-progress.css`. The best published average on the selected mountain board sets visibility and summit light. Intermediate scores interpolate between the six reference points. A board awaiting results uses its base artwork. The **Best** readout uses the table's one-decimal display precision.

Run `node scripts/validate-data.cjs`, `node --test scripts/mountain*.test.js` and `npm run build`. Check both metrics and protocols in the built preview, including updates, sorting, search, the submission dialog, keyboard navigation and phone taps. Synthetic records belong only in tests.
