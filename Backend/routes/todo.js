const router = require("express").Router();
const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  userId: String,
  task: String,
  completed: { type: Boolean, default: false }
});

const Todo = mongoose.model("Todo", TodoSchema);

router.post("/add", async (req, res) => {
  try {
    const newTodo = new Todo(req.body);
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.params.userId });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;