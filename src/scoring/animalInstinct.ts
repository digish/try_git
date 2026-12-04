import type { RawStockMetrics } from '../../shared/types.ts';
import { average, clamp, higherIsBetter } from './utils.ts';

export interface AnimalInstinctResult {
  score: number;
  breakdown: Record<string, number>;
}

/** Momentum, insider conviction, and liquidity heuristics. */
export function scoreAnimalInstinct(m: RawStockMetrics): AnimalInstinctResult {
  const momentum = priceVs52WeekRange(m);
  const insiderConviction = higherIsBetter(m.insiderHoldingPct, 18, 48);
  const liquidity = higherIsBetter(m.avgVolume, 100_000, 2_000_000);

  const breakdown = { momentum, insiderConviction, liquidity };
  return { score: average(Object.values(breakdown)), breakdown };
}

function priceVs52WeekRange(m: RawStockMetrics): number {
  const { currentPrice, fiftyTwoWeekHigh, fiftyTwoWeekLow } = m;
  if (
    currentPrice == null ||
    fiftyTwoWeekHigh == null ||
    fiftyTwoWeekLow == null ||
    fiftyTwoWeekHigh <= fiftyTwoWeekLow
  ) {
    return 45;
  }
  const pos =
    (currentPrice - fiftyTwoWeekLow) / (fiftyTwoWeekHigh - fiftyTwoWeekLow);
  if (pos >= 0.55 && pos <= 0.88) return 90;
  if (pos >= 0.35 && pos < 0.55) return 75;
  if (pos > 0.88) return clamp(70 - (pos - 0.88) * 200);
  return clamp(50 + pos * 40);
}
