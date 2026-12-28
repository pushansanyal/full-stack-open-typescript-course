import { z } from 'zod';

export interface Diagnosis { code: string; name: string; latin?: string }
export const Gender = { Male: 'male', Female: 'female', Other: 'other' } as const;
export type Gender = typeof Gender[keyof typeof Gender];
export const HealthCheckRating = { Healthy: 0, LowRisk: 1, HighRisk: 2, CriticalRisk: 3 } as const;
export type HealthCheckRating = typeof HealthCheckRating[keyof typeof HealthCheckRating];
const date = z.iso.date();
const baseEntry = z.object({
  description: z.string().min(1), date, specialist: z.string().min(1),
  diagnosisCodes: z.array(z.string()).optional()
});
const sickLeave = z.object({ startDate: date, endDate: date }).optional();
export const EntrySchema = z.discriminatedUnion('type', [
  baseEntry.extend({ type: z.literal('Hospital'), discharge: z.object({ date, criteria: z.string().min(1) }) }),
  baseEntry.extend({ type: z.literal('OccupationalHealthcare'), employerName: z.string().min(1), sickLeave }),
  baseEntry.extend({ type: z.literal('HealthCheck'), healthCheckRating: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]) })
]);
export type NewEntry = z.infer<typeof EntrySchema>;
export type Entry = NewEntry & { id: string };
export const PatientSchema = z.object({
  name: z.string().min(1), dateOfBirth: date, ssn: z.string().min(1),
  gender: z.enum(Gender), occupation: z.string().min(1)
});
export type NewPatient = z.infer<typeof PatientSchema>;
export interface Patient extends NewPatient { id: string; entries: Entry[] }
export type NonSensitivePatient = Omit<Patient, 'ssn' | 'entries'>;

