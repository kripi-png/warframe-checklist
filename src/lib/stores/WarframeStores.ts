import {
  citrineItems,
  dagathItems,
  danteItems,
  follieItems,
  incaronAdapterItems,
  jadeItems,
  koumeiItems,
  kullervoItems,
  narinItems,
  nokkoItems,
  oraxiaItems,
  orionSiriusItems,
  praghasaItems,
  templeItems,
  urielItems,
  vorunaItems,
} from '$lib/data/items';
import { createWarframeStore, type WarframeStore } from './createWarframeStore';
import { citrinePage } from '$lib/data/warframes/citrine';
import { folliePage } from '$lib/data/warframes/follie';
import { jadePage } from '$lib/data/warframes/jade';
import { koumeiPage } from '$lib/data/warframes/koumei';
import { narinPage } from '$lib/data/warframes/narin';
import { nokkoPage } from '$lib/data/warframes/nokko';
import { oraxiaPage } from '$lib/data/warframes/oraxia';
import { orionSiriusPage } from '$lib/data/warframes/sirius_orion';
import { templePage } from '$lib/data/warframes/temple';
import { vorunaPage } from '$lib/data/warframes/voruna';
import { kullervoPage } from '$lib/data/warframes/kullervo';
import { urielPage } from '$lib/data/warframes/uriel';
import { dantePage } from '$lib/data/warframes/dante';
import { dagathPage } from '$lib/data/warframes/dagath';
import { incaronAdapterPage } from '$lib/data/incarnon_adapters';
import { praghasaPage } from '$lib/data/taubound_praghasa';

export const praghasaStore = createWarframeStore(
  'praghasa',
  praghasaPage,
  praghasaItems,
  [{ resourceId: 'moonflesh', quantity: 0 }],
);

export const dagathStore = createWarframeStore(
  'dagath',
  dagathPage,
  dagathItems,
  [{ resourceId: 'vainthorn', quantity: 0 }],
);

export const danteStore = createWarframeStore('dante', dantePage, danteItems, [
  { resourceId: 'vessel-capillaries', quantity: 0 },
]);

export const urielStore = createWarframeStore('uriel', urielPage, urielItems, [
  { resourceId: 'maphica', quantity: 0 },
]);

export const citrineStore = createWarframeStore(
  'citrine',
  citrinePage,
  citrineItems,
  [
    { resourceId: 'blue', quantity: 0 },
    { resourceId: 'red', quantity: 0 },
  ],
);

export const follieStore = createWarframeStore(
  'follie',
  folliePage,
  follieItems,
  [{ resourceId: 'atramentum', quantity: 0 }],
);

export const jadeStore = createWarframeStore('jade', jadePage, jadeItems, [
  { resourceId: 'vestigial-motes', quantity: 0 },
]);

export const koumeiStore = createWarframeStore(
  'koumei',
  koumeiPage,
  koumeiItems,
  [{ resourceId: 'fate-pearl', quantity: 0 }],
);
export const narinStore = createWarframeStore('narin', narinPage, narinItems, [
  { resourceId: 'entropic-kuva', quantity: 0 },
]);

export const nokkoStore = createWarframeStore('nokko', nokkoPage, nokkoItems, [
  { resourceId: 'fergolyte', quantity: 0 },
]);

export const oraxiaStore = createWarframeStore(
  'oraxia',
  oraxiaPage,
  oraxiaItems,
  [{ resourceId: 'scuttler-husks', quantity: 0 }],
);

export const orionSiriusStore = createWarframeStore(
  'orionSirius',
  orionSiriusPage,
  orionSiriusItems,
  [
    { resourceId: 'crimson', quantity: 0 },
    { resourceId: 'emerald', quantity: 0 },
  ],
);

export const templeStore = createWarframeStore(
  'temple',
  templePage,
  templeItems,
  [{ resourceId: 'beating-heartstrings', quantity: 0 }],
);

export const vorunaStore = createWarframeStore(
  'voruna',
  vorunaPage,
  vorunaItems,
  [{ resourceId: 'lua-thrax-plasma', quantity: 0 }],
);

export const kullervoStore = createWarframeStore(
  'kullervo',
  kullervoPage,
  kullervoItems,
  [{ resourceId: 'kullervos-bane', quantity: 0 }],
);

export const incarnonAdapterStore = createWarframeStore(
  'incaronAdapter',
  incaronAdapterPage,
  incaronAdapterItems,
  [
    { resourceId: 'pathos-clamp', quantity: 0 },
    { resourceId: 'nacreous-pebble', quantity: 0 },
    { resourceId: 'aggristone', quantity: 0 },
    { resourceId: 'saggen-pearls', quantity: 0 },
    { resourceId: 'maw-fang', quantity: 0 },
    { resourceId: 'ariette-scale', quantity: 0 },
    { resourceId: 'rune-marrow', quantity: 0 },
    { resourceId: 'silphsela', quantity: 0 },
    { resourceId: 'tasoma-extract', quantity: 0 },
    { resourceId: 'dracroot', quantity: 0 },
    { resourceId: 'ueymag', quantity: 0 },
    { resourceId: 'yao-shrubs', quantity: 0 },
    { resourceId: 'kovnik', quantity: 0 },
    { resourceId: 'connola-sprouts', quantity: 0 },
    { resourceId: 'eevani', quantity: 0 },
    { resourceId: 'lamentus', quantity: 0 },
  ],
);

export const WarframeStores: Record<string, WarframeStore> = {
  follie: follieStore,
  citrine: citrineStore,
  nokko: nokkoStore,
  koumei: koumeiStore,
  narin: narinStore,
  'sirius-orion': orionSiriusStore,
  voruna: vorunaStore,
  temple: templeStore,
  oraxia: oraxiaStore,
  jade: jadeStore,
  kullervo: kullervoStore,
  uriel: urielStore,
  dante: danteStore,
  dagath: dagathStore,
  'incarnon-adapters': incarnonAdapterStore,
  praghasa: praghasaStore,
};
