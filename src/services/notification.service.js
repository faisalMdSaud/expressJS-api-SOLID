class NotificationService {
  constructor(notificationRepository) {
    this.notifRepo = notificationRepository;
  }

  async send({ userId, type, title, message, data = {} }) {
    return this.notifRepo.create({ userId, type, title, message, data });
  }

  async getForUser(userId, { page, limit, isRead } = {}) {
    return this.notifRepo.findAll({ userId, isRead, page, limit });
  }

  async markRead(id) { return this.notifRepo.update(id, { isRead: true }); }
  async markAllRead(userId) { return this.notifRepo.markAllRead(userId); }
  async countUnread(userId) { return this.notifRepo.countUnread(userId); }
}

module.exports = NotificationService;
