import axios from 'axios';

const AUTH_BASE_URL = 'http://localhost:8080/api/auth';

export const signup = async (payload) => {
  const response = await axios.post(`${AUTH_BASE_URL}/signup`, payload);
  return response.data;
};

export const login = async (payload) => {
  const response = await axios.post(`${AUTH_BASE_URL}/login`, payload);
  return response.data;
};
