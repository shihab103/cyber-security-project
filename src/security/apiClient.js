import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true
});

let csrfToken = null;

export const initCsrf = async () => {
    try {
        const res = await axios.get('http://localhost:5000/api/csrf-token', {
            withCredentials: true
        });
        csrfToken = res.data.csrfToken;
        api.defaults.headers.common['x-csrf-token'] = csrfToken;
    } catch (err) {
        console.error('Failed to fetch CSRF token:', err);
    }
};

api.interceptors.request.use(async (config) => {
    if (['post', 'put', 'delete'].includes(config.method?.toLowerCase())) {
        if (!csrfToken) {
            await initCsrf();
        }
        config.headers['x-csrf-token'] = csrfToken;
    }
    return config;
}, (error) => Promise.reject(error));

export default api;