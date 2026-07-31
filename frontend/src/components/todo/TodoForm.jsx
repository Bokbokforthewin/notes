import { useState, useEffect } from "react";

function TodoForm({ onSubmit, editing }) {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("medium");

    useEffect(() => {
        if (editing) {
            setTitle(editing.title);
            setPriority(editing.priority || "medium");
        } else {
            setTitle("");
            setPriority("medium");
        }
    }, [editing]);

    const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
        await onSubmit({
            title,
            priority,
        });
    } catch (err) {
        console.error(err);
    }

};

    return (
        <form onSubmit={handleSubmit} className="form">
            <label htmlFor="title">Task Title: 
            <input
                type="text"
                value={title}
                className="input"
                placeholder="Enter task..."
                onChange={(e) => setTitle(e.target.value)}
            />
            </label>

            <label htmlFor="priority">Priority: 
            <select
                value={priority}
                className="dropdown"
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
            </label>
            
            <button type="submit" className="submit-button">
                {editing ? "Update" : "Add"}
            </button>
        </form>
    );
}

export default TodoForm;