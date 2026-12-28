import './mountain.css';
import './mountain-weather.css';
import './mountain-progress.css';
import { progressLighting } from './mountain-progress.js';
import {
  rankings,
  altitude,
  labelLimit,
  placePoints,
  labelBox,
  submissionKey,
  isNewModel,
} from './mountain-layout.js';

const root = document.getElementById('mountain');
const map = /** @type {HTMLElement} */ (root.querySelector('.mount-map'));
const leader = /** @type {HTMLOutputElement} */ (root.querySelector('.mount-leader'));
const card = /** @type {HTMLDivElement} */ (root.querySelector('.mount-card'));
const caption = document.querySelector('.mount-caption');
const motionButton = /** @type {HTMLButtonElement} */ (document.querySelector('.mount-motion'));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const data = window.HUMANO_LEADERBOARD_DATA;
const format = (value) => (value == null ? '—' : value.toFixed(1) + '%');
const name = (r) => [r.model, r.version].filter(Boolean).join(' ');
const summary = (r) => name(r) + ', ID Avg ' + format(r.id) + ', OOD Avg ' + format(r.ood);
let { protocol, split: face } = document.body.dataset;
root.dataset.view = face;
let visible = false,
  pinned = false,
  activePoint,
  activeAnchor;
let weatherEnabled = false;
let plot;
let locations = new Map();

function updateWeather() {
  const enabled = weatherEnabled && !motion.matches;
  motionButton.disabled = motion.matches;
  motionButton.setAttribute('aria-pressed', String(enabled));
  const toggleHint = enabled ? 'Turn weather effects off' : 'Turn weather effects on';
  motionButton.title = motion.matches ? 'Weather effects disabled by reduced motion' : toggleHint;
  root.classList.toggle('weather-enabled', enabled);
  root.classList.toggle('weather-playing', enabled && visible && !document.hidden);
}

function closeCard(restoreFocus = false) {
  if (restoreFocus) activeAnchor?.focus({ preventScroll: true });
  pinned = false;
  activePoint = null;
  activeAnchor = null;
  plot?.querySelector('.mount-compare')?.remove();
  plot?.querySelector('.is-selected')?.classList.remove('is-selected');
  card.hidden = true;
}
function html(tag, parent, text) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  parent.append(el);
  return el;
}
function svg(tag, parent, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  parent.append(el);
  return el;
}
function showComparison(p, row) {
  plot.querySelector('.mount-compare')?.remove();
  plot.querySelector('.is-selected')?.classList.remove('is-selected');
  locations.get(p.members[0].key)?.pin.classList.add('is-selected');
  const other = face === 'id' ? row?.ood : row?.id;
  if (other == null) return;

  const y = altitude(other, map.getBoundingClientRect().height);
  const group = svg('g', plot, { class: 'mount-compare', 'aria-hidden': true });
  if (Math.abs(y - p.y) > 0.1) svg('line', group, { x1: p.x, x2: p.x, y1: p.y, y2: y });
  svg('circle', group, { cx: p.x, cy: y, r: 9, 'data-score': other });
}

function action(parent, text, run) {
  const button = html('button', parent, text);
  button.type = 'button';
  button.onclick = run;
  return button;
}

