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

  <div class="vision-mission" id="vision-mission">
    <div class="vision">
      <svg class="citrus-print" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
        <circle cx="120" cy="120" r="109" fill="none" stroke="currentColor" stroke-width="2" />
        <circle cx="120" cy="120" r="101" fill="none" stroke="currentColor" stroke-width="1" />
        <g fill="currentColor">
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(45 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(90 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(135 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(180 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(225 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(270 120 120)" />
          <path d="M126 109V34A86 86 0 0 1 176.5 55.2Z" transform="rotate(315 120 120)" />
        </g>
      </svg>
      <h3>Our Vision</h3>
      <p>To become a trusted home fragrance brand that delivers high-quality scents, creating comfortable, fresh, and delightful atmospheres in every space.</p>
    </div>
    <div class="mission">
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
    grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr);
    align-items: stretch;
    color: var(--ink);
    border: 1px solid #d7c2a5;
  }
  .vision, .mission { padding: clamp(1.45rem, 4vw, 3.7rem); }
  .vision {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    min-block-size: 25rem;
    overflow: hidden;
    background: #f2d091;
    padding-block-end: clamp(8.5rem, 16vw, 13rem);
  }
  .citrus-print {
    position: absolute;
    z-index: -1;
    inline-size: clamp(11rem, 23vw, 20rem);
    inset-inline-end: clamp(-3.75rem, -3vw, -1rem);
    inset-block-end: clamp(-5.25rem, -5vw, -2.75rem);
    color: #a34e27;
    opacity: .40;
    transform: rotate(-16deg);
    pointer-events: none;
  }
  .mission { background: #fcf4e4; }
  .vision-mission h3 {
    color: var(--olive);
    font-size: clamp(2.6rem, 5vw, 5rem);
    margin-block-end: clamp(.85rem, 2vw, 1.55rem);
    text-wrap: balance;
  }
  .vision p {
    max-inline-size: 25ch;
    margin: 0;
    font-family: var(--display);
    font-size: clamp(1.6rem, 2.45vw, 2.35rem);
    line-height: 1.15;
    text-wrap: pretty;
  }
  .mission ol {
    display: grid;
    margin: 0;
    padding: 0;
  }
  .mission li {
    display: list-item;
    margin-inline-start: 1.55rem;
    padding-inline-start: .35rem;
    padding-block: .78rem;
    border-block-start: 1px solid #dfcdb0;
    line-height: 1.55;
  }
  .mission li::marker {
    color: #8b482a;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .mission li:nth-child(even)::marker { color: #4e5834; }
  .mission li:last-child { padding-block-end: 0; }
  @media (max-width: 760px) {
    .vision-mission { grid-template-columns: minmax(0, 1fr); }
    .vision { min-block-size: 0; }
    .citrus-print { inset-inline-end: -1.55rem; inset-block-end: -4.4rem; }
  }
  @media (max-width: 700px) {
    .company { grid-template-columns: 1fr; gap: 1.7rem; }
    figure { order: 2; }
    .vision-mission { order: 3; }
  }
</style>
