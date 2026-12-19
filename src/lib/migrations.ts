import type { AcquisitionState, Cost, HistoryEntry } from './data/types';

export const CURRENT_VERSION = 3;

export function migrate(
  state: Partial<AcquisitionState>,
  initialState: AcquisitionState,
): AcquisitionState {
  // combine up-to-date and previous versions
  const newBalance = combineListsOfCost(initialState.balance, state.balance);
  const newStandingItems = combineListsOfCost(
    initialState.standingItems,
    state.standingItems,
  );

  // compose a new state
  const migrated: AcquisitionState = {
    version: CURRENT_VERSION,
    balance: newBalance,
    standingItems: newStandingItems,
    acquired: combineAcquired(initialState.acquired, state.acquired),
    history: combineHistory(initialState.history, state.history),
  };

  return migrated;
}

function combineListsOfCost<T extends Cost>(
  initialState: T[],
  oldState?: Cost[],
): T[] {
  const validOldState = Array.isArray(oldState)
    ? oldState.filter(isValidCost)
    : [];

  const oldBalanceById = new Map(
    validOldState.map((bal) => [bal.resourceId, bal]),
  );

  return initialState.map((bal) => ({
    ...bal,
    quantity: oldBalanceById.get(bal.resourceId)?.quantity ?? bal.quantity,
  }));
}

function combineAcquired<T extends Record<string, number>>(
  initialState: T,
  oldState?: Partial<T>,
): T {
  if (!oldState || typeof oldState !== 'object' || Array.isArray(oldState)) {
    return initialState;
  }

  const validEntries = Object.entries(oldState).filter(
    ([, value]) => typeof value === 'number' && Number.isFinite(value),
  );

  return {
    ...initialState,
    ...Object.fromEntries(validEntries),
  };
}

function isValidHistoryEntry(entry: unknown): entry is HistoryEntry {
  return (
    entry !== null &&
    typeof entry === 'object' &&
    'id' in entry &&
    typeof entry.id === 'string' &&
    'duration' in entry &&
    typeof entry.duration === 'number' &&
    Number.isFinite(entry.duration) &&
    'rewards' in entry &&
    Array.isArray(entry.rewards)
  );
}

function isValidCost(bal: unknown): bal is Cost {
  return (
    bal !== null &&
    typeof bal === 'object' &&
    'resourceId' in bal &&
    typeof bal.resourceId === 'string' &&
    'quantity' in bal &&
    typeof bal.quantity === 'number' &&
    Number.isFinite(bal.quantity)
  );
}

function combineHistory(
  initialState: HistoryEntry[],
  oldState?: HistoryEntry[],
): HistoryEntry[] {
  const validEntries = Array.isArray(oldState)
    ? oldState.filter(isValidHistoryEntry).map((entry) => ({
        ...entry,
        rewards: entry.rewards.filter(isValidCost),
      }))
    : [];

  return [...initialState, ...validEntries];
}
