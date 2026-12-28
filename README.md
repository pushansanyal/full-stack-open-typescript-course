# Full Stack Open TypeScript

Course exercises covering typed Node/Express APIs and React applications.

## Projects

- `healthapp` contains the BMI and exercise calculators, CLI scripts, and HTTP endpoints. Run `npm install`, then `npm run dev` from that directory. The API listens on port 3000.
- `course` demonstrates discriminated unions and exhaustive rendering. Run `npm install` and `npm run dev`.
- `flightdiaries/backend` and `flightdiaries/frontend` provide the diary API and interface. Start the backend on port 3000 and then run `npm run dev` in the frontend.
- `patientor/backend` and `patientor/frontend` provide the Patientor API and interface. Start the backend with `npm start` on port 3001 and run `npm run dev` in the frontend.

Each project has its own dependencies. Run `npm install` in each project before starting it. Run `npm run lint` and `npx tsc --noEmit` for static checks.

## Tests

The supplied Playwright suites live in `healthapp-tests`, `patientor-api-tests`, and `patientor-tests`. Install their dependencies and run `npx playwright install chromium` before `npm test`. Start the relevant API and, for the browser suite, the Patientor frontend on port 5173. The three GitHub Actions workflows run these suites on pushes to main.

Patient data is the fictional course-provided dataset. Changes are held in memory and reset when the backend restarts.
