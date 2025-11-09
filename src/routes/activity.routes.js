import express from "express";
import { body, query } from "express-validator";
import {
  listActivities,
  createCustomActivity,
} from "../controllers/activity.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// Validation middleware
const listActivitiesValidation = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 50 }).toInt(),
  query("sort").optional().isIn(["date_asc", "date_desc"]),
  query("todoId").optional().isMongoId(),
  validate,
];

const createActivityValidation = [
  body("todoId").isMongoId().withMessage("Valid todo ID is required"),
  body("name").trim().notEmpty().withMessage("Activity name is required"),
  body("type")
    .optional()
    .isIn(["create", "update", "delete"])
    .withMessage("Invalid activity type"),
  validate,
];

// Routes
router.use(authMiddleware); // Protect all activity routes

router.get("/", listActivitiesValidation, listActivities);
router.post("/", createActivityValidation, createCustomActivity);

export default router;
