const express = require("express");
const Todo = require("../models/ToDo");
const auth = require("../middleware/authmiddleware");

const router = express.Router();

// GET all todos
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ user: req.userId }); // ✅ FIX
  res.json(todos);
});

// CREATE todo
router.post("/", auth, async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    user: req.userId, // ✅ FIX (MOST IMPORTANT)
  });
  res.status(201).json(todo);
});

// UPDATE todo
router.patch("/:id", auth, async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, user: req.userId }, // ✅ FIX
    { completed: req.body.completed },
    { new: true }
  );
  res.json(todo);
});

// DELETE todo
router.delete("/:id", auth, async (req, res) => {
  await Todo.findOneAndDelete({
    _id: req.params.id,
    user: req.userId, // ✅ FIX
  });
  res.json({ message: "Todo deleted" });
});

module.exports = router;







