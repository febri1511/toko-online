import { prisma } from '../src/server/prisma';

async function main() {
  // 1. Admin user exists
  const admin = await prisma.user.findFirst({ where: { email: 'admin@example.com' } });
  // 2. Category
  const category = await prisma.category.findFirst({ where: { slug: 'umum' } });
  // 3. Product
  const product = await prisma.product.findFirst({ where: { slug: 'produk-pertama' }, include: { images: true, category: true } });
  // 4. Product catalog
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { images: { take: 1 }, category: true },
    take: 3
  });

  console.log({
    admin: admin && { email: admin.email, role: admin.role, name: admin.name },
    category: category && { name: category.name, slug: category.slug },
    product: product && {
      name: product.name,
      slug: product.slug,
      price: product.price,
      stock: product.stock,
      category: product.category?.name,
      image: product.images[0]?.url
    },
    catalog: products.map((prod) => ({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      category: prod.category?.name,
      image: prod.images[0]?.url,
    }))
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
