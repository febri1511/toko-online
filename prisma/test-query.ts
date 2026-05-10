import { prisma } from '../src/server/prisma';

async function main() {
  // 1. Test admin user exists
  const admin = await prisma.user.findFirst({ where: { email: 'admin@example.com' } });
  // 2. Test category
  const category = await prisma.category.findFirst({ where: { slug: 'umum' } });
  // 3. Test product
  const product = await prisma.product.findFirst({ where: { slug: 'produk-pertama' }, include: { images: true, category: true } });

  console.log({
    admin: admin && {
      email: admin.email,
      role: admin.role,
      name: admin.name,
    },
    category: category && { name: category.name, slug: category.slug },
    product: product && {
      name: product.name,
      slug: product.slug,
      price: product.price,
      stock: product.stock,
      category: product.category?.name,
      image: product.images[0]?.url
    },
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
