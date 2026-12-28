import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

const app = express();
app.use(express.json());
const numeric = (v: unknown): number => typeof v === 'string' && v.trim() !== '' || typeof v === 'number'
  ? Number(v) : NaN;
app.get('/hello', (_req, res) => { res.send('Hello Full Stack!'); });
app.get('/bmi', (req, res) => {
  const height = numeric(req.query.height);
  const weight = numeric(req.query.weight);
  try { res.json({ weight, height, bmi: calculateBmi(height, weight) }); }
  catch { res.status(400).json({ error: 'malformatted parameters' }); }
});
app.post('/exercises', (req, res) => {
  const body: unknown = req.body;
  if (!body || typeof body !== 'object' || !('daily_exercises' in body) || !('target' in body)) {
    res.status(400).json({ error: 'parameters missing' }); return;
  }
  try {
    if (!Array.isArray(body.daily_exercises)) throw new Error('invalid');
    const hours = body.daily_exercises.map(numeric);
    res.json(calculateExercises(hours, numeric(body.target)));
  } catch { res.status(400).json({ error: 'malformatted parameters' }); }
});
const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Health app listening on ${port}`));

