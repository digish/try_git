/** Clamp a numeric score to the 0–100 range. */
export function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

/** Score when higher values are better within [goodAt, excellentAt]. */
export function higherIsBetter(
  value: number | null | undefined,
  goodAt: number,
  excellentAt: number,
): number {
  if (value == null || Number.isNaN(value)) return 40;
  if (value <= goodAt) return clamp(30 + (value / goodAt) * 40);
  if (value >= excellentAt) return 100;
  return clamp(70 + ((value - goodAt) / (excellentAt - goodAt)) * 30);
}

/** Score when lower values are better within [excellentAt, poorAt]. */
export function lowerIsBetter(
  value: number | null | undefined,
  excellentAt: number,
  poorAt: number,
): number {
  if (value == null || Number.isNaN(value)) return 45;
  if (value <= excellentAt) return 100;
  if (value >= poorAt) return 20;
  return clamp(100 - ((value - excellentAt) / (poorAt - excellentAt)) * 80);
}

/** Bell-curve style score around a sweet spot (e.g. market cap). */
export function sweetSpot(
  value: number | null | undefined,
  low: number,
  peak: number,
  high: number,
): number {
  if (value == null || Number.isNaN(value) || value <= 0) return 35;
  if (value < low) return clamp(40 + (value / low) * 35);
  if (value <= peak) return clamp(75 + ((value - low) / (peak - low)) * 25);
  if (value <= high) return clamp(100 - ((value - peak) / (high - peak)) * 45);
  return clamp(40 - Math.min(20, ((value - high) / high) * 30));
}

export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
