import { Schema, model, Document } from "mongoose";

// 1. Create TypeScript interface for type safety
export interface ITodo extends Document {
  title: string;
  userId: Schema.Types.ObjectId;
}

// 2. Create Schema
const todoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true, // optional: adds createdAt and updatedAt
  }
);

// 3. Create and export model
const Todo = model<ITodo>("Todo", todoSchema);
export default Todo;
