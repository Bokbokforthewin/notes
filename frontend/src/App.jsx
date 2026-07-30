import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import "./components/todo/todo.css";

import Dashboard from "./pages/Dashboard";
import Todo from "./pages/Todo";
import Notes from "./pages/Notes";
import Calendar from "./pages/Calendar";
import Passwords from "./pages/Passwords";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route element={<Layout />}>

                    <Route path="/" element={<Dashboard />} />
                    <Route path="/todo" element={<Todo />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/calendar" element={<Calendar />}
                     />
                    <Route path="/passwords" element={<Passwords />}
                     />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;