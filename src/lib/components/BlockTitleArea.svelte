<script lang="ts">
import ChevronUp from '@lucide/svelte/icons/chevron-up';
import ChevronDown from '@lucide/svelte/icons/chevron-down';
import { settingsStore } from '$lib/stores/UserSettings';
import { getChecklistContext } from '$lib/context/checklist';
import { getCostSpan, getRotationStartDate } from '$lib/utils';
import * as Tooltip from '$lib/components/ui/tooltip/index.js';
import { Progress } from '$lib/components/ui/progress/index.js';
import { Button } from '$lib/components/ui/button/index.js';
import type { PageSection } from '$lib/data/types';

const checklist = getChecklistContext();
type Props = {
  section: PageSection;
  isOpen: boolean;
  completedCount: number;
  rotation: number | null;
};
let {
  section,
  completedCount,
  isOpen = $bindable(),
  rotation,
}: Props = $props();

const includeHelminthSacrifice = $derived(
  settingsStore.getSetting('includeHelminthSacrifice') as boolean,
);

let totalCost = $derived(
  checklist.getTotalNeeded(includeHelminthSacrifice, section),
);
let sectionIndex = $derived(Number(Number(section.id.split('_')[1])));
let isActiveRotationSection = $derived(rotation && sectionIndex === rotation);

let rotationStartDate = $derived(getRotationStartDate(sectionIndex));
// add week minus one second to get time just before weekly reset
let rotationEndDate = $derived(
  new Date(rotationStartDate.getTime() + 7 * 24 * 60 * 60 * 1000 - 1000),
);

const handleOpenToggle = () => {
  settingsStore.toggleSectionOpen(section.id);
};
</script>

<div class="grid grid-cols-[2.5rem_1fr_2.5rem] items-center py-2">
  <div></div>

  <div class="space-y-1 text-center">
    <h2
      class="text-2xl font-bold text-foreground"
      class:text-lime-400={isActiveRotationSection}
    >
      {section.name}
    </h2>

    {#if rotation !== null}
      <Tooltip.Root>
        <Tooltip.Trigger>
          <p class="cursor-help text-sm text-muted-foreground">
            {rotationStartDate.toLocaleDateString()}
            –
            {rotationEndDate.toLocaleDateString()}
          </p>
        </Tooltip.Trigger>

        <Tooltip.Content>
          <div class="space-y-1 text-sm">
            <p>Start: {rotationStartDate.toLocaleString()}</p>
            <p>End: {rotationEndDate.toLocaleString()}</p>
          </div>
        </Tooltip.Content>
      </Tooltip.Root>
    {/if}
  </div>

  <Button
    variant="ghost"
    size="icon"
    class="justify-self-end"
    onclick={handleOpenToggle}
    aria-label={isOpen ? "Collapse section" : "Expand section"}
  >
    {#if isOpen}
      <ChevronUp />
    {:else}
      <ChevronDown />
    {/if}
  </Button>
</div>

<div class="space-y-2 py-2">
  <div class="flex items-center justify-center gap-2">
    <span class="text-sm font-semibold tabular-nums">
      {completedCount} / {section.items.length}
    </span>

    <span class="text-xs text-muted-foreground">
      Completed
    </span>
  </div>

  <Progress
    value={section.items.length > 0
      ? (completedCount / section.items.length) * 100
      : 0}
    class="h-1.5"
  />

  <div class="flex justify-center">
    <Tooltip.Root>
      <Tooltip.Trigger>
        <span class="cursor-help text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Total Resources
        </span>
      </Tooltip.Trigger>

      {#if Object.keys(totalCost).length}
        <Tooltip.Content>
          <div class="space-y-1">
            {#each Object.entries(totalCost) as cost}
              <p class="text-sm">
                {@html getCostSpan(
                  { resourceId: cost[0], quantity: cost[1] },
                  true
                )}
              </p>
            {/each}
          </div>
        </Tooltip.Content>
      {/if}
    </Tooltip.Root>
  </div>
</div>
