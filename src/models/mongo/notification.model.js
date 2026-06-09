const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId:   { type: String, required: true, index: true },
    type:     { type: String, required: true, enum: ['info', 'warning', 'success', 'error'] },
    title:    { type: String, required: true },
    message:  { type: String, required: true },
    isRead:   { type: Boolean, default: false, index: true },
    data:     { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
