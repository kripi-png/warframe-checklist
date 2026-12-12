<script lang="ts">
import ItemChecklists from '$lib/components/ItemChecklists.svelte';
import { layout } from '$lib/layout.svelte';
import { setChecklistContext } from '$lib/context/checklist';
import type { PageProps } from './$types';
import SideBlock from '$lib/components/SideBlock.svelte';
import HistoryModal from '$lib/components/modals/HistoryModal.svelte';
import UserSettingsModal from '$lib/components/modals/UserSettingsModal.svelte';
import StandingItemModal from '$lib/components/modals/StandingItemModal.svelte';

layout({ custom });

let { data }: PageProps = $props();

setChecklistContext((() => data.warframeStore)());

let isHistoryOpen = $state(false);
let isSettingsOpen = $state(false);
let isStandingOpen = $state(false);
</script>

<svelte:head>
  <title>Checklist - {data.warframeStore.data.name}</title>
</svelte:head>

{#snippet custom()}
  {#if data.warframeStore}
    <SideBlock warframeStore={data.warframeStore} bind:isHistoryOpen bind:isSettingsOpen bind:isStandingOpen />
  {/if}
{/snippet}

<ItemChecklists />
<HistoryModal bind:open={isHistoryOpen} store={data.warframeStore} />
<UserSettingsModal bind:open={isSettingsOpen} />
<StandingItemModal
  bind:open={isStandingOpen}
  factionName={data.warframeStore.data.name}
  standingItems={data.warframeStore.standingItems}
/>
