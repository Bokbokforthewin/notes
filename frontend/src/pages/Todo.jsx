import { useEffect, useState } from "react";

import TodoForm from "../components/todo/TodoForm";
import TodoList from "../components/todo/TodoList";

import {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
} from "../services/todoServices";

function Todo() {

    const [todos, setTodos] = useState([]);
    const [editing, setEditing] = useState(null);

    useEffect(() => {
        loadTodos();
    }, []);

    const loadTodos = async () => {
        const res = await getTodos();
        setTodos(res.data);
    };

    const handleSubmit = async ({ title, priority }) => {

    if (editing) {

        await updateTodo(editing.id, {
            title,
            priority,
            completed: editing.completed,
        });

        setEditing(null);

    } try {
    await createTodo({
        title,
        priority,
    });
} catch (error) {
    console.log(error.response.data);
}

    loadTodos();
};

    const handleDelete = async (id) => {
        await deleteTodo(id);
        loadTodos();
    };

    const handleToggle = async (todo) => {

        await updateTodo(todo.id, {
    title: todo.title,
    priority: todo.priority,
    completed: !todo.completed,
});

        loadTodos();
    };

    return (
        <div>

            <h1>Todo List</h1>

            <TodoForm
                editing={editing}
                onSubmit={handleSubmit}
            />

            <TodoList
                todos={todos}
                onEdit={setEditing}
                onDelete={handleDelete}
                onToggle={handleToggle}
            />

        </div>
    );
}

export default Todo;