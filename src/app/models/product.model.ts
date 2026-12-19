export interface ProductVariant {
  size: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: string;
  description: string;
  benefits?: string[];
  ingredients?: string[];
  highlights?: string[];
  offerNote?: string;
  image: string;
  /** 'pack' = photo of the real NutraVed packaging; 'ingredient' = ingredient photo (no pack visible) */
  imageKind?: 'pack' | 'ingredient';
  /** Crop-in factor (>1) to trim stray edges from a source image; never changes aspect ratio */
  imageZoom?: number;
  instagramPostUrl?: string;
  accentColor?: string;
  availableSizes?: string[];
  variants?: string[];
  priceList?: ProductVariant[];
}
