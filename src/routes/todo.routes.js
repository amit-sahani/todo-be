import express from "express";
import { body, query } from "express-validator";
import {
  createTodo,
  listTodos,
  getTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// Validation middleware
const createTodoValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("priority")
    .isInt({ min: 1, max: 5 })
    .withMessage("Priority must be between 1 and 5"),
  validate,
];

const updateTodoValidation = [
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  body("status")
    .optional()
    .isIn(["todo", "progress", "completed"])
    .withMessage("Invalid status"),
  body("priority")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Priority must be between 1 and 5"),
  validate,
];

const listTodosValidation = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 50 }).toInt(),
  query("status").optional().isIn(["todo", "progress", "completed"]),
  query("hideCompleted").optional().isBoolean(),
  query("sort")
    .optional()
    .isIn(["date_asc", "date_desc", "priority_asc", "priority_desc"]),
  validate,
];

// Routes
router.use(authMiddleware); // Protect all todo routes

router.post("/", createTodoValidation, createTodo);
router.get("/", listTodosValidation, listTodos);
router.get("/:id", getTodo);
router.patch("/:id", updateTodoValidation, updateTodo);
router.delete("/:id", deleteTodo);

export default router;
