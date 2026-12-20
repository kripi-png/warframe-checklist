import { tau2Page } from '#lib/data/factions/cleaving_glaive.ts';
import { tau1Page } from '#lib/data/factions/fornax_alliance.ts';
import { ostronPage } from '#lib/data/factions/ostron.ts';
import { theQuillsPage } from '#lib/data/factions/the_quills.ts';
import {
  factionTau1Items,
  factionTau2Items,
  ostronItems,
  theQuillsItems,
} from '#lib/data/items.ts';
import { createWarframeStore, type WarframeStore } from './createWarframeStore';

export const ostronStore = createWarframeStore(
  'ostron',
  ostronPage,
  ostronItems,
  [{ resourceId: 'standing', quantity: 0 }],
  [],
);

export const theQuillsStore = createWarframeStore(
  'the-quills',
  theQuillsPage,
  theQuillsItems,
  [{ resourceId: 'standing', quantity: 0 }],
  [
    { resourceId: 'intact-sentient-core', quantity: 0, standing: 250 },
    { resourceId: 'exceptional-sentient-core', quantity: 0, standing: 750 },
    { resourceId: 'flawless-sentient-core', quantity: 0, standing: 1500 },
    { resourceId: 'narmer-isoplast', quantity: 0, standing: 2000 },
  ],
);

export const fornaxAllianceStore = createWarframeStore(
  'tau1',
  tau1Page,
  factionTau1Items,
  [
    { resourceId: 'standing', quantity: 0 },
    { resourceId: 'chips', quantity: 0 },
  ],
  [
    { resourceId: 'fornax-alliance-ace-card', quantity: 0, standing: 3000 },
    { resourceId: 'fornax-alliance-king-card', quantity: 0, standing: 2000 },
    { resourceId: 'fornax-alliance-queen-card', quantity: 0, standing: 1500 },
    { resourceId: 'fornax-alliance-jack-card', quantity: 0, standing: 1000 },
    { resourceId: 'fornax-alliance-joker-card', quantity: 0, standing: 500 },
  ],
);

export const cleavingGlaiveStore = createWarframeStore(
  'tau2',
  tau2Page,
  factionTau2Items,
  [{ resourceId: 'standing', quantity: 0 }],
  [
    { resourceId: 'vespidae', quantity: 0, standing: 5000 },
    { resourceId: 'mantodea', quantity: 0, standing: 2500 },
    { resourceId: 'apexis', quantity: 0, standing: 2500 },
    { resourceId: 'blattodea', quantity: 0, standing: 2000 },
    { resourceId: 'coprophage', quantity: 0, standing: 1000 },
    { resourceId: 'coleoptera', quantity: 0, standing: 500 },
  ],
);

export const FactionStores: Record<string, WarframeStore> = {
  ostron: ostronStore,
  'the-quills': theQuillsStore,
  'fornax-alliance': fornaxAllianceStore,
  'cleaving-glaive': cleavingGlaiveStore,
};
