import { describe, expect, it } from 'vitest';
import type { AcquisitionState } from '#lib/data/types.ts';
import { CURRENT_VERSION, migrate } from '#lib/migrations.ts';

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
      acquired: { chips: 5 },
    };

    const initialState: AcquisitionState = {
      version: CURRENT_VERSION,
      balance: [{ resourceId: 'chips', quantity: 10 }],
      standingItems: [],
      acquired: {},
      history: [],
    };

    expect(migrate(state, initialState)).toEqual({
      version: CURRENT_VERSION,
      balance: [{ resourceId: 'chips', quantity: 10 }],
      standingItems: [],
      acquired: { chips: 5 },
      history: [],
    });
  });

  describe('balance', () => {
    it('preserves existing quantities', () => {
      const state: Partial<AcquisitionState> = {
        balance: [{ resourceId: 'chips', quantity: 50 }],
      };

      const initialState: AcquisitionState = {
        balance: [{ resourceId: 'chips', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'chips', quantity: 50 },
      ]);
    });

    it('discards resources that no longer exist', () => {
      const state: Partial<AcquisitionState> = {
        balance: [
          { resourceId: 'chips', quantity: 50 },
          { resourceId: 'moonflesh', quantity: 25 },
        ],
      };

      const initialState: AcquisitionState = {
        ...state,
        balance: [{ resourceId: 'chips', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'chips', quantity: 50 },
      ]);
    });

    it('preserves zero quantities', () => {
      const state: Partial<AcquisitionState> = {
        balance: [{ resourceId: 'chips', quantity: 0 }],
      };

      const initialState: AcquisitionState = {
        ...state,
        balance: [{ resourceId: 'chips', quantity: 10 }],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'chips', quantity: 0 },
      ]);
    });

    it('discards invalid entries without losing valid entries', () => {
      const state: Partial<AcquisitionState> = {
        balance: [
          { resourceId: 'chips', quantity: 50 },
          { resourceId: 'invalid', quantity: NaN } as any,
          { resourceId: 'moonflesh', quantity: 25 },
        ],
      };

      const initialState: AcquisitionState = {
        ...state,
        balance: [
          { resourceId: 'chips', quantity: 10 },
          { resourceId: 'moonflesh', quantity: 10 },
        ],
        standingItems: [],
        acquired: {},
        history: [],
        version: CURRENT_VERSION,
      };

      expect(migrate(state, initialState).balance).toEqual([
        { resourceId: 'chips', quantity: 50 },
        { resourceId: 'moonflesh', quantity: 25 },
      ]);
    });
  });

  describe('acquired', () => {
    it('preserves existing acquired values', () => {
      const state: Partial<AcquisitionState> = {
        acquired: { chips: 5 },
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: { chips: 0, maphica: 0 },
        history: [],
      };

      expect(migrate(state, initialState).acquired).toEqual({
        chips: 5,
        maphica: 0,
      });
    });

    it('discards invalid values', () => {
      const state: Partial<AcquisitionState> = {
        acquired: { chips: 5, maphica: NaN },
      };

      const initialState: AcquisitionState = {
        version: CURRENT_VERSION,
        balance: [],
        standingItems: [],
        acquired: { chips: 0, maphica: 0 },
        history: [],
      };

      expect(migrate(state, initialState).acquired).toEqual({
        chips: 5,
        maphica: 0,
      });
    });
  });

  describe('history', () => {
    it('preserves valid history entries', () => {
      const history: AcquisitionState['history'] = [
        {
          id: 'entry-1',
          duration: 60,
          rewards: [{ resourceId: 'chips', quantity: 5 }],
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
              { resourceId: 'chips', quantity: 5 },
              { resourceId: 'moonflesh', quantity: NaN },
              { resourceId: 'maphica', quantity: 10 },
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
            { resourceId: 'chips', quantity: 5 },
            { resourceId: 'maphica', quantity: 10 },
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
