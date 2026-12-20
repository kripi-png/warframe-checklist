<script lang="ts">
import ChevronLeft from '@lucide/svelte/icons/chevron-left';
import Calculations from '#lib/components/Calculations.svelte';
import ResourceInput from '#lib/components/molecules/ResourceInput.svelte';
import { Button } from '#lib/components/ui/button/index.js';
import * as Sidebar from '#lib/components/ui/sidebar/index.js';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';
import { goto } from '$app/navigation';
import FactionProgress from './molecules/FactionProgress.svelte';

type Props = {
  warframeStore: WarframeStore;
  isHistoryOpen: boolean;
  isSettingsOpen: boolean;
  isStandingOpen: boolean;
};

let {
  warframeStore,
  isHistoryOpen = $bindable(),
  isSettingsOpen = $bindable(),
  isStandingOpen = $bindable(),
}: Props = $props();

const handleDataReset = () => {
  if (
    confirm(
      'Are you sure you want to reset all data across the website? This action cannot be undone.',
    )
  ) {
    warframeStore.reset();
  }
};

const goHome = () => {
  goto('/');
};
</script>

<Sidebar.Root>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton onclick={goHome}>
          <ChevronLeft /> <span>Back</span>
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
      <Sidebar.MenuItem>
        {warframeStore.data.name}
      </Sidebar.MenuItem>
      {#if warframeStore.isFaction}
        <Sidebar.MenuItem>
          <FactionProgress store={warframeStore} />
        </Sidebar.MenuItem>
      {/if}
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.GroupContent>
        {#each warframeStore.balance as resource (resource.resourceId)}
          <ResourceInput
            resource={resource}
            setBalance={warframeStore.setBalance}
          />
        {/each}
        <h4 class="text-xs">You can use +/- in the input fields.</h4>
      </Sidebar.GroupContent>
    </Sidebar.Group>

    <Sidebar.Menu>
      <Sidebar.MenuItem class="flex gap-2 px-2">
        <Button class="flex-1" onclick={() => isHistoryOpen=true}>History</Button>
        {#if warframeStore.standingItems.length}
          <Button class="flex-1" onclick={() => isStandingOpen=true}>Standing Items</Button>
        {/if}
      </Sidebar.MenuItem>
    </Sidebar.Menu>

    <Sidebar.Group>
      <Sidebar.GroupContent>
        <Calculations warframeStore={warframeStore} />
      </Sidebar.GroupContent>
    </Sidebar.Group>

  </Sidebar.Content>
  <Sidebar.Footer>
    <Sidebar.Menu>
      <Sidebar.MenuItem class="flex gap-2 px-2">
        <Button class="flex-1" onclick={() => isSettingsOpen=true}>Settings</Button>
        <Button class="flex-1" variant="destructive" onclick={handleDataReset}>Reset All Data</Button>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Footer>
</Sidebar.Root>
