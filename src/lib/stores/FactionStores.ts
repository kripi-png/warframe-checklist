import { factionTau1Items } from '$lib/data/items';
import { createWarframeStore } from './createWarframeStore';
import { tau1Page } from '$lib/data/factions/fornax_alliance';

export const fornaxAllianceStore = createWarframeStore(
  'tau1',
  tau1Page,
  factionTau1Items,
  [
    { resourceId: 'standing', quantity: 0 },
    { resourceId: 'chips', quantity: 0 },
  ],
);
