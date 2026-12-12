import type { AcquisitionState } from './data/types';

export const CURRENT_VERSION = 3;

export function migrate(
  state: Partial<AcquisitionState>,
  initialState: AcquisitionState,
): AcquisitionState {
  let migrated: AcquisitionState = {
    version: state.version ?? 1, // in case state does not have versioning
    balance: state.balance ?? initialState.balance ?? [],
    standingItems: state.standingItems ?? initialState.standingItems ?? [],
    acquired: state.acquired ?? initialState.acquired ?? {},
    history: state.history ?? initialState.history ?? [],
  };

  while (migrated.version < CURRENT_VERSION) {
    switch (migrated.version) {
      case 1:
        migrated = {
          ...migrated,
          history: [],
          version: 2,
        };
        break;

      case 2: {
        // remove standing items from balance
        const standingItemIds = migrated.standingItems.map(
          (item) => item.resourceId,
        );
        const newBalance = migrated.balance.filter(
          (bal) => !standingItemIds.includes(bal.resourceId),
        );

        migrated = {
          ...migrated,
          balance: newBalance,
          version: 3,
        };
        break;
      }

      default:
        throw new Error(`Unknown state version: ${migrated.version}`);
    }
  }

  return migrated;
}
