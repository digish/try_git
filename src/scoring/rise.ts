import type { RawStockMetrics } from '../../shared/types.ts';
import { average, higherIsBetter, lowerIsBetter } from './utils.ts';

export interface RiseResult {
  score: number;
  breakdown: Record<string, number>;
}

/** RISE: Revenue quality, Industry strength, Scalability, Earnings visibility. */
export function scoreRise(m: RawStockMetrics): RiseResult {
  const revenue = higherIsBetter(m.revenueGrowth, 8, 25);
  const industry = average([
    higherIsBetter(m.operatingMargin, 10, 20),
    higherIsBetter(m.profitMargin, 6, 15),
  ]);
  const scalability = average([
    higherIsBetter(m.earningsGrowth, 10, 30),
    sweetSpotMidCap(m.marketCapCr),
  ]);
  const earningsVisibility = average([
    lowerIsBetter(m.forwardPe, 18, 45),
    higherIsBetter(m.earningsGrowth, 8, 22),
  ]);

  const breakdown = { revenue, industry, scalability, earningsVisibility };
  return { score: average(Object.values(breakdown)), breakdown };
}

function sweetSpotMidCap(cap: number | null): number {
  if (cap == null) return 45;
  if (cap >= 1_000 && cap <= 80_000) return 85;
  if (cap < 1_000) return 70;
  return 55;
}
