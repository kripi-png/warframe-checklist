import { tau2Page } from '#lib/data/factions/cleaving_glaive.ts';
import { tau1Page } from '#lib/data/factions/fornax_alliance.ts';
import { ostronPage } from '#lib/data/factions/ostron.ts';
import { solarisUnitedPage } from '#lib/data/factions/solaris_united.ts';
import { theQuillsPage } from '#lib/data/factions/the_quills.ts';
import { ventkidsPage } from '#lib/data/factions/ventkids.ts';
import { voxSolarisPage } from '#lib/data/factions/vox_solaris.ts';
import {
  factionTau1Items,
  factionTau2Items,
  ostronItems,
  solarisUnitedItems,
  theQuillsItems,
  ventkidItems,
  voxSolarisItems,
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

export const solarisUnitedStore = createWarframeStore(
  'solarisUnited',
  solarisUnitedPage,
  solarisUnitedItems,
  [{ resourceId: 'standing', quantity: 0 }],
  [
    { resourceId: 'training-bond', quantity: 0, standing: 100 },
    { resourceId: 'shelter-bond', quantity: 0, standing: 200 },
    { resourceId: 'medical-bond', quantity: 0, standing: 300 },
    { resourceId: 'advances-bond', quantity: 0, standing: 400 },
    { resourceId: 'familial-bond', quantity: 0, standing: 500 },
  ],
);

export const ventkidsStore = createWarframeStore(
  'ventkids',
  ventkidsPage,
  ventkidItems,
  [{ resourceId: 'standing', quantity: 0 }],
);

export const voxSolarisStore = createWarframeStore(
  'vox-solaris',
  voxSolarisPage,
  voxSolarisItems,
  [{ resourceId: 'standing', quantity: 0 }],
  [
    { resourceId: 'vega-toroid', quantity: 0, standing: 100 },
    { resourceId: 'calda-toroid', quantity: 0, standing: 200 },
    { resourceId: 'sola-toroid', quantity: 0, standing: 300 },
    { resourceId: 'narmer-isoplast', quantity: 0, standing: 400 },
    { resourceId: 'crisma-toroid', quantity: 0, standing: 500 },
    { resourceId: 'lazulite-toroid', quantity: 0, standing: 500 },
  ],
);

export const FactionStores: Record<string, WarframeStore> = {
  'solaris-united': solarisUnitedStore,
  ventkids: ventkidsStore,
  'vox-solaris': voxSolarisStore,
  ostron: ostronStore,
  'the-quills': theQuillsStore,
  'fornax-alliance': fornaxAllianceStore,
  'cleaving-glaive': cleavingGlaiveStore,
};
