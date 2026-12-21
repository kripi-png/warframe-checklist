import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const bond = (
  resourceId:
    | 'familial-bond'
    | 'advances-bond'
    | 'medical-bond'
    | 'shelter-bond'
    | 'training-bond',
  quantity: number,
): Cost => ({
  resourceId,
  quantity,
});

const ranksSection: PageSection = {
  id: 'solaris-united_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    {
      itemId: 'outworlder',
      cost: [standing(5_000), bond('training-bond', 2)],
    },
    // rank 2
    {
      itemId: 'rapscallion',
      cost: [
        standing(22_000),
        bond('shelter-bond', 3),
        bond('training-bond', 2),
      ],
    },
    // rank 3
    {
      itemId: 'doer',
      cost: [
        standing(44_000),
        bond('medical-bond', 4),
        bond('shelter-bond', 3),
        bond('training-bond', 2),
      ],
    },
    // rank 4
    {
      itemId: 'cove',
      cost: [
        standing(70_000),
        bond('advances-bond', 5),
        bond('medical-bond', 4),
        bond('shelter-bond', 3),
      ],
    },
    // rank 5
    {
      itemId: 'old-mate',
      cost: [
        standing(99_000),
        bond('familial-bond', 5),
        bond('advances-bond', 5),
        bond('medical-bond', 3),
      ],
    },
  ],
};

const rudeZuudSection: PageSection = {
  id: 'solaris-united-zuud',
  name: 'Rude Zuud',
  items: [
    { itemId: 'catchmoon-blueprint', cost: [standing(500)] },
    { itemId: 'tombfinger-blueprint', cost: [standing(500)] },
    { itemId: 'rattleguts-blueprint', cost: [standing(500)] },
    { itemId: 'gaze-blueprint', cost: [standing(500)] },
    { itemId: 'ramble-blueprint', cost: [standing(750)] },
    { itemId: 'lovetap-blueprint', cost: [standing(500)] },
    { itemId: 'deepbreath-blueprint', cost: [standing(500)] },
    { itemId: 'slap-blueprint', cost: [standing(500)] },
    { itemId: 'haymaker-blueprint', cost: [standing(1_000)] },
    { itemId: 'gibber-blueprint', cost: [standing(1_000)] },
    { itemId: 'brash-blueprint', cost: [standing(1_000)] },
    { itemId: 'shrewd-blueprint', cost: [standing(1_000)] },
    { itemId: 'bellows-blueprint', cost: [standing(1_000)] },
    { itemId: 'zip-blueprint', cost: [standing(1_000)] },
    { itemId: 'bashrack-blueprint', cost: [standing(2_000)] },
    { itemId: 'slapneedle-blueprint', cost: [standing(2_000)] },
    { itemId: 'sparkfire-blueprint', cost: [standing(2_000)] },
    { itemId: 'swiftfire-blueprint', cost: [standing(2_000)] },
    { itemId: 'steadyslam-blueprint', cost: [standing(2_000)] },
    { itemId: 'tremor-blueprint', cost: [standing(2_000)] },
    { itemId: 'stitch-blueprint', cost: [standing(2_000)] },
    { itemId: 'zipneedle-blueprint', cost: [standing(3_000)] },
    { itemId: 'thunderdrum-blueprint', cost: [standing(3_000)] },
    { itemId: 'zipfire-blueprint', cost: [standing(3_000)] },
    { itemId: 'splat-blueprint', cost: [standing(4_000)] },
    { itemId: 'killstream-blueprint', cost: [standing(4_000)] },
    { itemId: 'ramflare-blueprint', cost: [standing(4_000)] },
    { itemId: 'flutterfire-blueprint', cost: [standing(4_000)] },
    { itemId: 'pax-soar', cost: [standing(10_000)] },
    { itemId: 'pax-charge', cost: [standing(10_000)] },
    { itemId: 'pax-bolt', cost: [standing(10_000)] },
    { itemId: 'pax-seeker', cost: [standing(10_000)] },
    { itemId: 'solaris-armor-set', cost: [standing(125_000)] },
  ],
};

