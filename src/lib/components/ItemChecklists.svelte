<script lang="ts">
import Check from '@lucide/svelte/icons/check';
import { BalancedMasonryGrid as MasonryGrid } from '@masonry-grid/svelte';
import ItemBlock from '#lib/components/ItemBlock.svelte';
import ItemBlockFrame from '#lib/components/ItemBlockFrame.svelte';
import { getChecklistContext } from '#lib/context/checklist.ts';
import { settingsStore } from '#lib/stores/UserSettings.ts';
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

const hideCompletedSections = $derived(
  settingsStore.getSetting('hideCompletedSections'),
);

const visibleSections = $derived(
  checklistSections.filter((section) =>
    hideCompletedSections
      ? section.items.some(
          (item) => !checklistStore.isCompleted(item.itemId, false),
        )
      : true,
  ),
);
</script>

{#if checklistStore.data.sections}
  <MasonryGrid frameWidth={400} gap={10}>
    {#each visibleSections as section (section.id)}
      <ItemBlockFrame>
        <ItemBlock {section} {rotation} />
      </ItemBlockFrame>
    {:else}
      <div class="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <div class="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check class="size-7" />
        </div>
        <div class="space-y-1">
          <h3 class="text-lg font-semibold">All Done!</h3>
          <p class="text-sm text-muted-foreground">
            You've completed everything in this section.
          </p>
        </div>
      </div>
    {/each}
  </MasonryGrid>
{/if}
