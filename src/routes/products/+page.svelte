<script lang="ts">
  import Collection from '#lib/components/Collection.svelte';
  import ContactCallout from '#lib/components/ContactCallout.svelte';
  import PageMeta from '#lib/components/PageMeta.svelte';
  import { productsJsonLd } from '#lib/storefront.ts';
</script>

<PageMeta
  title="Wax Sachets | Bloomé Scent"
  description="Explore Bloomy Lavender, Jasmine, and Dalgona Coffee. Each handmade Bloomé wax sachet is Rp13.000."
  jsonLd={productsJsonLd()}
/>
<Collection standalone />
<ContactCallout />
