const IPostRepository = require('../../interfaces/IPostRepository');
const prisma = require('../../config/prisma.client');

class PrismaPostRepository extends IPostRepository {
  async findById(id) {
    return prisma.post.findUnique({
      where: { id },
      include: { author: { select: { id: true, name: true, email: true } }, categories: true },
    });
  }

  async findAll({ page = 1, limit = 20, published } = {}) {
    const where = {};
    if (published !== undefined) where.published = published;

    const [data, total] = await prisma.$transaction([
      prisma.post.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { author: { select: { id: true, name: true } }, categories: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.post.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findByAuthor(authorId) {
    return prisma.post.findMany({
      where: { authorId },
      include: { categories: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findPublished() {
    return prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { id: true, name: true } }, categories: true },
    });
  }

  async create(data) {
    const { categoryIds, ...postData } = data;
    return prisma.post.create({
      data: {
        ...postData,
        ...(categoryIds?.length && {
          categories: { connect: categoryIds.map((id) => ({ id })) },
        }),
      },
      include: { categories: true },
    });
  }

  async update(id, data) {
    const { categoryIds, ...postData } = data;
    return prisma.post.update({
      where: { id },
      data: {
        ...postData,
        ...(categoryIds && {
          categories: { set: categoryIds.map((id) => ({ id })) },
        }),
      },
      include: { categories: true },
    });
  }

  async delete(id) {
    return prisma.post.delete({ where: { id } });
  }
}

module.exports = PrismaPostRepository;
