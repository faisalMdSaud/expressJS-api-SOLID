const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpires } = require('../config');

/**
 * UserService — pure business logic.
 * Receives repositories via constructor injection (Dependency Inversion).
 * Never imports Prisma or Mongoose directly.
 */
class UserService {
  constructor(userRepository, activityRepository) {
    this.userRepo     = userRepository;
    this.activityRepo = activityRepository;
  }

  async register({ name, email, password, profile }) {
    const existing = await this.userRepo.findByEmail(email);
    if (existing) {
      const err = new Error('Email already registered');
      err.statusCode = 409;
      throw err;
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = await this.userRepo.create({ name, email, password: hashed, profile });

    await this.activityRepo.create({
      userId: user.id,
      action: 'REGISTER',
      resource: 'user',
      resourceId: user.id,
    });

    return this._sanitize(user);
  }

  async login({ email, password }) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      const err = new Error('Invalid credentials');
      err.statusCode = 401;
      throw err;
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      const err = new Error('Invalid credentials');
      err.statusCode = 401;
      throw err;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: jwtExpires });

    await this.activityRepo.create({
      userId: user.id, action: 'LOGIN', resource: 'user', resourceId: user.id,
    });

    return { token, user: this._sanitize(user) };
  }

  async getById(id) {
    const user = await this.userRepo.findById(id);
    if (!user) {
      const err = new Error('User not found');
      err.statusCode = 404;
      throw err;
    }
    return this._sanitize(user);
  }

  async getAll(filters) {
    const result = await this.userRepo.findAll(filters);
    return { ...result, data: result.data.map(this._sanitize) };
  }

  async update(id, data) {
    const user = await this.userRepo.update(id, data);
    return this._sanitize(user);
  }

  async remove(id) {
    await this.userRepo.delete(id);
  }

  _sanitize(user) {
    const { password, ...safe } = user;
    return safe;
  }
}

module.exports = UserService;
