import { useState, useEffect, type FormEvent } from "react";
import { type TodoType } from "../types/TodoType";
import { fetchTodos, createTodo, deleteTodo, updateTodo } from "../services/todoService";
import { useAppSelector } from "../store/hooks";

const Notelist = () => {
    const [todos, setTodos] = useState<TodoType[]>([]);
    const [newTitle, setNewTitle] = useState("");
    const [editId, setEditId] = useState<string | null>(null);

    const { userInfo } = useAppSelector((state) => state.auth);

    // Fetch todos on mount
    useEffect(() => {
        const loadTodos = async () => {
            const data = await fetchTodos();
            setTodos(data);
        };
        loadTodos();
    }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!newTitle.trim()) return;

        if (editId) {
            // Update todo
            const updated = await updateTodo(editId, newTitle.trim());
            if (updated) {
                setTodos((prev) =>
                    prev.map((todo) => (todo._id === editId ? updated : todo))
                );
                setEditId(null); // exit edit mode
            }
        } else {
            // Create mode
            const createdTodo = await createTodo(newTitle.trim());
            if (createdTodo) {
                setTodos((prev) => [...prev, createdTodo]);
            }
        }

        setNewTitle(""); // clear input
    };

    // Handle delete
    const handleDelete = async (id: string) => {
        const confirmed = window.confirm("Are you sure you want to delete this todo?");
        if (!confirmed) return;

        const success = await deleteTodo(id);
        if (success) {
            setTodos((prev) => prev.filter((todo) => todo._id !== id));
        }
    };

    const handleEdit = (todo: TodoType) => {
        setEditId(todo._id);
        setNewTitle(todo.title); // bind title to input
    };

    const handleCancel = () => {
        setEditId(null);
        setNewTitle(""); // clear input
    };

    const checkAuthAndAuthorize = (userId: string) => {
        return userInfo && (userInfo._id === userId);
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
            <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>

            {/* Form for input + button */}
            {userInfo && <form className="flex mb-4" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter a todo..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    className={`px-4 py-2 rounded text-white ${editId ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"
                        }`}
                >
                    {editId ? "Update" : "Add"}
                </button>


                {editId && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="ml-2 px-4 py-2 rounded bg-gray-400 text-white hover:bg-gray-500"
                    >
                        Cancel
                    </button>
                )}
            </form>}


            {/* Todo list */}
            <ul className="space-y-2">
                {todos.map((todo) => (
                    <li
                        key={todo._id}
                        className="flex justify-between items-center p-2 border border-gray-200 rounded"
                    >
                        <span>{todo.title}</span>

                        {/* Edit + Delete buttons */}
                        {checkAuthAndAuthorize(todo.userId) && <div className="space-x-2">
                            <button
                                onClick={() => handleEdit(todo)}
                                className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(todo._id)}
                                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>}

                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Notelist;
