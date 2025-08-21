import axios from '../../utils/axios';

// Register User
const register = async (userData) => {
  const response = await axios.post('/auth/register', userData);
  return response.data;
};

// Login User
const login = async (userData) => {
  const response = await axios.post('/auth/login', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

export default { register, login };
