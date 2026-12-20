<script lang="ts">
import '../app.css';
import favicon from '#lib/assets/favicon.svg';
import Placeholder from '#lib/components/molecules/Placeholder.svelte';
import * as Sidebar from '#lib/components/ui/sidebar/index.js';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import { initLayout } from '#lib/layout.svelte.ts';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { page } from '$app/state';
import { setLocale } from '../paraglide/runtime';

let { children } = $props();
const slots = initLayout();

const settings = $derived(settingsStore.settings);

$effect(() => {
  setLocale(settings.language);
});

let sidebarOpen = $derived(page.url.pathname !== '/');
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Checklist - Frontpage</title>
</svelte:head>

<Sidebar.Provider open={sidebarOpen}>
  {#if slots.custom}
    {@render slots.custom()}
  {:else}
    <Sidebar.Root>
      <Sidebar.Footer>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Placeholder count={10} />
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Footer>
    </Sidebar.Root>
  {/if}
  <main class="w-full ml-2 bg-background">
    <Sidebar.Trigger />
    <Tooltip.Provider>
      {@render children()}
    </Tooltip.Provider>
  </main>
</Sidebar.Provider>
