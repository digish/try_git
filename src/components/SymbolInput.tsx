import { DEMO_SYMBOLS } from '../constants.ts';

interface Props {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function SymbolInput({ value, onChange, disabled }: Props) {
  return (
    <section className="panel symbol-input">
      <h2>NSE watchlist</h2>
      <p className="hint">One symbol per line or comma-separated (.NS added automatically).</p>
      <textarea
        rows={5}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={DEMO_SYMBOLS.join(', ')}
      />
      <button
        type="button"
        className="link-btn"
        disabled={disabled}
        onClick={() => onChange(DEMO_SYMBOLS.join('\n'))}
      >
        Load demo: {DEMO_SYMBOLS.join(', ')}
      </button>
    </section>
  );
}
