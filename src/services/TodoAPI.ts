import { api } from "@/lib/api";

interface updatedObject {
    title?: string,
    status?: "new" | "doing" | "completed"
}

export const createTodo = (title: string) => api.post('/api/v1/todos', { title });
export const fetchTodos = () => api.get('/api/v1/todos');
export const updateTodo = (id: number, data: updatedObject) =>
    api.put(`/api/v1/todos/${id}`, data);
export const getOneTodo = (id: number) => api.get(`/api/v1/todos/${id}`);
export const toggleTodo = (id: number) => api.post(`/api/v1/todos/${id}`);
export const deleteOneTodo = (id: number) => api.delete(`/api/v1/todos/${id}`);
