<script lang="ts">
  import Collection from '#lib/components/Collection.svelte';
  import Company from '#lib/components/Company.svelte';
  import ContactCallout from '#lib/components/ContactCallout.svelte';
  import Hero from '#lib/components/Hero.svelte';
  import ProductInformation from '#lib/components/ProductInformation.svelte';
  import PageMeta from '#lib/components/PageMeta.svelte';
  import { organizationJsonLd } from '#lib/storefront.ts';
</script>

<PageMeta
  title="Bloomé Scent | Elegant by Nature"
  description="Handmade wax sachets from Semarang with dried flowers and fruit peels. Choose from Bloomy Lavender, Jasmine, and Dalgona Coffee."
  jsonLd={organizationJsonLd()}
/>
<Hero />
<Company />
<ProductInformation />
<Collection />
<ContactCallout />
