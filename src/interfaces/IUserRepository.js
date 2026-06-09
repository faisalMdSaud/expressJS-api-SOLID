const IRepository = require('./IRepository');

/**
 * User-specific repository interface.
 * Extends IRepository with user-domain methods.
 */
class IUserRepository extends IRepository {
  async findByEmail(email)  { throw new Error('findByEmail() not implemented'); }
  async findActive()        { throw new Error('findActive() not implemented'); }
}

module.exports = IUserRepository;
