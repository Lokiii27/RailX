import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import studentService from './studentService';

const initialState = {
  profile: null,
  requests: [],
  requestDetails: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

// Thunks for API calls
export const fetchProfile = createAsyncThunk('student/fetchProfile', async (_, thunkAPI) => {
  try {
    return await studentService.getProfile();
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to fetch profile');
  }
});

export const updateProfile = createAsyncThunk('student/updateProfile', async (profileData, thunkAPI) => {
  try {
    return await studentService.updateProfile(profileData);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to update profile');
  }
});

export const fetchRequests = createAsyncThunk('student/fetchRequests', async (_, thunkAPI) => {
  try {
    return await studentService.getRequests();
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to fetch requests');
  }
});

export const createConcessionRequest = createAsyncThunk('student/createConcessionRequest', async (requestData, thunkAPI) => {
  try {
    return await studentService.createRequest(requestData);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to create request');
  }
});

export const fetchRequestDetails = createAsyncThunk('student/fetchRequestDetails', async (id, thunkAPI) => {
  try {
    return await studentService.getRequestDetails(id);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || 'Failed to fetch request details');
  }
});

// Slice
const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Handle other actions similarly...
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      });
  },
});

export const { reset } = studentSlice.actions;
export default studentSlice.reducer;
