const UserService = require('../../src/services/user.service');

const mockUserRepo = {
  findByEmail: jest.fn(),
  findById:    jest.fn(),
  create:      jest.fn(),
  update:      jest.fn(),
  delete:      jest.fn(),
  findAll:     jest.fn(),
};

const mockActivityRepo = { create: jest.fn() };

describe('UserService', () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UserService(mockUserRepo, mockActivityRepo);
  });

  describe('register', () => {
    it('throws 409 if email already exists', async () => {
      mockUserRepo.findByEmail.mockResolvedValue({ id: '1', email: 'test@test.com' });
      await expect(service.register({ name: 'A', email: 'test@test.com', password: 'P@ss1234' }))
        .rejects.toMatchObject({ statusCode: 409 });
    });

    it('creates user and logs activity', async () => {
      mockUserRepo.findByEmail.mockResolvedValue(null);
      mockUserRepo.create.mockResolvedValue({ id: '1', name: 'A', email: 'a@b.com', password: 'hashed' });
      mockActivityRepo.create.mockResolvedValue({});

      const user = await service.register({ name: 'A', email: 'a@b.com', password: 'P@ss1234' });

      expect(user.password).toBeUndefined();
      expect(mockActivityRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'REGISTER' })
      );
    });
  });

  describe('login', () => {
    it('throws 401 for unknown email', async () => {
      mockUserRepo.findByEmail.mockResolvedValue(null);
      await expect(service.login({ email: 'no@no.com', password: 'x' }))
        .rejects.toMatchObject({ statusCode: 401 });
    });
  });
});
