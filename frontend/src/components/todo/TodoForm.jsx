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

    const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    console.log("Submitting:", {
        title,
        priority,
    });

    onSubmit({
        title,
        priority,
    });
};

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                className="input"
                placeholder="Enter task..."
                onChange={(e) => setTitle(e.target.value)}
            />
            <br></br>

            <select
                value={priority}
                className="dropdown"
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
            <br></br>
            <button type="submit" className="submit-button">
                {editing ? "Update" : "Add"}
            </button>
        </form>
    );
}

export default TodoForm;