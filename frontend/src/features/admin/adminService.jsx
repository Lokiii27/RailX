// import axios from 'axios';

// const API_URL = '/api/admin';

// // Fetch dashboard statistics
// const fetchDashboardStats = async (token) => {
//   const response = await axios.get(`${API_URL}/dashboard-stats`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return response.data;
// };

// // Fetch all students
// const fetchAllStudents = async (token) => {
//   const response = await axios.get(`${API_URL}/students`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return response.data;
// };

// // Fetch all concession requests
// const fetchAllRequests = async (status, token) => {
//   const response = await axios.get(`${API_URL}/requests`, {
//     params: { status },
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return response.data;
// };

// // Handle a concession request (approve/reject)
// const handleRequest = async ({ id, status, adminComment }, token) => {
//   const response = await axios.put(
//     `${API_URL}/requests/${id}`,
//     { status, adminComment },
//     {
//       headers: { Authorization: `Bearer ${token}` },
//     }
//   );
//   return response.data;
// };

// const adminService = {
//   fetchDashboardStats,
//   fetchAllStudents,
//   fetchAllRequests,
//   handleRequest,
// };

// export default adminService;


import axios from '../../utils/axios';

// Fetch all students
const fetchAllStudents = async () => {
  const response = await axios.get('/admin/students');
  return response.data;
};

// Fetch a specific student by ID
const fetchStudentById = async (id) => {
  const response = await axios.get(`/admin/students/${id}`);
  return response.data;
};

// Fetch all concession requests
const fetchAllRequests = async (status) => {
  const response = await axios.get('/admin/requests', { params: { status } });
  return response.data;
};

// Handle a concession request (approve/reject)
const handleRequest = async ({ id, status, adminComment, pdfFile }) => {
  const formData = new FormData();
  formData.append('status', status);
  formData.append('adminComment', adminComment);

  if (pdfFile) {
    formData.append('pdf', pdfFile);
  }

  try {
    const response = await axios.put(`/admin/requests/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    console.error('Error in handleRequest:', error);
    throw error; // Let the calling function handle this
  }
};


// Fetch dashboard statistics
const fetchDashboardStats = async () => {
  const response = await axios.get('admin/dashboard');
  console.log(response.data); 
  return response.data;
};


const adminService = {
  fetchAllStudents,
  fetchStudentById,
  fetchAllRequests,
  handleRequest,
  fetchDashboardStats,
};

export default adminService;
