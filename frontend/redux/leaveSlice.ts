import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import api from '../services/api';

interface LeaveItem {
  _id: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  managerComments?: string;
  createdAt: string;
}

interface LeaveState {
  items: LeaveItem[];
  selected: LeaveItem | null;
  loading: boolean;
  error: string | null;
}

const initialState: LeaveState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

export const fetchLeaves = createAsyncThunk('leave/fetchLeaves', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/leaves');
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load leaves');
  }
});

export const createLeave = createAsyncThunk('leave/createLeave', async (payload: Omit<LeaveItem, '_id' | 'status' | 'managerComments' | 'createdAt'>, { rejectWithValue }) => {
  try {
    const response = await api.post('/leaves', payload);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create leave');
  }
});

export const loadLeaveById = createAsyncThunk('leave/loadById', async (id: string, { rejectWithValue }) => {
  try {
    const response = await api.get(`/leaves/${id}`);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load leave details');
  }
});

export const deleteLeave = createAsyncThunk('leave/deleteLeave', async (id: string, { rejectWithValue }) => {
  try {
    await api.delete(`/leaves/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to cancel leave');
  }
});

const leaveSlice = createSlice({
  name: 'leave',
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaves.fulfilled, (state, action: PayloadAction<LeaveItem[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchLeaves.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createLeave.fulfilled, (state, action: PayloadAction<LeaveItem>) => {
        state.items.unshift(action.payload);
      })
      .addCase(loadLeaveById.fulfilled, (state, action: PayloadAction<LeaveItem>) => {
        state.selected = action.payload;
      })
      .addCase(deleteLeave.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((leave) => leave._id !== action.payload);
      });
  },
});

export const { clearSelected } = leaveSlice.actions;
export default leaveSlice.reducer;
