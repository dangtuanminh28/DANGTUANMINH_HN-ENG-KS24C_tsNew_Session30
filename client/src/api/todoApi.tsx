import axios from "axios";
export interface Task {
    id: number;
    name: string;
    completed: boolean;
}

const API_URL = "http://localhost:8080/todoList";

export const todoApi = {
    getAll: () => axios.get<Task[]>(API_URL),
    add: (task: Task) => axios.post(API_URL, task),
    update: (task: Task) => axios.put(`${API_URL}/${task.id}`, task),
    delete: (id: number) => axios.delete(`${API_URL}/${id}`),
};
