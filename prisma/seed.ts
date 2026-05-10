import { prisma } from '../src/server/prisma';
import { hashPassword } from '../src/server/hash';

async function main() {
  // Admin seed
  const adminEmail = 'admin@example.com';
  const adminPassword = 'admin123';
  const passwordHash = await hashPassword(adminPassword);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'Admin',
      passwordHash,
      role: 'ADMIN',
      accounts: {},
      sessions: {},
    }
  });

  // Seed sample category
  const cat = await prisma.category.upsert({
    where: { slug: 'umum' },
    update: {},
    create: {
      name: 'Umum',
      slug: 'umum',
    }
  });

  // Seed sample product
  const product = await prisma.product.upsert({
    where: { slug: 'produk-pertama' },
    update: {},
    create: {
      name: 'Produk Pertama',
      slug: 'produk-pertama',
      price: 100000,
      stock: 10,
      description: 'Produk contoh pertama untuk toko online',
      categoryId: cat.id,
      isActive: true,
      images: {
        create: [{ url: 'https://placehold.co/600x400', sortOrder: 0, alt: 'Contoh gambar' }]
      }
    }
  });

  console.log('Seed selesai:', {
    admin: adminEmail,
    product: product.name,
    category: cat.name
  });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
