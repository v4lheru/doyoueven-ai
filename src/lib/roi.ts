export function estimate([runs, minutes, share, rate, build, upkeep]: number[]) {
  const hours = (runs * minutes * share) / 6000;
  const monthly = hours * rate - upkeep;
  const cost = build + 12 * upkeep;
  const net = monthly * 12 - build;
  return {
    hours,
    monthly,
    net,
    roi: cost ? (net / cost) * 100 : null,
    payback: monthly > 0 ? build / monthly : null,
  };
}
