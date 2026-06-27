import products from '@/data/products.json';

export type WbProductSize = {
  size: string;
  russianSize?: string;
  barcode?: string;
};

export type WbProduct = {
  id: string;
  nmId?: string;
  vendorCode?: string;
  title: string;
  description?: string;
  image: string;
  images?: string[];
  wbUrl: string;
  category: string;
  categoryTitle: string;
  categories?: string[];
  tags?: string[];
  searchText?: string;
  gender?: string;
  brand?: string;
  color?: string;
  collection?: string;
  picture?: string;
  purpose?: string;
  sellerCategory?: string;
  composition?: string;
  sizes?: WbProductSize[];
  availableSizes?: string[];
  sourceFiles?: string[];
  sourceRows?: number;
};

export const wbProducts = products as WbProduct[];
export const homepageProducts = wbProducts.slice(0, 12);
