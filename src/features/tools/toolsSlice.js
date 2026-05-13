import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getToolBySlug, getTools } from '../../api/user';
import { TOOLS } from '../../constants/constants';

export const fetchTools = createAsyncThunk('tools/fetchTools', async (_, { rejectWithValue }) => { try { return await getTools(); } catch (error) { return rejectWithValue(error); } });
export const fetchToolBySlug = createAsyncThunk('tools/fetchToolBySlug', async (slug, { rejectWithValue }) => { try { return await getToolBySlug(slug); } catch (error) { return rejectWithValue(error); } });

const toolsSlice = createSlice({
  name: 'tools',
  initialState: { items: TOOLS, selectedTool: null, loading: false, error: null },
  reducers: { selectLocalTool: (state, action) => { state.selectedTool = state.items.find((tool) => tool.slug === action.payload) || TOOLS.find((tool) => tool.slug === action.payload) || null; }, clearSelectedTool: (state) => { state.selectedTool = null; } },
  extraReducers: (builder) => builder
    .addCase(fetchTools.pending, (state) => { state.loading = true; state.error = null; })
    .addCase(fetchTools.fulfilled, (state, action) => { state.loading = false; state.items = action.payload?.length ? action.payload : TOOLS; })
    .addCase(fetchTools.rejected, (state, action) => { state.loading = false; state.error = action.payload; state.items = TOOLS; })
    .addCase(fetchToolBySlug.pending, (state) => { state.loading = true; state.error = null; })
    .addCase(fetchToolBySlug.fulfilled, (state, action) => { state.loading = false; state.selectedTool = action.payload; })
    .addCase(fetchToolBySlug.rejected, (state, action) => { state.loading = false; state.error = action.payload; }),
});

export const { selectLocalTool, clearSelectedTool } = toolsSlice.actions;
export default toolsSlice.reducer;
