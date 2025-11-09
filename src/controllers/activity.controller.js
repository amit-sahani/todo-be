import Activity from "../models/activity.model.js";

export const listActivities = async (req, res) => {
  try {
    const { page = 1, limit = 5, q, sort = "date_desc", todoId } = req.query;

    const query = { userId: req.user.id };

    // Filter by todoId if provided
    if (todoId) {
      query.todoId = todoId;
    }

    // Text search
    if (q) {
      query.$text = { $search: q };
    }

    // Sort options
    const sortOptions =
      sort === "date_asc" ? { timestamp: 1 } : { timestamp: -1 };

    const skip = (page - 1) * limit;

    const [activities, total] = await Promise.all([
      Activity.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(Number(limit))
        .populate("todoId", "name"),
      Activity.countDocuments(query),
    ]);

    res.json({
      data: activities,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const createCustomActivity = async (req, res) => {
  try {
    const { todoId, name, type = "create" } = req.body;

    // Verify todo ownership
    const todo = await Todo.findOne({
      _id: todoId,
      userId: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    const activity = new Activity({
      todoId,
      userId: req.user.id,
      type,
      name,
    });

    await activity.save();
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
