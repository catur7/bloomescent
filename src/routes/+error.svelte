<script lang="ts">
  import { ArrowUpRight } from '@lucide/svelte';
  import { page } from '$app/state';
  import PageMeta from '#lib/components/PageMeta.svelte';

  const isNotFound = $derived(page.status === 404);
  const metaTitle = $derived(isNotFound ? 'Page Not Found | Bloomé Scent' : `Error ${page.status} | Bloomé Scent`);
</script>

<PageMeta
  title={metaTitle}
  description="The page you’re looking for isn’t here. Return to Bloomé Scent to explore our handmade wax sachets."
  noindex
/>

<section class="wrap error-page" aria-labelledby="error-title">
  <p class="code">Error {page.status}</p>
  <h1 id="error-title" class="display-title">
    {#if isNotFound}
      Page not <em>found.</em>
    {:else}
      Something went <em>wrong.</em>
    {/if}
  </h1>
  <p class="message">
    {#if isNotFound}
      The page you’re looking for may have moved or no longer exists.
    {:else}
      {page.error?.message || 'An unexpected error occurred while loading this page.'}
    {/if}
  </p>
  <div class="actions">
    <a class="button primary" href="/">Back to home <ArrowUpRight size={16} aria-hidden="true" /></a>
    <a class="button outline" href="/products">Explore scents <ArrowUpRight size={16} aria-hidden="true" /></a>
  </div>
</section>

<style>
  .error-page {
    padding-block: clamp(4rem, 11vw, 8.5rem);
    max-width: 44rem;
  }
  .code {
    margin: 0 0 .9rem;
    color: var(--olive);
    font-size: .82rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .message {
    margin: 1.25rem 0 1.85rem;
    max-width: 42ch;
    color: var(--muted);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: .65rem;
  }
</style>
