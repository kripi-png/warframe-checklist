<script lang="ts">
import { BalancedMasonryGrid as MasonryGrid } from '@masonry-grid/svelte';
import ItemBlock from '#lib/components/ItemBlock.svelte';
import ItemBlockFrame from '#lib/components/ItemBlockFrame.svelte';
import { getChecklistContext } from '#lib/context/checklist.ts';
import { getCircuitRotation } from '#lib/utils.ts';

const checklistStore = getChecklistContext();

let rotation = $state<number | null>(null);
if (checklistStore.data.id === 'incarnon_adapters') {
  rotation = getCircuitRotation();
}

const isFaction = $derived(checklistStore.isFaction);
const checklistSections = $derived(
  isFaction
    ? checklistStore.data.sections.filter(
        (section) => !section.id.includes('_RANKS'),
      )
    : checklistStore.data.sections,
);
</script>

{#if checklistStore.data.sections}
  <MasonryGrid frameWidth={400} gap={10}>
    {#each checklistSections as section (section.id)}
      <ItemBlockFrame>
        <ItemBlock {section} {rotation} />
      </ItemBlockFrame>
    {/each}
  </MasonryGrid>
{/if}
