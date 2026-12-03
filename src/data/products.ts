import type {
  ProductNode,
  StorefrontProductsResponse,
} from '../types/shopify';
import type { CartUpsellItem, PurchasePlanOption } from '../types/cart';

export const FREE_SHIPPING_THRESHOLD = 999;
export const STORE_CURRENCY_CODE = 'INR' as const;

export const PURCHASE_PLAN_OPTIONS: readonly PurchasePlanOption[] = [
  {
    id: 'single',
    label: 'Buy 1 (Standard)',
    sublabel: 'Single unit • Standard delivery',
    unitCount: 1,
    discountRate: 0,
  },
  {
    id: 'bundle2',
    label: 'Buy 2 & Save 15%',
    badge: 'Most Popular',
    sublabel: '2 units • Spare for travel or multi-pet homes',
    unitCount: 2,
    discountRate: 0.15,
  },
  {
    id: 'subscribe',
    label: 'Subscribe & Save 20%',
    badge: 'Best Value',
    sublabel: 'Auto-replenish & save • Pause or cancel anytime',
    unitCount: 1,
    discountRate: 0.2,
  },
];

/**
 * Modular Shopify Storefront GraphQL query reference.
 * Swap mockStorefrontResponse for a live Storefront API fetch using the same shape.
 */
export const STOREFRONT_COLLECTION_QUERY = `
  query PaworaFeaturedCollection($handle: String!) {
    collection(handle: $handle) {
      id
      handle
      title
      products(first: 12) {
        edges {
          node {
            id
            handle
            title
            vendor
            productType
            availableForSale
            description
            tags
            featuredImage {
              id
              url
              altText
              width
              height
            }
            options {
              id
              name
              values
            }
            variants(first: 20) {
              edges {
                node {
                  id
                  title
                  sku
                  availableForSale
                  quantityAvailable
                  price { amount currencyCode }
                  compareAtPrice { amount currencyCode }
                  selectedOptions { name value }
                  image { id url altText width height }
                }
              }
            }
            metafields(identifiers: [
              { namespace: "pawora", key: "rating" },
              { namespace: "pawora", key: "review_count" },
              { namespace: "pawora", key: "benefits_json" },
              { namespace: "pawora", key: "details_copy" },
              { namespace: "pawora", key: "specs_json" },
              { namespace: "pawora", key: "ingredients_copy" },
              { namespace: "pawora", key: "ingredients_highlights_json" },
              { namespace: "pawora", key: "shipping_copy" },
              { namespace: "pawora", key: "guarantee_copy" }
            ]) {
              namespace
              key
              value
              type
            }
          }
        }
      }
    }
  }
`;

