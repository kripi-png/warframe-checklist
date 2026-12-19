<script lang="ts">
import '../app.css';
import { page } from '$app/state';
import favicon from '#lib/assets/favicon.svg';
import { initLayout } from '#lib/layout.svelte.ts';
import { setLocale } from '../paraglide/runtime';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import * as Sidebar from '#lib/components/ui/sidebar/index.js';
import Placeholder from '#lib/components/molecules/Placeholder.svelte';

let { children } = $props();
const slots = initLayout();

setLocale(settingsStore.getSetting('language') ?? 'en');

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
