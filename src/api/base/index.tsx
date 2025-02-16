/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosRequestConfig } from 'axios';
import { setValidUser } from 'src/redux/auth-slice';

import { store } from 'src/redux/store';
import { notify } from 'src/utils/toaster';

export const API = axios.create({
  baseURL: import.meta.env.VITE_REACT_APP_BASE_URL,
  headers: {
    withCredentials: true,
  },
});

API.interceptors.request.use((config) => {
  const token = store.getState()?.authUser?.getUserInfo?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const callApi = async (
  url: string,
  method = 'POST',
  payload: any = {},
  params: any = {},
  config: AxiosRequestConfig = {}
) => {
  try {
    const response = await API({
      url,
      method,
      data: payload,
      params,
      ...config,
    });
    store.dispatch(setValidUser(true));
    return response?.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      const isLoginPage = window.location.pathname === '/sign-in';
      if (error?.response?.status === 401 && !isLoginPage) {
        store.dispatch(setValidUser(false));
        notify('error', error?.response?.statusText);
      }
      throw new Error(errorMessage);
    } else {
      throw new Error('Something went wrong.');
    }
  }
};
