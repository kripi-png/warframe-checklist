/* Template file to be cloned */
import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const chips = (quantity: number): Cost => ({
  resourceId: 'chips',
  quantity,
});

const ranksSection: PageSection = {
  id: 'ranks',
  name: 'Ranks',
  items: [
    { itemId: 'curiosity', cost: [standing(5000) /*, bits(10_000)*/] },
    { itemId: 'feature', cost: [standing(22_000) /*, bits(25_000)*/] },
    { itemId: 'headliner', cost: [standing(44_000) /*, bits(50_000)*/] },
    { itemId: 'celebrity', cost: [standing(70_000) /*, bits(100_000)*/] },
    { itemId: 'blockbuster', cost: [standing(99_000) /*, bits(200_000)*/] },
  ],
};

const takkatammaSection: PageSection = {
  id: 'takkatamma',
  name: 'Takkatamma',
  items: [
    { itemId: 'brysko-blueprint', cost: [standing(50_000)] },
    { itemId: 'brysko-chassis-blueprint', cost: [standing(20_000)] },
    { itemId: 'brysko-neuroptics-blueprint', cost: [standing(20_000)] },
    { itemId: 'brysko-systems-blueprint', cost: [standing(20_000)] },
    { itemId: 'laryndes-front-row-honoria', cost: [standing(50_000)] },
    { itemId: 'of-fornax-honoria', cost: [standing(50_000)] },
  ],
};

