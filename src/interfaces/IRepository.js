/**
 * Base repository interface — every repository must implement these 5 methods.
 * This enforces the Dependency Inversion Principle (D) and Interface Segregation (I).
 */
class IRepository {
  async findById(id)        { throw new Error('findById() not implemented'); }
  async findAll(filters)    { throw new Error('findAll() not implemented'); }
  async create(data)        { throw new Error('create() not implemented'); }
  async update(id, data)    { throw new Error('update() not implemented'); }
  async delete(id)          { throw new Error('delete() not implemented'); }
}

module.exports = IRepository;