function showCard(p, anchor, row = p.members.length === 1 ? p.members[0] : null, focus = false) {
  card.replaceChildren();
  if (row) {
    const content = html('div', card);
    html('strong', content, name(row));
    if (row.recent) html('span', content, 'New model').className = 'mount-new';
    for (const metric of ['id', 'ood']) {
      const item = html('span', content, metric.toUpperCase() + ' Avg ');
      if (metric !== face && row[metric] != null) item.className = 'mount-compared-score';
      html('b', item, format(row[metric]));
    }
    if (row.id != null && row.ood != null) {
      const gap = Number((row.id - row.ood).toFixed(1));
      const signedGap = (gap > 0 ? '+' : '') + gap.toFixed(1);
      const difference = html('span', content, 'ID − OOD ');
      difference.className = 'mount-gap';
      html('b', difference, signedGap + ' percentage points');
    }
    if (pinned) {
      action(content, 'View in table', () => {
        closeCard();
        document.dispatchEvent(
          new CustomEvent('humano:show-result', { detail: { ...row, protocol, split: face } }),
        );
      });
      if (p.members.length > 1) action(content, 'All methods', () => showCard(p, anchor, null, true));
    }
  } else {
    html('strong', card, p.members.length + ' methods · ' + format(p.members[0].score));
    if (pinned) {
      const list = html('ul', card);
      for (const member of p.members) {
        const button = action(html('li', list), '', () => showCard(p, anchor, member, true));
        html('strong', button, name(member));
        html('span', button, 'ID ' + format(member.id) + ' · OOD ' + format(member.ood));
        if (member.recent) html('span', button, 'New model').className = 'mount-new';
      }
    }
  }
  activePoint = p;
  activeAnchor = anchor;
  showComparison(p, row);
  card.hidden = false;
  card.scrollTop = 0;
  const bounds = map.getBoundingClientRect();
  const target = anchor.closest('.mount-overflow') ? locations.get(row?.key ?? p.members[0].key)?.pin : anchor;
  const rect = (target ?? anchor).getBoundingClientRect();
  // Keep the alternate score visible if the marker and the card would overlap.
  const other = face === 'id' ? row?.ood : row?.id;
  const otherY = other == null ? p.y : altitude(other, bounds.height);
  const above = Math.min(rect.top - bounds.top, otherY - 10) - card.offsetHeight - 10;
  const below = Math.max(rect.bottom - bounds.top, otherY + 10) + 10;
  const between = Math.min(p.y, otherY) + 18;
  const fitsBetween = between + card.offsetHeight + 18 <= Math.max(p.y, otherY);
  const top = above >= 6 ? above : fitsBetween ? between : below;
  card.style.left = Math.max(6, Math.min(bounds.width - card.offsetWidth - 6, p.x - card.offsetWidth / 2)) + 'px';
  card.style.top = Math.max(6, Math.min(bounds.height - card.offsetHeight - 6, top)) + 'px';
  if (focus) card.querySelector('button')?.focus({ preventScroll: true });
}

function bind(el, p) {
  el.setAttribute(
    'aria-label',
    p.members.length === 1
      ? summary(p.members[0]) + (p.members[0].recent ? ', new model' : '')
      : `${p.members.length} methods at ${format(p.members[0].score)}`,
  );
  el.addEventListener('pointerenter', (e) => {
    if (!pinned && e.pointerType === 'mouse') showCard(p, el);
  });
  el.addEventListener('pointerleave', () => {
    if (!pinned && activePoint === p && !el.matches(':focus-visible')) closeCard();
  });
  el.addEventListener('focus', () => {
    if (!pinned) showCard(p, el);
  });
  el.addEventListener('blur', () => {
    if (!pinned && activePoint === p) closeCard();
  });
  el.addEventListener('click', () => {
    if (pinned && activePoint === p) return closeCard(true);
    pinned = true;
    showCard(p, el, undefined, true);
  });
}
function label(layer, p) {
  const r = p.members[0];
  const el = html('button', layer);
  el.type = 'button';
  el.className = 'mount-label';
  el.dataset.place = r.rank;
  html('b', el, r.rank);
  const origin = data.modelOrigins?.[r.model];
  const icon = html('span', el, '◇');
  if (/^assets\/model-logos\/[\w.-]+\.(svg|png|webp|jpg|jpeg)$/i.test(origin?.logo)) {
    const img = html('img', icon);
    img.alt = '';
    img.onerror = () => img.remove();
    img.src = origin.logo;
  }
  const text = html('span', el, name(r));
  if (origin?.displaySymbol && origin.displaySubscript && !r.version) {
    text.textContent = origin.displaySymbol;
    html('sub', text, origin.displaySubscript);
  }
  html('strong', el, format(r.score));
  bind(el, p);
  return el;
}
function renderProgress(bestScore) {
  const { fogHeight, fogOpacity, summitLight } = progressLighting(bestScore);
  map.style.setProperty('--score-fog-height', fogHeight + '%');
  map.style.setProperty('--score-fog-opacity', String(fogOpacity));
  map.style.setProperty('--score-summit-light', String(summitLight));
  leader.value = bestScore == null ? '' : 'Best ' + format(bestScore);
  leader.hidden = bestScore == null;
}

