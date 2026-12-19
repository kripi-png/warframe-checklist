import type { Item } from './data/types';
import { m } from '#lib/paraglide/messages.js';

export const getArcaneLevel = (count: number) => {
  if (count >= 21) return 5;
  else if (count >= 15) return 4;
  else if (count >= 10) return 3;
  else if (count >= 6) return 2;
  else if (count >= 3) return 1;
  else if (count < 3 && count >= 0) return 0;
  throw new Error('Invalid Arcane Count: ' + count);
};

export const isArcane = (item: Item | undefined): boolean =>
  item?.type === 'arcane';

export function itemName(key: string) {
  const message = m[key as keyof typeof m];

  return typeof message === 'function' ? message() : key;
}

export const minutesToSeconds = (value: string): number => {
  const [minutes, seconds] = value.split(':').map(Number);

  return (minutes ?? 0) * 60 + (seconds ?? 0);
};

export const secondsToMinutes = (value: number): string => {
  const seconds = value % 60;
  const minutes = (value - seconds) / 60;

  const mm = minutes.toString().padStart(2, '0');
  const ss = seconds.toString().padStart(2, '0');

  return `${mm}:${ss}`;
};

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const ROTATION_LENGTH = 9;
const ROTATION_START = new Date('2026-08-31T00:00:00Z');

export function getCircuitRotation(now = new Date()): number {
  // time diff between current and start date divided by week in milliseconds
  const weeksElapsed = Math.floor(
    (now.getTime() - ROTATION_START.getTime()) / WEEK_MS,
  );

  return ((weeksElapsed % ROTATION_LENGTH) + ROTATION_LENGTH) % ROTATION_LENGTH;
}

export function getRotationStartDate(
  targetIndex: number,
  now = new Date(),
): Date {
  // time diff between current and start date divided by week in milliseconds
  const weeksElapsed = Math.floor(
    (now.getTime() - ROTATION_START.getTime()) / WEEK_MS,
  );

  const currentWeekStart = new Date(
    ROTATION_START.getTime() + weeksElapsed * WEEK_MS,
  );

  const currentIndex =
    ((weeksElapsed % ROTATION_LENGTH) + ROTATION_LENGTH) % ROTATION_LENGTH;

  const weeksUntil =
    (targetIndex - currentIndex + ROTATION_LENGTH) % ROTATION_LENGTH;

  return new Date(currentWeekStart.getTime() + weeksUntil * WEEK_MS);
}

export { cn } from 'cn';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any }
  ? Omit<T, 'children'>
  : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
  ref?: U | null;
};
