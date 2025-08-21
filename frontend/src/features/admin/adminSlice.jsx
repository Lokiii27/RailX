import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import adminService from './adminService';

// Fetch all students
export const fetchAllStudents = createAsyncThunk(
  'admin/fetchAllStudents',
  async (_, thunkAPI) => {
    try {
      const students = await adminService.fetchAllStudents();
      return students;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Fetch a specific student by ID
export const fetchStudentById = createAsyncThunk(
  'admin/fetchStudentById',
  async (id, thunkAPI) => {
    try {
      const student = await adminService.fetchStudentById(id);
      return student;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Fetch all concession requests
export const fetchAllRequests = createAsyncThunk(
  'admin/fetchAllRequests',
  async (status, thunkAPI) => {
    try {
      const requests = await adminService.fetchAllRequests(status);
      return requests;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Handle a concession request (approve/reject)
export const handleRequest = createAsyncThunk(
  'admin/handleRequest',
  async ({ id, status, adminComment, pdfFile }, thunkAPI) => {
    try {
      const request = await adminService.handleRequest({
        id,
        status,
        adminComment,
        pdfFile,
      });
      return request;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Fetch dashboard statistics
export const fetchDashboardStats = createAsyncThunk(
  'admin/fetchDashboardStats',
  async (_, thunkAPI) => {
    try {
      const stats = await adminService.fetchDashboardStats();
      console.log(stats); // Log the fetched stats to verify
      return stats;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);



const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    students: [],
    student: null,
    requests: [],
    dashboardStats: null,
    isLoading: false,
    isError: false,
    message: '',
  },
  reducers: {
    resetAdminState: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllStudents.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.students = action.payload;
      })
      .addCase(fetchAllStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.message;
      })

      .addCase(fetchStudentById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchStudentById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.student = action.payload;
      })
      .addCase(fetchStudentById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.message;
      })

      .addCase(fetchAllRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload;
      })
      .addCase(fetchAllRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.message;
      })

      .addCase(handleRequest.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(handleRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = state.requests.map((request) =>
          request._id === action.payload._id ? action.payload : request
        );
      })
      .addCase(handleRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.message;
      })

      .addCase(fetchDashboardStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload.stats; // Store the stats data here
        state.recentRequests = action.payload.recentRequests; // Store the recentRequests here
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.error || 'Failed to fetch dashboard stats';
      });
  },
});

export const { resetAdminState } = adminSlice.actions;

export default adminSlice.reducer;
