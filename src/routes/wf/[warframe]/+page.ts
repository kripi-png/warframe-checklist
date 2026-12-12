import type { PageLoad } from './$types';
import type { WarframeStore } from '$lib/stores/createWarframeStore';
import { error } from '@sveltejs/kit';
import { WarframeStores } from '$lib/stores/WarframeStores';
import { FactionStores } from '$lib/stores/FactionStores';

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
