<script lang="ts">
import { itemName } from '#lib/utils.ts';
import type { StandingItem } from '#lib/data/types.ts';
import { settingsStore } from '#lib/stores/UserSettings.ts';

import * as Dialog from '#lib/components/ui/dialog/index.js';
import { Input } from '#lib/components/ui/input/index.js';
import { Label } from '#lib/components/ui/label/index.js';
import { Button } from '#lib/components/ui/button/index.js';

type Props = {
  open: boolean;
  factionName: string;
  standingItems: StandingItem[];
};

let { open = $bindable(), factionName, standingItems }: Props = $props();

const masteryRank = $derived(settingsStore.getSetting('masteryRank') ?? 1);
const standingDailyCap = $derived(16_000 + masteryRank * 500);

const totalStanding = $derived(
  standingItems.reduce((sum, item) => sum + item.quantity * item.standing, 0),
);

const daysRequired = $derived(totalStanding / standingDailyCap);
</script>

<Dialog.Root bind:open>
  <Dialog.Content class="sm:max-w-md">
    <Dialog.Header>
      <Dialog.Title>
        Standing Items - {factionName}
      </Dialog.Title>
      <Dialog.Description>
        Set the quantities of items you want to exchange for standing.
      </Dialog.Description>
    </Dialog.Header>

    <div class="space-y-4 py-2">
      {#each standingItems as item}
        <div class="flex items-center justify-between gap-4">
          <Label for={`standing-${item.resourceId}`}>
            {itemName(item.resourceId)}
          </Label>

          <Input
            id={`standing-${item.resourceId}`}
            type="number"
            min={0}
            bind:value={item.quantity}
            class="w-24 text-right tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
        </div>
      {/each}
    </div>

    <div class="space-y-2 rounded-md bg-muted p-3">
      <div class="flex items-center justify-between gap-2">
        <span class="text-sm text-muted-foreground">Total Standing</span>
        <span class="font-semibold tabular-nums">
          {totalStanding.toLocaleString()}
        </span>
      </div>

      <div class="flex items-center justify-between gap-2">
        <span class="text-sm text-muted-foreground">Days Required</span>
        <span class="font-semibold tabular-nums">
          {daysRequired.toFixed(2)} days
        </span>
      </div>

      <p class="text-xs text-muted-foreground">
        Daily cap: {standingDailyCap.toLocaleString()} at MR {masteryRank}
      </p>
    </div>

    <Dialog.Footer>
      <Dialog.Close>
        <Button variant="outline">Close</Button>
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
