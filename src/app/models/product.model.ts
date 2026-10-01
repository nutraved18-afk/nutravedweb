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
  image: string;
  availableSizes?: string[];
  variants?: string[];
  priceList?: ProductVariant[];
}