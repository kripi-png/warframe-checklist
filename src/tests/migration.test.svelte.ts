import type { AcquisitionState } from '#lib/data/types.ts';
import { CURRENT_VERSION, migrate } from '#lib/migrations.ts';
import { describe, expect, it } from 'vitest';

describe('migrate', () => {
  it.each([undefined, 1, 2, CURRENT_VERSION])(
    'normalizes state with version %s',
    (version) => {
      const state: Partial<AcquisitionState> = {
        version,
        balance: [],
        standingItems: [],
        acquired: {},
        history: [],
      };

      expect(migrate(state, state as AcquisitionState).version).toBe(
        CURRENT_VERSION,
      );
    },
  );

  it('initializes missing properties from initialState', () => {
    const state: Partial<AcquisitionState> = {
      version: 1,
      acquired: { wood: 5 },
    };

    const initialState: AcquisitionState = {
      version: CURRENT_VERSION,
      balance: [{ resourceId: 'wood', quantity: 10 }],
      standingItems: [],
      acquired: {},
      history: [],
    };

    expect(migrate(state, initialState)).toEqual({
      version: CURRENT_VERSION,
      balance: [{ resourceId: 'wood', quantity: 10 }],
      standingItems: [],
      acquired: { wood: 5 },
      history: [],
    });
  });

  describe('balance', () => {
    it('preserves existing quantities', () => {
      const state = {
        balance: [{ resourceId: 'wood', quantity: 50 }],
      };

      const initialState = {
        balance: [{ resourceId: 'wood', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'wood', quantity: 50 },
      ]);
    });

    it('discards resources that no longer exist', () => {
      const state: Partial<AcquisitionState> = {
        balance: [
          { resourceId: 'wood', quantity: 50 },
          { resourceId: 'stone', quantity: 25 },
        ],
      };

      const initialState = {
        ...state,
        balance: [{ resourceId: 'wood', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'wood', quantity: 50 },
      ]);
    });

    it('preserves zero quantities', () => {
      const state: Partial<AcquisitionState> = {
        balance: [{ resourceId: 'wood', quantity: 0 }],
      };

      const initialState = {
        ...state,
        balance: [{ resourceId: 'wood', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'wood', quantity: 0 },
      ]);
    });

    it('discards invalid entries without losing valid entries', () => {
      const state: Partial<AcquisitionState> = {
        balance: [
          { resourceId: 'wood', quantity: 50 },
          { resourceId: 'invalid', quantity: NaN },
          { resourceId: 'stone', quantity: 25 },
        ],
      };

      const initialState = {
        ...state,
        balance: [
          { resourceId: 'wood', quantity: 10 },
          { resourceId: 'stone', quantity: 10 },
        ],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'wood', quantity: 50 },
        { resourceId: 'stone', quantity: 25 },
      ]);
    });
  });

  describe('acquired', () => {
    it('preserves existing acquired values', () => {
      const state: Partial<AcquisitionState> = {
        acquired: { wood: 5 },
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: { wood: 0, stone: 0 },
        history: [],
      };

      expect(migrate(state, initialState).acquired).toEqual({
        wood: 5,
        stone: 0,
      });
    });

    it('discards invalid values', () => {
      const state: Partial<AcquisitionState> = {
        acquired: { wood: 5, stone: NaN },
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: { wood: 0, stone: 0 },
        history: [],
      };

      expect(migrate(state, initialState).acquired).toEqual({
        wood: 5,
        stone: 0,
      });
    });
  });

  describe('history', () => {
    it('preserves valid history entries', () => {
      const history: AcquisitionState['history'] = [
        {
          id: 'entry-1',
          duration: 60,
          rewards: [{ resourceId: 'wood', quantity: 5 }],
        },
      ];

      const state: Partial<AcquisitionState> = { history };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: {},
        history: [],
      };

      expect(migrate(state, initialState).history).toEqual(history);
    });

    it('discards invalid rewards without discarding their history entry', () => {
      const state: Partial<AcquisitionState> = {
        history: [
          {
            id: 'entry-1',
            duration: 60,
            rewards: [
              { resourceId: 'wood', quantity: 5 },
              { resourceId: 'stone', quantity: NaN },
              { resourceId: 'iron', quantity: 10 },
            ],
          },
        ],
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: {},
        history: [],
      };

      expect(migrate(state, initialState).history).toEqual([
        {
          id: 'entry-1',
          duration: 60,
          rewards: [
            { resourceId: 'wood', quantity: 5 },
            { resourceId: 'iron', quantity: 10 },
          ],
        },
      ]);
    });

    it('preserves initial history entries', () => {
      const oldHistory: AcquisitionState['history'] = [
        { id: 'old-entry', duration: 60, rewards: [] },
      ];

      const initialHistory: AcquisitionState['history'] = [
        { id: 'initial-entry', duration: 30, rewards: [] },
      ];

      const state: Partial<AcquisitionState> = {
        history: oldHistory,
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: {},
        history: initialHistory,
      };

      expect(migrate(state, initialState).history).toEqual([
        ...initialHistory,
        ...oldHistory,
      ]);
    });
  });
});
