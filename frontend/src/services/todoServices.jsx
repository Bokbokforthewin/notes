import api from "../api/api";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/todos";

export const getTodos = () => api.get("/todos");

export const createTodo = (data) =>
    api.post("/todos", data);

export const updateTodo = (id, data) =>
    api.put(`/todos/${id}`, data);

export const deleteTodo = (id) =>
    api.delete(`/todos/${id}`);