export const STOREFRONT_PRODUCTS_RESPONSE: StorefrontProductsResponse = {
  data: {
    collection: {
      id: 'gid://shopify/Collection/pawora-enrichment-bestsellers',
      handle: 'enrichment-bestsellers',
      title: 'PAWORA Vet-Approved Enrichment & Treats',
      products: {
        edges: [
          {
            node: {
              id: 'gid://shopify/Product/891001',
              handle: 'power-chew-dental-enrichment-bone',
              title: 'PAWORA Power-Chew™ Dental Enrichment Bone & Treat Core',
              subtitle:
                'Infused natural rubber chew engineered for anxious & heavy chewers',
              vendor: 'PAWORA Labs',
              productType: 'Enrichment Chew Toy',
              playStyle: 'chewer',
              petAudience: 'Dogs',
              availableForSale: true,
              badge: '#1 Best Seller',
              description:
                'Engineered with veterinarian behaviorists to satisfy deep chewing instincts, scrub plaque along 3D dental ridges, and release slow-lick botanical flavor to calm separation anxiety.',
              tags: ['bestseller', 'vet-approved', 'heavy-chewer', 'dental', 'dog'],
              featuredImage: {
                id: 'gid://shopify/ProductImage/891001-1',
                url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
                altText: 'Happy dog playing with PAWORA Power-Chew Dental Bone',
                width: 900,
                height: 900,
              },
              images: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891001-1',
                      url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
                      altText: 'Golden dog engaged with PAWORA chew bone',
                      width: 900,
                      height: 900,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891001-2',
                      url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85',
                      altText: 'Close-up of dog chewing natural rubber enrichment toy',
                      width: 900,
                      height: 900,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891001-3',
                      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                      altText: 'Relaxed dog resting happily after enrichment session',
                      width: 900,
                      height: 900,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891001-4',
                      url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85',
                      altText: 'Active play enrichment routine indoors',
                      width: 900,
                      height: 900,
                    },
                  },
                ],
              },
              options: [
                {
                  id: 'opt-size-891001',
                  name: 'Size',
                  values: ['Small (Up to 10 kg)', 'Medium (10–25 kg)', 'Large (25+ kg)'],
                },
                {
                  id: 'opt-flavor-891001',
                  name: 'Flavor',
                  values: ['Wild Salmon', 'Peanut Butter', 'Fresh Mint'],
                },
              ],
              variants: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-S-SAL',
                      title: 'Small (Up to 10 kg) / Wild Salmon',
                      sku: 'PAW-PC-S-SAL',
                      availableForSale: true,
                      quantityAvailable: 28,
                      price: { amount: '699.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '999.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Small (Up to 10 kg)' },
                        { name: 'Flavor', value: 'Wild Salmon' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-1',
                        url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
                        altText: 'Small Wild Salmon Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '140 g • Puppies & Small Breeds',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-S-PB',
                      title: 'Small (Up to 10 kg) / Peanut Butter',
                      sku: 'PAW-PC-S-PB',
                      availableForSale: true,
                      quantityAvailable: 19,
                      price: { amount: '699.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '999.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Small (Up to 10 kg)' },
                        { name: 'Flavor', value: 'Peanut Butter' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-2',
                        url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85',
                        altText: 'Small Peanut Butter Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '140 g • Puppies & Small Breeds',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-S-MNT',
                      title: 'Small (Up to 10 kg) / Fresh Mint',
                      sku: 'PAW-PC-S-MNT',
                      availableForSale: true,
                      quantityAvailable: 14,
                      price: { amount: '749.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1049.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Small (Up to 10 kg)' },
                        { name: 'Flavor', value: 'Fresh Mint' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-3',
                        url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                        altText: 'Small Fresh Mint Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '140 g • Breath-Freshening Core',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-M-SAL',
                      title: 'Medium (10–25 kg) / Wild Salmon',
                      sku: 'PAW-PC-M-SAL',
                      availableForSale: true,
                      quantityAvailable: 34,
                      price: { amount: '849.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1199.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Medium (10–25 kg)' },
                        { name: 'Flavor', value: 'Wild Salmon' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-1',
                        url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
                        altText: 'Medium Wild Salmon Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '230 g • Indies, Beagles, Corgis',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-M-PB',
                      title: 'Medium (10–25 kg) / Peanut Butter',
                      sku: 'PAW-PC-M-PB',
                      availableForSale: true,
                      quantityAvailable: 42,
                      price: { amount: '849.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1199.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Medium (10–25 kg)' },
                        { name: 'Flavor', value: 'Peanut Butter' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-2',
                        url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85',
                        altText: 'Medium Peanut Butter Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '230 g • Most Popular Breed Size',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-M-MNT',
                      title: 'Medium (10–25 kg) / Fresh Mint',
                      sku: 'PAW-PC-M-MNT',
                      availableForSale: true,
                      quantityAvailable: 17,
                      price: { amount: '899.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1249.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Medium (10–25 kg)' },
                        { name: 'Flavor', value: 'Fresh Mint' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-3',
                        url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                        altText: 'Medium Fresh Mint Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '230 g • Breath-Freshening Core',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-L-SAL',
                      title: 'Large (25+ kg) / Wild Salmon',
                      sku: 'PAW-PC-L-SAL',
                      availableForSale: true,
                      quantityAvailable: 21,
                      price: { amount: '1049.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1499.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Large (25+ kg)' },
                        { name: 'Flavor', value: 'Wild Salmon' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-1',
                        url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
                        altText: 'Large Wild Salmon Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '340 g • Labs, Goldens, GSDs',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-L-PB',
                      title: 'Large (25+ kg) / Peanut Butter',
                      sku: 'PAW-PC-L-PB',
                      availableForSale: true,
                      quantityAvailable: 26,
                      price: { amount: '1049.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1499.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Large (25+ kg)' },
                        { name: 'Flavor', value: 'Peanut Butter' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-2',
                        url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85',
                        altText: 'Large Peanut Butter Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '340 g • Power-Chewer Density',
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891001-L-MNT',
                      title: 'Large (25+ kg) / Fresh Mint',
                      sku: 'PAW-PC-L-MNT',
                      availableForSale: false,
                      quantityAvailable: 0,
                      price: { amount: '1099.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1499.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Large (25+ kg)' },
                        { name: 'Flavor', value: 'Fresh Mint' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891001-3',
                        url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                        altText: 'Large Fresh Mint Power-Chew Bone',
                        width: 900,
                        height: 900,
                      },
                      weightLabel: '340 g • Temporarily Sold Out',
                    },
                  },
                ],
              },
              metafields: [
                { namespace: 'pawora', key: 'rating', value: '4.9', type: 'number_decimal' },
                { namespace: 'pawora', key: 'review_count', value: '542', type: 'number_integer' },
                {
                  namespace: 'pawora',
                  key: 'benefits_json',
                  value: JSON.stringify([
                    'Reduces separation anxiety & destructive furniture chewing by 74%',
                    '360° dental ridges gently polish tartar & massage gums',
                    'Dishwasher-safe food-grade natural Hevea rubber (zero BPA)',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'details_copy',
                  value:
                    'Molded with dual-density natural tree rubber, the PAWORA Power-Chew™ Bone absorbs high jaw torque without splintering like nylon or rawhide. Deep treat pockets hold kibble, yogurt, or nut butter for 30+ minutes of calming solo enrichment.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'specs_json',
                  value: JSON.stringify([
                    { label: 'Core Material', value: '100% Natural Hevea Tree Rubber' },
                    { label: 'Chew Resistance', value: 'Shore 75A Power-Chewer Tested' },
                    { label: 'Care & Cleaning', value: 'Top-rack dishwasher safe' },
                    { label: 'Safety Standard', value: 'EN-71 & FDA Food-Contact Compliant' },
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_copy',
                  value:
                    'Infused at the molecular level with cold-pressed food-grade botanical extracts — zero synthetic sprays, zero artificial dyes, zero phthalates, and zero lead.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_highlights_json',
                  value: JSON.stringify([
                    'Cold-Pressed Alaskan Salmon Oil / Roasted Peanut Essence / Organic Peppermint Leaf',
                    'Virgin Hevea Brasiliensis Natural Rubber (Biodegradable & Splinter-Free)',
                    'Zero BPA, Zero PVC, Zero Heavy Metals, Zero Rawhide Glues',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'shipping_copy',
                  value:
                    'Orders ship within 24 hours from our fulfillment hub. Free Express Tracked Delivery on orders ₹999+. Typical arrival: 3–5 business days (Metro) or 7–14 days (International/Pan-India).',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'guarantee_copy',
                  value:
                    'Every PAWORA toy is covered by our 30-Day Happy Tail Guarantee. Wrong size or not a hit with your pet? Get a fast free size swap or full refund.',
                  type: 'multi_line_text_field',
                },
              ],
              seo: {
                title: 'Power-Chew™ Dental Enrichment Bone | PAWORA',
                description:
                  'Vet-approved natural rubber chew bone infused with dog-safe flavor to calm anxiety and clean teeth.',
              },
            },
          },
          {
            node: {
              id: 'gid://shopify/Product/891002',
              handle: 'iq-treat-tumbler-slow-feeder',
              title: 'PAWORA IQ Treat Tumbler & Slow Feeder Puzzle',
              subtitle: 'Self-righting wobble dispenser that turns mealtime into mental exercise',
              vendor: 'PAWORA Labs',
              productType: 'Mental IQ Puzzle',
              playStyle: 'thinker',
              petAudience: 'Dogs & Cats',
              availableForSale: true,
              badge: 'Brain Booster',
              description:
                'Stops scarf-and-barf eating habits in seconds. Adjustable internal maze gates release kibble as your dog or cat nudges the weighted tumbler.',
              tags: ['puzzle', 'slow-feeder', 'dogs', 'cats'],
              featuredImage: {
                id: 'gid://shopify/ProductImage/891002-1',
                url: '/pawora-video-poster-3.jpg',
                altText: 'PAWORA IQ Treat Tumbler Slow Feeder Puzzle',
                width: 800,
                height: 800,
              },
              images: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891002-1',
                      url: '/pawora-video-poster-3.jpg',
                      altText: 'PAWORA IQ Treat Tumbler Slow Feeder Puzzle',
                      width: 800,
                      height: 800,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891002-2',
                      url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85',
                      altText: 'Dog nudging treat dispensing tumbler',
                      width: 900,
                      height: 900,
                    },
                  },
                ],
              },
              options: [
                {
                  id: 'opt-size-891002',
                  name: 'Size',
                  values: ['Standard (Up to 250g kibble)', 'Jumbo (Up to 500g kibble)'],
                },
                {
                  id: 'opt-flavor-891002',
                  name: 'Flavor',
                  values: ['Starter Kibble Pack', 'Freeze-Dried Salmon Pack'],
                },
              ],
              variants: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891002-STD-KIB',
                      title: 'Standard / Starter Kibble Pack',
                      sku: 'PAW-IQ-STD-KIB',
                      availableForSale: true,
                      quantityAvailable: 22,
                      price: { amount: '799.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1149.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Standard (Up to 250g kibble)' },
                        { name: 'Flavor', value: 'Starter Kibble Pack' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891002-1',
                        url: '/pawora-video-poster-3.jpg',
                        altText: 'PAWORA IQ Treat Tumbler',
                        width: 800,
                        height: 800,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891002-STD-SAL',
                      title: 'Standard / Freeze-Dried Salmon Pack',
                      sku: 'PAW-IQ-STD-SAL',
                      availableForSale: true,
                      quantityAvailable: 16,
                      price: { amount: '949.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1299.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Standard (Up to 250g kibble)' },
                        { name: 'Flavor', value: 'Freeze-Dried Salmon Pack' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891002-1',
                        url: '/pawora-video-poster-3.jpg',
                        altText: 'PAWORA IQ Treat Tumbler with Salmon Treats',
                        width: 800,
                        height: 800,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891002-JUM-KIB',
                      title: 'Jumbo / Starter Kibble Pack',
                      sku: 'PAW-IQ-JUM-KIB',
                      availableForSale: true,
                      quantityAvailable: 12,
                      price: { amount: '999.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1399.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Jumbo (Up to 500g kibble)' },
                        { name: 'Flavor', value: 'Starter Kibble Pack' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891002-2',
                        url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85',
                        altText: 'PAWORA Jumbo IQ Treat Tumbler',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891002-JUM-SAL',
                      title: 'Jumbo / Freeze-Dried Salmon Pack',
                      sku: 'PAW-IQ-JUM-SAL',
                      availableForSale: true,
                      quantityAvailable: 9,
                      price: { amount: '1149.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1549.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Jumbo (Up to 500g kibble)' },
                        { name: 'Flavor', value: 'Freeze-Dried Salmon Pack' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891002-2',
                        url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85',
                        altText: 'PAWORA Jumbo IQ Treat Tumbler with Salmon Treats',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                ],
              },
              metafields: [
                { namespace: 'pawora', key: 'rating', value: '4.9', type: 'number_decimal' },
                { namespace: 'pawora', key: 'review_count', value: '391', type: 'number_integer' },
                {
                  namespace: 'pawora',
                  key: 'benefits_json',
                  value: JSON.stringify([
                    'Slows rapid gulping by up to 5x to protect digestion & prevent bloat',
                    'Adjustable dual-difficulty dispensing slots grow with your pet',
                    'Silent weighted base glides smoothly on wood, tile & carpet',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'details_copy',
                  value:
                    '15 minutes of puzzle foraging burns the mental equivalent of a 45-minute walk. Unscrews in one twist for quick rinsing and treats-refilling.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'specs_json',
                  value: JSON.stringify([
                    { label: 'Body Polymer', value: 'Food-Grade Shatterproof ABS + PC' },
                    { label: 'Noise Rating', value: 'Whisper-Quiet Weighted Base' },
                    { label: 'Cleaning', value: 'Twist-apart, dishwasher top rack' },
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_copy',
                  value:
                    'Includes human-grade, single-ingredient treat sample pouch alongside BPA-free food-contact ABS shell.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_highlights_json',
                  value: JSON.stringify([
                    '100% Virgin Food-Grade ABS (BPA, Phthalate & Lead Free)',
                    'Bonus Treat Pouch: Freeze-Dried Wild Salmon / Baked Oat Nibbles',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'shipping_copy',
                  value:
                    'Dispatched within 24 hours. Free Express Tracked Shipping unlocked at ₹999+.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'guarantee_copy',
                  value: 'Protected by our 30-Day Happy Tail Guarantee.',
                  type: 'multi_line_text_field',
                },
              ],
              seo: {
                title: 'IQ Treat Tumbler & Slow Feeder Puzzle | PAWORA',
                description:
                  'Interactive self-righting puzzle feeder that slows gulping and boosts canine & feline IQ.',
              },
            },
          },
          {
            node: {
              id: 'gid://shopify/Product/891003',
              handle: 'smart-bouncing-cat-ball',
              title: 'PAWORA SmartBite™ Auto-Rolling Active Cat Ball',
              subtitle: 'USB-C motion-activated hunter ball with organic catnip tail',
              vendor: 'PAWORA Labs',
              productType: 'Interactive Cat Toy',
              playStyle: 'chaser',
              petAudience: 'Cats',
              availableForSale: true,
              badge: 'Cat Favorite',
              description:
                'Triggers natural stalk-and-pounce instincts with smart obstacle avoidance, 3 speed modes, and silent silicone shell for hardwood floors.',
              tags: ['cat', 'interactive', 'usb-c', 'catnip'],
              featuredImage: {
                id: 'gid://shopify/ProductImage/891003-1',
                url: '/pawora-video-poster-1.jpg',
                altText: 'PAWORA SmartBite Auto-Rolling Cat Toy Ball',
                width: 800,
                height: 800,
              },
              images: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891003-1',
                      url: '/pawora-video-poster-1.jpg',
                      altText: 'PAWORA SmartBite Auto-Rolling Cat Toy Ball',
                      width: 800,
                      height: 800,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891003-2',
                      url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
                      altText: 'Indoor cat alert and ready to pounce',
                      width: 900,
                      height: 900,
                    },
                  },
                ],
              },
              options: [
                {
                  id: 'opt-size-891003',
                  name: 'Size',
                  values: ['Kitten & Cat (43mm)', 'Multi-Cat Pack (43mm + 52mm)'],
                },
                {
                  id: 'opt-flavor-891003',
                  name: 'Flavor',
                  values: ['Organic Catnip', 'Silvervine Blend'],
                },
              ],
              variants: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891003-S-CAT',
                      title: 'Kitten & Cat (43mm) / Organic Catnip',
                      sku: 'PAW-SB-S-CAT',
                      availableForSale: true,
                      quantityAvailable: 31,
                      price: { amount: '649.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '999.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Kitten & Cat (43mm)' },
                        { name: 'Flavor', value: 'Organic Catnip' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891003-1',
                        url: '/pawora-video-poster-1.jpg',
                        altText: 'SmartBite Cat Ball Organic Catnip',
                        width: 800,
                        height: 800,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891003-S-SIL',
                      title: 'Kitten & Cat (43mm) / Silvervine Blend',
                      sku: 'PAW-SB-S-SIL',
                      availableForSale: true,
                      quantityAvailable: 19,
                      price: { amount: '699.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1049.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Kitten & Cat (43mm)' },
                        { name: 'Flavor', value: 'Silvervine Blend' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891003-2',
                        url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
                        altText: 'SmartBite Cat Ball Silvervine Blend',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891003-M-CAT',
                      title: 'Multi-Cat Pack (43mm + 52mm) / Organic Catnip',
                      sku: 'PAW-SB-M-CAT',
                      availableForSale: true,
                      quantityAvailable: 15,
                      price: { amount: '1099.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1599.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Multi-Cat Pack (43mm + 52mm)' },
                        { name: 'Flavor', value: 'Organic Catnip' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891003-1',
                        url: '/pawora-video-poster-1.jpg',
                        altText: 'Multi-Cat SmartBite Pack',
                        width: 800,
                        height: 800,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891003-M-SIL',
                      title: 'Multi-Cat Pack (43mm + 52mm) / Silvervine Blend',
                      sku: 'PAW-SB-M-SIL',
                      availableForSale: true,
                      quantityAvailable: 11,
                      price: { amount: '1149.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1649.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Multi-Cat Pack (43mm + 52mm)' },
                        { name: 'Flavor', value: 'Silvervine Blend' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891003-2',
                        url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
                        altText: 'Multi-Cat SmartBite Silvervine Pack',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                ],
              },
              metafields: [
                { namespace: 'pawora', key: 'rating', value: '4.9', type: 'number_decimal' },
                { namespace: 'pawora', key: 'review_count', value: '312', type: 'number_integer' },
                {
                  namespace: 'pawora',
                  key: 'benefits_json',
                  value: JSON.stringify([
                    'Smart wake-on-touch sensor auto-sleeps after 5 mins to preserve battery',
                    'Soft medical-grade silicone shell protects paws & runs silently',
                    'USB-C fast charge delivers up to 4 hours of active hunting play',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'details_copy',
                  value:
                    'Designed for indoor cats that crave chase-and-capture exercise while you work. Automatically reverses away from walls and sofa legs.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'specs_json',
                  value: JSON.stringify([
                    { label: 'Outer Shell', value: 'Medical-Grade Soft Silicone' },
                    { label: 'Battery', value: 'USB-C Rechargeable (90 min full charge)' },
                    { label: 'Modes', value: 'Gentle / Normal / Active Hunter' },
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_copy',
                  value:
                    'Detachable tail capsule is filled with USDA organic heirloom catnip or Japanese silvervine leaf for non-addictive feline euphoria.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_highlights_json',
                  value: JSON.stringify([
                    '100% Organic Nepeta Cataria (Catnip) & Wild Actinidia Polygama (Silvervine)',
                    'Food-Grade Platinum-Cured Silicone Coating',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'shipping_copy',
                  value: 'Dispatched within 24 hours with full tracking. Free shipping above ₹999.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'guarantee_copy',
                  value: '30-Day Happy Tail Guarantee — love it or get a full refund.',
                  type: 'multi_line_text_field',
                },
              ],
              seo: {
                title: 'SmartBite™ Auto-Rolling Active Cat Ball | PAWORA',
                description: 'USB-C motion-activated cat toy ball with organic catnip tail.',
              },
            },
          },
          {
            node: {
              id: 'gid://shopify/Product/891004',
              handle: 'garden-snuffle-foraging-mat',
              title: 'PAWORA MeadowSniff™ Botanical Foraging Snuffle Mat',
              subtitle: 'Multi-layer fleece nosework garden that calms anxious dogs & cats',
              vendor: 'PAWORA Labs',
              productType: 'Nosework & Calming',
              playStyle: 'sniffer',
              petAudience: 'Dogs & Cats',
              availableForSale: true,
              badge: 'Anxiety Relief',
              description:
                'Hide kibble or freeze-dried treats deep inside hand-knotted eco-fleece petals. Mimics outdoor grass foraging to naturally lower pet cortisol.',
              tags: ['snuffle', 'calming', 'foraging', 'machine-washable'],
              featuredImage: {
                id: 'gid://shopify/ProductImage/891004-1',
                url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
                altText: 'Two happy dogs outdoors representing foraging enrichment',
                width: 900,
                height: 900,
              },
              images: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891004-1',
                      url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
                      altText: 'PAWORA MeadowSniff Botanical Snuffle Mat',
                      width: 900,
                      height: 900,
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductImage/891004-2',
                      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                      altText: 'Calm dog resting after nosework session',
                      width: 900,
                      height: 900,
                    },
                  },
                ],
              },
              options: [
                {
                  id: 'opt-size-891004',
                  name: 'Size',
                  values: ['Compact (45 × 45 cm)', 'XL Family (75 × 50 cm)'],
                },
                {
                  id: 'opt-flavor-891004',
                  name: 'Flavor',
                  values: ['Forest Sage', 'Terracotta Meadow'],
                },
              ],
              variants: {
                edges: [
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891004-S-SAG',
                      title: 'Compact (45 × 45 cm) / Forest Sage',
                      sku: 'PAW-SNF-S-SAG',
                      availableForSale: true,
                      quantityAvailable: 20,
                      price: { amount: '899.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1299.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Compact (45 × 45 cm)' },
                        { name: 'Flavor', value: 'Forest Sage' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891004-1',
                        url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
                        altText: 'Compact Forest Sage Snuffle Mat',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891004-S-TER',
                      title: 'Compact (45 × 45 cm) / Terracotta Meadow',
                      sku: 'PAW-SNF-S-TER',
                      availableForSale: true,
                      quantityAvailable: 13,
                      price: { amount: '899.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1299.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'Compact (45 × 45 cm)' },
                        { name: 'Flavor', value: 'Terracotta Meadow' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891004-2',
                        url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                        altText: 'Compact Terracotta Snuffle Mat',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891004-XL-SAG',
                      title: 'XL Family (75 × 50 cm) / Forest Sage',
                      sku: 'PAW-SNF-XL-SAG',
                      availableForSale: true,
                      quantityAvailable: 14,
                      price: { amount: '1249.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1799.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'XL Family (75 × 50 cm)' },
                        { name: 'Flavor', value: 'Forest Sage' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891004-1',
                        url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
                        altText: 'XL Forest Sage Snuffle Mat',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                  {
                    node: {
                      id: 'gid://shopify/ProductVariant/891004-XL-TER',
                      title: 'XL Family (75 × 50 cm) / Terracotta Meadow',
                      sku: 'PAW-SNF-XL-TER',
                      availableForSale: true,
                      quantityAvailable: 10,
                      price: { amount: '1249.00', currencyCode: 'INR' },
                      compareAtPrice: { amount: '1799.00', currencyCode: 'INR' },
                      selectedOptions: [
                        { name: 'Size', value: 'XL Family (75 × 50 cm)' },
                        { name: 'Flavor', value: 'Terracotta Meadow' },
                      ],
                      image: {
                        id: 'gid://shopify/ProductImage/891004-2',
                        url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85',
                        altText: 'XL Terracotta Snuffle Mat',
                        width: 900,
                        height: 900,
                      },
                    },
                  },
                ],
              },
              metafields: [
                { namespace: 'pawora', key: 'rating', value: '4.8', type: 'number_decimal' },
                { namespace: 'pawora', key: 'review_count', value: '276', type: 'number_integer' },
                {
                  namespace: 'pawora',
                  key: 'benefits_json',
                  value: JSON.stringify([
                    '20 minutes of sniffing lowers heart rate & calms thunder/firework stress',
                    'Non-slip recycled grip backing keeps mat anchored during eager foraging',
                    'Machine-washable anti-pill polar fleece folds flat for travel',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'details_copy',
                  value:
                    'Crafted with 6 distinct pocket zones — rose swirls, fern tufts, and crinkle leaves — so you can scale foraging difficulty for puppies or veteran sniffers.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'specs_json',
                  value: JSON.stringify([
                    { label: 'Textile', value: 'OEKO-TEX® Certified Anti-Pill Polar Fleece' },
                    { label: 'Backing', value: 'Non-Slip Silicone Dot Canvas' },
                    { label: 'Washing', value: 'Machine wash cold, air dry' },
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_copy',
                  value:
                    'Made with OEKO-TEX Standard 100 certified dye-safe textiles — gentle on sensitive wet noses with zero loose threads.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'ingredients_highlights_json',
                  value: JSON.stringify([
                    'OEKO-TEX® 100 Certified Non-Toxic Polar Fleece',
                    'Zero Chemical Flame Retardants or Optical Brighteners',
                  ]),
                  type: 'json',
                },
                {
                  namespace: 'pawora',
                  key: 'shipping_copy',
                  value: 'Dispatched within 24 hours with full tracking. Free shipping above ₹999.',
                  type: 'multi_line_text_field',
                },
                {
                  namespace: 'pawora',
                  key: 'guarantee_copy',
                  value: '30-Day Happy Tail Guarantee — love it or get a full refund.',
                  type: 'multi_line_text_field',
                },
              ],
              seo: {
                title: 'MeadowSniff™ Botanical Foraging Snuffle Mat | PAWORA',
                description:
                  'Machine-washable multi-layer nosework snuffle mat for dogs and cats.',
              },
            },
          },
        ],
      },
    },
  },
};

export const STORE_PRODUCTS: readonly ProductNode[] =
  STOREFRONT_PRODUCTS_RESPONSE.data.collection.products.edges.map((edge) => edge.node);

export function findProductByHandle(handle: string): ProductNode | undefined {
  return STORE_PRODUCTS.find((product) => product.handle === handle);
}

export function filterProductsByCategory(category: string): readonly ProductNode[] {
  const normalized = category.toLowerCase();
  if (!normalized || normalized === 'all') return STORE_PRODUCTS;
  if (normalized === 'dogs' || normalized === 'dog') {
    return STORE_PRODUCTS.filter(
      (p) => p.petAudience === 'Dogs' || p.petAudience === 'Dogs & Cats',
    );
  }
  if (normalized === 'cats' || normalized === 'cat') {
    return STORE_PRODUCTS.filter(
      (p) => p.petAudience === 'Cats' || p.petAudience === 'Dogs & Cats',
    );
  }
  return STORE_PRODUCTS.filter((p) => p.playStyle === normalized);
}

export const CART_UPSELL_ITEMS: readonly CartUpsellItem[] = [
  {
    id: 'upsell-salmon-bites',
    productId: 'gid://shopify/Product/899001',
    productHandle: 'organic-salmon-training-bites',
    variantId: 'gid://shopify/ProductVariant/899001-120G',
    title: 'Wild Salmon & Pumpkin Training Bites',
    subtitle: 'Single-ingredient freeze-dried treats • Ideal for IQ toys',
    badge: 'Vet-Favorite Pairing',
    petFit: 'Dogs & Cats • 120g Pouch',
    price: { amount: '299.00', currencyCode: 'INR' },
    compareAtPrice: { amount: '449.00', currencyCode: 'INR' },
    image: {
      id: 'gid://shopify/ProductImage/899001-1',
      url: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=400&q=80',
      altText: 'Wild Salmon and Pumpkin Training Bites pouch',
      width: 400,
      height: 400,
    },
  },
  {
    id: 'upsell-catnip-wand',
    productId: 'gid://shopify/Product/899002',
    productHandle: 'organic-catnip-teaser-refill',
    variantId: 'gid://shopify/ProductVariant/899002-PACK',
    title: 'Organic Catnip & Natural Feather Teaser',
    subtitle: 'Zero-plastic bamboo handle + heirloom catnip bell',
    badge: '1-Click Add-On',
    petFit: 'All Cats & Kittens',
    price: { amount: '249.00', currencyCode: 'INR' },
    compareAtPrice: { amount: '399.00', currencyCode: 'INR' },
    image: {
      id: 'gid://shopify/ProductImage/899002-1',
      url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
      altText: 'Cat playing with natural feather catnip teaser',
      width: 400,
      height: 400,
    },
  },
];
