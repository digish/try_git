import {
  Bar,
  BarChart,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FACTOR_LABELS,
  type FactorKey,
  type ScoredStock,
} from '../../shared/types.ts';

interface Props {
  stock: ScoredStock | null;
  compare: ScoredStock[];
}

const FACTOR_KEYS = Object.keys(FACTOR_LABELS) as FactorKey[];

export function FactorCharts({ stock, compare }: Props) {
  if (!stock) {
    return (
      <section className="panel charts">
        <h2>Factor charts</h2>
        <p className="hint">Select a row to view radar and bar charts.</p>
      </section>
    );
  }

  const radarData = FACTOR_KEYS.map((k) => ({
    factor: FACTOR_LABELS[k],
    score: stock.factors[k],
  }));

  const barData = compare.map((s) => ({
    symbol: s.metrics.symbol,
    ...FACTOR_KEYS.reduce(
      (acc, k) => {
        acc[k] = s.factors[k];
        return acc;
      },
      {} as Record<FactorKey, number>,
    ),
  }));

  return (
    <section className="panel charts">
      <h2>
        {stock.metrics.symbol} — {stock.metrics.name}
      </h2>
      <div className="chart-grid">
        <div className="chart-card">
          <h3>Radar (selected)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11 }} />
              <Radar
                name={stock.metrics.symbol}
                dataKey="score"
                stroke="#0d9488"
                fill="#14b8a6"
                fillOpacity={0.45}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Factor bars (top picks)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ left: 8, right: 8 }}>
              <XAxis dataKey="symbol" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="smile" name="SMILE" fill="#0d9488" />
              <Bar dataKey="rise" name="RISE" fill="#2563eb" />
              <Bar dataKey="kpc" name="KPC" fill="#7c3aed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
