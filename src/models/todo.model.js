import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["todo", "progress", "completed"],
      default: "todo",
    },
    priority: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient querying of user's todos
todoSchema.index({ userId: 1, createdAt: -1 });
// Index for status filtering
todoSchema.index({ userId: 1, status: 1 });
// Index for text search
todoSchema.index({ name: "text" });

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;
