import cors from 'cors';
import express from 'express';
import type { ScoredStock, Weights } from '../shared/types.ts';
import { DEFAULT_WEIGHTS } from '../shared/types.ts';
import { fetchMany } from './fetchStock.ts';
import { scoreStocks } from '../src/scoring/index.ts';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'kedia-smile-analyzer' });
});

app.post('/api/analyze', async (req, res) => {
  const body = req.body as { symbols?: string[]; weights?: Weights };
  const symbols = Array.isArray(body.symbols) ? body.symbols : [];
  const weights: Weights = { ...DEFAULT_WEIGHTS, ...body.weights };

  if (symbols.length === 0) {
    res.status(400).json({ error: 'symbols required' });
    return;
  }

  if (symbols.length > 25) {
    res.status(400).json({ error: 'max 25 symbols per request' });
    return;
  }

  try {
    const metrics = await fetchMany(symbols);
    const scored: ScoredStock[] = scoreStocks(metrics, weights);
    res.json({ results: scored, weights });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'analyze failed';
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
