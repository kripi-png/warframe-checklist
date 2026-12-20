import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const shard = (
  resourceId: 'eidolon-shard' | 'intact-sentient-core',
  quantity: number,
): Cost => ({
  resourceId,
  quantity,
});

const ranksSection: PageSection = {
  id: 'the-quills_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    {
      itemId: 'mote',
      cost: [standing(5_000), shard('intact-sentient-core', 10)],
    },
    // rank 2
    {
      itemId: 'observer',
      cost: [standing(22_000), shard('intact-sentient-core', 20)],
    },
    // rank 3
    {
      itemId: 'adherent',
      cost: [standing(44_000), shard('eidolon-shard', 10)],
    },
    // rank 4
    {
      itemId: 'insrument',
      cost: [standing(70_000), shard('eidolon-shard', 20)],
    },
    // rank 5
    {
      itemId: 'architect',
      cost: [standing(99_000), shard('eidolon-shard', 30)],
    },
  ],
};

const arcanesSection: PageSection = {
  id: 'the-quills-arcanes',
  name: 'Arcanes',
  items: [
    { itemId: 'magus-vigor', cost: [standing(2_500)] },
    { itemId: 'virtuos-null', cost: [standing(2_500)] },
    { itemId: 'magus-husk', cost: [standing(5_000)] },
    { itemId: 'virtuos-tempo', cost: [standing(5_000)] },
    { itemId: 'virtuos-fury', cost: [standing(7_500)] },
    { itemId: 'magus-cloud', cost: [standing(10_000)] },
    { itemId: 'virtuos-strike', cost: [standing(10_000)] },
    { itemId: 'magus-cadence', cost: [standing(10_000)] },
    { itemId: 'magus-replenish', cost: [standing(10_000)] },
    { itemId: 'virtuos-shadow', cost: [standing(10_000)] },
    { itemId: 'virtuos-ghost', cost: [standing(10_000)] },
    { itemId: 'magus-elevate', cost: [standing(10_000)] },
    { itemId: 'magus-nourish', cost: [standing(10_000)] },
  ],
};

const ampPartsSection: PageSection = {
  id: 'the-quills-amps',
  name: 'Amps',
  items: [
    { itemId: 'mote-amp-blueprint', cost: [standing(500)] },
    { itemId: 'raplak-prism-blueprint', cost: [standing(1_000)] },
    { itemId: 'pencha-scaffold-blueprint', cost: [standing(1_000)] },
    { itemId: 'clapkra-brace-blueprint', cost: [standing(1_000)] },
    { itemId: 'shwaak-prism-blueprint', cost: [standing(1_500)] },
    { itemId: 'shraksun-scaffold-blueprint', cost: [standing(1_500)] },
    { itemId: 'juttni-brace-blueprint', cost: [standing(1_500)] },
    { itemId: 'granmu-prism-blueprint', cost: [standing(2_000)] },
    { itemId: 'klebrik-scaffold-blueprint', cost: [standing(2_000)] },
    { itemId: 'lohrin-brace-blueprint', cost: [standing(2_000)] },
    { itemId: 'rahn-prism-blueprint', cost: [standing(2_500)] },
    { itemId: 'phahd-scaffold-blueprint', cost: [standing(2_500)] },
    { itemId: 'anspatha-brace-blueprint', cost: [standing(2_500)] },
  ],
};
const otherSection: PageSection = {
  id: 'the-quills-other',
  name: 'Other',
  items: [
    { itemId: 'ceno-cuirass-blueprint', cost: [standing(2_000)] },
    { itemId: 'ceno-apparel-blueprint', cost: [standing(2_000)] },
    { itemId: 'vahd-cuirass-blueprint', cost: [standing(2_000)] },
    { itemId: 'vahd-apparel-blueprint', cost: [standing(2_000)] },
    { itemId: 'quills-mote-sigil', cost: [standing(5_000)] },
    { itemId: 'ceno-pauldrons-blueprint', cost: [standing(5_000)] },
    { itemId: 'vahd-pauldrons-blueprint', cost: [standing(5_000)] },
    { itemId: 'quills-observer-sigil', cost: [standing(10_000)] },
    { itemId: 'ceno-greaves-blueprint', cost: [standing(7_500)] },
    { itemId: 'vahd-greaves-blueprint', cost: [standing(7_500)] },
    { itemId: 'quills-adherent-sigil', cost: [standing(15_000)] },
    { itemId: 'ceno-helmet-blueprint', cost: [standing(10_000)] },
    { itemId: 'vahd-mask-blueprint', cost: [standing(10_000)] },
    { itemId: 'glowing-sentient-core', cost: [standing(10_000)] },
    { itemId: 'eidolon-relic', cost: [standing(10_000)] },
    { itemId: 'quills-instrument-sigil', cost: [standing(20_000)] },
    { itemId: 'cetus-wisp', cost: [standing(2_000)] },
    { itemId: 'agkani-stone', cost: [standing(25_000)] },
    { itemId: 'hood-display-black', cost: [standing(25_000)] },
    { itemId: 'hood-display-teal', cost: [standing(25_000)] },
    { itemId: 'hood-display-grey', cost: [standing(25_000)] },
    { itemId: 'onkkos-command-post-scene', cost: [standing(100_000)] },
    { itemId: 'quills-architect-sigil', cost: [standing(30_000)] },
  ],
};

export const theQuillsPage: AcquisitionPage = {
  id: 'the-quills',
  name: 'The Quills',

  sections: [ranksSection, arcanesSection, ampPartsSection, otherSection],
};
