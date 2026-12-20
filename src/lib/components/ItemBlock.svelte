<script lang="ts">
import { onMount } from 'svelte';
import { Button } from '#lib/components/ui/button/index.js';
import * as Card from '#lib/components/ui/card/index.js';
import * as Checkbox from '#lib/components/ui/checkbox/index.js';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import { getChecklistContext } from '#lib/context/checklist.ts';
import type { PageSection } from '#lib/data/types.ts';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { itemName } from '#lib/utils.ts';
import BlockTitleArea from './BlockTitleArea.svelte';
import Colored from './molecules/Colored.svelte';
import InputWithButtons from './molecules/InputWithButtons.svelte';
import Placeholder from './molecules/Placeholder.svelte';

type Props = {
  section: PageSection;
  rotation: number | null;
};

let { section, rotation }: Props = $props();

const checklist = getChecklistContext();

const settings = $derived(settingsStore.settings);

let completedCount = $derived(
  section.items.filter((sItem) =>
    checklist.isCompleted(sItem.itemId, settings.includeHelminthSacrifice),
  ).length,
);

const isCompleted = $derived(
  settings.hideCompleted && completedCount === section.items.length,
);

let isOpen = $derived(settingsStore.isSectionOpen(section.id) && !isCompleted);

const rank = $derived(checklist.rank.currentRank);

let hydrated = $state(false);
onMount(() => (hydrated = true));
</script>

<Card.Root class="gap-0 overflow-hidden rounded-lg py-0 shadow-none">
  <Card.Header class="px-2 pb-2 pt-2">
    <BlockTitleArea
      bind:isOpen
      {section}
      {completedCount}
      accurateCompletion={checklist.getAccurateCompletion(section, settings.includeHelminthSacrifice)}
      {rotation}
    />
  </Card.Header>

  {#if isOpen}
    {#if hydrated}
      <Card.Content class="px-2 pb-3 pt-0">
        <div class="divide-y">
          {#each section.items as sectionItem, i (sectionItem.itemId + '_' + i)}
            {const item = $derived(checklist.getItem(sectionItem.itemId))}

            {#if item}
              {const canAfford = $derived(checklist.canAfford(sectionItem.itemId))}
              {const locked = $derived(item.rankNeeded && item.rankNeeded > rank)}
              {const isItemCompleted = $derived(checklist.isCompleted(
                sectionItem.itemId,
                settings.includeHelminthSacrifice
              ))}
              {const requiredToComplete = $derived(checklist.getRequiredToComplete(
                sectionItem.itemId,
                settings.includeHelminthSacrifice
              ))}
              {const acquired = $derived(checklist.getAcquired(item.id))}

              {const isVisible = $derived(!(settings.lockedDisplayState === "hidden" && locked) && !(settings.hideCompleted && isItemCompleted))}

              {#if isVisible}
                {const canPurchase = $derived(canAfford && !isItemCompleted)}

                <div class={[
                  "grid grid-cols-1 items-center gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_auto]",
                  { "bg-destructive/10 text-destructive": locked && settings.lockedDisplayState === "highlighted" }
                ]}>
                  <!-- ITEM NAME AND COMPLETION -->
                  <div class="flex min-w-0 items-center gap-2">
                    <Checkbox.Root
                      checked={isItemCompleted}
                      aria-label={`Mark ${itemName(sectionItem.itemId)} as completed`}
                      onCheckedChange={(checked) => {
                        checklist.setAcquired(
                          item.id,
                          checked ? requiredToComplete : 0
                        );
                      }}
                    />

                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-1 font-medium">
                        {#if requiredToComplete > 1}
                          <span class="shrink-0 text-muted-foreground tabular-nums">
                            {requiredToComplete}x
                          </span>
                        {/if}

                        <span class="text-wrap">
                          {itemName(sectionItem.itemId)}
                        </span>
                        {#if locked && !isItemCompleted}
                          <span>- Requires: Rank {item.rankNeeded}</span>
                        {/if}
                      </div>

                      <!-- RESOURCE COST -->
                      {#if sectionItem.cost?.length}
                        <Tooltip.Root>
                          <Tooltip.Trigger>
                            <div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                              {#each sectionItem.cost.filter(cost => cost.resourceId !== 'pathos-clamp') as cost}
                                <Colored className="text-xs tabular-nums" id={cost.resourceId}>
                                  {cost.quantity.toLocaleString()}
                                </Colored>
                              {/each}
                            </div>
                          </Tooltip.Trigger>

                          <Tooltip.Content>
                            <div class="space-y-1">
                              {#each sectionItem.cost as cost}
                                <p class="text-sm">
                                  {itemName(cost.resourceId)}
                                  {cost.quantity.toLocaleString()}
                                </p>
                              {/each}
                            </div>
                          </Tooltip.Content>
                        </Tooltip.Root>
                      {/if}
                    </div>
                  </div>

                  <!-- QUANTITY AND ACTIONS -->
                  <div class="flex w-32 shrink-0 flex-wrap items-center justify-around gap-2">
                    {#if requiredToComplete > 1}
                      <InputWithButtons
                        value={acquired}
                        min={0}
                        onChange={(value: number) => {
                          checklist.setAcquired(item.id, value);
                        }}
                      />
                    {/if}

                    <Button
                      variant="default"
                      onclick={() => {
                        checklist.purchase(item.id);
                      }}
                      disabled={!canPurchase}
                    >
                      Buy
                    </Button>

                    {#if item.isDrop}
                      <Button
                        variant="default"
                        onclick={() => {
                          checklist.addAcquired(item.id, 1);
                        }}
                        disabled={isItemCompleted}
                      >
                        Drop
                      </Button>
                    {/if}
                  </div>
                </div>
              {/if}
            {/if}
          {/each}
        </div>
      </Card.Content>
    {:else}
      <Placeholder />
    {/if}
  {/if}
</Card.Root>
