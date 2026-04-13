import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/tasks';

const api = axios.create();

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (!config.headers) {
    config.headers = {};
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export const getTasks = async (filter = 'all', search = '') => {
  const response = await api.get(API_BASE_URL, {
    params: { filter, search: search || undefined }
  });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post(API_BASE_URL, taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await api.put(`${API_BASE_URL}/${id}`, taskData);
  return response.data;
};

export const updateTaskCompletion = async (id, completed) => {
  const response = await api.patch(`${API_BASE_URL}/${id}/complete`, null, {
    params: { completed }
  });
  return response.data;
};

export const deleteTask = async (id) => {
  await api.delete(`${API_BASE_URL}/${id}`);
};
