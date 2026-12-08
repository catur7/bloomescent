<script lang="ts">
  import { ArrowUpRight, Minus, Plus } from '@lucide/svelte';
  import { SHOPEE_URL, formatRupiah, products, whatsappLink, whatsappOrderLink } from '#lib/storefront.ts';

  let { standalone = false }: { standalone?: boolean } = $props();
  const heading = $derived(standalone ? 'h1' : 'h2');
  const productHeading = $derived(standalone ? 'h2' : 'h3');

  let quantities = $state<Record<string, number>>(
    Object.fromEntries(products.map((product) => [product.slug, 0]))
  );

  const selectedItems = $derived(
    products
      .map((product) => ({ product, quantity: quantities[product.slug] ?? 0 }))
      .filter((item) => item.quantity > 0)
  );
  const totalCount = $derived(selectedItems.reduce((sum, item) => sum + item.quantity, 0));
  const totalPrice = $derived(
    selectedItems.reduce((sum, item) => sum + item.product.priceIdr * item.quantity, 0)
  );

  function updateQuantity(slug: string, delta: number) {
    const current = quantities[slug] ?? 0;
    quantities[slug] = Math.max(0, Math.min(99, current + delta));
  }

  function clearOrder() {
    for (const product of products) {
      quantities[product.slug] = 0;
    }
  }
</script>

