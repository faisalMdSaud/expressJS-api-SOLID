const express = require('express');
const container = require('../container');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');

function buildUserRouter() {
  const route = express.Router();
  const ctrl = container.userController;

  route.post('/register', validate('register'), ctrl.register);
  route.post('/login',    validate('login'),    ctrl.login);
  route.get ('/',         authenticate, authorize('ADMIN'), ctrl.getAll);
  route.get ('/:id',      authenticate, ctrl.getById);
  route.put ('/:id',      authenticate, ctrl.update);
  route.delete('/:id',    authenticate, authorize('ADMIN'), ctrl.remove);

  return route;
}

function buildPostRouter() {
  const route = express.Router();
  const ctrl = container.postController;

  route.get ('/',    ctrl.getAll);
  route.get ('/:id', ctrl.getById);
  route.post('/',    authenticate, validate('createPost'), ctrl.create);
  route.put ('/:id', authenticate, ctrl.update);
  route.delete('/:id', authenticate, ctrl.remove);

  return route;
}

function buildNotifRouter() {
  const route = express.Router();
  const ctrl = container.notificationController;

  route.get  ('/',              authenticate, ctrl.getAll);
  route.get  ('/unread/count',  authenticate, ctrl.countUnread);
  route.patch('/read-all',      authenticate, ctrl.markAllRead);
  route.patch('/:id/read',      authenticate, ctrl.markRead);

  return route;
}

module.exports = {
  userRouter:  buildUserRouter(),
  postRouter:  buildPostRouter(),
  notifRouter: buildNotifRouter(),
};
