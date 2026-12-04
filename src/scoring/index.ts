import type {
  FactorBreakdown,
  FactorScores,
  RawStockMetrics,
  ScoredStock,
  Weights,
} from '../../shared/types.ts';
import { scoreAnimalInstinct } from './animalInstinct.ts';
import { scoreKpc } from './kpc.ts';
import { scoreManagement } from './management.ts';
import { scoreRise } from './rise.ts';
import { scoreSmile } from './smile.ts';
import { scoreStoryVsMoney } from './storyVsMoney.ts';
import { clamp } from './utils.ts';

export function scoreStock(
  metrics: RawStockMetrics,
  weights: Weights,
): ScoredStock {
  const smile = scoreSmile(metrics);
  const rise = scoreRise(metrics);
  const kpc = scoreKpc(metrics);
  const managementTier = scoreManagement(metrics);
  const storyVsMoney = scoreStoryVsMoney(metrics);
  const animalInstinct = scoreAnimalInstinct(metrics);

  const factors: FactorScores = {
    smile: clamp(smile.score),
    rise: clamp(rise.score),
    kpc: clamp(kpc.score),
    managementTier: clamp(managementTier.score),
    storyVsMoney: clamp(storyVsMoney.score),
    animalInstinct: clamp(animalInstinct.score),
  };

  const breakdown: FactorBreakdown = {
    smile: smile.breakdown,
    rise: rise.breakdown,
    kpc: kpc.breakdown,
    managementTier: managementTier.breakdown,
    storyVsMoney: storyVsMoney.breakdown,
    animalInstinct: animalInstinct.breakdown,
  };

  const growthIndex = clamp(
    factors.smile * weights.smile +
      factors.rise * weights.rise +
      factors.kpc * weights.kpc +
      factors.managementTier * weights.managementTier +
      factors.storyVsMoney * weights.storyVsMoney +
      factors.animalInstinct * weights.animalInstinct,
  );

  return { metrics, factors, breakdown, growthIndex };
}

export function scoreStocks(
  metricsList: RawStockMetrics[],
  weights: Weights,
): ScoredStock[] {
  return metricsList.map((m) => scoreStock(m, weights));
}