const legsSection: PageSection = {
  id: 'solaris-united-legs',
  name: 'Legs',
  items: [
    { itemId: 'drimper-bracket-blueprint', cost: [standing(500)] },
    { itemId: 'tian-bracket-blueprint', cost: [standing(500)] },
    { itemId: 'para-moa-blueprint', cost: [standing(500)] },
    { itemId: 'drex-core-blueprint', cost: [standing(500)] },
    { itemId: 'trux-gyro-blueprint', cost: [standing(500)] },
    { itemId: 'lambeo-moa-blueprint', cost: [standing(1000)] },
    { itemId: 'krisys-core-blueprint', cost: [standing(1000)] },
    { itemId: 'jonsin-bracket-blueprint', cost: [standing(1000)] },
    { itemId: 'harpen-gyro-blueprint', cost: [standing(1000)] },
    { itemId: 'oloro-moa-blueprint', cost: [standing(2000)] },
    { itemId: 'alcrom-core-blueprint', cost: [standing(2000)] },
    { itemId: 'gauth-bracket-blueprint', cost: [standing(2000)] },
    { itemId: 'aegron-gyro-blueprint', cost: [standing(2000)] },
    { itemId: 'nychus-moa-blueprint', cost: [standing(3000)] },
    { itemId: 'munit-gyro-blueprint', cost: [standing(3000)] },
    { itemId: 'hona-bracket-blueprint', cost: [standing(3000)] },
    { itemId: 'hextra-gyro-blueprint', cost: [standing(3000)] },
    { itemId: 'lehan-core-blueprint', cost: [standing(4000)] },
    { itemId: 'phazor-gyro-blueprint', cost: [standing(4000)] },
    { itemId: 'atheca-gyro-blueprint', cost: [standing(4000)] },
    { itemId: 'tyli-gyro-blueprint', cost: [standing(4000)] },
    { itemId: 'cryotra-blueprint', cost: [standing(10000)] },
    { itemId: 'tazicor-blueprint', cost: [standing(10000)] },
    { itemId: 'vulcax-blueprint', cost: [standing(10000)] },
    { itemId: 'helstrum-blueprint', cost: [standing(10000)] },
  ],
};
const businessSection: PageSection = {
  id: 'solaris-united-business',
  name: 'The Business',
  items: [
    { itemId: 'tranq-rifle', cost: [standing(500)] },
    { itemId: 'pobbers-echo-lure', cost: [standing(500)] },
    { itemId: 'shockprod-fishing-spear', cost: [standing(500)] },
    { itemId: 'virmink-echo-lure', cost: [standing(1000)] },
    { itemId: 'sapcaddy-trophy-blueprint', cost: [standing(1500)] },
    { itemId: 'echowinder-trophy-blueprint', cost: [standing(1500)] },
    { itemId: 'brickie-trophy-blueprint', cost: [standing(1500)] },
    { itemId: 'scrubber-trophy-blueprint', cost: [standing(1500)] },
    { itemId: 'tink-trophy-blueprint', cost: [standing(1500)] },
    { itemId: 'sawgaw-echo-lure', cost: [standing(2000)] },
    { itemId: 'eye-eye-trophy-blueprint', cost: [standing(3000)] },
    { itemId: 'kriller-trophy-blueprint', cost: [standing(3000)] },
    { itemId: 'recaster-trophy-blueprint', cost: [standing(3000)] },
    { itemId: 'bolarola-echo-lure', cost: [standing(4000)] },
    { itemId: 'reinforced-bond', cost: [standing(20000)] },
    { itemId: 'aerial-bond', cost: [standing(20000)] },
    { itemId: 'momentous-bond', cost: [standing(20000)] },
    { itemId: 'tenacious-bond', cost: [standing(20000)] },
    { itemId: 'astral-bond', cost: [standing(20000)] },
    { itemId: 'stunna-fishing-spear', cost: [standing(5000)] },
    { itemId: 'mirewinder-trophy-blueprint', cost: [standing(6000)] },
    { itemId: 'longwinder-trophy-blueprint', cost: [standing(6000)] },
    { itemId: 'horrasque-echo-lure', cost: [standing(8000)] },
    { itemId: 'stover-echo-lure', cost: [standing(8000)] },
    { itemId: 'charamote-trophy-blueprint', cost: [standing(9000)] },
    { itemId: 'tromyzon-trophy-blueprint', cost: [standing(9000)] },
    { itemId: 'boot-trophy-blueprint', cost: [standing(10000)] },
    { itemId: 'kubrodon-echo-lure', cost: [standing(10000)] },
    { itemId: 'synathid-trophy-blueprint', cost: [standing(15000)] },
    { itemId: 'oxylus-blueprint', cost: [standing(20000)] },
    { itemId: 'sapcaddy-glyph', cost: [standing(75000)] },
    { itemId: 'delicate-pobber-glyph', cost: [standing(75000)] },
  ],
};
const smokeFingerSection: PageSection = {
  id: 'solaris-united-smokefinger',
  name: 'smokefinger',
  items: [
    { itemId: 'sunpoint-plasma-drill', cost: [standing(2500)] },
    { itemId: 'smooth-phasmin-x10-blueprint', cost: [standing(1000)] },
    { itemId: 'travocyte-alloy-x20-blueprint', cost: [standing(1000)] },
    { itemId: 'heart-noctrul-x10-blueprint', cost: [standing(1000)] },
    { itemId: 'axidrol-alloy-x20-blueprint', cost: [standing(1000)] },
    { itemId: 'goblite-tears-x10-blueprint', cost: [standing(2000)] },
    { itemId: 'venerdo-alloy-x20-blueprint', cost: [standing(2000)] },
    { itemId: 'solaris-united-outworlder-sigil', cost: [standing(5000)] },
    { itemId: 'star-amarast-x6-blueprint', cost: [standing(4000)] },
    { itemId: 'hespazym-alloy-x20-blueprint', cost: [standing(4000)] },
    { itemId: 'solaris-united-rapscallion-sigil', cost: [standing(10000)] },
    { itemId: 'radiant-zodian-x3-blueprint', cost: [standing(8000)] },
    { itemId: 'solaris-united-doer-sigil', cost: [standing(15000)] },
    { itemId: 'marquise-thyst-x3-blueprint', cost: [standing(12000)] },
    { itemId: 'solaris-united-cove-sigil', cost: [standing(20000)] },
    { itemId: 'tepa-decoration', cost: [standing(10000)] },
    { itemId: 'thermal-sludge-cannister-decoration', cost: [standing(10000)] },
    { itemId: 'orb-vallis-scene', cost: [standing(130000)] },
    { itemId: 'fortuna-scene', cost: [standing(130000)] },
    { itemId: 'sunpoint-plasma-drill-range-widget', cost: [standing(30000)] },
    {
      itemId: 'sunpoint-plasma-drill-silencer-widget',
      cost: [standing(30000)],
    },
    { itemId: 'goblite-glyph', cost: [standing(75000)] },
    { itemId: 'solaris-united-old-mate-sigil', cost: [standing(30000)] },
  ],
};

export const solarisUnitedPage: AcquisitionPage = {
  id: 'solaris-united',
  name: 'Solaris United',

  sections: [
    ranksSection,
    rudeZuudSection,
    legsSection,
    businessSection,
    smokeFingerSection,
  ],
};
