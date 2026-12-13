export enum ProductCategory {
  ELECTRONICS = 'electronics',
  FOOD = 'food',
  CLOTHING = 'clothing',
  HOME = 'home',
  OTHER = 'other',
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  ProductCategory.ELECTRONICS,
  ProductCategory.FOOD,
  ProductCategory.CLOTHING,
  ProductCategory.HOME,
  ProductCategory.OTHER,
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  [ProductCategory.ELECTRONICS]: 'Eletrônicos',
  [ProductCategory.FOOD]: 'Alimentos',
  [ProductCategory.CLOTHING]: 'Roupas',
  [ProductCategory.HOME]: 'Casa',
  [ProductCategory.OTHER]: 'Outros',
};

export type CategoryFilterValue = ProductCategory | 'all';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: ProductCategory;
  brand?: string;
  imageUri?: string;
};

export function formatCurrency(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
