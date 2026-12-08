<script lang="ts">
  import { page } from '$app/state';
  import {
    BRAND_NAME,
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    absoluteUrl
  } from '#lib/storefront.ts';

  let {
    title,
    description,
    image = DEFAULT_OG_IMAGE,
    imageAlt = DEFAULT_OG_IMAGE_ALT,
    noindex = false,
    jsonLd
  }: {
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
    noindex?: boolean;
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  } = $props();

  const canonical = $derived(absoluteUrl(page.url.pathname));
  const ogImage = $derived(absoluteUrl(image));
  const jsonLdScript = $derived(
    jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}<` + '/script>'
      : ''
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else}
    <link rel="canonical" href={canonical} />
    <meta property="og:url" content={canonical} />
  {/if}
  <meta property="og:site_name" content={BRAND_NAME} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />
  {#if jsonLdScript}
    {@html jsonLdScript}
  {/if}
</svelte:head>
