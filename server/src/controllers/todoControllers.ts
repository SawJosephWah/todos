import { Request, Response } from "express";
import Todo, { ITodo } from "../models/Todo";

// Create a new todo
export const createTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body;
        const todo: ITodo = await Todo.create({ title });
        res.status(201).json(todo);
    } catch (err) {
        res.status(400).json({ error: "Failed to create todo" });
    }
};

// Get all todos
export const getTodos = async (req: Request, res: Response) => {
    console.log('get todos');

    try {
        const todos: ITodo[] = await Todo.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch todos" });
    }
};

// Get todo by id
export const getTodoById = async (req: Request, res: Response) => {
    try {
        const todo: ITodo | null = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ error: "Todo not found" });
        res.json(todo);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch todo" });
    }
};

// Update todo by id
export const updateTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body;
        const todo: ITodo | null = await Todo.findByIdAndUpdate(
            req.params.id,
            { title },
            { new: true, runValidators: true }
        );
        if (!todo) return res.status(404).json({ error: "Todo not found" });
        res.json(todo);
    } catch (err) {
        res.status(400).json({ error: "Failed to update todo" });
    }
};

// Delete todo by id
export const deleteTodo = async (req: Request, res: Response) => {
    try {
        const todo: ITodo | null = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) return res.status(404).json({ error: "Todo not found" });
        res.json({ message: "Todo deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete todo" });
    }
};
