import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2>SCRT</h2>

            <nav>
                <Link to="/">Dashboard</Link>
                <Link to="/todo">Todo</Link>
                <Link to="/notes">Notes</Link>
                <Link to="/calendar">Calendar</Link>
                <Link to="/passwords">Passwords</Link>
            </nav>
        </div>
    );
}

export default Sidebar;