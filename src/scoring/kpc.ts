import type { RawStockMetrics } from '../../shared/types.ts';
import { average, higherIsBetter, sweetSpot } from './utils.ts';

export interface KpcResult {
  score: number;
  breakdown: Record<string, number>;
}

/** KPC: Knowledge (competence), Passion (skin in the game), Courage (growth bets). */
export function scoreKpc(m: RawStockMetrics): KpcResult {
  const knowledge = average([
    higherIsBetter(m.roceProxy, 14, 28),
    higherIsBetter(m.returnOnAssets, 5, 14),
  ]);
  const passion = average([
    higherIsBetter(m.promoterHoldingPct, 25, 55),
    higherIsBetter(m.insiderHoldingPct, 20, 50),
  ]);
  const courage = average([
    higherIsBetter(m.revenueGrowth, 10, 28),
    sweetSpot(m.beta, 0.6, 1.0, 1.8),
  ]);

  const breakdown = { knowledge, passion, courage };
  return { score: average(Object.values(breakdown)), breakdown };
}
