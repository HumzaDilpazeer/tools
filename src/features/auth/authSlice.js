import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginUser, registerUser } from '../../api/user';

const initialToken = localStorage.getItem('accessToken');

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => { try { return await loginUser(payload); } catch (error) { return rejectWithValue(error); } });
export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => { try { return await registerUser(payload); } catch (error) { return rejectWithValue(error); } });

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: initialToken, loading: false, error: null, success: false },
  reducers: { logout: (state) => { state.user = null; state.token = null; state.success = false; localStorage.removeItem('accessToken'); }, clearAuthStatus: (state) => { state.error = null; state.success = false; } },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.success = true; state.user = action.payload.user; state.token = action.payload.token; localStorage.setItem('accessToken', action.payload.token); })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(register.fulfilled, (state, action) => { state.loading = false; state.success = true; state.user = action.payload.user; state.token = action.payload.token; localStorage.setItem('accessToken', action.payload.token); })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { logout, clearAuthStatus } = authSlice.actions;
export default authSlice.reducer;
