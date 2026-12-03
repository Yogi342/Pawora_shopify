export type CurrencyCode = 'INR' | 'USD';

export interface MoneyV2 {
  readonly amount: string;
  readonly currencyCode: CurrencyCode;
}

export interface ShopifyImage {
  readonly id: string;
  readonly url: string;
  readonly altText: string;
  readonly width: number;
  readonly height: number;
}

export interface SelectedOption {
  readonly name: string;
  readonly value: string;
}

export type MetafieldType =
  | 'single_line_text_field'
  | 'multi_line_text_field'
  | 'number_decimal'
  | 'number_integer'
  | 'json';

export interface Metafield {
  readonly namespace: 'pawora';
  readonly key: string;
  readonly value: string;
  readonly type: MetafieldType;
}

export interface ProductOption {
  readonly id: string;
  readonly name: 'Size' | 'Flavor' | 'Color';
  readonly values: readonly string[];
}

export interface ProductVariant {
  readonly id: string;
  readonly title: string;
  readonly sku: string;
  readonly availableForSale: boolean;
  readonly quantityAvailable: number;
  readonly price: MoneyV2;
  readonly compareAtPrice: MoneyV2 | null;
  readonly selectedOptions: readonly SelectedOption[];
  readonly image: ShopifyImage;
  readonly weightLabel?: string;
}

export interface ConnectionEdge<TNode> {
  readonly node: TNode;
}

export interface Connection<TNode> {
  readonly edges: readonly ConnectionEdge<TNode>[];
}

export interface ProductSeo {
  readonly title: string;
  readonly description: string;
}

export type PetPlayStyle = 'chewer' | 'thinker' | 'chaser' | 'sniffer';

export interface ProductNode {
  readonly id: string;
  readonly handle: string;
  readonly title: string;
  readonly subtitle: string;
  readonly vendor: string;
  readonly productType: string;
  readonly playStyle: PetPlayStyle;
  readonly petAudience: 'Dogs' | 'Cats' | 'Dogs & Cats';
  readonly availableForSale: boolean;
  readonly badge?: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly featuredImage: ShopifyImage;
  readonly images: Connection<ShopifyImage>;
  readonly options: readonly ProductOption[];
  readonly variants: Connection<ProductVariant>;
  readonly metafields: readonly Metafield[];
  readonly seo: ProductSeo;
}

export interface StorefrontProductsResponse {
  readonly data: {
    readonly collection: {
      readonly id: string;
      readonly handle: string;
      readonly title: string;
      readonly products: Connection<ProductNode>;
    };
  };
}

export interface ParsedProductMetafields {
  readonly rating: number;
  readonly reviewCount: number;
  readonly benefits: readonly string[];
  readonly detailsCopy: string;
  readonly specs: readonly { readonly label: string; readonly value: string }[];
  readonly ingredientsCopy: string;
  readonly ingredientsHighlights: readonly string[];
  readonly shippingCopy: string;
  readonly guaranteeCopy: string;
}
