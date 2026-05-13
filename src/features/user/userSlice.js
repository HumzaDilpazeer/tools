import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUserProfile } from '../../api/user';

export const fetchUserProfile = createAsyncThunk('user/profile', async (_, { rejectWithValue }) => { try { return await getUserProfile(); } catch (error) { return rejectWithValue(error); } });

const userSlice = createSlice({
  name: 'user',
  initialState: { profile: null, loading: false, error: null },
  reducers: { clearUser: (state) => { state.profile = null; state.error = null; } },
  extraReducers: (builder) => builder
    .addCase(fetchUserProfile.pending, (state) => { state.loading = true; state.error = null; })
    .addCase(fetchUserProfile.fulfilled, (state, action) => { state.loading = false; state.profile = action.payload; })
    .addCase(fetchUserProfile.rejected, (state, action) => { state.loading = false; state.error = action.payload; }),
});
export const { clearUser } = userSlice.actions;
export default userSlice.reducer;
