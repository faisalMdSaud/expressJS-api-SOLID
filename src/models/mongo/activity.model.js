const mongoose = require('mongoose');

/**
 * Activity log — stored in MongoDB (unstructured, high-volume, append-only).
 * Perfect NoSQL use-case: flexible schema, no relations needed.
 */
const activitySchema = new mongoose.Schema(
  {
    userId:     { type: String, required: true, index: true },
    action:     { type: String, required: true },
    resource:   { type: String, required: true },
    resourceId: { type: String },
    metadata:   { type: mongoose.Schema.Types.Mixed, default: {} },
    ip:         { type: String },
    userAgent:  { type: String },
  },
  { timestamps: true }
);

activitySchema.index({ userId: 1, createdAt: -1 });
activitySchema.index({ action: 1 });

module.exports = mongoose.model('Activity', activitySchema);
