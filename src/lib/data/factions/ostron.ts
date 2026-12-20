import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const ranksSection: PageSection = {
  id: 'ostron_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    { itemId: 'offworlder', cost: [standing(5_000)] },
    // rank 2
    { itemId: 'visitor', cost: [standing(22_000)] },
    // rank 3
    { itemId: 'trusted', cost: [standing(44_000)] },
    // rank 4
    { itemId: 'surah', cost: [standing(70_000)] },
    // rank 5
    { itemId: 'kin', cost: [standing(99_000)] },
  ],
};

const hokSection: PageSection = {
  id: 'ostron-hok',
  name: 'Hok',
  items: [
    { itemId: 'ruhang-blueprint', cost: [standing(1_000)] },
    { itemId: 'jai-blueprint', cost: [standing(1_000)] },
    { itemId: 'peye-blueprint', cost: [standing(1_000)] },
    { itemId: 'seekalla-blueprint', cost: [standing(1_000)] },
    { itemId: 'laka-blueprint', cost: [standing(1_000)] },
    { itemId: 'jayap-blueprint', cost: [standing(1_000)] },
    { itemId: 'kwath-blueprint', cost: [standing(1_000)] },
    { itemId: 'kroostra-blueprint', cost: [standing(1_000)] },
    { itemId: 'korb-blueprint', cost: [standing(1_000)] },
    { itemId: 'shtung-blueprint', cost: [standing(1_000)] },
    { itemId: 'balla-blueprint', cost: [standing(1_000)] },
    { itemId: 'ooltha-blueprint', cost: [standing(1_000)] },
    { itemId: 'kronsh-blueprint', cost: [standing(1_000)] },
    { itemId: 'dehtat-blueprint', cost: [standing(1_000)] },
    { itemId: 'mewan-blueprint', cost: [standing(1_000)] },
    { itemId: 'cyath-blueprint', cost: [standing(1_000)] },
    { itemId: 'sepfahn-blueprint', cost: [standing(1_000)] },
    { itemId: 'rabvee-blueprint', cost: [standing(1_000)] },
    { itemId: 'dokrahm-blueprint', cost: [standing(1_000)] },
    { itemId: 'ruhang-ii-blueprint', cost: [standing(2_000)] },
    { itemId: 'jai-ii-blueprint', cost: [standing(2_000)] },
    { itemId: 'vargeet-ruhang-blueprint', cost: [standing(5_000)] },
    { itemId: 'ekwana-ruhang-blueprint', cost: [standing(5_000)] },
    { itemId: 'vargeet-jai-blueprint', cost: [standing(5_000)] },
    { itemId: 'ekwana-jai-blueprint', cost: [standing(5_000)] },
    { itemId: 'vargeet-ii-ruhang-blueprint', cost: [standing(7_500)] },
    { itemId: 'ekwana-ii-ruhang-blueprint', cost: [standing(7_500)] },
    { itemId: 'vargeet-ii-jai-blueprint', cost: [standing(7_500)] },
    { itemId: 'ekwana-ii-jai-blueprint', cost: [standing(7_500)] },
    { itemId: 'vargeet-ruhang-ii-blueprint', cost: [standing(10_000)] },
    { itemId: 'ekwana-ruhang-ii-blueprint', cost: [standing(10_000)] },
    { itemId: 'vargeet-jai-ii-blueprint', cost: [standing(10_000)] },
    { itemId: 'ekwana-jai-ii-blueprint', cost: [standing(10_000)] },
    { itemId: 'exodia-brave', cost: [standing(10_000)] },
    { itemId: 'exodia-valor', cost: [standing(10_000)] },
    { itemId: 'exodia-might', cost: [standing(10_000)] },
    { itemId: 'exodia-triumph', cost: [standing(10_000)] },
    { itemId: 'exodia-hunt', cost: [standing(10_000)] },
    { itemId: 'exodia-force', cost: [standing(10_000)] },
    { itemId: 'ostron-armor-set', cost: [standing(125_000)] },
  ],
};

