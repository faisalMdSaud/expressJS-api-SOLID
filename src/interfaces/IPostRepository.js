const IRepository = require('./IRepository');

class IPostRepository extends IRepository {
  async findByAuthor(authorId) { throw new Error('findByAuthor() not implemented'); }
  async findPublished()        { throw new Error('findPublished() not implemented'); }
}

module.exports = IPostRepository;