function render(fade = false) {
  closeCard();
  const { width: w, height: h } = map.getBoundingClientRect();
  const now = Date.now();
  const rows = rankings(data, protocol, face).map((row) => ({
    ...row,
    recent: isNewModel(data.updatesFeed ?? [], protocol, face, row, now),
  }));
  renderProgress(rows[0]?.score);
  locations = new Map();
  caption.textContent =
    rows.length +
    (rows.length === 1 ? ' model · ' : ' models · ') +
    (face === 'id' ? '100 tasks' : '100 tasks × 7 shifts');
  const old = map.querySelector('.mount-layer:not(.outgoing)');
  map.querySelector('.outgoing')?.remove();
  if (old && fade) {
    old.setAttribute('inert', '');
    old.classList.add('outgoing');
    old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'forwards' }).onfinish = () =>
      old.remove();
  } else old?.remove();
  const layer = html('div', map);
  layer.className = 'mount-layer';
  plot = svg('svg', layer, { width: w, height: h });
  for (const value of [0, 20, 40, 60, 80, 100]) {
    const y = altitude(value, h);
    svg('text', plot, { x: 36, y, 'text-anchor': 'end', dy: 4, class: 'mount-tick' }).textContent = value + '%';
    svg('line', plot, { x1: 40, x2: 48, y1: y, y2: y, stroke: 'white' });
  }
  if (!rows.length)
    html(
      'p',
      layer,
      'No ' + (protocol === 'joint' ? 'Joint' : 'Per-Suite') + ' ' + face.toUpperCase() + ' results available.',
    ).className = 'mount-empty';
  const points = placePoints(rows, w, h);
  const leaders = svg('g', plot, { 'aria-hidden': true });
  root.querySelector('.mount-overflow')?.remove();
  const overflow = html('div', root);
  overflow.className = 'mount-overflow';
  const labels = points.slice(0, labelLimit(w)).map((p) => label(layer, p));
  const sizes = labels.map((el) => [el.offsetWidth, el.offsetHeight]);
  const boxes = [];
  for (const [i, el] of labels.entries()) {
    const p = points[i];
    const box = labelBox(p, ...sizes[i], points, boxes, w, h);
    if (!box) {
      overflow.append(el);
      continue;
    }
    boxes.push(box);
    el.style.left = box.x + 'px';
    el.style.top = box.y + 'px';
    svg('line', leaders, { x1: p.x, y1: p.y, x2: box.to.x, y2: box.to.y });
  }
  for (const [i, p] of points.entries()) {
    const { x: cx, y: cy, members } = p;
    const count = members.length;
    const dense = w < 600 && points.length > 40;
    const r = count > 1 ? 11 : dense ? (i < 3 ? 4 : 3) : i === 0 ? 7 : i < 3 ? 6 : 4.5;
    if (!i) svg('circle', plot, { cx, cy, r: 13, class: 'mount-halo' });
    svg('circle', plot, { cx, cy, r, class: 'mount-dot' });
    const recent = members.some((row) => row.recent);
    if (recent) svg('circle', plot, { cx, cy, r: r + 4, class: 'mount-new-halo', 'aria-hidden': true });
    const pin = svg('circle', plot, {
      cx,
      cy,
      r: dense ? 5 : 12,
      class: recent ? 'mount-pin is-new' : 'mount-pin',
      role: 'button',
      tabindex: 0,
      'data-score': members[0].score,
      'data-count': count,
    });
    bind(pin, p);
    for (const row of members) locations.set(row.key, { point: p, pin, row });
    pin.addEventListener('keydown', (e) => {
      if (['Enter', ' '].includes(e.key)) {
        e.preventDefault();
        pin.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
    if (count > 1)
      svg('text', plot, { x: cx, y: cy, dy: 4, 'text-anchor': 'middle', class: 'mount-number' }).textContent =
        count;
  }
  if (fade) layer.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 350, duration: 550, fill: 'backwards' });
}
document.addEventListener('humano:board-change', (/** @type {CustomEvent} */ { detail }) => {
  const fade = detail.split !== face && !motion.matches;
  ({ protocol, split: face } = detail);
  root.dataset.view = face;
  render(fade);
});
motionButton.onclick = () => {
  weatherEnabled = !weatherEnabled;
  updateWeather();
};
document.addEventListener('humano:show-mountain', (/** @type {CustomEvent} */ { detail }) => {
  if (detail.protocol !== protocol || detail.split !== face) return;
  const location = locations.get(submissionKey(protocol, detail));
  if (!location) return;
  pinned = true;
  map.scrollIntoView({ block: 'center', behavior: 'instant' });
  showCard(location.point, location.pin, location.row, true);
});
document.addEventListener('visibilitychange', updateWeather);
document.addEventListener('pointerdown', (e) => {
  if (!card.hidden && e.target instanceof Element && !e.target.closest('.mount-pin,.mount-label,.mount-card'))
    closeCard();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !card.hidden) closeCard(pinned);
});
motion.addEventListener('change', updateWeather);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateWeather();
}).observe(root);
new ResizeObserver(() => render()).observe(map);
document.fonts.ready.then(() => render());
render();
updateWeather();
