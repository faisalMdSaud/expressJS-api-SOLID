const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('Admin@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'ADMIN',
      profile: {
        create: { bio: 'System administrator' },
      },
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({ where: { name: 'Technology' }, update: {}, create: { name: 'Technology' } }),
    prisma.category.upsert({ where: { name: 'Science'    }, update: {}, create: { name: 'Science'    } }),
  ]);

  await prisma.post.create({
    data: {
      title: 'Getting started with Prisma',
      content: 'Prisma is a next-gen ORM for Node.js and TypeScript.',
      published: true,
      authorId: admin.id,
      categories: { connect: [{ id: categories[0].id }] },
    },
  });

  console.log('Seed completed');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
