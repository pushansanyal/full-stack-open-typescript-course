import { useEffect, useState, type FormEvent } from 'react';
type Weather = 'sunny' | 'rainy' | 'cloudy' | 'stormy' | 'windy';
type Visibility = 'great' | 'good' | 'ok' | 'poor';
interface Diary { id: number; date: string; weather: Weather; visibility: Visibility; comment?: string }
const weatherOptions: Weather[] = ['sunny','rainy','cloudy','stormy','windy'];
const visibilityOptions: Visibility[] = ['great','good','ok','poor'];
const api = '/api/diaries';
export default function App() {
  const [entries, setEntries] = useState<Diary[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>('sunny');
  const [visibility, setVisibility] = useState<Visibility>('great');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    void fetch(api).then(r => { if (!r.ok) throw new Error('Unable to load diaries'); return r.json() as Promise<Diary[]>; })
      .then(setEntries).catch((e: unknown) => setError(e instanceof Error ? e.message : 'Unable to load diaries'));
  }, []);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    try {
      const response = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, weather, visibility, comment }) });
      if (!response.ok) {
        const body = await response.json() as { error?: unknown };
        throw new Error(typeof body.error === 'string' ? body.error : JSON.stringify(body.error ?? 'Invalid entry'));
      }
      const entry = await response.json() as Diary;
      setEntries(previous => previous.concat(entry)); setDate(''); setComment('');
    } catch (e: unknown) { setError(e instanceof Error ? e.message : 'Could not add diary'); }
  };
  return <main><h1>Flight diaries</h1><h2>Add entry</h2>{error && <p role="alert">{error}</p>}
    <form onSubmit={event => { void submit(event); }}>
      <label>Date <input type="date" required value={date} onChange={e => setDate(e.target.value)} /></label>
      <fieldset><legend>Weather</legend>{weatherOptions.map(w => <label key={w}><input type="radio" name="weather" checked={weather === w} onChange={() => setWeather(w)} />{w}</label>)}</fieldset>
      <fieldset><legend>Visibility</legend>{visibilityOptions.map(v => <label key={v}><input type="radio" name="visibility" checked={visibility === v} onChange={() => setVisibility(v)} />{v}</label>)}</fieldset>
      <label>Comment <input value={comment} onChange={e => setComment(e.target.value)} /></label><button>Add</button>
    </form><h2>Entries</h2>{entries.map(entry => <article key={entry.id}><h3>{entry.date}</h3>
      <p>Weather: {entry.weather}</p><p>Visibility: {entry.visibility}</p></article>)}</main>;
}

