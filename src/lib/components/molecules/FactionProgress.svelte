<script lang="ts">
import CheckCircle2 from '@lucide/svelte/icons/check-circle-2';
import Minus from '@lucide/svelte/icons/minus';
import Plus from '@lucide/svelte/icons/plus';
import { Button } from '#lib/components/ui/button/index.js';
import { Progress } from '#lib/components/ui/progress/index.js';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import { itemName } from '#lib/utils.ts';

let { store }: { store: WarframeStore } = $props();

let rank = $derived(store.rank);

let progress = $derived(
  rank.requiredStanding > 0
    ? Math.min((rank.progress / rank.requiredStanding) * 100, 100)
    : 0,
);
</script>

<div class="flex flex-col gap-3">
  <!-- Current rank -->
  <div class="flex items-center justify-between">
    <div class="flex flex-col">
      <span class="text-2xl font-semibold">Rank {rank.currentRank}</span>
      <span class="text-sm text-muted-foreground">
        {rank.nextRank === null ? 'Maximum rank' : `Next rank: ${rank.nextRank}`}
      </span>
    </div>

    <div class="flex items-center gap-1">
      <Button
        variant="outline"
        size="icon"
        class="size-8"
        aria-label="Decrease rank"
        onclick={() => store.setRank(Math.max(0, rank.currentRank - 1))}
      >
        <Minus class="size-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        class="size-8"
        aria-label="Increase rank"
        onclick={() => store.setRank(rank.currentRank + 1)}
      >
        <Plus class="size-4" />
      </Button>
    </div>
  </div>

  {#if rank.nextRank !== null}
    <!-- Standing progress -->
    <div class="flex flex-col gap-1.5">
      <div class="flex justify-between text-xs text-muted-foreground">
        <span>Standing</span>
        <span class="tabular-nums">
          {rank.progress.toLocaleString()} / {rank.requiredStanding.toLocaleString()}
        </span>
      </div>

      <Progress value={progress} />
    </div>

    <!-- Required offerings -->
    {#if rank.offerings.length > 0}
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium">Required offerings</span>

        {#each rank.offerings as offering (offering.resourceId)}
          {const fulfilled = $derived(offering.acquired >= offering.quantity)}

          <div class="flex items-center justify-between gap-3">
            <span class="text-sm">
              {itemName(offering.resourceId)}
            </span>

            <div class="flex items-center gap-2">
              <span
                class={["text-sm tabular-nums", { "text-muted-foreground": !fulfilled, "text-primary": fulfilled }]}>
                {offering.acquired} / {offering.quantity}
              </span>

              {#if fulfilled}
                <CheckCircle2 class="size-4 text-primary" />
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {/if}

    <!-- Rank up -->
    <Button
      class="w-full"
      disabled={!rank.canRankUp}
      onclick={() => store.rankUp()}
    >
      Rank Up
    </Button>
  {/if}
</div>
