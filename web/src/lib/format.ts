import type { ArticleCategory } from './types';

/** The club plays in Santa Barbara, so every date and kickoff is shown in Pacific time. */
const TZ = 'America/Los_Angeles';

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  tryouts: 'Tryouts',
  teams: 'Teams',
  'club-news': 'Club news',
  academy: 'Academy',
  community: 'Community',
};

/** "Mar 4" */
export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: TZ }).format(new Date(iso));
}

/** "March 4, 2026" */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: TZ }).format(new Date(iso));
}

/** "NOV 22" */
function monthDay(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: TZ }).format(date).toUpperCase();
}

/** "10 AM" or "12:30 PM" */
function kickoffTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(date);
  return parts.replace(':00', '').toUpperCase();
}

/** Fixture card label: "FT · NOV 22 · MLS NEXT" or "NOV 29 · 10 AM · MLS NEXT". */
export function fixtureLabel(kickoff: string, status: 'upcoming' | 'final', competition?: string): string {
  const date = new Date(kickoff);
  const parts = status === 'final' ? ['FT', monthDay(date)] : [monthDay(date), kickoffTime(date)];
  if (competition) parts.push(competition.toUpperCase());
  return parts.join(' · ');
}

/** A tryout date ("2027-03-13", a calendar date with no time) as { day: "13", month: "Mar" }. */
export function calendarDay(date: string): { day: string; month: string } {
  const [y, m, d] = date.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  return {
    day: String(d),
    month: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(utc),
  };
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** "All news →" as a button label: buttons carry no arrow in the design, links do. */
export const buttonLabel = (label: string) => label.replace(/\s*[→›»]\s*$/, '');
