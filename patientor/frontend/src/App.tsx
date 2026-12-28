import { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import { Alert, Button, Container, Divider, Typography } from '@mui/material';
import type { Diagnosis, Entry, Patient, PublicPatient } from './types';
import { apiBaseUrl } from './constants';
import patientService from './services/patients';
import PatientListPage from './components/PatientListPage';
import EntryForm from './components/EntryForm';

const assertNever = (value: never): never => { throw new Error(JSON.stringify(value)); };
const EntryDetails = ({ entry, diagnoses }: { entry: Entry; diagnoses: Diagnosis[] }) => {
  const details = () => {
    switch (entry.type) {
      case 'Hospital': return <p>Discharge {entry.discharge.date}: {entry.discharge.criteria}</p>;
      case 'OccupationalHealthcare': return <><p>Employer: {entry.employerName}</p>
        {entry.sickLeave && <p>Sick leave {entry.sickLeave.startDate} – {entry.sickLeave.endDate}</p>}</>;
      case 'HealthCheck': return <p>Health rating: {entry.healthCheckRating}</p>;
      default: return assertNever(entry);
    }
  };
  return <article style={{ border: '1px solid #bbb', padding: 12, margin: '8px 0' }}>
    <strong>{entry.date} · {entry.type}</strong><p>{entry.description}</p>
    <p>Specialist: {entry.specialist}</p>{details()}
    <ul>{entry.diagnosisCodes?.map(code => <li key={code}>{code} {diagnoses.find(d => d.code === code)?.name}</li>)}</ul>
  </article>;
};
const PatientPage = ({ diagnoses }: { diagnoses: Diagnosis[] }) => {
  const { id = '' } = useParams();
  const [patient, setPatient] = useState<Patient>();
  const [error, setError] = useState('');
  const [form, setForm] = useState(false);
  useEffect(() => {
    let active = true;
    void patientService.get(id).then(p => { if (active) setPatient(p); })
      .catch(() => { if (active) setError('Patient could not be loaded'); });
    return () => { active = false; };
  }, [id]);
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!patient) return <p>Loading patient…</p>;
  return <section><Typography variant="h4" component="h1">{patient.name}</Typography>
    <p>SSN: {patient.ssn}</p><p>Born: {patient.dateOfBirth}</p><p>Gender: {patient.gender}</p>
    <p>Occupation: {patient.occupation}</p><h2>Entries</h2>
    {patient.entries.map(entry => <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />)}
    <Button variant="contained" onClick={() => setForm(!form)}>{form ? 'Close form' : 'Add New Entry'}</Button>
    {form && <EntryForm diagnoses={diagnoses} onAdd={entry => {
      setPatient(previous => previous ? { ...previous, entries: previous.entries.concat(entry) } : previous); setForm(false);
    }} patientId={id} />}</section>;
};
export default function App() {
  const [patients, setPatients] = useState<PublicPatient[]>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    void axios.get(`${apiBaseUrl}/ping`).catch(() => setError('Backend unavailable'));
    void patientService.getAll().then(setPatients).catch(() => setError('Unable to load patients'));
    void patientService.diagnoses().then(setDiagnoses).catch(() => setError('Unable to load diagnoses'));
  }, []);
  return <BrowserRouter><Container><Typography variant="h3">Patientor</Typography>
    <Button component={Link} to="/" variant="contained">Home</Button><Divider sx={{ marginY: 2 }} />
    {error && <Alert severity="error">{error}</Alert>}
    <Routes><Route path="/" element={<PatientListPage patients={patients} setPatients={setPatients} />} />
      <Route path="/patients/:id" element={<PatientPage key={location.pathname} diagnoses={diagnoses} />} /></Routes>
  </Container></BrowserRouter>;
}

