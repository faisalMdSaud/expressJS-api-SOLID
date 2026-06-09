class NotificationController {
  constructor(notificationService) {
    this.notifService = notificationService;
    this.getAll      = this.getAll.bind(this);
    this.markRead    = this.markRead.bind(this);
    this.markAllRead = this.markAllRead.bind(this);
    this.countUnread = this.countUnread.bind(this);
  }

  async getAll(req, res, next) {
    try {
      const { page, limit, isRead } = req.query;
      const result = await this.notifService.getForUser(req.user.id, {
        page: +page || 1, limit: +limit || 20,
        isRead: isRead !== undefined ? isRead === 'true' : undefined,
      });
      res.json({ success: true, ...result });
    } catch (err) { next(err); }
  }

  async markRead(req, res, next) {
    try {
      await this.notifService.markRead(req.params.id);
      res.json({ success: true });
    } catch (err) { next(err); }
  }

  async markAllRead(req, res, next) {
    try {
      await this.notifService.markAllRead(req.user.id);
      res.json({ success: true });
    } catch (err) { next(err); }
  }

  async countUnread(req, res, next) {
    try {
      const count = await this.notifService.countUnread(req.user.id);
      res.json({ success: true, data: { count } });
    } catch (err) { next(err); }
  }
}

module.exports = NotificationController;
