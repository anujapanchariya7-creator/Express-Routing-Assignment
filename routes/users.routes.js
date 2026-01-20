import express from "express";
import fs from "fs";

const router = express.Router();
const DB_PATH = "./src/db.json";

// Helper function
const readDB = () => JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

/**
 * Create User
 * POST /users/add
 */
router.post("/add", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const db = readDB();
  const newUser = {
    id: Date.now(),
    name,
    email
  };

  db.users.push(newUser);
  writeDB(db);

  res.status(201).json(newUser);
});

/**
 * Get All Users
 * GET /users
 */
router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json(db.users);
});

/**
 * Get Single User
 * GET /users/:userId
 */
router.get("/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  const db = readDB();

  const user = db.users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});


router.put("/update/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  const db = readDB();

  const userIndex = db.users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users[userIndex] = {
    ...db.users[userIndex],
    ...req.body
  };

  writeDB(db);
  res.status(200).json(db.users[userIndex]);
});


router.delete("/delete/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  const db = readDB();

  const userIndex = db.users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = db.users.splice(userIndex, 1);
  writeDB(db);

  res.status(200).json(deletedUser[0]);
});

export default router;
