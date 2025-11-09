import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { config } from "./config.js";
import User from "../models/user.model.js";
import Todo from "../models/todo.model.js";
import Activity from "../models/activity.model.js";

const seedData = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Todo.deleteMany({}),
      Activity.deleteMany({}),
    ]);

    // Create demo user
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash("demo123", salt);

    const user = await User.create({
      name: "Demo User",
      email: "demo@example.com",
      passwordHash,
    });

    // Create sample todos
    const todos = await Todo.insertMany([
      {
        userId: user._id,
        name: "Complete project setup",
        status: "completed",
        priority: 1,
      },
      {
        userId: user._id,
        name: "Write documentation",
        status: "progress",
        priority: 2,
      },
      {
        userId: user._id,
        name: "Add unit tests",
        status: "todo",
        priority: 3,
      },
    ]);

    // Create activities for todos
    await Activity.insertMany(
      todos.map((todo) => ({
        todoId: todo._id,
        userId: user._id,
        type: "create",
        name: `Created todo: ${todo.name}`,
      }))
    );

    console.log("Demo data seeded successfully");
    console.log("Demo user credentials:");
    console.log("Email: demo@example.com");
    console.log("Password: demo123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
