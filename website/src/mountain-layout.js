export const submissionKey = (protocol, row) =>
  JSON.stringify([protocol, row.model, row.version, row.submissionId]);

const NEW_MODEL_DAYS = 14;

export function isNewModel(updates, protocol, face, row, now = Date.now()) {
  return updates.some((entry) => {
    const age = now - Date.parse(entry.date + 'T00:00:00Z');
    return (
      entry.type === 'NEW MODEL' &&
      entry.protocol === protocol &&
      entry.splits?.includes(face) &&
      entry.model === row.model &&
      (entry.version == null || entry.version === row.version) &&
      (entry.submissionId == null || entry.submissionId === row.submissionId) &&
      age >= 0 &&
      age < NEW_MODEL_DAYS * 86400000
    );
  });
}

function valid(value) {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function rankings(data, protocol, face) {
  const boards =
    protocol === 'joint' ? data.benchmark.joint : { id: data.published.idResults, ood: data.published.oodResults };
  const key = (row) => submissionKey(protocol, row);
  // Separately published splits may share a comparison ID. Keep submission IDs for navigation.
  const comparisonKey = (row) => row.comparisonId
    ? JSON.stringify([protocol, row.model, row.version, 'comparison', row.comparisonId])
    : key(row);
  function complete(board) {
    return board.rows.filter((row) => {
      const values = [row.reportedAverage, ...(row.scores ?? [])];
      if (values.some((v) => v != null && !valid(v)))
        console.warn('Invalid leaderboard score', protocol, row.model);
      return valid(row.reportedAverage) && board.columns.every((_, i) => valid(row.scores?.[i]));
    });
  }
  const other = new Map(complete(boards[face === 'id' ? 'ood' : 'id']).map((r) => [comparisonKey(r), r.reportedAverage]));
  const sorted = complete(boards[face])
    .map((row) => {
      const paired = other.get(comparisonKey(row)) ?? null;
      const score = row.reportedAverage;
      return {
        key: key(row),
        model: row.model,
        version: row.version,
        submissionId: row.submissionId,
        score,
        id: face === 'id' ? score : paired,
        ood: face === 'ood' ? score : paired,
      };
    })
    .sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
  return sorted.map((r) => ({ ...r, rank: 1 + sorted.findIndex((o) => o.score === r.score) }));
}

export const altitude = (score, h) => h * 0.96 - (h * 0.816 * score) / 100;
const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
export const labelLimit = (w) => (w >= 1080 ? 10 : 8);

export function placePoints(rows, w, h) {
  const points = [];
  for (const [i, row] of rows.entries()) {
    const y = altitude(row.score, h);
    const span = Math.max(0.07, Math.min(0.44, (100 - row.score) * 0.0056));
    const left = Math.max(57, w * (0.502 - span)),
      right = Math.min(w - 20, w * (0.502 + span));
    const preferred = [0.5, 0.17, 0.84, 0.34, 0.67, 0.06, 0.92, 0.48][i % 8];
    const target = left + preferred * (right - left);
    const near = points.filter((p) => Math.abs(p.y - y) < 32);
    let x = target,
      best = -Infinity;
    for (let j = 0; j <= Math.ceil((right - left) / 4); j++) {
      const candidate = j === 0 ? target : Math.min(right, left + 4 * j);
      const distance = Math.min(32, ...near.map((p) => Math.hypot(p.x - candidate, p.y - y)));
      const merit = distance - (Math.abs(target - candidate) / w) * 3;
      if (merit > best) {
        best = merit;
        x = candidate;
      }
    }
    const tied = near.filter((p) => p.members[0].score === row.score);
    if (tied.some((p) => Math.abs(p.x - x) < 26)) {
      const group = tied.reduce((a, b) => (a.members.length <= b.members.length ? a : b));
      points[points.indexOf(group)] = { ...group, members: [...group.members, row] };
    } else points.push({ x, y, members: [row] });
  }
  return points;
}

function crosses({ from, to }, box) {
  const start = Math.max(Math.min(from.y, to.y), box.y - 2);
  const end = Math.min(Math.max(from.y, to.y), box.y + box.height + 2);
  if (start > end) return false;
  const at = (y) => from.x + ((to.x - from.x) * (y - from.y)) / (to.y - from.y);
  return Math.max(at(start), at(end)) > box.x - 2 && Math.min(at(start), at(end)) < box.x + box.width + 2;
}

export function labelBox(p, width, height, points, boxes, w, h) {
  const minX = 48,
    maxX = w - width - 7;
  for (let step = 0; step <= h / 10; step++) {
    for (const sign of [-1, 1]) {
      const y = p.y + sign * (height / 2 + 15 + step * 10) - height / 2;
      if (y < altitude(100, h) + 12 || y + height > h - 5) continue;
      for (const shift of [0, -0.28, 0.28, -0.5, 0.5, -0.7, 0.7, -0.95, 0.95]) {
        const x = clamp(p.x - width / 2 + shift * width, minX, maxX);
        if (x > maxX) continue;
        if (
          boxes.some(
            (b) => x < b.x + b.width + 6 && x + width + 6 > b.x && y < b.y + b.height + 5 && y + height + 5 > b.y,
          )
        )
          continue;
        if (points.some((q) => q.x > x - 14 && q.x < x + width + 14 && q.y > y - 14 && q.y < y + height + 14))
          continue;
        const box = {
          x,
          y,
          width,
          height,
          from: p,
          to: { x: clamp(p.x, x + 9, x + width - 9), y: y > p.y ? y : y + height },
        };
        if (boxes.some((b) => crosses(box, b) || crosses(b, box))) continue;
        return box;
      }
    }
  }
  return null;
}
