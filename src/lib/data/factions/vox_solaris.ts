import type { AcquisitionPage, Cost, PageSection } from '../types';

const standing = (quantity: number): Cost => ({
  resourceId: 'standing',
  quantity,
});

const toroid = (
  resourceId:
    | 'vega-toroid'
    | 'calda-toroid'
    | 'sola-toroid'
    | 'narmer-isoplast'
    | 'crisma-toroid'
    | 'lazulite-toroid',
  quantity: number,
): Cost => ({
  resourceId,
  quantity,
});

const ranksSection: PageSection = {
  id: 'vox-solaris_RANKS',
  name: 'Ranks',
  items: [
    // rank 1
    {
      itemId: 'operative',
      cost: [
        standing(5_000),
        toroid('calda-toroid', 1),
        toroid('vega-toroid', 1),
        toroid('sola-toroid', 1),
      ],
    },
    // rank 2
    {
      itemId: 'agent',
      cost: [standing(22_000), toroid('vega-toroid', 20)],
    },
    // rank 3
    {
      itemId: 'hand',
      cost: [standing(44_000), toroid('calda-toroid', 10)],
    },
    // rank 4
    {
      itemId: 'instrument',
      cost: [standing(70_000), toroid('sola-toroid', 20)],
    },
    // rank 5
    {
      itemId: 'shadow',
      cost: [standing(99_000), toroid('crisma-toroid', 30)],
    },
  ],
};

const offeringsSection: PageSection = {
  id: 'vox-solaris-offerings',
  name: 'Offerings',
  items: [
    { itemId: 'haztech-pauldrons-blueprint', cost: [standing(5000)] },
    { itemId: 'haztech-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'haztech-apparel-blueprint', cost: [standing(5000)] },
    { itemId: 'haztech-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'haztech-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'smelter-pauldrons-blueprint', cost: [standing(5000)] },
    { itemId: 'smelter-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'smelter-apparel-blueprint', cost: [standing(5000)] },
    { itemId: 'smelter-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'smelter-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'outrider-pauldrons-blueprint', cost: [standing(5000)] },
    { itemId: 'outrider-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'outrider-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'outrider-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-rat-pauldrons-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-rat-cuirass-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-rat-mask-blueprint', cost: [standing(5000)] },
    { itemId: 'vent-rat-greaves-blueprint', cost: [standing(5000)] },
    { itemId: 'vox-solaris-operative-sigil', cost: [standing(5000)] },
    { itemId: 'cantic-prism-blueprint', cost: [standing(3000)] },
    { itemId: 'exard-scaffold-blueprint', cost: [standing(3000)] },
    { itemId: 'suo-brace-blueprint', cost: [standing(3000)] },
    { itemId: 'virtuos-surge', cost: [standing(5000)] },
    { itemId: 'virtuos-spike', cost: [standing(5000)] },
    { itemId: 'baruuk-blueprint', cost: [standing(5000)] },
    { itemId: 'hildryn-blueprint', cost: [standing(5000)] },
    { itemId: 'vox-solaris-agent-sigil', cost: [standing(10000)] },
    { itemId: 'lega-prism-blueprint', cost: [standing(3000)] },
    { itemId: 'dissic-scaffold-blueprint', cost: [standing(3000)] },
    { itemId: 'plaga-brace-blueprint', cost: [standing(3000)] },
    { itemId: 'baruuk-chassis-blueprint', cost: [standing(5000)] },
    { itemId: 'baruuk-neuroptics-blueprint', cost: [standing(5000)] },
    { itemId: 'baruuk-systems-blueprint', cost: [standing(5000)] },
    { itemId: 'virtuos-forge', cost: [standing(7500)] },
    { itemId: 'virtuos-trojan', cost: [standing(7500)] },
    { itemId: 'gyromag-systems', cost: [standing(1000)] },
    { itemId: 'atmo-systems', cost: [standing(2500)] },
    { itemId: 'repeller-systems', cost: [standing(5000)] },
    { itemId: 'vox-solaris-hand-sigil', cost: [standing(15000)] },
    { itemId: 'klamora-prism-blueprint', cost: [standing(3000)] },
    { itemId: 'propa-scaffold-blueprint', cost: [standing(3000)] },
    { itemId: 'certus-brace-blueprint', cost: [standing(3000)] },
    { itemId: 'magus-anomaly', cost: [standing(10000)] },
    { itemId: 'magus-destruct', cost: [standing(10000)] },
    { itemId: 'magus-lockdown', cost: [standing(10000)] },
    { itemId: 'magus-firewall', cost: [standing(10000)] },
    { itemId: 'magus-drive', cost: [standing(10000)] },
    { itemId: 'vox-solaris-instrument-sigil', cost: [standing(20000)] },
    { itemId: 'magus-repair', cost: [standing(10000)] },
    { itemId: 'magus-melt', cost: [standing(10000)] },
    { itemId: 'magus-overload', cost: [standing(10000)] },
    { itemId: 'magus-accelerant', cost: [standing(10000)] },
    { itemId: 'magus-glitch', cost: [standing(10000)] },
    { itemId: 'magus-revert', cost: [standing(10000)] },
    { itemId: 'praghasa-throne-room-scene', cost: [standing(130000)] },
    { itemId: 'vox-solaris-shadow-sigil', cost: [standing(30000)] },
  ],
};

export const voxSolarisPage: AcquisitionPage = {
  id: 'vox-solaris',
  name: 'Vox Solaris',

  sections: [ranksSection, offeringsSection],
};
