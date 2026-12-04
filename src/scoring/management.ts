import type { RawStockMetrics } from '../../shared/types.ts';
import { average, higherIsBetter } from './utils.ts';

export interface ManagementResult {
  score: number;
  breakdown: Record<string, number>;
}

/** Three-tier management: promoter depth, insider alignment, professional execution. */
export function scoreManagement(m: RawStockMetrics): ManagementResult {
  const promoterTier = higherIsBetter(m.promoterHoldingPct, 30, 60);
  const professionalTier = average([
    higherIsBetter(m.returnOnEquity, 12, 22),
    higherIsBetter(m.currentRatio, 1.2, 2.5),
  ]);
  const boardDepth = average([
    higherIsBetter(m.insiderHoldingPct, 15, 45),
    higherIsBetter(m.roceProxy, 12, 20),
  ]);

  const breakdown = { promoterTier, professionalTier, boardDepth };
  return { score: average(Object.values(breakdown)), breakdown };
}
