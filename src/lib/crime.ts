/**
 * Recent police-recorded crime near each town, from data.police.uk (PSNI data,
 * Open Government Licence v3.0). Fetched when the site is built, so the figures update every time
 * Cloudflare rebuilds the site. If the police API can't be reached, the figures are simply left out:
 * the build never fails because of them.
 *
 * Counts are for street-level crimes within about a mile of the town centre point in
 * src/data/geo.ts (the API's point search). They're counts, not rates, so they shouldn't be used
 * to compare places.
 */
import { towns } from '../data/geo';

const API = 'https://data.police.uk/api';

type Crime = { category: string; month: string };

export interface CrimeSummary {
  /** Latest month with data, e.g. "2026-10" */
  month: string;
  /** e.g. "October 2026" */
  monthLabel: string;
  /** All crimes that month, excluding anti-social behaviour (reported separately, as the police do) */
  total: number;
  asb: number;
  burglary: number;
  vehicle: number;
  damage: number;
  /** Burglaries over the last 12 months, and the months they cover, e.g. "November 2025 to October 2026" */
  burglaryYear: number | null;
  yearLabel: string | null;
}

async function getJSON<T>(url: string): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000), headers: { accept: 'application/json' } });
      if (res.ok) return (await res.json()) as T;
      lastError = new Error(`${res.status} ${url}`);
      if (res.status !== 429 && res.status < 500) break;
    } catch (error) {
      lastError = error;
    }
    await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
  }
  throw lastError;
}

const label = (month: string, style: 'long' | 'short' = 'long') =>
  new Date(`${month}-01T12:00:00Z`).toLocaleDateString('en-GB', { month: style, year: 'numeric', timeZone: 'UTC' });

// The months with data, newest first (one request per build)
let monthsPromise: Promise<string[]> | null = null;
function months() {
  monthsPromise ??= getJSON<{ date: string }[]>(`${API}/crimes-street-dates`).then((list) =>
    list.map((d) => d.date).sort().reverse(),
  );
  return monthsPromise;
}

async function summarise(town: string): Promise<CrimeSummary | null> {
  const point = towns[town];
  if (!point) return null;
  const [lng, lat] = point;
  const at = `lat=${lat}&lng=${lng}`;

  const all = await months();
  const month = all[0];
  if (!month) return null;
  const crimes = await getJSON<Crime[]>(`${API}/crimes-street/all-crime?${at}&date=${month}`);
  const count = (category: string) => crimes.filter((c) => c.category === category).length;
  const asb = count('anti-social-behaviour');

  // Burglaries over the last 12 months, one small request per month
  let burglaryYear: number | null = null;
  let yearLabel: string | null = null;
  const year = all.slice(0, 12);
  if (year.length === 12) {
    try {
      let sum = 0;
      for (const m of year) sum += (await getJSON<Crime[]>(`${API}/crimes-street/burglary?${at}&date=${m}`)).length;
      burglaryYear = sum;
      yearLabel = `${label(year[11])} to ${label(year[0])}`;
    } catch {
      // Leave the yearly figure out rather than show a partial one
    }
  }

  return {
    month,
    monthLabel: label(month),
    total: crimes.length - asb,
    asb,
    burglary: count('burglary'),
    vehicle: count('vehicle-crime'),
    damage: count('criminal-damage-arson'),
    burglaryYear,
    yearLabel,
  };
}

// One fetch per town per build, shared by the town page and its service pages
const cache = new Map<string, Promise<CrimeSummary | null>>();
export function crimeSummary(town: string): Promise<CrimeSummary | null> {
  if (import.meta.env?.SKIP_CRIME_DATA) return Promise.resolve(null);
  if (!cache.has(town)) {
    cache.set(
      town,
      summarise(town).catch((error) => {
        console.warn(`[crime] No police data for ${town}: ${error instanceof Error ? error.message : error}`);
        return null;
      }),
    );
  }
  return cache.get(town)!;
}
