import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const ranksSection: PageSection = {
  id: 'ventkids_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    { itemId: 'glinty', cost: [standing(5_000)] },
    // rank 2
    { itemId: 'whozit', cost: [standing(22_000)] },
    // rank 3
    { itemId: 'proper-felon', cost: [standing(44_000)] },
    // rank 4
    { itemId: 'primo', cost: [standing(70_000)] },
    // rank 5
    { itemId: 'logical', cost: [standing(99_000)] },
  ],
};

const offeringsSection: PageSection = {
  id: 'ventkid-offerings',
  name: 'Offerings',
  items: [
    { itemId: 'bad-baby-blueprint', cost: [standing(5000)] },
    { itemId: 'coldfusor-blueprint', cost: [standing(5000)] },
    { itemId: 'beaky-blueprint', cost: [standing(5000)] },
    { itemId: 'twin-kavats-blueprint', cost: [standing(5000)] },
    {
      itemId: 'vent-pobber-ventkid-pauldrons-blueprint',
      cost: [standing(5000)],
    },
    { itemId: 'vent-pobber-ventkid-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-pobber-ventkid-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-pobber-ventkid-apparel-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-pobber-ventkid-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'kubrodon-ventkid-pauldrons-blueprint', cost: [standing(5000)] },
    { itemId: 'kubrodon-ventkid-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'kubrodon-ventkid-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'kubrodon-ventkid-apparel-blueprint', cost: [standing(5000)] },
    { itemId: 'kubrodon-ventkid-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'air-time', cost: [standing(7500)] },
    { itemId: 'trail-blazer', cost: [standing(7500)] },
    { itemId: 'mag-locks', cost: [standing(7500)] },
    { itemId: 'rail-guards', cost: [standing(7500)] },
    { itemId: 'ventkids-glinty-sigil', cost: [standing(5000)] },
    { itemId: 'flatbelly-blueprint', cost: [standing(10000)] },
    { itemId: 'arc-twelve-blueprint', cost: [standing(10000)] },
    { itemId: 'wingnut-blueprint', cost: [standing(10000)] },
    { itemId: 'step-tens-blueprint', cost: [standing(10000)] },
    { itemId: 'poppin-vert', cost: [standing(7500)] },
    { itemId: 'pop-top', cost: [standing(7500)] },
    { itemId: 'perfect-balance', cost: [standing(7500)] },
    { itemId: 'ventkids-whozit-sigil', cost: [standing(10000)] },
    { itemId: 'kinetic-friction', cost: [standing(12500)] },
    { itemId: 'venerdo-hoverdrive', cost: [standing(12500)] },
    { itemId: 'inertia-dampeners', cost: [standing(12500)] },
    { itemId: 'slay-board', cost: [standing(12500)] },
    { itemId: 'ventkids-proper-felon-sigil', cost: [standing(15000)] },
    { itemId: 'needlenose-blueprint', cost: [standing(15000)] },
    { itemId: 'hothead-blueprint', cost: [standing(15000)] },
    { itemId: 'dink-a-donk-blueprint', cost: [standing(15000)] },
    { itemId: 'fatboys-blueprint', cost: [standing(15000)] },
    { itemId: 'cold-arrival', cost: [standing(15000)] },
    { itemId: 'mad-stack', cost: [standing(15000)] },
    { itemId: 'quick-escape', cost: [standing(15000)] },
    { itemId: 'ventkids-primo-sigil', cost: [standing(20000)] },
    { itemId: 'runway-blueprint', cost: [standing(15000)] },
    { itemId: 'highbrow-blueprint', cost: [standing(15000)] },
    { itemId: 'two-sloops-blueprint', cost: [standing(15000)] },
    { itemId: 'thugs-blueprint', cost: [standing(15000)] },
    { itemId: 'sonic-boost', cost: [standing(20000)] },
    { itemId: 'extreme-velocity', cost: [standing(20000)] },
    { itemId: 'nitro-boost', cost: [standing(20000)] },
    { itemId: 'thrash-landing', cost: [standing(20000)] },
    { itemId: 'ventkids-clubhouse-scene', cost: [standing(130000)] },
    { itemId: 'vapor-trail', cost: [standing(20000)] },
    { itemId: 'primo-flair', cost: [standing(20000)] },
    { itemId: 'juice', cost: [standing(20000)] },
    { itemId: 'bomb-the-landin', cost: [standing(20000)] },
    { itemId: 'kompressa-blueprint', cost: [standing(25000)] },
    { itemId: 'kompressa-barrel-blueprint', cost: [standing(25000)] },
    { itemId: 'kompressa-receiver-blueprint', cost: [standing(25000)] },
    { itemId: 'ventkids-logical-sigil', cost: [standing(30000)] },
  ],
};

export const ventkidsPage: AcquisitionPage = {
  id: 'ventkids',
  name: 'Ventkids',

  sections: [ranksSection, offeringsSection],
};
