import { describe, expect, it } from 'vitest';
import { CURRENT_VERSION } from '#lib/migrations.ts';
import { WarframeStores } from '#lib/stores/WarframeStores.ts';
import { itemName } from '#lib/utils.ts';

describe('warframe stores', () => {
  it('initiates', () => {
    for (const store of Object.values(WarframeStores)) {
      expect(store.version).toEqual(CURRENT_VERSION);
      store.balance
        .map((bal) => bal.quantity)
        .forEach((x) => expect(x).toBeTypeOf('number'));
    }
    // each store should be persisted in localStorage
    expect(localStorage).toHaveLength(Object.values(WarframeStores).length);
  });

  it('has translations', () => {
    for (const store of Object.values(WarframeStores)) {
      store.balance.forEach((cost) =>
        expect(itemName(cost.resourceId)).not.toEqual(cost.resourceId),
      );
      store.items.forEach((item) => {
        expect(itemName(item.id)).not.toEqual(item.id);
      });
    }
  });
});
