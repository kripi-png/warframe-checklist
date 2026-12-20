import type { AcquisitionPage, BugId, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const bug = (resourceId: BugId, quantity: number): Cost => ({
  resourceId,
  quantity,
});

const ranksSection: PageSection = {
  id: 'tau2_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    {
      itemId: 'ancient-foe',
      cost: [standing(5_000), bug('coprophage', 1), bug('coleoptera', 1)],
    },
    // rank 2
    {
      itemId: 'distrusted',
      cost: [standing(22_000), bug('blattodea', 1)],
    },
    // rank 3
    {
      itemId: 'tolerated',
      cost: [
        standing(44_000),
        bug('coprophage', 3),
        bug('blattodea', 1),
        bug('mantodea', 1),
      ],
    },
    // rank 4
    {
      itemId: 'sump-killer',
      cost: [
        standing(70_000),
        bug('mantodea', 2),
        bug('apexis', 2),
        bug('vespidae', 1),
      ],
    },
    // rank 5
    {
      itemId: 'glaive-friend',
      cost: [
        standing(99_000),
        bug('vespidae', 1),
        bug('mantodea', 1),
        bug('apexis', 1),
        bug('coprophage', 1),
        bug('blattodea', 1),
        bug('coleoptera', 1),
      ],
    },
  ],
};

const neresshSection: PageSection = {
  id: 'neressh',
  name: 'Chief Neressh',
  items: [
    { itemId: 'catulast-operator-sylket', cost: [standing(7_500)] },
    { itemId: 'dazannah-lever-rifle-skin', cost: [standing(10_000)] },
    { itemId: 'dazannah-nikana-skin', cost: [standing(7_500)] },
    { itemId: 'dazannah-staff-skin', cost: [standing(7_500)] },
    { itemId: 'sump-kigah-stencil', cost: [standing(5_000)] },
    { itemId: 'cleaving-glaive-scrawl-stencil', cost: [standing(5_000)] },
    { itemId: 'dazannah-saddle', cost: [standing(10_000)] },
    { itemId: 'cleaving-glaive-square-syandana', cost: [standing(15_000)] },
    { itemId: 'sump-shawl-syandana', cost: [standing(25_000)] },
    { itemId: 'dazannah-kunai-skin', cost: [standing(7_500)] },
    { itemId: 'uriel-mural', cost: [standing(7_500)] },
    { itemId: 'sump-war-scrawl-stencil', cost: [standing(5_000)] },
    { itemId: 'cleaving-glaive-the-old-ways-stencil', cost: [standing(5_000)] },
    { itemId: 'cleaving-glaive-two-tails-syandana', cost: [standing(15_000)] },
    { itemId: 'dazannah-bow-skin', cost: [standing(10_000)] },
    { itemId: 'wartorn-perita-scene', cost: [standing(50_000)] },
    { itemId: 'keepers-of-the-old-ways-scene', cost: [standing(50_000)] },
    { itemId: 'adis-floof-bloom', cost: [standing(15_000)] },
    { itemId: 'excalibur-mural', cost: [standing(7_500)] },
    { itemId: 'sump-raid-stencil', cost: [standing(5_000)] },
    { itemId: 'cleaving-glaive-blazon-stencil', cost: [standing(5_000)] },
    { itemId: 'sump-kaithe-skin', cost: [standing(50_000)] },
    { itemId: 'dazannah-chamfron', cost: [standing(25_000)] },
    { itemId: 'sump-signa', cost: [standing(50_000)] },
    { itemId: 'dazannah-hammer-skin', cost: [standing(25_000)] },
    { itemId: 'thumper-graveyard-scene', cost: [standing(50_000)] },
    { itemId: 'oasis-of-hope-scene', cost: [standing(50_000)] },
    { itemId: 'sump-pauldrons', cost: [standing(15_000)] },
    { itemId: 'kigah-signa', cost: [standing(75_000)] },
    { itemId: 'sump-warbanner-syandana', cost: [standing(75_000)] },
    { itemId: 'dazannah-archgun-skin', cost: [standing(15_000)] },
    { itemId: 'dazannah-glaive-skin', cost: [standing(15_000)] },
    { itemId: 'sclera-tint-eyedrops', cost: [standing(100_000)] },
    { itemId: 'skaut-prime-skin', cost: [standing(100_000)] },
    { itemId: 'verdant-ephemera', cost: [standing(75_000)] },
  ],
};

const catulastSection: PageSection = {
  id: 'catulast',
  name: 'Catulast',
  items: [
    { itemId: 'arcane-excision', cost: [standing(7_500)] },
    { itemId: 'arcane-glacier', cost: [standing(7_500)] },
    { itemId: 'arcane-rapport', cost: [standing(7_500)] },
    { itemId: 'primary-darkshot', cost: [standing(5_500)] },
    { itemId: 'entomologist-honoria', cost: [standing(5_000)] },
  ],
};

export const tau2Page: AcquisitionPage = {
  id: 'tau1',
  name: 'Cleaving Glaive',

  sections: [ranksSection, neresshSection, catulastSection],
};
