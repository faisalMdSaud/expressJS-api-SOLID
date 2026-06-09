const IRepository = require('../../interfaces/IRepository');
const Activity = require('../../models/mongo/activity.model');

class MongoActivityRepository extends IRepository {
  async findById(id) {
    return Activity.findById(id);
  }

  async findAll({ userId, action, page = 1, limit = 50 } = {}) {
    const filter = {};
    if (userId) filter.userId = userId;
    if (action) filter.action = action;

    const [data, total] = await Promise.all([
      Activity.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Activity.countDocuments(filter),
    ]);

    return { data, total, page, limit };
  }

  async create(data) {
    return Activity.create(data);
  }

  async update(id, data) {
    return Activity.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Activity.findByIdAndDelete(id);
  }

  async findByUser(userId, limit = 50) {
    return Activity.find({ userId }).sort({ createdAt: -1 }).limit(limit).lean();
  }
}

module.exports = MongoActivityRepository;
