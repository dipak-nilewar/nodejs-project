 const express = require("express");
const router = express.Router();

let todos = [
  { id: 1, task: "Learn Node.js" },
  { id: 2, task: "Build API" }
];

// GET todos
router.get("/", (req, res) => {
  res.json(todos);
});

// POST todo
 router.post("/", (req, res) => {
  if (!req.body.task) {
    return res.status(400).json({ message: "Task is required" });
  }

  const newTodo = {
    id: todos.length + 1,
    task: req.body.task
  };

  todos.push(newTodo);
  res.json(newTodo);
});

module.exports = router;