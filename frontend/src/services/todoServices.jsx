import api from "../api/api";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/todos";

export const getTodos = () => api.get("/todos");

export const createTodo = async (data) => {
    try {
        return await api.post("/todos", data);
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const updateTodo = async (id, data) => {
    try {
        return await api.put(`/todos/${id}`, data);
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const deleteTodo = async (id) => {
    try {
        return await api.delete(`/todos/${id}`);
    } catch (error) {
        throw error.response?.data || error;
    }
};
    api.delete('/todos/${id}');