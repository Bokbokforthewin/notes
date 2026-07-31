import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    const navigate = useNavigate();

    return (
        <div className="sidebar">
            <div className="logo-container">
                <img src="/DOH_Logo.png" alt="Logo" className="logo" />
                <h2>DTNCP</h2>
            </div>

            <nav>
                <Link to="/">Dashboard</Link>
                <Link to="/todo">Todo</Link>

                <select
                    className="sidebar-select"
                    defaultValue=""
                    onChange={(e) => navigate(e.target.value)}
                >
                    <option value="" disabled>
                        Notes
                    </option>
                    <option value="/notes">Create</option>
                    <option value="/notes/archive">Archive</option>
                </select>

                <Link to="/calendar">Calendar</Link>
                <Link to="/passwords">Passwords</Link>
            </nav>
        </div>
    );
}

export default Sidebar;