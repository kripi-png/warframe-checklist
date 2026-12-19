import type { PageLoad } from './$types';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import { error } from '@sveltejs/kit';
import { WarframeStores } from '#lib/stores/WarframeStores.ts';
import { FactionStores } from '#lib/stores/FactionStores.ts';

const DATA: Record<string, WarframeStore> = {
  ...WarframeStores,
  ...FactionStores,
};

export const load: PageLoad = ({ params }) => {
  const warframeStore = DATA[params.warframe];

  if (!warframeStore) {
    error(404, 'Not found');
  }

  return {
    warframeStore,
  };
};
