export interface Diagnosis { code: string; name: string; latin?: string }
export enum Gender { Male = 'male', Female = 'female', Other = 'other' }
export type HealthCheckRating = 0 | 1 | 2 | 3;
interface EntryBase { id: string; date: string; specialist: string; description: string; diagnosisCodes?: string[] }
export type Entry =
  | (EntryBase & { type: 'Hospital'; discharge: { date: string; criteria: string } })
  | (EntryBase & { type: 'OccupationalHealthcare'; employerName: string; sickLeave?: { startDate: string; endDate: string } })
  | (EntryBase & { type: 'HealthCheck'; healthCheckRating: HealthCheckRating });
export interface Patient {
  id: string; name: string; occupation: string; gender: Gender; dateOfBirth: string;
  ssn: string; entries: Entry[];
}
export type PublicPatient = Omit<Patient, 'ssn' | 'entries'>;
export type PatientFormValues = Omit<Patient, 'id' | 'entries'>;

