import { useMemo, useState } from 'react';
import { analyzeSymbols } from './api/analyze.ts';
import { FactorCharts } from './components/FactorCharts.tsx';
import { ResultsTable } from './components/ResultsTable.tsx';
import { SymbolInput } from './components/SymbolInput.tsx';
import { WeightSliders } from './components/WeightSliders.tsx';
import { DEMO_SYMBOLS } from './constants.ts';
import {
  DEFAULT_WEIGHTS,
  type FactorKey,
  type ScoredStock,
  type Weights,
} from '../shared/types.ts';
import './App.css';

type SortKey = 'growthIndex' | FactorKey | 'symbol';

function parseSymbols(text: string): string[] {
  return [
    ...new Set(
      text
        .split(/[\n,]+/)
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean),
    ),
  ];
}

export default function App() {
  const [symbolText, setSymbolText] = useState(DEMO_SYMBOLS.join('\n'));
  const [weights, setWeights] = useState<Weights>({ ...DEFAULT_WEIGHTS });
  const [rows, setRows] = useState<ScoredStock[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('growthIndex');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      let av: number | string;
      let bv: number | string;
      if (sortKey === 'symbol') {
        av = a.metrics.symbol;
        bv = b.metrics.symbol;
      } else if (sortKey === 'growthIndex') {
        av = a.growthIndex;
        bv = b.growthIndex;
      } else {
        av = a.factors[sortKey];
        bv = b.factors[sortKey];
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  const selected = sortedRows.find((r) => r.metrics.symbol === selectedSymbol) ?? null;
  const topCompare = sortedRows.slice(0, 5);

  const onSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir(key === 'symbol' ? 'asc' : 'desc');
    }
  };

  const runAnalyze = async () => {
    const symbols = parseSymbols(symbolText);
    if (symbols.length === 0) {
      setError('Add at least one symbol.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { results } = await analyzeSymbols(symbols, weights);
      setRows(results);
      const top = [...results].sort((a, b) => b.growthIndex - a.growthIndex)[0];
      setSelectedSymbol(top?.metrics.symbol ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Educational screener</p>
          <h1>Kedia SMILE Analyzer</h1>
          <p className="subtitle">
            Vijay Kedia–style factor scoring for NSE symbols. Not investment advice.
          </p>
        </div>
        <button type="button" className="primary" disabled={loading} onClick={runAnalyze}>
          {loading ? 'Analyzing…' : 'Analyze watchlist'}
        </button>
      </header>

      {error && <p className="error-banner">{error}</p>}

      <div className="layout">
        <div className="sidebar">
          <SymbolInput value={symbolText} onChange={setSymbolText} disabled={loading} />
          <WeightSliders weights={weights} onChange={setWeights} />
        </div>
        <main className="main">
          <ResultsTable
            rows={sortedRows}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={onSort}
            selectedSymbol={selectedSymbol}
            onSelect={setSelectedSymbol}
          />
          <FactorCharts stock={selected} compare={topCompare} />
        </main>
      </div>

      <footer className="disclaimer">
        Data via Yahoo Finance (delayed). Methodology uses transparent heuristics on public
        fundamentals — verify before acting.
      </footer>
    </div>
  );
}

