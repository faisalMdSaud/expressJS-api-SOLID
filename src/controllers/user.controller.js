/**
 * UserController — only handles HTTP: parse input, call service, format output.
 * Single Responsibility: no business logic here.
 */
class UserController {
  constructor(userService) {
    this.userService = userService;
    this.register    = this.register.bind(this);
    this.login       = this.login.bind(this);
    this.getAll      = this.getAll.bind(this);
    this.getById     = this.getById.bind(this);
    this.update      = this.update.bind(this);
    this.remove      = this.remove.bind(this);
  }

  async register(req, res, next) {
    try {
      const user = await this.userService.register(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (err) { next(err); }
  }

  async login(req, res, next) {
    try {
      const result = await this.userService.login(req.body);
      res.json({ success: true, data: result });
    } catch (err) { next(err); }
  }

  async getAll(req, res, next) {
    try {
      const { page, limit, role, isActive } = req.query;
      const result = await this.userService.getAll({
        page: +page || 1, limit: +limit || 20, role,
        isActive: isActive !== undefined ? isActive === 'true' : undefined,
      });
      res.json({ success: true, ...result });
    } catch (err) { next(err); }
  }

  async getById(req, res, next) {
    try {
      const user = await this.userService.getById(req.params.id);
      res.json({ success: true, data: user });
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const user = await this.userService.update(req.params.id, req.body);
      res.json({ success: true, data: user });
    } catch (err) { next(err); }
  }

  async remove(req, res, next) {
    try {
      await this.userService.remove(req.params.id);
      res.json({ success: true, message: 'User deleted' });
    } catch (err) { next(err); }
  }
}

module.exports = UserController;
