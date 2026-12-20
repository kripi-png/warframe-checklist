<script lang="ts">
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import HistoryEntryForm from '../molecules/HistoryEntryForm.svelte';
import type { Cost, ItemId } from '#lib/data/types.ts';
import { secondsToMinutes } from '#lib/utils.ts';

import * as Dialog from '#lib/components/ui/dialog/index.js';
import { Button } from '#lib/components/ui/button/index.js';
import { Separator } from '#lib/components/ui/separator/index.js';
import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
import Colored from '../molecules/Colored.svelte';

type Props = {
  open: boolean;
  store: WarframeStore;
};

let { open = $bindable(), store }: Props = $props();

const removeRun = (id: string) => {
  store.removeHistory(id);
};

const calculateAverages = (duration: number, rewards: Cost[]): Cost[] => {
  return rewards.map((cost) => ({
    resourceId: cost.resourceId,
    quantity: cost.quantity / (duration / 60),
  }));
};

const resourceIds: ItemId[] = $derived(
  store.data.id === 'incarnon_adapters'
    ? ['pathos-clamp']
    : store.balance.map((cost) => cost.resourceId),
);
</script>

<Dialog.Root bind:open>
  <Dialog.Content class="flex max-h-[85vh] flex-col overflow-hidden sm:max-w-3xl">
    <Dialog.Header>
      <Dialog.Title>Add Run</Dialog.Title>
      <Dialog.Description>
        Add results of past runs to calculate average rewards over time,
        as well as estimates of total duration and required runs.
      </Dialog.Description>
    </Dialog.Header>

    <HistoryEntryForm
      store={store}
      costResourceIds={resourceIds}
    />

    <Separator />

    <div class="space-y-3">
      <h3 class="font-semibold">Run History (last 20)</h3>

      {#if store.history.length > 0}
        <ScrollArea class="max-h-[40vh]">
          <div class="space-y-3 pr-4">
            {#each store.history as historyEntry (historyEntry.id)}
              {const duration = $derived(historyEntry.duration)}
              {const rewards = $derived(historyEntry.rewards)}
              {const average = $derived(calculateAverages(
                duration,
                historyEntry.rewards
              ))}

              <div class="space-y-2 rounded-md border p-3">
                <div class="flex items-center justify-between gap-3">
                  <span class="font-medium tabular-nums">
                    {secondsToMinutes(duration)}
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    class="text-destructive hover:text-destructive"
                    onclick={() => removeRun(historyEntry.id)}
                    aria-label="Remove run"
                  >
                    Remove
                  </Button>
                </div>

                <div class="grid gap-2 sm:grid-cols-2">
                  <div class="min-w-0">
                    <p class="mb-1 text-xs font-medium text-muted-foreground">
                      Rewards
                    </p>
                    <div class="text-sm flex gap-2">
                      {#each rewards as reward}
                        <Colored className="truncate" id={reward.resourceId} >
                          {reward.quantity}
                        </Colored>
                      {/each}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <p class="mb-1 text-xs font-medium text-muted-foreground">
                      Average / minute
                    </p>
                    <div class="text-sm flex gap-2">
                      {#each average as reward}
                        <Colored className="truncate" id={reward.resourceId} >
                          {reward.quantity.toFixed(2)}
                        </Colored>
                      {/each}
                    </div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </ScrollArea>
      {:else}
        <p class="py-6 text-center text-sm text-muted-foreground">
          No runs recorded yet.
        </p>
      {/if}
    </div>

    <Dialog.Footer>
      <Dialog.Close>
        <Button variant="outline">Close</Button>
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
