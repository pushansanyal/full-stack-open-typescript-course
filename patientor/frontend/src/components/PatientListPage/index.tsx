import { useState, type Dispatch, type SetStateAction } from 'react';
import { Link } from 'react-router-dom';
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import axios from 'axios';
import type { PatientFormValues, PublicPatient } from '../../types';
import AddPatientModal from '../AddPatientModal';
import patientService from '../../services/patients';

interface Props { patients: PublicPatient[]; setPatients: Dispatch<SetStateAction<PublicPatient[]>> }
export default function PatientListPage({ patients, setPatients }: Props) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const submit = async (values: PatientFormValues) => {
    try {
      const patient = await patientService.create(values);
      setPatients(previous => previous.concat(patient)); setOpen(false); setError(undefined);
    } catch (e: unknown) {
      setError(axios.isAxiosError(e) ? JSON.stringify(e.response?.data ?? e.message) : 'Could not add patient');
    }
  };
  return <section><Typography variant="h6">Patient list</Typography><Table>
    <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Gender</TableCell><TableCell>Occupation</TableCell></TableRow></TableHead>
    <TableBody>{patients.map(p => <TableRow key={p.id}><TableCell><Link to={`/patients/${p.id}`}>{p.name}</Link></TableCell>
      <TableCell>{p.gender}</TableCell><TableCell>{p.occupation}</TableCell></TableRow>)}</TableBody>
  </Table><Button variant="contained" onClick={() => setOpen(true)}>Add New Patient</Button>
    <AddPatientModal modalOpen={open} onClose={() => { setOpen(false); setError(undefined); }}
      onSubmit={values => { void submit(values); }} error={error} /></section>;
}

