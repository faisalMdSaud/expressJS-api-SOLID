class PostService {
  constructor(postRepository, activityRepository) {
    this.postRepo     = postRepository;
    this.activityRepo = activityRepository;
  }

  async create(data, authorId) {
    const post = await this.postRepo.create({ ...data, authorId });
    await this.activityRepo.create({
      userId: authorId, action: 'CREATE_POST', resource: 'post', resourceId: post.id,
    });
    return post;
  }

  async getAll(filters) { return this.postRepo.findAll(filters); }
  async getById(id) {
    const post = await this.postRepo.findById(id);
    if (!post) { const e = new Error('Post not found'); e.statusCode = 404; throw e; }
    return post;
  }

  async update(id, data, userId) {
    const post = await this.postRepo.findById(id);
    if (!post) { const e = new Error('Post not found'); e.statusCode = 404; throw e; }
    if (post.authorId !== userId) { const e = new Error('Forbidden'); e.statusCode = 403; throw e; }
    return this.postRepo.update(id, data);
  }

  async remove(id, userId) {
    const post = await this.postRepo.findById(id);
    if (!post) { const e = new Error('Post not found'); e.statusCode = 404; throw e; }
    if (post.authorId !== userId) { const e = new Error('Forbidden'); e.statusCode = 403; throw e; }
    await this.postRepo.delete(id);
  }
}

module.exports = PostService;