<section id="produk" class="collection wrap" aria-labelledby="collection-title">
  <div class="heading">
    <svelte:element this={heading} id="collection-title" class="display-title">Find <em>your scent.</em></svelte:element>
    {#if standalone}
      <div class="heading-copy">
        <p>Handmade wax sachets in three scents, each finished with dried flowers and leaves.</p>
        <a class="button outline" href={SHOPEE_URL} target="_blank" rel="noopener noreferrer">Shop on Shopee <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    {:else}
      <a class="text-link" href="/products">View the collection <ArrowUpRight size={15} aria-hidden="true" /></a>
    {/if}
  </div>
  <div class="products">
    {#each products as product (product.slug)}
      {@const qty = quantities[product.slug] ?? 0}
      <article id={standalone ? 'product-' + product.slug : undefined} aria-labelledby={'product-title-' + product.slug}>
        <div class="photo">
          <img src={'/images/' + product.slug + '.webp'} srcset={'/images/' + product.slug + '-small.webp 420w, /images/' + product.slug + '.webp 760w'} sizes="(max-width: 560px) 92vw, 32vw" width="760" height="1140" loading={standalone ? 'eager' : 'lazy'} alt={product.imageAlt} />
        </div>
        <div class="title-row">
          <svelte:element this={productHeading} class="product-name" id={'product-title-' + product.slug}>{product.name}</svelte:element>
          <span>{formatRupiah(product.priceIdr)}</span>
        </div>
        {#if standalone}
          <p>{product.description}</p>
          <div class="card-actions">
            <a class="text-link" href={whatsappLink(product)} target="_blank" rel="noopener noreferrer" aria-label={`Order on WhatsApp: ${product.name}`}>Order on WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
            <div class="stepper" role="group" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                onclick={() => updateQuantity(product.slug, -1)}
                disabled={qty === 0}
                aria-label={`Remove one ${product.name}`}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span aria-live="polite">{qty}</span>
              <button
                type="button"
                onclick={() => updateQuantity(product.slug, 1)}
                aria-label={`Add one ${product.name}`}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        {:else}
          <p>{product.notes}</p>
          <a class="text-link" href={'/products#product-' + product.slug} aria-label={`View scent: ${product.name}`}>View scent <ArrowUpRight size={15} aria-hidden="true" /></a>
        {/if}
      </article>
    {/each}
  </div>
  {#if standalone && totalCount > 0}
    <div class="order-bar" role="region" aria-label="Selected scents summary" aria-live="polite">
      <div class="order-summary">
        <strong>{totalCount} {totalCount === 1 ? 'sachet' : 'sachets'} · {formatRupiah(totalPrice)}</strong>
        <p>{selectedItems.map(({ product, quantity }) => `${quantity}× ${product.name}`).join(', ')}</p>
      </div>
      <div class="order-controls">
        <button type="button" class="clear-button" onclick={clearOrder}>Clear</button>
        <a
          class="button light"
          href={whatsappOrderLink(selectedItems)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Order on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  {/if}
</section>

<style>
  .collection { padding-block: var(--section); }
  .heading { display: flex; justify-content: space-between; gap: 1rem 2rem; align-items: end; margin-bottom: clamp(1.35rem, 3vw, 2.3rem); }
  .heading-copy { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: .75rem 1.4rem; }
  .heading p { margin: 0; max-width: 36ch; color: var(--muted); }
  .heading-copy .button { flex-shrink: 0; }
  .products { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1rem, 2.4vw, 2rem); }
  article { border-bottom: 1px solid var(--rule); padding-bottom: 1.15rem; display: flex; flex-direction: column; scroll-margin-top: 2rem; }
  article:target { border-bottom-color: var(--olive); }
  .photo { overflow: hidden; background: var(--cream); }
  img { width: 100%; height: auto; aspect-ratio: .91; object-fit: cover; object-position: center 56%; transition: transform 450ms ease; }
  .title-row { display: flex; flex-wrap: wrap; gap: .35rem .8rem; align-items: baseline; justify-content: space-between; margin-top: 1.1rem; }
  .product-name { font-size: clamp(1.75rem, 3vw, 2.65rem); }
  .title-row span { font-size: .87rem; font-weight: 700; font-variant-numeric: tabular-nums; }
  article p { margin: .55rem 0 1rem; font-size: .91rem; color: var(--muted); }
  article > a { margin-top: auto; }
  .card-actions { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem 1rem; }
  .stepper { display: inline-flex; align-items: center; border: 1px solid var(--rule); background: var(--paper); }
  .stepper button { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 0; background: transparent; color: var(--olive); cursor: pointer; transition: background-color 140ms; }
  .stepper button:hover:not(:disabled) { background: var(--cream); }
  .stepper button:disabled { opacity: .38; cursor: not-allowed; }
  .stepper span { min-width: 1.9rem; text-align: center; font-size: .84rem; font-weight: 700; font-variant-numeric: tabular-nums; }
  .order-bar {
    position: sticky;
    bottom: 1rem;
    z-index: 3;
    margin-top: clamp(1.75rem, 4vw, 2.6rem);
    padding: 1rem 1.35rem;
    background: var(--olive);
    color: var(--paper);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: .9rem 1.5rem;
    box-shadow: 0 14px 32px rgb(51 42 32 / 18%);
  }
  .order-summary strong { font-size: .95rem; font-variant-numeric: tabular-nums; }
  .order-summary p { margin: .18rem 0 0; font-size: .83rem; color: #e4dfd0; }
  .order-controls { display: flex; align-items: center; gap: .9rem; flex-wrap: wrap; }
  .clear-button { background: transparent; border: 0; color: #e4dfd0; font-size: .83rem; font-weight: 600; cursor: pointer; min-height: 44px; padding: 0 .35rem; text-decoration: underline; text-underline-offset: .24em; }
  .clear-button:hover { color: var(--paper); }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) { article:hover img { transform: scale(1.035); } }
  @media (scripting: none) { .stepper { display: none; } }
  @media (max-width: 850px) {
    .heading { align-items: start; flex-direction: column; }
    .heading-copy { justify-content: flex-start; }
  }
  @media (max-width: 560px) {
    .products { grid-template-columns: 1fr; gap: 1.75rem; }
    img { aspect-ratio: 1.12; }
    .order-bar { bottom: .65rem; padding: .95rem 1rem; }
    .order-controls { width: 100%; justify-content: space-between; }
  }
</style>
