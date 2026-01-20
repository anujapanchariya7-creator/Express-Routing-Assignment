import express from "express";
import fs from "fs";

const router = express.Router();
const DB_PATH = "./src/db.json";

// Helper functions
const readDB = () => JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

/**
 * Create Todo
 * POST /todos/add
 */
router.post("/add", (req, res) => {
  const { title, completed = false, userId } = req.body;

  if (!title || !userId) {
    return res.status(400).json({ message: "Title and userId are required" });
  }

  const db = readDB();
  const newTodo = {
    id: Date.now(),
    title,
    completed,
    userId
  };

  db.todos.push(newTodo);
  writeDB(db);

  res.status(201).json(newTodo);
});

/**
 * Get All Todos
 * GET /todos
 */
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.todos);
});

/**
 * Get Single Todo
 * GET /todos/:todoId
 */
router.get("/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const todo = db.todos.find((t) => t.id === todoId);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(200).json(todo);
});

/**
 * Update Todo
 * PUT /todos/update/:todoId
 */
router.put("/update/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const todoIndex = db.todos.findIndex((t) => t.id === todoId);

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.todos[todoIndex] = {
    ...db.todos[todoIndex],
    ...req.body
  };

  writeDB(db);
  res.status(200).json(db.todos[todoIndex]);
});

/**
 * Delete Todo
 * DELETE /todos/delete/:todoId
 */
router.delete("/delete/:todoId", (req, res) => {
  const todoId = Number(req.params.todoId);
  const db = readDB();

  const todoIndex = db.todos.findIndex((t) => t.id === todoId);

  if (todoIndex === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const deletedTodo = db.todos.splice(todoIndex, 1);
  writeDB(db);

  res.status(200).json(deletedTodo[0]);
});

export default router;
