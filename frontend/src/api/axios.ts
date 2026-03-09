import axios, {type AxiosError, type InternalAxiosRequestConfig} from 'axios';

export const apiBase = import.meta.env.VITE_API_BASE_URL || "/api";
const api = axios.create({
    baseURL: apiBase
});
api.interceptors.request.use((config:InternalAxiosRequestConfig)=>{
    const token = localStorage.getItem('access_token');
    if(token){

        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

let isRefreshing = false;
let refreshPromise:Promise<String | null> | null = null;
async function refreshAccessToken():Promise<String | null>{
    if (isRefreshing&&refreshPromise) { return refreshPromise; }
    isRefreshing = true;
    const username = localStorage.getItem('username');
    const refreshToken = localStorage.getItem('refresh_token');
    refreshPromise = (async () =>{
    if(!username || !refreshToken){
        return null;
    }
    try {
        const response = await axios.post(`${apiBase}/refresh`, {
            username:username,
            refresh_token: refreshToken
        });
        const data = response.data;
        localStorage.setItem('access_token', data.access_token);
        if (data.refresh_token) {
            localStorage.setItem('refresh_token', data.refresh_token);
        }
        return data.access_token as string;

    }catch (error) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('username');
        return null;
    }finally {
        isRefreshing = false;
        refreshPromise = null;
    }})();
    return refreshPromise;
}

api.interceptors.response.use(
    (response) => response,
    async (error:AxiosError) => {
        const {response, config} = error;
        if (!response || !config){
            return Promise.reject(error);
        }
        const status = response.status;
        const originalRequest = config as InternalAxiosRequestConfig & {
            _retry?: boolean;
        };
        if (
            status !== 401 ||
            originalRequest._retry ||
            originalRequest.url ==='/login' ||
            originalRequest.url ==='/register'
        ) {
            return Promise.reject(error);
        }
            const newToken = await refreshAccessToken();
            if (!newToken) {
                window.location.href = '/login';
                return Promise.reject(error);
            }
            originalRequest.headers = originalRequest.headers ?? {};
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return api(originalRequest);

    }
)
export default api;