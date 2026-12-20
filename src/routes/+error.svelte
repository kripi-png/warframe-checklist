<script lang="ts">
import ArrowLeft from '@lucide/svelte/icons/arrow-left';
import Home from '@lucide/svelte/icons/house';
import Search from '@lucide/svelte/icons/search';
import { Button } from '#lib/components/ui/button/index.js';
import { page } from '$app/state';

const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
  <title>{isNotFound ? 'Page Not Found' : 'Something Went Wrong'}</title>
</svelte:head>

<main class="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
  <div class="mb-6 flex size-20 items-center justify-center rounded-2xl bg-muted">
    {#if isNotFound}
      <Search class="size-10 text-muted-foreground" />
    {:else}
      <span class="text-3xl font-bold text-muted-foreground">{page.status}</span>
    {/if}
  </div>

  <p class="mb-2 text-sm font-semibold tracking-widest text-muted-foreground">
    ERROR {page.status}
  </p>

  <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">
    {isNotFound ? 'Page not found' : 'Something went wrong'}
  </h1>

  <p class="mt-3 max-w-md text-muted-foreground">
    {isNotFound
      ? "The page you're looking for doesn't exist or may have been moved."
      : 'An unexpected error occurred. Please try again.'}
  </p>

  <div class="mt-8 flex flex-wrap justify-center gap-3">
    <Button variant="default" href="/">
      <Home class="mr-2 size-4" />
      Go home
    </Button>

    <Button variant="outline" onclick={() => history.back()}>
      <ArrowLeft class="mr-2 size-4" />
      Go back
    </Button>
  </div>
</main>
