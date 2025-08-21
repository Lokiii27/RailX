import axios from '../../utils/axios';

// Fetch student profile
const getProfile = async () => {
  const response = await axios.get('/student/profile');
  return response.data;
};

// Update student profile
const updateProfile = async (profileData) => {
  const response = await axios.put('/student/profile', profileData);
  return response.data;
};

// Create a concession request
const createRequest = async (requestData) => {
  const response = await axios.post('/student/requests', requestData);
  return response.data;
};

// Fetch all concession requests for the student
const getRequests = async () => {
  const response = await axios.get('/student/requests');
  return response.data;
};

// Fetch details of a single concession request
const getRequestDetails = async (id) => {
  const response = await axios.get(`/student/request/${id}`);
  return response.data;
};

const studentService = {
  getProfile,
  updateProfile,
  createRequest,
  getRequests,
  getRequestDetails,
};

export default studentService;
