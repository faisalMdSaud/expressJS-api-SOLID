/**
 * Dependency Injection Container
 * ─────────────────────────────
 * This is the ONLY file that knows which concrete implementations to use.
 * All services receive their dependencies here — never inside service files.
 *
 * To swap PostgreSQL for MySQL: change PrismaUserRepository to a new class.
 * Services, controllers, and routes remain completely untouched.
 */

const PrismaUserRepository         = require('./repositories/sql/PrismaUserRepository');
const PrismaPostRepository         = require('./repositories/sql/PrismaPostRepository');
const MongoActivityRepository      = require('./repositories/mongo/MongoActivityRepository');
const MongoNotificationRepository  = require('./repositories/mongo/MongoNotificationRepository');

const UserService          = require('./services/user.service');
const PostService          = require('./services/post.service');
const NotificationService  = require('./services/notification.service');

const UserController          = require('./controllers/user.controller');
const PostController          = require('./controllers/post.controller');
const NotificationController  = require('./controllers/notification.controller');

// ── Repositories ──────────────────────────────
const userRepository         = new PrismaUserRepository();
const postRepository         = new PrismaPostRepository();
const activityRepository     = new MongoActivityRepository();
const notificationRepository = new MongoNotificationRepository();

// ── Services (inject repositories) ───────────
const userService         = new UserService(userRepository, activityRepository);
const postService         = new PostService(postRepository, activityRepository);
const notificationService = new NotificationService(notificationRepository);

// ── Controllers (inject services) ────────────
const userController         = new UserController(userService);
const postController         = new PostController(postService);
const notificationController = new NotificationController(notificationService);

module.exports = {
  userController,
  postController,
  notificationController,
  userService,
  postService,
  notificationService,
};
