import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import studentReducer from './features/student/studentSlice';
import adminReducer from './features/admin/adminSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    student: studentReducer,
    admin: adminReducer,
  },
});

export default store;