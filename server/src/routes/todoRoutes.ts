import { Router } from "express";
import {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
} from "../controllers/todoControllers";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// CRUD routes
router.post("/todos", protect, createTodo);
router.get("/todos", getTodos);
router.get("/todos/:id", getTodoById);
router.put("/todos/:id", updateTodo);
router.delete("/todos/:id", deleteTodo);

export default router;
