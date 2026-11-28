import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { store } from "../../app/store";
import { addGlobalNotification, setUser } from "../../app/slices/appSlice";
import { navigateTo } from "./navigation";

const Axios = axios.create({
  baseURL: `${window.location.origin}`,
  withCredentials: true,
});

type RetryableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean };

type RefreshResponse = { accessToken: string };

Axios.interceptors.request.use((config) => {
  const userData = store.getState().app.user;
  if (!userData) return config;
  const token = userData.token;

  config.headers.Authorization = `bearer ${token}`;

  return config;
});

Axios.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const userData = store.getState().app.user;
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const response = await axios.post<RefreshResponse>(
          window.location.origin + "/api/auth/refresh",
          {},
          { withCredentials: true },
        );

        const { accessToken } = response.data;

        if (userData) {
          store.dispatch(setUser({ ...userData, token: accessToken }));
        }
        originalRequest.headers.Authorization = `bearer ${accessToken}`;

        return Axios(originalRequest);
      } catch (refreshError) {
        store.dispatch(setUser(null));
        navigateTo("/");
        return Promise.reject(refreshError);
      }
    }
    if (error.response?.status === 429) {
      store.dispatch(
        addGlobalNotification({
          type: "error",
          message: "Too many requests. Please try again later.",
        }),
      );
    }

    return Promise.reject(error);
  },
);

export default Axios;
