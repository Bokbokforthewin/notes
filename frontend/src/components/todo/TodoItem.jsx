import {
    Trash2,
    Pencil,
    Check
} from "lucide-react";


function TodoItem({
    todo,
    onDelete,
    onEdit,
    onToggle
}) {


return (

<div className={`todo-card ${todo.completed ? "completed" : ""}`}>

    <div className="left-side">

        <label className="checkbox-container">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo)}
            />
            <span className="checkmark"></span>
        </label>

        <div className="todo-info">

            <h3>{todo.title}</h3>

            <div className="meta">

                <span>{todo.category || "General"}</span>

                <span className={`priority ${todo.priority}`}>
                    {todo.priority || "Medium"}
                </span>

            </div>

        </div>

    </div>

    <div className="actions">

        <button onClick={() => onEdit(todo)}>
            <Pencil size={18}/>
        </button>

        <button onClick={() => onDelete(todo.id)}>
            <Trash2 size={18}/>
        </button>

    </div>

</div>

);

}

export default TodoItem;