import type { RawStockMetrics } from '../../shared/types.ts';
import { average, higherIsBetter, lowerIsBetter, sweetSpot } from './utils.ts';

export interface SmileResult {
  score: number;
  breakdown: Record<string, number>;
}

/** SMILE: Small size, Medium experience, Integrity, Low leverage, Edge/niche. */
export function scoreSmile(m: RawStockMetrics): SmileResult {
  const small = sweetSpot(m.marketCapCr, 500, 5_000, 50_000);
  const mediumExperience = average([
    higherIsBetter(m.returnOnEquity, 12, 25),
    higherIsBetter(m.roceProxy, 12, 22),
  ]);
  const integrity = average([
    higherIsBetter(m.profitMargin, 5, 18),
    lowerIsBetter(m.debtToEquity, 0.3, 2.5),
  ]);
  const lowLeverage = lowerIsBetter(m.debtToEquity, 0.2, 1.8);
  const edge = average([
    higherIsBetter(m.operatingMargin, 8, 22),
    higherIsBetter(m.returnOnAssets, 4, 12),
  ]);

  const breakdown = {
    small,
    mediumExperience,
    integrity,
    lowLeverage,
    edge,
  };
  return { score: average(Object.values(breakdown)), breakdown };
}
