const IRepository = require('../../interfaces/IRepository');
const Notification = require('../../models/mongo/notification.model');

class MongoNotificationRepository extends IRepository {
  async findById(id)  { return Notification.findById(id); }

  async findAll({ userId, isRead, page = 1, limit = 20 } = {}) {
    const filter = {};
    if (userId) filter.userId = userId;
    if (isRead !== undefined) filter.isRead = isRead;

    const [data, total] = await Promise.all([
      Notification.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Notification.countDocuments(filter),
    ]);

    return { data, total, page, limit };
  }

  async create(data)      { return Notification.create(data); }
  async update(id, data)  { return Notification.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id)        { return Notification.findByIdAndDelete(id); }

  async markAllRead(userId) {
    return Notification.updateMany({ userId, isRead: false }, { isRead: true });
  }

  async countUnread(userId) {
    return Notification.countDocuments({ userId, isRead: false });
  }
}

module.exports = MongoNotificationRepository;
