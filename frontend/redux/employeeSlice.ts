import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import api from '../services/api';

interface EmployeeProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
}

interface EmployeeState {
  employees: EmployeeProfile[];
  selectedHistory: any[];
  loading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [],
  selectedHistory: [],
  loading: false,
  error: null,
};

export const fetchEmployees = createAsyncThunk('employee/fetchEmployees', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/manager/employees');
    // Map _id to id for consistent state management
    return response.data.map((emp: any) => ({
      id: emp._id,
      name: emp.name,
      email: emp.email,
      department: emp.department,
      role: emp.role,
    }));
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load employees');
  }
});

export const fetchEmployeeHistory = createAsyncThunk('employee/fetchEmployeeHistory', async (id: string, { rejectWithValue }) => {
  try {
    const response = await api.get(`/manager/history/${id}`);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load employee history');
  }
});

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    clearSelectedHistory(state) {
      state.selectedHistory = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action: PayloadAction<EmployeeProfile[]>) => {
        state.loading = false;
        state.employees = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchEmployeeHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployeeHistory.fulfilled, (state, action: PayloadAction<any[]>) => {
        state.loading = false;
        state.selectedHistory = action.payload;
      })
      .addCase(fetchEmployeeHistory.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedHistory } = employeeSlice.actions;
export default employeeSlice.reducer;
