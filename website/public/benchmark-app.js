(() => {
  'use strict';
  const { published, benchmark, updatesFeed = [], submissions = {}, metricIcons = {}, modelOrigins = {} } = window.HUMANO_LEADERBOARD_DATA;
  const $ = selector => document.querySelector(selector);
  const table = $('#leaderboard-table');
  const search = $('#benchmark-search');
  const dialog = $('#benchmark-detail');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = value => { try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } };
  const score = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
  const format = value => score(value) ? value.toFixed(1) : '—';
  const dateText = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? new Date(value + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : (value || 'Not provided');
  const link = (value, label) => safeUrl(value) ? `<a href="${esc(safeUrl(value))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '';
  const reportUrl = document.querySelector('.benchmark-report').href;
  const defaultSort = 'average';
  function boardFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return {
      protocol: params.get('protocol') === 'joint' ? 'joint' : 'per-suite',
      split: params.get('split') === 'ood' ? 'ood' : 'id'
    };
  }
  let { protocol, split } = boardFromUrl();
  let sort = defaultSort, descending = true;
  let displayedRows = [];
  let detailTrigger = null;
  const sourceFor = () => protocol === 'joint' ? benchmark.joint[split] : published[split === 'id' ? 'idResults' : 'oodResults'];
  const metricValue = (row, key) => key === 'average' ? row.reportedAverage : key === 'suiteAverage' ? row.suiteAverage : row.scores?.[Number(key)];
  const rankValue = row => metricValue(row, sort);
  const averageName = () => split === 'id' ? 'Task' : 'OOD';
  const resetSort = () => { sort = defaultSort; descending = true; };
  const activeName = columns => sort === 'average' ? averageName() : sort === 'suiteAverage' ? 'Suite' : columns[Number(sort)];
  const isComplete = (row, columns) => score(row.reportedAverage) && Array.isArray(row.scores) && columns.every((_, i) => score(row.scores[i]));
  const contributor = row => [row.organization, row.team].filter(Boolean).join(', ');
  const organizationLabel = row => row.organizationShort || row.organization || '';
  const contributorMarkup = row => {
    const organization = esc(organizationLabel(row));
    if (!row.team) return organization || '—';
    return `${organization}<span>${esc(row.team)}</span>`;
  };
  const origin = row => Object.hasOwn(modelOrigins, row.model) ? modelOrigins[row.model] : {};
  const modelName = row => { const o = origin(row); return o.displaySymbol && o.displaySubscript ? `${esc(o.displaySymbol)}<sub>${esc(o.displaySubscript)}</sub>` : esc(row.model); };
  const typeMarkup = row => {
    const type = origin(row).modelType;
    return type ? `<span data-model-type="${esc(type)}">${esc(type)}</span>` : '—';
  };
  const originMarkup = row => {
    const o = origin(row);
    const validLogo = typeof o.logo === 'string' && /^assets\/model-logos\/[a-zA-Z0-9_.-]+\.(svg|png|webp|jpg|jpeg)$/i.test(o.logo);
    if (!validLogo) return '';
    const title = o.kind === 'implementation' ? `${o.name} — implementation reference` : (o.fullName || o.name || 'Model brand');
    return `<span class="model-origin" title="${esc(title)}"><img class="model-origin-logo" src="${esc(o.logo)}" alt="${esc(o.name || 'Model logo')}" width="20" height="20"></span>`;
  };
  const iconFor = name => metricIcons[split]?.[name] || {};
  const iconMarkup = name => {
    const { src } = iconFor(name);
    // Use local image paths from data.js; missing assets fall back to a neutral letter tile.
    return src ? `<span class="metric-icon-slot"><img src="${esc(src)}" alt="" width="28" height="28"><span class="metric-icon-fallback" hidden aria-hidden="true">${esc(name[0])}</span></span>` : `<span class="metric-icon-slot"><span class="metric-icon-fallback" aria-hidden="true">${esc(name[0])}</span></span>`;
  };
  const rowLinks = row => [link(row.modelUrl, 'Website'), link(row.code, 'Code')].filter(Boolean).join('');
  const updateType = type => ({ 'BASELINE RELEASE':'Benchmark release', 'NEW MODEL':'New model', 'RESULTS UPDATE':'Results update','BENCHMARK UPDATE':'Benchmark update', 'PROTOCOL RELEASE':'Protocol release' }[String(type || '').toUpperCase()] || type || 'Update');
  const protocolName = value => value === 'joint' ? 'Joint' : 'Per-Suite';

  function modelCell(row, index) {
    const model = esc(row.model);
    const links = rowLinks(row);
    const mountainTitle = row.complete ? 'View on mountain' : 'Mountain placement unavailable';
    return `<div class="model-line">
      <span class="model-identity">${originMarkup(row)}<span class="model-display-name">${modelName(row)}</span></span>
      <div class="model-actions">
        <button type="button" data-show-mountain="${index}" title="${mountainTitle}" aria-label="Show ${model} on mountain"${row.complete ? '' : ' disabled'}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m2.8 18.8 6.7-11 4.5 7.3 2.6-3.7 4.6 7.4H2.8Z" fill="#e2ebe7"/>
            <path d="m7.2 11.6 2.3 1.4 2.3-1.4"/>
            <circle class="mount-action-dot" cx="16.6" cy="11.4" r="2.3" stroke="#f6f8f6" stroke-width="1.2"/>
          </svg>
        </button>
        <button type="button" data-detail="${index}" title="Open method details" aria-haspopup="dialog" aria-label="View ${model} profile and submission details">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3" fill="#fbfcfb"/>
            <rect x="6" y="8.5" width="5.5" height="7" rx="1.4" fill="#dce6dc" stroke="none"/>
            <path d="M14 10h3.7M14 14h2.6"/>
          </svg>
        </button>
      </div>
    </div>${links ? `<div class="model-links">${links}</div>` : ''}`;
  }

  function render({ preserveSortFocus = false } = {}) {
    document.body.dataset.split = split;
    document.body.dataset.protocol = protocol;
    $('#active-board-title').textContent = split === 'id' ? 'HUMANO (ID) Rankings' : 'HUMANO-Plus (OOD) Rankings';
    const source = sourceFor();
    const rows = source.rows.map((row, index) => ({ ...(submissions[row.submissionId] || {}), ...row, index, complete: isComplete(row, source.columns) }));
    const complete = rows.filter(row => row.complete);
    const ranks = new Map(complete.filter(row => score(rankValue(row))).map(row => [row.index, 1 + complete.filter(other => rankValue(other) > rankValue(row)).length]));
    const query = search.value.trim().toLowerCase();
    displayedRows = rows.filter(row => `${row.model} ${origin(row).modelType || ""} ${contributor(row)} ${organizationLabel(row)} ${origin(row).name || ""} ${origin(row).fullName || ""}`.toLowerCase().includes(query)).sort((a, b) => {
      if (a.complete !== b.complete) return a.complete ? -1 : 1;
      const av = rankValue(a), bv = rankValue(b);
      if (score(av) !== score(bv)) return score(av) ? -1 : 1;
      const byScore = score(av) ? (descending ? bv - av : av - bv) : 0;
      return byScore || ((score(b.reportedAverage) ? b.reportedAverage : -1) - (score(a.reportedAverage) ? a.reportedAverage : -1)) || a.model.localeCompare(b.model) || a.index - b.index;
    });
    const best = key => Math.max(...complete.map(row => metricValue(row, key)).filter(score));
    const heading = (name, key) => {
      const active = sort === key;
      const isAverage = key === 'average' || key === 'suiteAverage';
      const averageIcon = split === 'ood' ? 'ood' : key === 'suiteAverage' ? 'suite' : 'task';
      const description = isAverage ? (key === 'suiteAverage' ? 'Mean of the eight suite scores, with equal weight per suite.' : split === 'id' ? 'Mean success rate across all 100 tasks, with equal weight per task.' : 'Mean across seven OOD conditions for each task, then across all 100 tasks.') : iconFor(name).description;
      return `<th scope="col" class="score-heading${active ? ' sorted-col' : ''}${isAverage ? ' average-col' : ''}"${active ? ` aria-sort="${descending ? 'descending' : 'ascending'}"` : ''}><button type="button" data-sort="${key}" aria-label="Sort by ${esc(name)}${active && descending ? ', ascending' : ', descending'}"${description ? ` title="${esc(description)}"` : ''}>${isAverage ? `<span class="metric-icon-slot" aria-hidden="true"><img src="assets/benchmark-icons/avg-${averageIcon}-bold.svg?v=20261206-metrics" alt=""></span>` : iconMarkup(name)}<span class="metric-label"><span>${esc(name)}</span><span class="sort-arrow" aria-hidden="true">${active ? (descending ? '↓' : '↑') : '↕'}</span></span></button></th>`;
    };
    const cell = (row, value, key) => `<td class="score-cell${sort === key ? ' sorted-col' : ''}${key === 'average' ? ' average-col' : ''}${row.complete && score(value) && value === best(key) ? ' best' : ''}"><span class="score-value"${key === 'average' && row.averageBasis ? ` title="${esc(row.averageBasis)} average"` : ''}>${format(value)}</span></td>`;
    const rankMarkup = rank => rank == null ? '<span class="rank-number unranked">—</span>' : `<span class="rank-number${rank === 1 ? ' rank-gold' : rank === 2 ? ' rank-silver' : rank === 3 ? ' rank-bronze' : ''}" aria-label="Rank ${rank}">${String(rank).padStart(2, '0')}</span>`;
    const groupName = split === 'id' ? 'Task Suites' : 'Distribution shifts';
    table.innerHTML = `<colgroup><col class="rank-width"><col class="model-width"><col class="type-width"><col class="contributor-width"></colgroup><colgroup><col class="average-width">${split === 'id' ? '<col class="average-width">' : ''}</colgroup><colgroup>${source.columns.map(() => '<col>').join('')}</colgroup><thead><tr class="column-groups"><th scope="colgroup" colspan="4" class="identity-group">Model information</th><th scope="colgroup" colspan="${split === 'id' ? 2 : 1}" class="overall-group">Average</th><th scope="colgroup" colspan="${source.columns.length}" class="metrics-group">${groupName}</th></tr><tr><th scope="col" class="rank-cell">Rank</th><th scope="col" class="model-cell">Model</th><th scope="col" class="type-cell" title="VLA = Vision-Language-Action · WAM = World Action Model · Visuomotor = vision and robot state to actions">Type</th><th scope="col" class="contributor-cell">Contributor</th>${heading(averageName(), 'average')}${split === 'id' ? heading('Suite', 'suiteAverage') : ''}${source.columns.map((column, i) => heading(column, String(i))).join('')}</tr></thead><tbody>${displayedRows.map((row, index) => `<tr${row.complete ? '' : ' class="incomplete-row"'}><td class="rank-cell">${rankMarkup(ranks.get(row.index))}</td><th scope="row" class="model-cell">${modelCell(row, index)}</th><td class="type-cell">${typeMarkup(row)}</td><td class="contributor-cell" title="${esc(contributor(row))}">${contributorMarkup(row)}</td>${cell(row, row.reportedAverage, 'average')}${split === 'id' ? cell(row, row.suiteAverage, 'suiteAverage') : ''}${source.columns.map((_, i) => cell(row, row.scores?.[i], String(i))).join('')}</tr>`).join('')}</tbody>`;
    table.querySelectorAll('.metric-icon-slot img').forEach(img => { const fallback = () => { img.hidden = true; img.nextElementSibling.hidden = false; }; img.addEventListener('error', fallback, { once: true }); if (img.complete && !img.naturalWidth) fallback(); });
    table.querySelectorAll('.model-origin-logo').forEach(img => { const hide = () => { img.closest(".model-origin").hidden = true; }; img.addEventListener('error', hide, { once: true }); if (img.complete && !img.naturalWidth) hide(); });
    const empty = $('#benchmark-empty');
    const hasRows = displayedRows.length > 0;
    $('.result-scroll').hidden = !hasRows;
    empty.hidden = hasRows;
    if (!hasRows) empty.innerHTML = rows.length ? '<strong>No matching models</strong><p>Try a different model, type or contributor.</p><button type="button" id="clear-benchmark-search">Clear search</button>' : `<strong>${protocol === 'joint' ? 'Joint' : 'Per-Suite'} ${split.toUpperCase()} results forthcoming</strong><p>No results have been published for this setting.</p>${protocol === 'joint' ? '<button type="button" id="view-per-suite">View Per-Suite results →</button>' : ''}`;
    const name = activeName(source.columns);
    $('#benchmark-count').textContent = `${query ? `${displayedRows.length} of ${rows.length}` : rows.length} ${rows.length === 1 ? 'model' : 'models'} · Success rate (%)`;
    $('#benchmark-sort-label').textContent = rows.length ? `Rank by ${name} ${descending ? '↓' : '↑'}` : '';
    const select = $('#benchmark-rank-by');
    select.innerHTML = `<option value="average">${averageName()}</option>${split === 'id' ? '<option value="suiteAverage">Suite</option>' : ''}${source.columns.map((column, i) => `<option value="${i}">${esc(column)}</option>`).join('')}`;
    select.value = sort; select.disabled = !rows.length;
    const direction = $('#benchmark-sort-direction'); direction.textContent = descending ? '↓' : '↑'; direction.disabled = !rows.length; direction.title = descending ? 'Descending display order' : 'Ascending display order'; direction.setAttribute('aria-label', descending ? 'Show ascending order' : 'Show descending order');
    $('#benchmark-reset-sort').hidden = !rows.length || (sort === defaultSort && descending);
    $('#protocol-description').textContent = protocol === 'joint' ? 'One policy trained on all suites and evaluated across all suites.' : 'One policy trained per suite and evaluated on the corresponding suite.';
    const foot = $('#ranking-footnote');
    foot.hidden = !rows.length;
    foot.innerHTML = `<span>Default rank: ${averageName()} · Bold: best in column · —: not provided.${rows.some(row => !row.complete) ? ' Incomplete results are unranked.' : ''}</span>`;
    document.querySelectorAll('[data-protocol]').forEach(button => { const active = button.dataset.protocol === protocol; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    document.querySelectorAll('[data-results-tab]').forEach(button => { const active = button.dataset.resultsTab === split; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    if (preserveSortFocus) table.querySelector(`[data-sort="${sort}"]`)?.focus({ preventScroll: true });
  }

  function selectBoard(next, { fromHistory = false, reset = false } = {}) {
    const changed = next.protocol !== protocol || next.split !== split;
    if (!changed && !reset) return;
    ({ protocol, split } = next);
    resetSort();
    render();
    $('.result-scroll').scrollLeft = 0;
    if (!changed) return;
    if (!fromHistory) {
      const url = new URL(window.location.href);
      url.searchParams.set('protocol', protocol);
      url.searchParams.set('split', split);
      history.pushState(null, '', url);
    }
    document.dispatchEvent(new CustomEvent('humano:board-change', { detail: { protocol, split } }));
  }

  document.querySelectorAll('[data-protocol]').forEach(button => button.addEventListener('click', () =>
    selectBoard({ protocol: button.dataset.protocol, split })
  ));
  document.querySelectorAll('[data-results-tab]').forEach(button => button.addEventListener('click', () =>
    selectBoard({ protocol, split: button.dataset.resultsTab })
  ));
  window.addEventListener('popstate', () => selectBoard(boardFromUrl(), { fromHistory: true }));
  search.addEventListener('input', () => render());
  $('#benchmark-rank-by').addEventListener('change', event => { sort = event.target.value; descending = true; render(); });
  $('#benchmark-sort-direction').addEventListener('click', () => { descending = !descending; render(); });
  $('#benchmark-reset-sort').addEventListener('click', () => { resetSort(); render({ preserveSortFocus: true }); });
  $('#benchmark-empty').addEventListener('click', event => { if (event.target.id === 'clear-benchmark-search') { search.value = ''; render(); search.focus(); } if (event.target.id === 'view-per-suite') { search.value = ''; selectBoard({ protocol: 'per-suite', split }); document.querySelector('[data-protocol="per-suite"]').focus(); } });
  function highlightRow(index, { center = false } = {}) {
    const button = table.querySelector(`[data-detail="${index}"]`);
    if (!button) return;
    table.querySelector('.update-target')?.classList.remove('update-target');
    button.closest('tr').classList.add('update-target');
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: center ? 'center' : 'nearest', inline: 'nearest' });
  }

  document.addEventListener('humano:show-result', ({ detail }) => {
    if (detail.protocol !== protocol || detail.split !== split) return;
    const source = sourceFor();
    const sourceIndex = source.rows.findIndex(row =>
      row.model === detail.model && row.version === detail.version && row.submissionId === detail.submissionId
    );
    if (sourceIndex < 0) return;
    const visibleIndex = () => displayedRows.findIndex(row => row.index === sourceIndex);
    if (visibleIndex() < 0 && search.value) {
      search.value = '';
      render();
      $('#benchmark-count').textContent += ' · Search cleared to show the selected result';
    }
    highlightRow(visibleIndex(), { center: true });
  });

  table.addEventListener('click', event => {
    const button = event.target.closest('[data-sort]');
    if (button) { const keyboard = event.detail === 0; descending = sort === button.dataset.sort ? !descending : true; sort = button.dataset.sort; render({ preserveSortFocus: keyboard }); return; }
    const onMountain = event.target.closest('[data-show-mountain]');
    if (onMountain) {
      const row = sourceFor().rows[displayedRows[Number(onMountain.dataset.showMountain)].index];
      document.dispatchEvent(new CustomEvent('humano:show-mountain', { detail: { ...row, protocol, split } }));
      return;
    }
    const model = event.target.closest('[data-detail]');
    if (model) openDetails(displayedRows[Number(model.dataset.detail)], model);
  });
  function profileMarkup(row) {
    const columns = sourceFor().columns;
    const values = columns.map((_, i) => row.scores?.[i]);
    const n = columns.length, cx = 180, cy = 126, radius = 86;
    const point = (i, fraction) => [cx + radius * fraction * Math.sin(i * 2 * Math.PI / n), cy - radius * fraction * Math.cos(i * 2 * Math.PI / n)];
    const coords = (i, f) => point(i, f).map(v => v.toFixed(2)).join(',');
    const grid = [0.25, 0.5, 0.75, 1].map(f => `<polygon class="profile-grid" points="${columns.map((_, i) => coords(i, f)).join(' ')}"/>`).join('');
    const axes = columns.map((name, i) => {
      const [x, y] = point(i, 1.20); const dx = x - cx;
      return `<line class="profile-grid" x1="${cx}" y1="${cy}" x2="${point(i, 1)[0]}" y2="${point(i, 1)[1]}"/><text class="profile-label" x="${x}" y="${y + 3}" text-anchor="${Math.abs(dx) < 1 ? 'middle' : dx > 0 ? 'start' : 'end'}">${esc(name)}</text>`;
    }).join('');
    const ticks = [25, 50, 75, 100].map(v => `<text class="profile-tick" x="${cx + 4}" y="${cy - radius * v / 100 + 3}">${v}</text>`).join('');
    const polygon = n >= 3 && values.every(score) ? `<polygon class="profile-polygon" points="${values.map((v,i) => coords(i, v/100)).join(' ')}"/>` : '';
    const dots = values.map((v,i) => score(v) ? `<circle class="profile-dot" cx="${point(i, v/100)[0]}" cy="${point(i, v/100)[1]}" r="3"><title>${esc(columns[i])}: ${format(v)}%</title></circle>` : '').join('');
    return `<section class="model-profile" aria-label="${split === 'id' ? 'Capability' : 'Generalization'} profile"><div class="profile-heading"><div><h3>${split === 'id' ? 'Capability profile' : 'Generalization profile'}</h3><p>${split === 'id' ? 'Suite-level' : 'Distribution-shift-level'} success rate (%)</p></div><div class="profile-average"><strong>${format(row.reportedAverage)}${score(row.reportedAverage) ? '%' : ''}</strong><span>${averageName()}</span>${split === 'id' && score(row.suiteAverage) ? `<small class="suite-average">Suite: ${format(row.suiteAverage)}%</small>` : ''}</div></div>${n >= 3 ? `<svg class="profile-chart" viewBox="0 0 360 252" role="img" aria-label="Aggregate success rates on a fixed zero to 100 percent scale">${grid}${axes}${ticks}${polygon}${dots}</svg>` : ''}<div class="profile-values">${columns.map((name,i) => `<div><span>${esc(name)}</span><b>${format(values[i])}${score(values[i]) ? '%' : ''}</b></div>`).join('')}</div>${values.every(score) ? '' : '<p class="profile-note">Incomplete results: missing scores are not plotted as zero.</p>'}</section>`;
  }
  function openDetails(row, trigger) {
    if (!row) return;
    detailTrigger = trigger;
    $('#detail-title').innerHTML = modelName(row);
    const modelPaper = link(row.modelPaper || origin(row).modelPaper, 'Read paper');
    const links = [link(row.modelUrl, 'Model website'), link(row.paper === reportUrl ? null : row.paper, 'Evaluation report'), link(row.code, 'Code'), link(row.checkpoint, 'Checkpoint')].filter(Boolean);
    $('#detail-content').innerHTML = `${profileMarkup(row)}<dl>${modelPaper ? `<div><dt>Paper / technical report</dt><dd>${modelPaper}</dd></div>` : ''}<div><dt>${origin(row).kind === "implementation" ? "Implementation reference" : "Model origin"}</dt><dd>${esc(origin(row).fullName || origin(row).name || "Not provided")} ${link(origin(row).source, "Source")}</dd></div><div><dt>Contributor</dt><dd>${esc(contributor(row) || 'Not provided')}</dd></div><div><dt>Result date</dt><dd>${esc(dateText(row.date))}</dd></div><div><dt>Protocol</dt><dd>${protocolName(protocol)} · ${split === 'id' ? 'HUMANO (ID)' : 'HUMANO-Plus (OOD)'}</dd></div></dl><h3>Evaluation details</h3><p>${esc(row.details || 'No additional evaluation details provided.')}</p>${links.length ? `<div class="detail-links">${links.join('')}</div>` : ''}`;
    dialog.showModal();
  }
  $('#detail-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (detailTrigger?.isConnected) detailTrigger.focus(); });

  function renderUpdates() {
    const entries = [...updatesFeed].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const feed = $('#benchmark-updates');
    const hint = $('#updates-scroll-hint');
    const validSplits = update => [...new Set((update.splits || []).filter(value => ['id','ood'].includes(value)))];
    const targetExists = (update, value) => {
      const source = update.protocol === 'per-suite' ? (value === 'id' ? published.idResults : published.oodResults) : update.protocol === 'joint' ? benchmark.joint?.[value] : null;
      return !!update.model && !!source?.rows?.some(row => row.model === update.model);
    };
    const entry = (update, index) => {
      const splits = validSplits(update);
      const target = splits.find(value => targetExists(update, value));
      const title = target ? `<button class="update-model-link" data-update-model="${index}" data-update-split="${target}" type="button">${modelName(update)} ↗</button>` : `<strong>${esc(update.displayTitle || update.title || update.model || '')}</strong>`;
      const hasScores = splits.some(value => score(update.averages?.[value]));
      const tags = splits.map(value => {
        const name = value === 'id' ? 'HUMANO' : 'HUMANO-Plus';
        const average = update.averages?.[value];
        const content = `<i aria-hidden="true"></i>${name}${score(average) ? ` <b>${format(average)}%</b>` : ''}`;
        return targetExists(update, value) ? `<button class="update-split ${value}" type="button" data-update-model="${index}" data-update-split="${value}" aria-label="${esc(`View ${update.model} in ${name} leaderboard`)}">${content}</button>` : `<span class="update-split ${value}">${content}</span>`;
      });
      const meta = `${update.protocol ? `<span class="update-protocol">${esc(protocolName(update.protocol))}</span>` : ''}${hasScores ? '' : tags.join('')}${update.organization ? `<span class="update-team">${esc(update.organization)}</span>` : ''}`;
      return `<article class="benchmark-update"><time datetime="${esc(update.date)}">${esc(String(update.date || '').replaceAll('-', '.'))}</time><div class="update-content"><div class="update-title-line"><span class="update-type">${esc(updateType(update.type))}</span><span class="update-separator" aria-hidden="true">·</span>${title}${link(update.url === reportUrl ? null : update.url, 'Source')}</div>${hasScores ? `<div class="update-scores">${tags.join('')}</div>` : ''}${update.description ? `<p>${esc(update.description)}</p>` : ''}${meta ? `<div class="update-meta">${meta}</div>` : ''}</div></article>`;
    };
    feed.innerHTML = entries.length ? entries.map(entry).join('') : '<p class="updates-empty">No updates yet.</p>';
    feed.scrollTop = 0;
    function syncHint() {
      const overflow = feed.scrollHeight > feed.clientHeight + 1;
      feed.tabIndex = overflow ? 0 : -1;
      hint.hidden = !overflow;
      if (overflow) hint.textContent = feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 2 ? 'Scroll for newer updates ↑' : 'Scroll for more updates ↓';
    }
    feed.addEventListener('scroll', syncHint, {passive:true});
    if ('ResizeObserver' in window) new ResizeObserver(syncHint).observe(feed);
    window.addEventListener('resize', syncHint, {passive:true});
    syncHint();
    feed.onclick = event => {
      const button = event.target.closest('[data-update-model]'); if (!button) return;
      const update = entries[Number(button.dataset.updateModel)];
      search.value = '';
      selectBoard({ protocol: update.protocol, split: button.dataset.updateSplit }, { reset: true });
      const index = displayedRows.findIndex(row => row.model === update.model);
      $('#leaderboard').scrollIntoView({block:'start'});
      if (index >= 0) highlightRow(index);
    };
  }
  const menu = $('#mobile-menu');
  menu.addEventListener('click', () => { const opened = $('.main-nav').classList.toggle('is-open'); menu.setAttribute('aria-expanded', String(opened)); menu.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation'); });
  render();
  renderUpdates();
})();
