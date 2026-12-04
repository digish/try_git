import {
  FACTOR_LABELS,
  type FactorKey,
  type ScoredStock,
} from '../../shared/types.ts';

type SortKey = 'growthIndex' | FactorKey | 'symbol';

interface Props {
  rows: ScoredStock[];
  sortKey: SortKey;
  sortDir: 'asc' | 'desc';
  onSort: (key: SortKey) => void;
  selectedSymbol: string | null;
  onSelect: (symbol: string) => void;
}

const FACTOR_KEYS = Object.keys(FACTOR_LABELS) as FactorKey[];

export function ResultsTable({
  rows,
  sortKey,
  sortDir,
  onSort,
  selectedSymbol,
  onSelect,
}: Props) {
  const arrow = (key: SortKey) => (sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '');

  return (
    <section className="panel results-table-wrap">
      <h2>Ranked results</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>
                <button type="button" className="th-btn" onClick={() => onSort('symbol')}>
                  Symbol{arrow('symbol')}
                </button>
              </th>
              <th>Name</th>
              <th>
                <button type="button" className="th-btn" onClick={() => onSort('growthIndex')}>
                  Growth Index{arrow('growthIndex')}
                </button>
              </th>
              {FACTOR_KEYS.map((k) => (
                <th key={k}>
                  <button type="button" className="th-btn" onClick={() => onSort(k)}>
                    {FACTOR_LABELS[k]}
                    {arrow(k)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.metrics.symbol}
                className={selectedSymbol === row.metrics.symbol ? 'selected' : ''}
                onClick={() => onSelect(row.metrics.symbol)}
              >
                <td>{row.metrics.symbol}</td>
                <td>{row.metrics.name}</td>
                <td className="num strong">{row.growthIndex.toFixed(1)}</td>
                {FACTOR_KEYS.map((k) => (
                  <td key={k} className="num">
                    {row.factors[k].toFixed(0)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
