export interface RawStockMetrics {
  symbol: string;
  name: string;
  currency: string;
  exchange: string;
  sector: string;
  industry: string;
  marketCapCr: number | null;
  debtToEquity: number | null;
  currentRatio: number | null;
  returnOnEquity: number | null;
  returnOnAssets: number | null;
  roceProxy: number | null;
  profitMargin: number | null;
  operatingMargin: number | null;
  revenueGrowth: number | null;
  earningsGrowth: number | null;
  trailingPe: number | null;
  forwardPe: number | null;
  pegRatio: number | null;
  priceToBook: number | null;
  priceToSales: number | null;
  promoterHoldingPct: number | null;
  insiderHoldingPct: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  currentPrice: number | null;
  avgVolume: number | null;
  beta: number | null;
  fetchedAt: string;
}

export interface FactorScores {
  smile: number;
  rise: number;
  kpc: number;
  managementTier: number;
  storyVsMoney: number;
  animalInstinct: number;
}

export interface FactorBreakdown {
  smile: Record<string, number>;
  rise: Record<string, number>;
  kpc: Record<string, number>;
  managementTier: Record<string, number>;
  storyVsMoney: Record<string, number>;
  animalInstinct: Record<string, number>;
}

export interface ScoredStock {
  metrics: RawStockMetrics;
  factors: FactorScores;
  breakdown: FactorBreakdown;
  growthIndex: number;
  error?: string;
}

export interface Weights {
  smile: number;
  rise: number;
  kpc: number;
  managementTier: number;
  storyVsMoney: number;
  animalInstinct: number;
}

export const DEFAULT_WEIGHTS: Weights = {
  smile: 0.2,
  rise: 0.2,
  kpc: 0.15,
  managementTier: 0.15,
  storyVsMoney: 0.15,
  animalInstinct: 0.15,
};

export type FactorKey = keyof FactorScores;

export const FACTOR_LABELS: Record<FactorKey, string> = {
  smile: 'SMILE',
  rise: 'RISE',
  kpc: 'KPC',
  managementTier: '3-Tier Mgmt',
  storyVsMoney: 'Story vs ₹',
  animalInstinct: 'Animal Instinct',
};