import axios from 'axios';
import { apiBaseUrl } from '../constants';
import type { Diagnosis, Entry, Patient, PatientFormValues, PublicPatient } from '../types';
export type NewEntry = Entry extends infer E ? E extends Entry ? Omit<E, 'id'> : never : never;
const getAll = async () => (await axios.get<PublicPatient[]>(`${apiBaseUrl}/patients`)).data;
const get = async (id: string) => (await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`)).data;
const diagnoses = async () => (await axios.get<Diagnosis[]>(`${apiBaseUrl}/diagnoses`)).data;
const create = async (values: PatientFormValues) => (await axios.post<Patient>(`${apiBaseUrl}/patients`, values)).data;
const addEntry = async (id: string, entry: NewEntry) =>
  (await axios.post<Entry>(`${apiBaseUrl}/patients/${id}/entries`, entry)).data;
export default { getAll, get, diagnoses, create, addEntry };

