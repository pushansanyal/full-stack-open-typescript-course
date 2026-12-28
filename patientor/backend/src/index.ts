import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import diagnoses from '../data/diagnoses.ts';
import patients from '../data/patients-full.ts';
import { EntrySchema, PatientSchema, type NonSensitivePatient, type Patient } from './types.ts';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/ping', (_req, res) => { res.send('pong'); });
app.get('/api/diagnoses', (_req, res) => { res.json(diagnoses); });
const publicPatient = ({ id, name, dateOfBirth, gender, occupation }: Patient): NonSensitivePatient =>
  ({ id, name, dateOfBirth, gender, occupation });
app.get('/api/patients', (_req, res) => { res.json(patients.map(publicPatient)); });
app.get('/api/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) { res.sendStatus(404); return; }
  res.json(patient);
});
app.post('/api/patients', (req, res, next) => {
  try {
    const patient: Patient = { ...PatientSchema.parse(req.body as unknown), id: randomUUID(), entries: [] };
    patients.push(patient);
    res.json(patient);
  } catch (error: unknown) { next(error); }
});
app.post('/api/patients/:id/entries', (req, res, next) => {
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) { res.sendStatus(404); return; }
  try {
    const entry = { ...EntrySchema.parse(req.body as unknown), id: randomUUID() };
    patient.entries.push(entry);
    res.json(entry);
  } catch (error: unknown) { next(error); }
});
app.use((error: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (error instanceof z.ZodError) { res.status(400).json({ error: error.issues }); return; }
  next(error);
});
const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`Patientor API listening on ${port}`));

