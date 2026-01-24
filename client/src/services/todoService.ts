import { type TodoType } from "../types/TodoType";

// Helper to get correct API URL based on mode
const getApiUrl = (): string => {
  return import.meta.env.VITE_MODE === "development"
    ? import.meta.env.VITE_LOCAL_API_URL
    : import.meta.env.VITE_API_URL;
};

// Fetch todos
export const fetchTodos = async (): Promise<TodoType[]> => {
  const apiUrl = getApiUrl();
  try {
    const response = await fetch(`${apiUrl}/todos`);
    if (!response.ok) throw new Error("Failed to fetch todos");
    const data: TodoType[] = await response.json();
    return data;
  } catch (err) {
    console.error("Error fetching todos:", err);
    return [];
  }
};

// Create a new todo
export const createTodo = async (title: string): Promise<TodoType | null> => {
  const apiUrl = getApiUrl();
  try {
    const response = await fetch(`${apiUrl}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
      credentials: 'include'
    });
    if (!response.ok) throw new Error("Failed to create todo");
    const data: TodoType = await response.json();
    return data;
  } catch (err) {
    console.error("Error creating todo:", err);
    return null;
  }
};

// Delete a todo
export const deleteTodo = async (id: string): Promise<boolean> => {
  const apiUrl = getApiUrl();
  try {
    const response = await fetch(`${apiUrl}/todos/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete todo");
    return true;
  } catch (err) {
    console.error("Error deleting todo:", err);
    return false;
  }
};

// ✅ Update a todo
export const updateTodo = async (id: string, title: string): Promise<TodoType | null> => {
  const apiUrl = getApiUrl();
  try {
    const response = await fetch(`${apiUrl}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error("Failed to update todo");
    const data: TodoType = await response.json();
    return data;
  } catch (err) {
    console.error("Error updating todo:", err);
    return null;
  }
};
