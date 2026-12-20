<script lang="ts">
import type { Cost, ItemId } from '#lib/data/types.ts';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import { itemName, minutesToSeconds } from '#lib/utils.ts';

import { Input } from '#lib/components/ui/input/index.js';
import { Label } from '#lib/components/ui/label/index.js';
import { Button } from '#lib/components/ui/button/index.js';

type Props = {
  costResourceIds: ItemId[];
  store: WarframeStore;
};

let { costResourceIds, store }: Props = $props();

let durationValue = $state('');

let rewardValues = $derived<Record<ItemId, number>>(
  Object.fromEntries(costResourceIds.map((id) => [id, 0])) as Record<
    ItemId,
    number
  >,
);

$effect(() => {
  for (const id of costResourceIds) {
    if (rewardValues[id] === undefined) {
      rewardValues[id] = 0;
    }
  }
});

const addRun = () => {
  if (Object.values(rewardValues).every((val) => !val)) return;

  const rewards: Cost[] = (Object.entries(rewardValues) as [ItemId, number][])
    .filter(([_, quantity]) => quantity > 0)
    .map(([resourceId, quantity]) => ({
      resourceId,
      quantity: Number(quantity),
    }));

  const duration = minutesToSeconds(durationValue);

  if (duration <= 0) return;

  store.addHistory({
    id: crypto.randomUUID(),
    duration,
    rewards,
  });

  resetForm();
};

function resetForm() {
  durationValue = '';

  for (const id of costResourceIds) {
    rewardValues[id] = 0;
  }
}
</script>

<form
  class="space-y-3"
  onsubmit={(event) => {
    event.preventDefault();
    addRun();
  }}
>
  <div class="flex flex-wrap items-end gap-3">
    <div class="w-32 shrink-0 space-y-1.5">
      <Label for="history-duration">Duration (mm:ss)</Label>
      <Input
        id="history-duration"
        bind:value={durationValue}
        placeholder="00:00"
      />
    </div>

    {#each costResourceIds as id}
      <div class="w-24 shrink-0 space-y-1.5">
        <Label for={`reward-${id}`} class="truncate">
          {itemName(id)}
        </Label>
        <Input
          id={`reward-${id}`}
          type="number"
          min={0}
          bind:value={rewardValues[id]}
          class="tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>
    {/each}
  </div>

  <div class="flex justify-end">
    <Button type="submit">Add</Button>
  </div>
</form>
