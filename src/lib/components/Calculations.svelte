<script lang="ts">
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { itemName } from '#lib/utils.ts';
import * as Card from '#lib/components/ui/card/index.js';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import Separator from '#lib/components/ui/separator/separator.svelte';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import Colored from './molecules/Colored.svelte';
import type { ItemId } from '#lib/data/types.ts';

type Props = {
  warframeStore: WarframeStore;
};

let { warframeStore }: Props = $props();

const includeHelminthSacrifice = $derived(
  settingsStore.getSetting('includeHelminthSacrifice') as boolean,
);

const totalNeeded: Record<ItemId, number> = $derived.by(() => {
  const needed = warframeStore.getTotalNeeded(includeHelminthSacrifice);
  for (const resource in needed) {
    needed[resource as ItemId] -=
      warframeStore.balance
        .concat(warframeStore.standingItems)
        .find((balance) => balance.resourceId === resource)?.quantity ?? 0;
  }
  return needed;
});

const averagePerMinutes = $derived.by(() => {
  return (Object.keys(totalNeeded) as ItemId[]).reduce<
    Partial<Record<ItemId, number>>
  >((averages, resourceId) => {
    const avg = warframeStore.getTotalAveragePerMinute(resourceId);

    if (avg) {
      averages[resourceId] = avg.quantity;
    }

    return averages;
  }, {});
});

const estimatedTimes = $derived.by(() => {
  return (Object.entries(totalNeeded) as [ItemId, number][]).reduce<
    Record<string, number>
  >((times, [resourceId, total]) => {
    const avg = averagePerMinutes[resourceId];
    if (!avg || total <= 0) return times;

    times[resourceId] = total / avg;
    return times;
  }, {});
});

const masteryRank = $derived(settingsStore.getSetting('masteryRank') ?? 1);
const dailyStandingCap = $derived(16_000 + masteryRank * 500);
const days = $derived(totalNeeded['standing'] / dailyStandingCap);
</script>

<div class="flex flex-col gap-3 mt-2">
{#if Object.values(totalNeeded).some((quantity) => quantity > 0)}
<Card.Root>
  <Card.Header class="pb-3">
    <Card.Title class="text-center text-lg">
      Total Required
    </Card.Title>
  </Card.Header>

  <Card.Content>
    <div class="space-y-2">
      {#each Object.entries(totalNeeded).filter(([, quantity]) => quantity > 0) as [resourceId, quantity]}
        <div class="flex items-center justify-between gap-2 text-sm">
          <Colored className="truncate" id={resourceId} >
            {itemName(resourceId)}
          </Colored>

          <span class="shrink-0 font-medium tabular-nums">
            {quantity.toLocaleString()}
          </span>
        </div>
      {/each}
    </div>
  </Card.Content>
</Card.Root>
{/if}

{#if Object.keys(averagePerMinutes).length}
<Card.Root>
  <Card.Header class="pb-3">
    <Card.Title class="text-center text-lg">
      Average Rate
    </Card.Title>
  </Card.Header>

  <Card.Content>
    <div class="space-y-2">
      {#each Object.entries(averagePerMinutes) as [resourceId, value]}
        <div class="flex items-center justify-between gap-2 text-sm">
          <Colored className="truncate" id={resourceId} >
            {itemName(resourceId)}
          </Colored>

          <span class="shrink-0 font-medium tabular-nums">
            {value.toFixed(2)}
            <span class="text-muted-foreground font-normal">/ min</span>
          </span>
        </div>
      {/each}
    </div>
  </Card.Content>
</Card.Root>
{/if}

{#if Object.keys(estimatedTimes).length || warframeStore.standingItems.length}
<Card.Root>
  <Card.Header class="pb-3">
    <Card.Title class="text-center text-lg">
      Time Estimates
    </Card.Title>
  </Card.Header>

  <Card.Content class="space-y-3">
    {#if warframeStore.standingItems.length}
      <div class="space-y-3">
        <div class="text-center text-sm font-medium text-muted-foreground">
          Standing
        </div>

        <div class="flex items-center justify-between text-sm">
          <span class="text-muted-foreground">Mastery Rank</span>
          <span class="font-medium tabular-nums">
            {masteryRank}
          </span>
        </div>

        <div class="flex items-center justify-between text-sm">
          <span class="text-muted-foreground">Daily standing cap</span>
          <span class="font-medium tabular-nums">
            {dailyStandingCap.toLocaleString()}
          </span>
        </div>

        <div class="flex items-center justify-between text-sm">
          <span class="text-muted-foreground">Days required</span>
          <span class="font-semibold tabular-nums">
            {Math.ceil(days)}
          </span>
        </div>
      </div>
    {/if}

    {#if Object.keys(estimatedTimes).length}
      {#if warframeStore.standingItems.length}
        <Separator />
      {/if}

      <div class="space-y-3">
        <div class="text-center text-sm font-medium text-muted-foreground">
          Resource Farming
        </div>

        <div class="space-y-2">
          {#each Object.entries(estimatedTimes) as [resourceId, value]}
            {const hours = $derived(Math.floor(value / 60))}
            {const minutes = $derived(Math.floor(value % 60))}
            {const seconds = $derived(Math.floor((value % 1) * 60))}

            <div class="flex items-center justify-between gap-2 text-sm">
              <Colored className="truncate" id={resourceId} >
                {itemName(resourceId)}
              </Colored>

              <Tooltip.Root>
                <Tooltip.Trigger>
                  <span class="shrink-0 font-medium tabular-nums">
                    {#if hours > 0}
                      {hours}h {minutes}m
                    {:else}
                      {minutes}m
                    {/if}
                  </span>
                </Tooltip.Trigger>

                <Tooltip.Content>
                  <span class="text-sm tabular-nums">
                    {`${hours}h ${minutes}m ${seconds}s`}
                  </span>
                </Tooltip.Content>
              </Tooltip.Root>
            </div>
          {/each}
        </div>
      </div>
    {/if}
  </Card.Content>
</Card.Root>
{/if}
</div>
