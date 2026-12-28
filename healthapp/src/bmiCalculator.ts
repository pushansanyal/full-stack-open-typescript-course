import { pathToFileURL } from 'node:url';

export const calculateBmi = (height: number, weight: number): string => {
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    throw new Error('malformatted parameters');
  }
  const bmi = weight / (height / 100) ** 2;
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [height, weight] = process.argv.slice(2).map(Number);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : 'Invalid arguments');
    process.exitCode = 1;
  }
}

