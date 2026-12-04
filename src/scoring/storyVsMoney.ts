import type { RawStockMetrics } from '../../shared/types.ts';
import { average, higherIsBetter, lowerIsBetter } from './utils.ts';

export interface StoryVsMoneyResult {
  score: number;
  breakdown: Record<string, number>;
}

/** Growth story strength vs valuation already priced in. */
export function scoreStoryVsMoney(m: RawStockMetrics): StoryVsMoneyResult {
  const story = average([
    higherIsBetter(m.revenueGrowth, 12, 30),
    higherIsBetter(m.earningsGrowth, 12, 35),
  ]);
  const moneyOnTable = average([
    lowerIsBetter(m.trailingPe, 22, 55),
    lowerIsBetter(m.priceToSales, 2, 12),
  ]);
  const pegBalance = lowerIsBetter(m.pegRatio, 0.8, 2.5);

  const breakdown = { story, moneyOnTable, pegBalance };
  return { score: average(Object.values(breakdown)), breakdown };
}
