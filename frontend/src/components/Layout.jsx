import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function Layout() {
    return (
        <div style={{ display: "flex" }}>

            <Sidebar />

            <div
                style={{
                    marginLeft: "250px",
                    width: "100%",
                    padding: "30px",
                }}
            >
                <Outlet />
            </div>

        </div>
    );
}

export default Layout;