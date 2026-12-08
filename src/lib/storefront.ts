import { PUBLIC_WHATSAPP_NUMBER } from '$app/env/public';
import products from '../../catalog/products.json';

export { products };
export type Product = (typeof products)[number];

export const SITE_URL = 'https://bloomescent.my.id';
export const BRAND_NAME = 'Bloomé Scent';
export const SHOPEE_URL = 'https://id.shp.ee/jpACrQWy';
export const DEFAULT_OG_IMAGE = '/images/hero.webp';
export const DEFAULT_OG_IMAGE_ALT =
  'Three Bloomé wax sachets decorated with dried flowers and leaves on cream fabric';

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' }
];

export const socialLinks = [
  { label: 'Instagram', handle: '@bloome_scent', href: 'https://www.instagram.com/bloome_scent/' },
  { label: 'TikTok', handle: '@house.of.bloomee', href: 'https://www.tiktok.com/@house.of.bloomee' }
];

export const footerChannels = [
  { label: 'Shopee', href: SHOPEE_URL },
  ...socialLinks.map(({ label, href }) => ({ label, href }))
];

const currency = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const DEFAULT_WHATSAPP_NUMBER = '62895377373884';
const recipient = PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;

export const hasWhatsAppNumber = /^[1-9]\d{7,14}$/.test(recipient);

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${normalized.startsWith('/') ? normalized : `/${normalized}`}`;
}

export function formatRupiah(amount: number) {
  return `Rp${currency.format(amount)}`;
}

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${hasWhatsAppNumber ? recipient : ''}?text=${encodeURIComponent(message)}`;
}

export function whatsappLink(product?: Product) {
  const message = product
    ? `Hi Bloomé Scent! I'd like to order ${product.name} (${formatRupiah(product.priceIdr)} each). Is it available?`
    : "Hi Bloomé Scent! I'm interested in your wax sachets. Could you tell me which scents are available?";

  return buildWhatsAppUrl(message);
}

export function whatsappOrderLink(items: { product: Product; quantity: number }[]) {
  const validItems = items.filter((item) => item.quantity > 0);
  if (validItems.length === 0) return whatsappLink();
  if (validItems.length === 1 && validItems[0].quantity === 1) {
    return whatsappLink(validItems[0].product);
  }

  const lines = validItems.map(
    ({ product, quantity }) =>
      `- ${quantity}x ${product.name} (${formatRupiah(product.priceIdr * quantity)})`
  );
  const total = validItems.reduce((sum, { product, quantity }) => sum + product.priceIdr * quantity, 0);
  const message = [
    "Hi Bloomé Scent! I'd like to order:",
    ...lines,
    `Total: ${formatRupiah(total)}. Are these available?`
  ].join('\n');

  return buildWhatsAppUrl(message);
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
    logo: absoluteUrl('/favicon.svg'),
    description:
      'Handmade scented wax sachets from Semarang decorated with upcycled dried flowers, leaves, and fruit peels.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Semarang',
      addressCountry: 'ID'
    },
    sameAs: [SHOPEE_URL, ...socialLinks.map((social) => social.href)]
  };
}

export function productsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BRAND_NAME} Wax Sachets`,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        description: product.description,
        sku: product.slug,
        image: absoluteUrl(`/images/${product.slug}.webp`),
        url: `${absoluteUrl('/products')}#product-${product.slug}`,
        brand: {
          '@type': 'Brand',
          name: BRAND_NAME
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'IDR',
          price: product.priceIdr,
          availability: 'https://schema.org/InStock',
          url: `${absoluteUrl('/products')}#product-${product.slug}`
        }
      }
    }))
  };
}

export function faqJsonLd(questions: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}
