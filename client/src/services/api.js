import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 45000,
});

export const fetchUserData = async (username) => {
  const { data } = await api.get(`/user/${username}`);
  return data;
};
