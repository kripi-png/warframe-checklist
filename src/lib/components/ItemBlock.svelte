<script lang="ts">
import { settingsStore } from '$lib/stores/UserSettings';
import { getChecklistContext } from '$lib/context/checklist';
import { getCostColor, itemName } from '$lib/utils';
import BlockTitleArea from './BlockTitleArea.svelte';
import InputWithButtons from './molecules/InputWithButtons.svelte';
import { Button } from '$lib/components/ui/button/index.js';
import * as Card from '$lib/components/ui/card/index.js';
import * as Tooltip from '$lib/components/ui/tooltip/index.js';
import * as Checkbox from '$lib/components/ui/checkbox/index.js';
import type { PageSection } from '$lib/data/types';

type Props = {
  section: PageSection;
  rotation: number | null;
};

let { section, rotation }: Props = $props();

const checklist = getChecklistContext();

const includeHelminthSacrifice = $derived(
  settingsStore.getSetting('includeHelminthSacrifice') as boolean,
);

const hideCompleted = $derived(
  settingsStore.getSetting('hideCompleted') as boolean,
);

let completedCount = $derived(
  section.items.filter((sItem) =>
    checklist.isCompleted(sItem.itemId, includeHelminthSacrifice),
  ).length,
);

const isCompleted = $derived(
  hideCompleted && completedCount === section.items.length,
);

let isOpen = $derived(settingsStore.isSectionOpen(section.id) && !isCompleted);
</script>

<Card.Root class="gap-0 overflow-hidden rounded-lg border-0 bg-muted py-0 shadow-none">
  <Card.Header class="px-2 pb-2 pt-2">
    <BlockTitleArea
      bind:isOpen
      {section}
      {completedCount}
      {rotation}
    />
  </Card.Header>

  {#if isOpen}
    <Card.Content class="px-2 pb-3 pt-0">
      <div class="divide-y">
        {#each section.items as sectionItem, i (sectionItem.itemId + '_' + i)}
          {@const item = checklist.getItem(sectionItem.itemId)}

          {#if item}
            {@const canAfford = checklist.canAfford(sectionItem.itemId)}
            {@const isItemCompleted = checklist.isCompleted(
              sectionItem.itemId,
              includeHelminthSacrifice
            )}
            {@const requiredToComplete = checklist.getRequiredToComplete(
              sectionItem.itemId,
              includeHelminthSacrifice
            )}
            {@const acquired = checklist.getAcquired(item.id)}

            {#if !(hideCompleted && isItemCompleted)}
              {@const canPurchase = canAfford && !isItemCompleted}

              <div class="grid grid-cols-1 items-center gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_auto]">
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
                    </div>

                    <!-- RESOURCE COST -->
                    {#if sectionItem.cost?.length}
                      <Tooltip.Root>
                        <Tooltip.Trigger>
                          <div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                            {#each sectionItem.cost.filter(cost => cost.resourceId !== 'pathos-clamp') as cost}
                              <span
                                class="text-xs tabular-nums"
                                style={`color: ${getCostColor(cost.resourceId)}`}
                              >
                                {cost.quantity.toLocaleString()}
                              </span>
                            {/each}
                          </div>
                        </Tooltip.Trigger>

                        <Tooltip.Content>
                          <div class="space-y-1">
                            {#each sectionItem.cost as cost}
                              <p
                                class="text-sm"
                                style={`color: ${getCostColor(cost.resourceId)}`}
                              >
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
  {/if}
</Card.Root>
