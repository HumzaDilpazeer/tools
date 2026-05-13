import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/constants';

const apiClient = axios.create({ baseURL: API_BASE_URL, headers: { 'Content-Type': 'application/json' } });

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

const handleApiError = (error) => error.response?.data || { message: error.message || 'Something went wrong' };

export const loginUser = async (payload) => { try { const response = await apiClient.post(API_ENDPOINTS.LOGIN, payload); return response.data; } catch (error) { throw handleApiError(error); } };
export const registerUser = async (payload) => { try { const response = await apiClient.post(API_ENDPOINTS.REGISTER, payload); return response.data; } catch (error) { throw handleApiError(error); } };
export const getUserProfile = async () => { try { const response = await apiClient.get(API_ENDPOINTS.PROFILE); return response.data; } catch (error) { throw handleApiError(error); } };
export const getTools = async () => { try { const response = await apiClient.get(API_ENDPOINTS.TOOLS); return response.data; } catch (error) { throw handleApiError(error); } };
export const getToolBySlug = async (slug) => { try { const response = await apiClient.get(`${API_ENDPOINTS.TOOL_DETAIL}/${slug}`); return response.data; } catch (error) { throw handleApiError(error); } };
export const submitContactForm = async (payload) => { try { const response = await apiClient.post(API_ENDPOINTS.CONTACT, payload); return response.data; } catch (error) { throw handleApiError(error); } };
export const uploadFile = async (formData) => { try { const response = await apiClient.post(API_ENDPOINTS.FILE_UPLOAD, formData, { headers: { 'Content-Type': 'multipart/form-data' } }); return response.data; } catch (error) { throw handleApiError(error); } };
export const convertImageToPdf = async (formData) => { try { const response = await apiClient.post(API_ENDPOINTS.IMAGE_TO_PDF, formData, { headers: { 'Content-Type': 'multipart/form-data' }, responseType: 'blob' }); return response.data; } catch (error) { throw handleApiError(error); } };
export const compressImage = async (formData) => { try { const response = await apiClient.post(API_ENDPOINTS.IMAGE_COMPRESS, formData, { headers: { 'Content-Type': 'multipart/form-data' }, responseType: 'blob' }); return response.data; } catch (error) { throw handleApiError(error); } };

export default apiClient;
