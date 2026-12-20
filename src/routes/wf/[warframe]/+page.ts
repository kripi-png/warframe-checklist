import { error } from '@sveltejs/kit';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import { FactionStores } from '#lib/stores/FactionStores.ts';
import { WarframeStores } from '#lib/stores/WarframeStores.ts';
import type { PageLoad } from './$types';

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
