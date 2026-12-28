import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { Alert, Button } from '@mui/material';
import type { Diagnosis, Entry, HealthCheckRating } from '../types';
import patientService, { type NewEntry } from '../services/patients';

type EntryType = Entry['type'];
export default function EntryForm({ patientId, diagnoses, onAdd }: {
  patientId: string; diagnoses: Diagnosis[]; onAdd: (entry: Entry) => void;
}) {
  const [type, setType] = useState<EntryType>('HealthCheck');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [codes, setCodes] = useState<string[]>([]);
  const [rating, setRating] = useState<HealthCheckRating>(0);
  const [employer, setEmployer] = useState('');
  const [dischargeDate, setDischargeDate] = useState('');
  const [criteria, setCriteria] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError('');
    const base = { date, description, specialist, ...(codes.length ? { diagnosisCodes: codes } : {}) };
    let entry: NewEntry;
    switch (type) {
      case 'HealthCheck': entry = { ...base, type, healthCheckRating: rating }; break;
      case 'Hospital': entry = { ...base, type, discharge: { date: dischargeDate, criteria } }; break;
      case 'OccupationalHealthcare': entry = { ...base, type, employerName: employer,
        ...(startDate || endDate ? { sickLeave: { startDate, endDate } } : {}) }; break;
    }
    try { onAdd(await patientService.addEntry(patientId, entry)); }
    catch (e: unknown) { setError(axios.isAxiosError(e) ? JSON.stringify(e.response?.data ?? e.message) : 'Unable to add entry'); }
  };
  return <form onSubmit={e => { void submit(e); }} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
    {error && <Alert severity="error">{error}</Alert>}
    <label>Entry type <select value={type} onChange={e => setType(e.target.value as EntryType)}>
      <option>HealthCheck</option><option>Hospital</option><option>OccupationalHealthcare</option></select></label>
    <label>Date <input type="date" required value={date} onChange={e => setDate(e.target.value)} /></label>
    <label>Description <input required value={description} onChange={e => setDescription(e.target.value)} /></label>
    <label>Specialist <input required value={specialist} onChange={e => setSpecialist(e.target.value)} /></label>
    <label>Diagnosis codes <select multiple value={codes} onChange={e => setCodes(Array.from(e.target.selectedOptions, o => o.value))}>
      {diagnoses.map(d => <option key={d.code} value={d.code}>{d.code} {d.name}</option>)}</select></label>
    {type === 'HealthCheck' && <label>Health rating <select value={rating} onChange={e => setRating(Number(e.target.value) as HealthCheckRating)}>
      {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}</select></label>}
    {type === 'Hospital' && <><label>Discharge date <input type="date" required value={dischargeDate} onChange={e => setDischargeDate(e.target.value)} /></label>
      <label>Discharge criteria <input required value={criteria} onChange={e => setCriteria(e.target.value)} /></label></>}
    {type === 'OccupationalHealthcare' && <><label>Employer <input required value={employer} onChange={e => setEmployer(e.target.value)} /></label>
      <label>Sick leave start <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} /></label>
      <label>Sick leave end <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} /></label></>}
    <Button type="submit" variant="contained">Add</Button>
  </form>;
}