const helamekSection: PageSection = {
  id: 'helamek',
  name: 'Helamek',
  items: [
    { itemId: 'plat-flip-emote', cost: [chips(1_000_000)] },

    { itemId: 'curiosity-sigil', cost: [chips(5_000)] },
    { itemId: 'feature-sigil', cost: [chips(5_000)] },
    { itemId: 'headliner-sigil', cost: [chips(5_000)] },
    { itemId: 'celebrity-sigil', cost: [chips(5_000)] },
    { itemId: 'blockbuster-sigil', cost: [chips(5_000)] },
    // arcanes
    { itemId: 'secondary-dauntless', cost: [standing(5_000)] },
    { itemId: 'shotgun-chipflip', cost: [standing(5_000)] },
    { itemId: 'melee-scourge', cost: [standing(5_000)] },
    { itemId: 'arcane-transposition', cost: [standing(5_000)] },

    { itemId: 'fornax-incubation-vault-scene', cost: [chips(100_000)] },
    { itemId: 'fornax-trophy-vault-scene', cost: [chips(100_000)] },
    { itemId: 'fornax-filtration-vault-scene', cost: [chips(100_000)] },
    { itemId: 'lastbloom-lounge-scene', cost: [chips(100_000)] },
    { itemId: 'manifold-90-bf-scene', cost: [chips(100_000)] },
    { itemId: 'elder-rustgarden-scene', cost: [chips(100_000)] },
    { itemId: 'bloom-consignment-crate-decoration', cost: [chips(40_000)] },
    { itemId: 'small-fornax-strongbox-decoration', cost: [chips(40_000)] },
    { itemId: 'large-fornax-strongbox-decoration', cost: [chips(80_000)] },
    { itemId: 'closed-flora-planter-decoration', cost: [chips(40_000)] },
    { itemId: 'empty-flora-planter-decoration', cost: [chips(40_000)] },
    { itemId: 'open-flora-planter-decoration', cost: [chips(40_000)] },
    { itemId: 'hunras-safe-decoration', cost: [chips(80_000)] },
    { itemId: 'ace-of-blooms-decoration', cost: [chips(2_000)] },
    { itemId: 'ace-of-cores-decoration', cost: [chips(2_000)] },
    { itemId: 'ace-of-moons-decoration', cost: [chips(2_000)] },
    { itemId: 'ace-of-suns-decoration', cost: [chips(2_000)] },
    { itemId: 'jack-of-blooms-decoration', cost: [chips(2_000)] },
    { itemId: 'jack-of-cores-decoration', cost: [chips(2_000)] },
    { itemId: 'jack-of-moons-decoration', cost: [chips(2_000)] },
    { itemId: 'jack-of-suns-decoration', cost: [chips(2_000)] },
    { itemId: 'king-of-blooms-decoration', cost: [chips(2_000)] },
    { itemId: 'king-of-cores-decoration', cost: [chips(2_000)] },
    { itemId: 'king-of-moons-decoration', cost: [chips(2_000)] },
    { itemId: 'king-of-suns-decoration', cost: [chips(2_000)] },
    { itemId: 'queen-of-blooms-decoration', cost: [chips(2_000)] },
    { itemId: 'queen-of-cores-decoration', cost: [chips(2_000)] },
    { itemId: 'queen-of-moons-decoration', cost: [chips(2_000)] },
    { itemId: 'queen-of-suns-decoration', cost: [chips(2_000)] },
    { itemId: 'fornax-bit-decoration', cost: [chips(2_000)] },
    { itemId: 'handful-of-bits-decoration', cost: [chips(8_000)] },
    { itemId: 'small-pile-of-bits-decoration', cost: [chips(16_000)] },
    { itemId: 'large-pile-of-bits-decoration', cost: [chips(32_000)] },
    { itemId: 'stack-of-bits-decoration', cost: [chips(64_000)] },
    { itemId: 'lastbloom-chip-decoration', cost: [chips(2_000)] },
    { itemId: 'handful-of-chips-decoration', cost: [chips(8_000)] },
    { itemId: 'small-pile-of-chips-decoration', cost: [chips(16_000)] },
    { itemId: 'large-pile-of-chips-decoration', cost: [chips(32_000)] },
    { itemId: 'stack-of-chips-decoration', cost: [chips(64_000)] },
    { itemId: 'stolen-lastbloom-chip-decoration', cost: [chips(2_000)] },
    { itemId: 'handful-of-stolen-chips-decoration', cost: [chips(8_000)] },
    { itemId: 'small-pile-of-stolen-chips-decoration', cost: [chips(16_000)] },
    { itemId: 'large-pile-of-stolen-chips-decoration', cost: [chips(32_000)] },
    { itemId: 'stack-of-stolen-chips-decoration', cost: [chips(64_000)] },
    { itemId: 'fornax-security-bypass-decoration', cost: [chips(15_000)] },
    { itemId: 'albrechts-workstool-decoration', cost: [chips(40_000)] },
    { itemId: 'albrechts-workbench-decoration', cost: [chips(60_000)] },
    { itemId: 'lastbloom-bartop-decoration', cost: [chips(80_000)] },
    { itemId: 'lastbloom-lounger-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-frondulyte-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-dendric-topiaroid-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-dendric-tower-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-sprathic-bud-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-sprathic-shrub-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-nikean-sprout-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-nikean-sapling-decoration', cost: [chips(40_000)] },
    { itemId: 'lastbloom-nikean-foliax', cost: [chips(40_000)] },
    {
      itemId: 'the-fornax-informer-lastbloom-newsstand',
      cost: [chips(150_000)],
    },
    {
      itemId: 'the-fornax-informer-manifold-newsstand',
      cost: [chips(150_000)],
    },
    {
      itemId: 'the-fornax-informer-rustgarden-newsstand',
      cost: [chips(150_000)],
    },
    { itemId: 'the-fornax-informer-newspaper-stack', cost: [chips(20_000)] },
    { itemId: 'amn-orlin-honoria', cost: [chips(100_000)] },
  ],
};

const vyathanSection: PageSection = {
  id: 'vyathan',
  name: 'Vyathan',
  items: [
    { itemId: 'clocked-in-honoria', cost: [standing(50_000)] },
    { itemId: 'dabormu-blueprint', cost: [standing(15_000)] },
    { itemId: 'dabormu-blade-blueprint', cost: [standing(5_000)] },
    { itemId: 'dabormu-handle-blueprint', cost: [standing(5_000)] },
    { itemId: 'rain-and-shine-blueprint', cost: [standing(15_000)] },
    { itemId: 'r-and-s-l-gauntlet-blueprint', cost: [standing(5_000)] },
    { itemId: 'r-and-s-r-gauntlet-blueprint', cost: [standing(15_000)] },
    { itemId: 'vondar-blueprint', cost: [standing(15_000)] },
    { itemId: 'vondar-barrel-blueprint', cost: [standing(5_000)] },
    { itemId: 'vondar-receiver-blueprint', cost: [standing(5_000)] },
    { itemId: 'vondar-stock-blueprint', cost: [standing(5_000)] },
  ],
};

export const tau1Page: AcquisitionPage = {
  id: 'tau1',
  name: 'Fornax Alliance',

  sections: [ranksSection, takkatammaSection, helamekSection, vyathanSection],
};
