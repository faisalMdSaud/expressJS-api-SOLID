class PostController {
  constructor(postService) {
    this.postService = postService;
    this.create  = this.create.bind(this);
    this.getAll  = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.update  = this.update.bind(this);
    this.remove  = this.remove.bind(this);
  }

  async create(req, res, next) {
    try {
      const post = await this.postService.create(req.body, req.user.id);
      res.status(201).json({ success: true, data: post });
    } catch (err) { next(err); }
  }

  async getAll(req, res, next) {
    try {
      const { page, limit, published } = req.query;
      const result = await this.postService.getAll({
        page: +page || 1, limit: +limit || 20,
        published: published !== undefined ? published === 'true' : undefined,
      });
      res.json({ success: true, ...result });
    } catch (err) { next(err); }
  }

  async getById(req, res, next) {
    try {
      const post = await this.postService.getById(req.params.id);
      res.json({ success: true, data: post });
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const post = await this.postService.update(req.params.id, req.body, req.user.id);
      res.json({ success: true, data: post });
    } catch (err) { next(err); }
  }

  async remove(req, res, next) {
    try {
      await this.postService.remove(req.params.id, req.user.id);
      res.json({ success: true, message: 'Post deleted' });
    } catch (err) { next(err); }
  }
}

module.exports = PostController;
