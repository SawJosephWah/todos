import { Schema, model, Document } from "mongoose";

// 1. Create TypeScript interface for type safety
export interface ITodo extends Document {
  title: string;
}

// 2. Create Schema
const todoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true },
  },
  {
    timestamps: true, // optional: adds createdAt and updatedAt
  }
);

// 3. Create and export model
const Todo = model<ITodo>("Todo", todoSchema);
export default Todo;
