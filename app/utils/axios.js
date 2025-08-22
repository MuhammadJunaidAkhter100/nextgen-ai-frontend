import axios from 'axios';

const client = axios.create({
    baseURL: process.env.REACT_APP_FLASK_APP_URL,
});

// Axios interceptor to update the 'Authorization' header when the token changes
client.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

export default client;
