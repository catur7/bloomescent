<script lang="ts">
  let { standalone = false }: { standalone?: boolean } = $props();
  const heading = $derived(standalone ? 'h1' : 'h2');
</script>

<section id="company-profile" class="company wrap" aria-labelledby="company-title">
  <figure>
    <img src="/images/upcycling.webp" srcset="/images/upcycling-small.webp 420w, /images/upcycling.webp 760w" sizes="(max-width: 700px) 92vw, 46vw" width="760" height="1140" loading={standalone ? 'eager' : 'lazy'} alt="A wax sachet decorated with dried citrus slices and flower petals" />
    <figcaption>A closer look at the dried flowers and citrus in a Bloomé sachet.</figcaption>
  </figure>
  <div class="story">
    <svelte:element this={heading} id="company-title" class="display-title">A second life for <em>flowers and fruit.</em></svelte:element>
    <p>We’re Bloomé Scent, a home fragrance brand from Semarang. We make scented wax sachets to brighten the little corners of your home.</p>
    <p>We save leftover flowers and fruit peels that would otherwise go to waste. Once dried, they become part of our designs, so each sachet has its own arrangement.</p>
    {#if !standalone}
      <a class="text-link" href="/our-story">Read our story <span aria-hidden="true">→</span></a>
    {/if}
  </div>

  <div class="vision-mission">
    <div>
      <h3>Our Vision</h3>
      <p>To become a trusted home fragrance brand that delivers high-quality scents, creating comfortable, fresh, and delightful atmospheres in every space.</p>
    </div>
    <div>
      <h3>Our Mission</h3>
      <ol>
        <li>To offer high-quality home fragrance products with distinctive and memorable scents.</li>
        <li>To create a variety of fragrances that complement different moods and suit the needs of every space.</li>
        <li>To prioritize product quality and deliver a delightful fragrance experience.</li>
        <li>To provide affordable and accessible products for everyone.</li>
        <li>To continuously innovate and develop appealing new fragrance collections.</li>
      </ol>
    </div>
  </div>
</section>

<style>
  .company { display: grid; grid-template-columns: 1fr .94fr; align-items: center; gap: clamp(2.5rem, 8vw, 8.75rem); padding-block: var(--section); }
  figure { margin: 0; }
  img { width: 100%; height: auto; aspect-ratio: 1.14; object-fit: cover; object-position: center 56%; }
  figcaption { margin-top: .72rem; color: var(--muted); font-size: .75rem; }
  .display-title { margin-bottom: 1.3rem; }
  p { max-width: 47ch; margin-block: 0 1rem; }
  .text-link { margin-top: .5rem; }
  .vision-mission {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    gap: clamp(2rem, 6vw, 6rem);
    padding-block: clamp(1.75rem, 3.5vw, 3rem);
    padding-inline: clamp(1.25rem, 4vw, 3.5rem);
    background: var(--cream);
    border-top: 1px solid var(--rule);
  }
  .vision-mission h3 { margin-bottom: .85rem; color: var(--olive); font-size: clamp(2.1rem, 3.6vw, 3.5rem); }
  .vision-mission p, .vision-mission ol { margin: 0; }
  .vision-mission ol { padding-inline-start: 1.4em; }
  .vision-mission li + li { margin-top: .5rem; }
  .vision-mission li::marker { color: var(--olive); font-weight: 700; }
  @media (max-width: 700px) {
    .company { grid-template-columns: 1fr; gap: 1.7rem; }
    figure { order: 2; }
    .vision-mission { order: 3; grid-template-columns: 1fr; gap: 1.5rem; }
  }
</style>
