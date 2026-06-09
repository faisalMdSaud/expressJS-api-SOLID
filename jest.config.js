module.exports = {
  testEnvironment: 'node',
  testPathPattern: 'tests/',
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['src/**/*.js', '!src/config/prisma.client.js'],
};
