import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/tasks';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Fetch all tasks (optionally filtered by status)
export const fetchTasks = async (status) => {
  const params = status ? { status } : {};
  const response = await api.get('/', { params });
  return response.data.data;
};

// Create a new task
export const createTask = async (taskData) => {
  const response = await api.post('/', taskData);
  return response.data.data;
};

// Update an existing task by ID
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/${id}`, taskData);
  return response.data.data;
};

// Delete a task by ID
export const deleteTask = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export default api;