import Todo from "../models/todo.model.js";
import Activity from "../models/activity.model.js";

export const createTodo = async (req, res) => {
  try {
    const { name, priority } = req.body;
    const todo = new Todo({
      name,
      priority,
      userId: req.user.id,
    });

    await todo.save();

    // Record activity
    const activity = new Activity({
      todoId: todo._id,
      userId: req.user.id,
      type: "create",
      name: `Created todo: ${name}`,
    });
    await activity.save();

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const listTodos = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 5,
      q,
      status,
      hideCompleted = true,
      sort = "date_desc",
    } = req.query;

    const query = { userId: req.user.id };

    // Status filter
    if (status) {
      query.status = status;
    } else if (hideCompleted === "true") {
      query.status = { $ne: "completed" };
    }

    // Text search
    if (q) {
      query.$text = { $search: q };
    }

    // Sort options
    let sortOptions = {};
    switch (sort) {
      case "date_asc":
        sortOptions.createdAt = 1;
        break;
      case "date_desc":
        sortOptions.createdAt = -1;
        break;
      case "priority_asc":
        sortOptions.priority = 1;
        break;
      case "priority_desc":
        sortOptions.priority = -1;
        break;
      default:
        sortOptions.createdAt = -1;
    }

    const skip = (page - 1) * limit;

    const [todos, total] = await Promise.all([
      Todo.find(query).sort(sortOptions).skip(skip).limit(Number(limit)),
      Todo.countDocuments(query),
    ]);

    res.json({
      data: todos,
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

export const getTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { name, status, priority } = req.body;
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    // Track changes
    const changes = {};
    if (name !== undefined && name !== todo.name)
      changes.name = { from: todo.name, to: name };
    if (status !== undefined && status !== todo.status)
      changes.status = { from: todo.status, to: status };
    if (priority !== undefined && priority !== todo.priority)
      changes.priority = { from: todo.priority, to: priority };

    // Update todo
    Object.assign(todo, req.body);
    await todo.save();

    // Record activity if there were changes
    if (Object.keys(changes).length > 0) {
      const activity = new Activity({
        todoId: todo._id,
        userId: req.user.id,
        type: "update",
        name: `Updated todo: ${todo.name}`,
        diff: changes,
      });
      await activity.save();
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    await todo.deleteOne();

    // Record activity
    const activity = new Activity({
      todoId: todo._id,
      userId: req.user.id,
      type: "delete",
      name: `Deleted todo: ${todo.name}`,
    });
    await activity.save();

    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
