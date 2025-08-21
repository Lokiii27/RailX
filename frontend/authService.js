import axios from '../frontend/src/utils/axios';

const login = async (userData) => {
  const response = await axios.post('/auth/login', userData);
  return response.data;
};

const register = async (userData) => {
  const response = await axios.post('/auth/register', userData);
  return response.data;
};

export default { login, register };
