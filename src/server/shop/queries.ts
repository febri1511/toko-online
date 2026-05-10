import { prisma } from '@/server/prisma';

export interface ProductFilter {
  search?: string;
  categoryId?: string;
  sort?: 'newest' | 'price_asc' | 'price_desc';
  page?: number;
  pageSize?: number;
}

const PAGE_SIZE_DEFAULT = 12;

export async function getProductsWithFilter(filter: ProductFilter) {
  const { search, categoryId, sort = 'newest', page = 1, pageSize = PAGE_SIZE_DEFAULT } = filter;
  const skip = (page - 1) * pageSize;

  const where: Record<string, unknown> = { isActive: true };
  if (search?.trim()) {
    where.OR = [
      { name: { contains: search.trim(), mode: 'insensitive' } },
      { description: { contains: search.trim(), mode: 'insensitive' } },
    ];
  }
  if (categoryId) {
    where.categoryId = categoryId;
  }

  const orderBy =
    sort === 'price_asc' ? { price: 'asc' as const } :
    sort === 'price_desc' ? { price: 'desc' as const } :
    { createdAt: 'desc' as const };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: pageSize,
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' }, take: 1 },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    total,
    totalPages: Math.ceil(total / pageSize),
    page,
  };
}
