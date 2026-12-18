// Visual reference points at 0, 20, 40, 60, 80 and 100 percent.
const lighting = [
  { fogHeight: 59, fogOpacity: 0.45, summitLight: 0 },
  { fogHeight: 48, fogOpacity: 0.34, summitLight: 0.035 },
  { fogHeight: 37, fogOpacity: 0.23, summitLight: 0.12 },
  { fogHeight: 28, fogOpacity: 0.13, summitLight: 0.29 },
  { fogHeight: 18, fogOpacity: 0.055, summitLight: 0.52 },
  { fogHeight: 9, fogOpacity: 0, summitLight: 0.8 },
];

export function progressLighting(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    return { fogHeight: 0, fogOpacity: 0, summitLight: 0 };
  }
  const step = score / 20;
  const index = Math.floor(step);
  const from = lighting[index];
  const to = lighting[Math.min(index + 1, 5)];
  const mix = (a, b) => a + (b - a) * (step - index);
  return {
    fogHeight: mix(from.fogHeight, to.fogHeight),
    fogOpacity: mix(from.fogOpacity, to.fogOpacity),
    summitLight: mix(from.summitLight, to.summitLight),
  };
}
