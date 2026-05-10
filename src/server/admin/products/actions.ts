'use server';
import { prisma } from '@/server/prisma';

export interface CreateProductInput {
  name: string;
  slug: string;
  description?: string;
  price: number;
  stock: number;
  categoryId?: string;
  imageUrl?: string;
  isActive?: boolean;
}

export interface UpdateProductInput extends CreateProductInput {
  id: string;
}

function generateSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function createProduct(input: CreateProductInput) {
  const { name, description, price, stock, categoryId, imageUrl, isActive } = input;
  let { slug } = input;

  if (!name.trim()) return { error: 'Name is required' };
  if (price < 0) return { error: 'Price must be non-negative' };
  if (stock < 0) return { error: 'Stock must be non-negative' };
  if (!slug.trim()) slug = generateSlug(name);

  const existing = await prisma.product.findUnique({ where: { slug } });
  if (existing) return { error: `Slug "${slug}" already exists` };

  const product = await prisma.product.create({
    data: {
      name: name.trim(),
      slug,
      description: description?.trim(),
      price,
      stock,
      isActive: isActive ?? true,
      categoryId: categoryId || null,
      images: imageUrl ? {
        create: { url: imageUrl.trim(), alt: name.trim() },
      } : undefined,
    },
  });

  return { product };
}

export async function updateProduct(input: UpdateProductInput) {
  const { id, name, description, price, stock, categoryId, imageUrl, isActive } = input;
  let { slug } = input;

  if (!name.trim()) return { error: 'Name is required' };
  if (price < 0) return { error: 'Price must be non-negative' };
  if (stock < 0) return { error: 'Stock must be non-negative' };
  if (!slug.trim()) slug = generateSlug(name);

  const existing = await prisma.product.findFirst({ where: { slug, NOT: { id } } });
  if (existing) return { error: `Slug "${slug}" already used by another product` };

  const product = await prisma.product.update({
    where: { id },
    data: {
      name: name.trim(),
      slug,
      description: description?.trim(),
      price,
      stock,
      isActive: isActive ?? true,
      categoryId: categoryId || null,
    },
  });

  if (imageUrl?.trim()) {
    const existingImages = await prisma.productImage.findMany({ where: { productId: id } });
    if (existingImages.length > 0) {
      await prisma.productImage.updateMany({
        where: { productId: id },
        data: { url: imageUrl.trim(), alt: name.trim() },
      });
    } else {
      await prisma.productImage.create({
        data: { productId: id, url: imageUrl.trim(), alt: name.trim() },
      });
    }
  }

  return { product };
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } });
  return { success: true };
}
