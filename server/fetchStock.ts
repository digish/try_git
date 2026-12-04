import YahooFinance from 'yahoo-finance2';
import type { RawStockMetrics } from '../shared/types.ts';

const yahooFinance = new YahooFinance();

const QUOTE_MODULES = [
  'price',
  'summaryProfile',
  'summaryDetail',
  'defaultKeyStatistics',
  'financialData',
] as const;

function toNseSymbol(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\.(NS|BO)$/i, '');
  return `${cleaned}.NS`;
}

function pct(value: number | undefined | null): number | null {
  if (value == null || Number.isNaN(value)) return null;
  return value * 100;
}

function num(value: number | undefined | null): number | null {
  if (value == null || Number.isNaN(value)) return null;
  return value;
}

function marketCapCr(marketCap: number | undefined | null, currency?: string): number | null {
  if (marketCap == null) return null;
  // Yahoo returns INR for NSE; value is in rupees → crore = / 1e7
  if (currency === 'INR' || currency == null) return marketCap / 1e7;
  return marketCap / 1e7;
}

export async function fetchStockMetrics(symbol: string): Promise<RawStockMetrics> {
  const nse = toNseSymbol(symbol);
  const baseSymbol = nse.replace(/\.NS$/, '');

  try {
    const result = await yahooFinance.quoteSummary(nse, {
      modules: [...QUOTE_MODULES],
    });

    const profile = result.summaryProfile;
    const detail = result.summaryDetail;
    const stats = result.defaultKeyStatistics;
    const fin = result.financialData;
    const price = result.price;

    const currency = price?.currency ?? profile?.currency ?? 'INR';

    return {
      symbol: baseSymbol,
      name: price?.shortName ?? price?.longName ?? baseSymbol,
      currency,
      exchange: price?.exchangeName ?? profile?.exchange ?? 'NSE',
      sector: profile?.sector ?? '—',
      industry: profile?.industry ?? '—',
      marketCapCr: marketCapCr(
        num(detail?.marketCap?.raw ?? stats?.marketCap?.raw ?? price?.marketCap?.raw),
        currency,
      ),
      debtToEquity: num(fin?.debtToEquity?.raw ?? stats?.debtToEquity?.raw),
      currentRatio: num(stats?.currentRatio?.raw ?? fin?.currentRatio?.raw),
      returnOnEquity: pct(stats?.returnOnEquity?.raw ?? fin?.returnOnEquity?.raw),
      returnOnAssets: pct(stats?.returnOnAssets?.raw),
      roceProxy: pct(fin?.returnOnEquity?.raw ?? stats?.returnOnEquity?.raw),
      profitMargin: pct(fin?.profitMargins?.raw ?? stats?.profitMargins?.raw),
      operatingMargin: pct(fin?.operatingMargins?.raw ?? stats?.operatingMargins?.raw),
      revenueGrowth: pct(fin?.revenueGrowth?.raw),
      earningsGrowth: pct(fin?.earningsGrowth?.raw ?? stats?.earningsQuarterlyGrowth?.raw),
      trailingPe: num(detail?.trailingPE?.raw ?? stats?.trailingPE?.raw),
      forwardPe: num(detail?.forwardPE?.raw ?? stats?.forwardPE?.raw),
      pegRatio: num(stats?.pegRatio?.raw),
      priceToBook: num(detail?.priceToBook?.raw ?? stats?.priceToBook?.raw),
      priceToSales: num(detail?.priceToSalesTrailing12Months?.raw ?? stats?.priceToSalesTrailing12Months?.raw),
      promoterHoldingPct: pct(stats?.heldPercentInsiders?.raw),
      insiderHoldingPct: pct(stats?.heldPercentInsiders?.raw),
      fiftyTwoWeekHigh: num(detail?.fiftyTwoWeekHigh?.raw ?? price?.fiftyTwoWeekHigh?.raw),
      fiftyTwoWeekLow: num(detail?.fiftyTwoWeekLow?.raw ?? price?.fiftyTwoWeekLow?.raw),
      currentPrice: num(price?.regularMarketPrice?.raw ?? detail?.regularMarketPrice?.raw),
      avgVolume: num(detail?.averageVolume?.raw ?? price?.averageDailyVolume10Day?.raw),
      beta: num(detail?.beta?.raw ?? stats?.beta?.raw),
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return emptyMetrics(baseSymbol);
  }
}

function emptyMetrics(baseSymbol: string): RawStockMetrics {
  return {
    symbol: baseSymbol,
    name: baseSymbol,
    currency: 'INR',
    exchange: 'NSE',
    sector: '—',
    industry: '—',
    marketCapCr: null,
    debtToEquity: null,
    currentRatio: null,
    returnOnEquity: null,
    returnOnAssets: null,
    roceProxy: null,
    profitMargin: null,
    operatingMargin: null,
    revenueGrowth: null,
    earningsGrowth: null,
    trailingPe: null,
    forwardPe: null,
    pegRatio: null,
    priceToBook: null,
    priceToSales: null,
    promoterHoldingPct: null,
    insiderHoldingPct: null,
    fiftyTwoWeekHigh: null,
    fiftyTwoWeekLow: null,
    currentPrice: null,
    avgVolume: null,
    beta: null,
    fetchedAt: new Date().toISOString(),
  };
}

export async function fetchMany(symbols: string[]): Promise<RawStockMetrics[]> {
  const unique = [...new Set(symbols.map((s) => s.trim().toUpperCase()).filter(Boolean))];
  return Promise.all(unique.map((s) => fetchStockMetrics(s)));
}
