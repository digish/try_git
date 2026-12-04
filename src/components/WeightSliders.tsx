import {
  DEFAULT_WEIGHTS,
  FACTOR_LABELS,
  type FactorKey,
  type Weights,
} from '../../shared/types.ts';

interface Props {
  weights: Weights;
  onChange: (weights: Weights) => void;
}

const KEYS = Object.keys(DEFAULT_WEIGHTS) as FactorKey[];

function normalize(partial: Weights): Weights {
  const sum = KEYS.reduce((s, k) => s + partial[k], 0);
  if (sum <= 0) return { ...DEFAULT_WEIGHTS };
  const out = { ...partial };
  for (const k of KEYS) out[k] = partial[k] / sum;
  return out;
}

export function WeightSliders({ weights, onChange }: Props) {
  const setKey = (key: FactorKey, raw: number) => {
    const pct = raw / 100;
    const next = { ...weights, [key]: pct };
    onChange(normalize(next));
  };

  return (
    <section className="panel weights">
      <h2>Factor weights</h2>
      <p className="hint">Sliders auto-normalize to 100% for the Growth Index.</p>
      <ul className="weight-list">
        {KEYS.map((key) => (
          <li key={key}>
            <label htmlFor={`w-${key}`}>
              {FACTOR_LABELS[key]}{' '}
              <span>{Math.round(weights[key] * 100)}%</span>
            </label>
            <input
              id={`w-${key}`}
              type="range"
              min={0}
              max={100}
              value={Math.round(weights[key] * 100)}
              onChange={(e) => setKey(key, Number(e.target.value))}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
