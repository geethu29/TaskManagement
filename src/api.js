import axios from "axios";

// Backend URL (MAKE SURE THIS MATCHES YOUR DJANGO URL)
const API_URL = "http://127.0.0.1:8000/api/tasks/";

// GET ALL TASKS
export const getTasks = () => axios.get(API_URL);

// CREATE NEW TASK
export const createTask = (task) => axios.post(API_URL, task);

// UPDATE TASK
export const updateTask = (id, task) => axios.put(`${API_URL}${id}/`, task);

// DELETE TASK
export const deleteTask = (id) => axios.delete(`${API_URL}${id}/`);
