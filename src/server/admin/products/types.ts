import type { Product, Category, ProductImage } from '@prisma/client';

export type ProductWithRelations = Product & {
  category: Category | null;
  images: ProductImage[];
};
