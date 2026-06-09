const { PrismaClient } = require('@prisma/client');
const { nodeEnv } = require('./index');

const prisma = global.prisma ||  new PrismaClient({
  log: nodeEnv === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

if (nodeEnv !== 'production') {
  global.prisma = prisma;
}

process.on('beforeExit', async () => { await prisma.$disconnect(); });

module.exports = prisma;
