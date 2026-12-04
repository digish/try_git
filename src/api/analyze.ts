import type { ScoredStock, Weights } from '../../shared/types.ts';

export interface AnalyzeResponse {
  results: ScoredStock[];
  weights: Weights;
}

export async function analyzeSymbols(
  symbols: string[],
  weights: Weights,
): Promise<AnalyzeResponse> {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ symbols, weights }),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error ?? `Request failed (${res.status})`);
  }

  return res.json() as Promise<AnalyzeResponse>;
}
