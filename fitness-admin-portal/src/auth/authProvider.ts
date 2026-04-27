import { AuthProvider } from 'react-admin';
import { API_URL } from '../config/apiSource';

export const authProvider: AuthProvider = {
    login: ({ username, password }) => {
        const request = new Request(`${API_URL}/auth/login`, {
            method: 'POST',
            body: JSON.stringify({ email: username, password }),
            headers: new Headers({ 'Content-Type': 'application/json' }),
        });
        return fetch(request)
            .then(response => {
                if (response.status < 200 || response.status >= 300) {
                    throw new Error(response.statusText);
                }
                return response.json();
            })
            .then(auth => {
                localStorage.setItem('auth', JSON.stringify(auth));
                localStorage.setItem('token', auth.token);
            });
    },
    logout: () => {
        localStorage.removeItem('auth');
        localStorage.removeItem('token');
        return Promise.resolve();
    },
    checkError: (error) => {
        const status = error.status;
        if (status === 401 || status === 403) {
            localStorage.removeItem('token');
            return Promise.reject();
        }
        return Promise.resolve();
    },
    checkAuth: () => {
        return localStorage.getItem('token') ? Promise.resolve() : Promise.reject();
    },
    getPermissions: () => {
        const auth = localStorage.getItem('auth');
        return auth ? Promise.resolve(JSON.parse(auth).role) : Promise.reject();
    },
    getIdentity: () => {
        const authPayload = localStorage.getItem('auth');
        if (authPayload) {
            const { id, nama, email } = JSON.parse(authPayload);
            return Promise.resolve({ id, fullName: nama, email });
        }
        return Promise.reject();
    },
};