const suumbaatSection: PageSection = {
  id: 'ostron-suumbaat',
  name: 'Old Man Suumbaat',
  items: [
    { itemId: 'nosam-cutter', cost: [standing(500)] },
    { itemId: 'tear-azurite-x10-blueprint', cost: [standing(500)] },
    { itemId: 'pyrotic-alloy-x20-blueprint', cost: [standing(500)] },
    { itemId: 'esher-devar-x10-blueprint', cost: [standing(2_500)] },
    { itemId: 'coprite-alloy-x20-blueprint', cost: [standing(2_500)] },
    { itemId: 'ostron-offworlder-sigil', cost: [standing(5_000)] },
    { itemId: 'focused-nosam-cutter', cost: [standing(750)] },
    { itemId: 'marquise-veridos-x10-blueprint', cost: [standing(5_000)] },
    { itemId: 'fersteel-alloy-x20-blueprint', cost: [standing(5_000)] },
    { itemId: 'ostron-visitor-sigil', cost: [standing(10_000)] },
    { itemId: 'star-crimzian-x6-blueprint', cost: [standing(7_500)] },
    { itemId: 'auroxium-alloy-x20-blueprint', cost: [standing(7_500)] },
    { itemId: 'ostron-trusted-sigil', cost: [standing(15_000)] },
    { itemId: 'advanced-nosam-cutter', cost: [standing(1_000)] },
    { itemId: 'radian-sentirum-x3-blueprint', cost: [standing(10_000)] },
    { itemId: 'heart-nyth-x3-blueprint', cost: [standing(10_000)] },
    { itemId: 'cracked-jug', cost: [standing(10_000)] },
    { itemId: 'grokdrul-drum-decoration', cost: [standing(10_000)] },
    { itemId: 'wide-fruit-basket', cost: [standing(10_000)] },
    { itemId: 'modest-fruit-basket', cost: [standing(10_000)] },
    { itemId: 'bountiful-fruit-basket', cost: [standing(10_000)] },
    { itemId: 'red-spices', cost: [standing(10_000)] },
    { itemId: 'iradite-nugget', cost: [standing(10_000)] },
    { itemId: 'iradite-formation-decoration', cost: [standing(10_000)] },
    { itemId: 'nistlebrush-decoration', cost: [standing(10_000)] },
    { itemId: 'ostron-surah-sigil', cost: [standing(20_000)] },
    { itemId: 'plains-of-eidolon-scene', cost: [standing(130_000)] },
    { itemId: 'cetus-scene', cost: [standing(130_000)] },
    { itemId: 'blue-spices', cost: [standing(25_000)] },
    { itemId: 'blue-cetus-sign', cost: [standing(25_000)] },
    { itemId: 'red-cetus-sign', cost: [standing(25_000)] },
    { itemId: 'green-cetus-sign', cost: [standing(25_000)] },
    { itemId: 'fishing-boot', cost: [standing(100_000)] },
    { itemId: 'veridos-glyph', cost: [standing(75_000)] },
    { itemId: 'ostron-kin-sigil', cost: [standing(30_000)] },
  ],
};

const fisherSection: PageSection = {
  id: 'ostron-fisher',
  name: 'Fisher Hai-Luk',
  items: [
    { itemId: 'lanzo-fishing-spear', cost: [standing(500)] },
    { itemId: 'tulok-fishing-spear', cost: [standing(500)] },
    { itemId: 'peram-fishing-spear', cost: [standing(500)] },
    { itemId: 'peppered-bait', cost: [standing(50)] },
    { itemId: 'luminous-dye', cost: [standing(100)] },
    { itemId: 'twilight-bait', cost: [standing(100)] },
    { itemId: 'mawfish-trophy-blueprint', cost: [standing(2_000)] },
    { itemId: 'khut-khut-trophy-blueprint', cost: [standing(2_000)] },
    { itemId: 'yogwun-trophy-blueprint', cost: [standing(2_000)] },
    { itemId: 'charc-eel-trophy-blueprint', cost: [standing(2_000)] },
    { itemId: 'goopolla-trophy-blueprint', cost: [standing(2_000)] },
    { itemId: 'murkray-bait', cost: [standing(200)] },
    { itemId: 'tralok-trophy-blueprint', cost: [standing(5_000)] },
    { itemId: 'mortus-lungfish-trophy-blueprint', cost: [standing(5_000)] },
    { itemId: 'norg-bait', cost: [standing(300)] },
    { itemId: 'sharrac-trophy-blueprint', cost: [standing(7_500)] },
    { itemId: 'karkina-trophy-blueprint', cost: [standing(7_500)] },
    { itemId: 'pharoma', cost: [standing(100)] },
    { itemId: 'cuthol-bait', cost: [standing(400)] },
    { itemId: 'murkray-trophy-blueprint', cost: [standing(10_000)] },
    { itemId: 'norg-trophy-blueprint', cost: [standing(10_000)] },
    { itemId: 'cuthol-trophy-blueprint', cost: [standing(10_000)] },
    { itemId: 'boot-trophy-blueprint', cost: [standing(10_000)] },
    { itemId: 'glappid-bait', cost: [standing(500)] },
    { itemId: 'glappid-trophy-blueprint', cost: [standing(12_500)] },
    { itemId: 'goopolla-glyph', cost: [standing(25_000)] },
  ],
};

const teasonaiSection: PageSection = {
  id: 'ostron-teasonai',
  name: 'Master Teasonai',
  items: [
    { itemId: 'kuaka-echo-lure', cost: [standing(500)] },
    { itemId: 'condroc-echo-lure', cost: [standing(1_000)] },
    { itemId: 'mergoo-echo-lure', cost: [standing(2_000)] },
    { itemId: 'vasca-kavat-echo-lure', cost: [standing(3_000)] },
    { itemId: 'vasca-curative', cost: [standing(500)] },
    { itemId: 'restorative-bond', cost: [standing(20_000)] },
    { itemId: 'manifold-bond', cost: [standing(20_000)] },
    { itemId: 'covert-bond', cost: [standing(20_000)] },
    { itemId: 'mystic-bond', cost: [standing(20_000)] },
    { itemId: 'tandem-bond', cost: [standing(20_000)] },
    { itemId: 'common-condroc-glyph', cost: [standing(75_000)] },
  ],
};

const _: PageSection = {
  id: '',
  name: '',
  items: [],
};

export const ostronPage: AcquisitionPage = {
  id: 'ostron',
  name: 'Ostron',

  sections: [
    ranksSection,
    hokSection,
    suumbaatSection,
    fisherSection,
    teasonaiSection,
  ],
};
