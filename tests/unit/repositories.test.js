const IRepository = require('../../src/interfaces/IRepository');
const IUserRepository = require('../../src/interfaces/IUserRepository');

describe('IRepository interface enforcement', () => {
  it('throws if findById is not implemented', async () => {
    const repo = new IRepository();
    await expect(repo.findById('1')).rejects.toThrow('findById() not implemented');
  });

  it('throws if findByEmail is not implemented on IUserRepository', async () => {
    const repo = new IUserRepository();
    await expect(repo.findByEmail('test@test.com')).rejects.toThrow('findByEmail() not implemented');
  });
});
