import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import toolsReducer from '../features/tools/toolsSlice';
import userReducer from '../features/user/userSlice';

export const store = configureStore({ reducer: { auth: authReducer, tools: toolsReducer, user: userReducer } });
