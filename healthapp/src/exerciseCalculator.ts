import { pathToFileURL } from 'node:url';

export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (hours: number[], target: number): Result => {
  if (!Array.isArray(hours) || !hours.length || !Number.isFinite(target) || target <= 0 ||
      hours.some(h => !Number.isFinite(h) || h < 0)) throw new Error('malformatted parameters');
  const average = hours.reduce((sum, h) => sum + h, 0) / hours.length;
  const rating = average >= target ? 3 : average >= target * 0.6 ? 2 : 1;
  const descriptions = { 1: 'bad', 2: 'not too bad but could be better', 3: 'excellent' };
  return { periodLength: hours.length, trainingDays: hours.filter(h => h > 0).length,
    success: average >= target, rating, ratingDescription: descriptions[rating], target, average };
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [target, ...hours] = process.argv.slice(2).map(Number);
    console.log(calculateExercises(hours, target));
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : 'Invalid arguments');
    process.exitCode = 1;
  }
}

