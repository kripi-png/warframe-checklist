<script lang="ts">
import { onMount } from 'svelte';
import CircularProgress from '#lib/components/molecules/CircularProgress.svelte';
import * as Card from '#lib/components/ui/card/index.js';
import { Separator } from '#lib/components/ui/separator/index.js';
import { layout } from '#lib/layout.svelte.ts';
import { FactionStores } from '#lib/stores/FactionStores.ts';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { WarframeStores } from '#lib/stores/WarframeStores.ts';

const settings = $derived(settingsStore.settings);

layout({});

const warframeLinks = [
  ['narin', 'Narin'],
  ['sirius-orion', 'Sirius & Orion'],
  ['follie', 'Follie'],
  ['uriel', 'Uriel'],
  ['nokko', 'Nokko'],
  ['oraxia', 'Oraxia'],
  ['temple', 'Temple'],
  ['koumei', 'Koumei'],
  ['jade', 'Jade'],
  ['dante', 'Dante'],
  ['dagath', 'Dagath'],
  ['kullervo', 'Kullervo'],
  ['citrine', 'Citrine'],
  ['voruna', 'Voruna'],
] as const;

const factionLinks = [
  ['solaris-united', 'Solaris United'],
  ['ventkids', 'Vent Kids'],
  ['vox-solaris', 'Vox Solaris'],
  ['ostron', 'Ostron'],
  ['the-quills', 'The Quills'],
  ['fornax-alliance', 'Fornax Alliance'],
  ['cleaving-glaive', 'Cleaving Glaive'],
] as const;

const miscellaneousLinks = [
  ['incarnon-adapters', 'Incarnon Adapters'],
] as const;

let hydrated = $state(false);
const stores = {
  ...WarframeStores,
  ...FactionStores,
};

onMount(() => {
  hydrated = true;
});

function getProgress(path: string) {
  const store = stores[path];
  if (!store) return 0;

  const itemIds = new Set(
    store.data.sections.flatMap((section) =>
      section.items.map((item) => item.itemId),
    ),
  );

  let total = 0;
  let acquired = 0;

  for (const id of itemIds) {
    const required = store.getRequiredToComplete(
      id,
      settings.includeHelminthSacrifice,
    );
    total += required;
    acquired += Math.min(store.getAcquired(id), required);
  }

  return total ? Math.round((acquired / total) * 100) : 0;
}
</script>

<div class="mx-auto max-w-5xl space-y-8">
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight">
      Warframe Checklist
    </h1>

    <p class="text-muted-foreground">
      A tracker for planning your resource farming and keeping track of
      everything you need to acquire.
    </p>
  </header>

  <Card.Root>
    <Card.Header>
      <Card.Title>What is this?</Card.Title>
    </Card.Header>

    <Card.Content class="space-y-4 text-sm leading-relaxed sm:text-base">
      <p>
        Modern Warframes come with a resource that can be used to purchase
        the Warframe and related items from a vendor. For example,
        <span class="text-blue-400">Narin</span> blueprints can be obtained
        from missions as a drop, but her components can also be purchased
        with <span class="text-blue-400">Entropic Kuva</span>, which drops
        from enemies in those same missions.
      </p>

      <p>
        To efficiently obtain all wanted items, it is important to first
        farm enough currency to purchase all missing items at once.
        Otherwise, if the player were to purchase
        <span class="text-blue-400">Narin</span>'s blueprint for 400
        <span class="text-blue-400">Entropic Kuva</span>, and then obtained
        it while farming the rest, that would effectively be an hour worth
        of <span class="text-blue-400">Entropic Kuva</span> wasted.
      </p>

      <p>
        That is what this tracker is for: to see how much of a certain
        resource is needed in total to purchase everything related to a
        Warframe.
      </p>

      <Separator />

      Github:
      <a
        href="https://github.com/kripi-png/warframe-checklist"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
      >
        kripi-png
      </a>
    </Card.Content>
  </Card.Root>

  <section class="space-y-3">
    <h2 class="text-xl font-semibold">Available Warframes</h2>

    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {#each warframeLinks as [path, name]}
        <a
          href={`/wf/${path}`}
          class="rounded-lg border bg-card px-3 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground flex justify-between"
        >
          <span>{name}</span>

          {#if hydrated}
            <CircularProgress value={getProgress(path)} />
          {/if}
        </a>
      {/each}
    </div>
  </section>

  <section class="space-y-3">
    <h2 class="text-xl font-semibold">Factions</h2>

    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {#each factionLinks as [path, name]}
        <a
          href={`/wf/${path}`}
          class="rounded-lg border bg-card px-3 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground flex justify-between"
        >
          <span>{name}</span>

          {#if hydrated}
            <CircularProgress value={getProgress(path)} />
          {/if}
        </a>
      {/each}
    </div>
  </section>

  <section class="space-y-3">
    <h2 class="text-xl font-semibold">Miscellaneous</h2>

    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {#each miscellaneousLinks as [path, name]}
        <a
          href={`/wf/${path}`}
          class="rounded-lg border bg-card px-3 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground flex justify-between"
        >
          <span>{name}</span>

          {#if hydrated}
            <CircularProgress value={getProgress(path)} />
          {/if}
        </a>
      {/each}
    </div>
  </section>
</div>
