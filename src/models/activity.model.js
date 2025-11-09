import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  todoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Todo",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  type: {
    type: String,
    enum: ["create", "update", "delete"],
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  diff: {
    type: mongoose.Schema.Types.Mixed,
    default: null,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Compound index for querying user's activities
activitySchema.index({ userId: 1, timestamp: -1 });
// Index for todoId lookups
activitySchema.index({ todoId: 1, timestamp: -1 });
// Index for text search in activity names
activitySchema.index({ name: "text" });

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
