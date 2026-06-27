import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const NOCODB_URL = import.meta.env.VITE_NOCODB_URL || 'https://app.nocodb.com';
const NOCODB_TOKEN = import.meta.env.VITE_NOCODB_TOKEN || '';
const NOCODB_PROJECT_ID = import.meta.env.VITE_NOCODB_PROJECT_ID || '';
const TABLE_PLANTILLAS = import.meta.env.VITE_TABLE_PLANTILLAS || '';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

const nocoDBClient: AxiosInstance = axios.create({
  baseURL: `${NOCODB_URL}/api/v3/data/${NOCODB_PROJECT_ID}`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'xc-token': NOCODB_TOKEN,
  },
  timeout: 15000,
});

nocoDBClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    console.error('[NocoDB API Error]', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.get<T>(url, config).then((res) => res.data),

  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.post<T>(url, data, config).then((res) => res.data),

  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.put<T>(url, data, config).then((res) => res.data),

  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.patch<T>(url, data, config).then((res) => res.data),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.delete<T>(url, config).then((res) => res.data),
};

export const nocoDBService = {
  getRecord: <T>(tableId: string, recordId: string | number, config?: AxiosRequestConfig) =>
    nocoDBClient.get<T>(`/${tableId}/records/${recordId}`, config).then((res) => res.data),

  getRecords: <T>(tableId: string, config?: AxiosRequestConfig) =>
    nocoDBClient.get<T>(`/${tableId}/records`, config).then((res) => res.data),
};

export const getPlantilla = (id: string | number) =>
  nocoDBService.getRecord<unknown>(TABLE_PLANTILLAS, id);

export default apiClient;
