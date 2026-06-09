const IUserRepository = require('../../interfaces/IUserRepository');
const prisma = require('../../config/prisma.client');

/**
 * Concrete SQL implementation of IUserRepository.
 * Only this file knows about Prisma — services are completely DB-agnostic.
 * Open/Closed: adding a new DB means a new file, not changing this one.
 */
class PrismaUserRepository extends IUserRepository {
  async findById(id) {
    return prisma.user.findUnique({
      where: { id },
      include: { profile: true },
    });
  }

  async findAll({ page = 1, limit = 20, role, isActive } = {}) {
    const where = {};
    if (role)     where.role = role;
    if (isActive !== undefined) where.isActive = isActive;

    const [data, total] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { profile: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findByEmail(email) {
    return prisma.user.findUnique({ where: { email }, include: { profile: true } });
  }

  async findActive() {
    return prisma.user.findMany({ where: { isActive: true }, include: { profile: true } });
  }

  async create(data) {
    const { profile, ...userData } = data;
    return prisma.user.create({
      data: {
        ...userData,
        ...(profile && { profile: { create: profile } }),
      },
      include: { profile: true },
    });
  }

  async update(id, data) {
    const { profile, ...userData } = data;
    return prisma.user.update({
      where: { id },
      data: {
        ...userData,
        ...(profile && {
          profile: { upsert: { create: profile, update: profile } },
        }),
      },
      include: { profile: true },
    });
  }

  async delete(id) {
    return prisma.user.delete({ where: { id } });
  }
}

module.exports = PrismaUserRepository;
