<script lang="ts">
import { Skeleton } from '#lib/components/ui/skeleton/index.js';
import * as Card from '#lib/components/ui/card/index.js';

let { count = 4 }: { count?: number } = $props();

const skeletonVariants = [
  ['w-2/3', 'h-5'],
  ['w-5/6', 'h-4'],
  ['w-1/3', 'h-5'],
  ['w-full', 'h-4'],
  ['w-3/5', 'h-6'],
  ['w-4/5', 'h-4'],
  ['w-1/2', 'h-5'],
  ['w-11/12', 'h-4'],
] as const;

const skeletons = $derived.by(() => {
  const shuffled = [...skeletonVariants];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return Array.from(
    { length: Math.max(0, count) },
    (_, i) => shuffled[i % shuffled.length],
  );
});
</script>

<Card.Content class="px-2 pb-3 pt-0">
  <div class="flex flex-col gap-3">
    {#each skeletons as [width, height], i (`${width}-${height}-${i}`)}
      <Skeleton class={`${height} ${width} rounded-full`} />
    {/each}
  </div>
</Card.Content>
