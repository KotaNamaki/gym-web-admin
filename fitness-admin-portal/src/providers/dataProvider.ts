import { DataProvider, fetchUtils } from 'react-admin';
import { stringify } from 'query-string';
import { API_URL } from '../config/apiSource';

const httpClient = (url: string, options: any = {}) => {
    if (!options.headers) {
        options.headers = new Headers({ Accept: 'application/json' });
    }
    const token = localStorage.getItem('token');
    if (token) {
        options.headers.set('Authorization', `Bearer ${token}`);
    }
    return fetchUtils.fetchJson(url, options);
};

export const dataProvider: DataProvider = {
    getList: (resource, params) => {
        const { page, perPage } = params.pagination;
        const { field, order } = params.sort;
        const query = {
            ...params.filter,
            _sort: field,
            _order: order,
            _start: (page - 1) * perPage,
            _end: page * perPage,
            _page: page,
            _limit: perPage,
        };
        const url = `${API_URL}/${resource}?${stringify(query)}`;

        return httpClient(url).then(({ headers, json }) => {
            // Check if response is an array or has a data property
            const data = Array.isArray(json) ? json : (json.data || []);
            const totalHeader = headers.get('content-range') || headers.get('x-total-count');
            const total = totalHeader ? parseInt(totalHeader.split('/').pop() || '0', 10) : data.length;
            return {
                data: data,
                total: total,
            };
        });
    },

    getOne: (resource, params) =>
        httpClient(`${API_URL}/${resource}/${params.id}`).then(({ json }) => ({
            data: json,
        })),

    getMany: (resource, params) => {
        try {
            return Promise.all(
                (params.ids || []).map(id =>
                    httpClient(`${API_URL}/${resource}/${id}`)
                )
            ).then(responses => ({
                data: responses.map(({ json }) => Array.isArray(json) ? json[0] : (json.data || json)),
            }));
        } catch (error) {
            return Promise.reject(error);
        }
    },

    getManyReference: (resource, params) => {
        const { page, perPage } = params.pagination;
        const { field, order } = params.sort;
        const query = {
            ...params.filter,
            [params.target]: params.id,
            _sort: field,
            _order: order,
            _start: (page - 1) * perPage,
            _end: page * perPage,
            _page: page,
            _limit: perPage,
        };
        const url = `${API_URL}/${resource}?${stringify(query)}`;

        return httpClient(url).then(({ headers, json }) => {
            const data = Array.isArray(json) ? json : (json.data || []);
            const totalHeader = headers.get('content-range') || headers.get('x-total-count');
            const total = totalHeader ? parseInt(totalHeader.split('/').pop() || '0', 10) : data.length;
            return {
                data: data,
                total: total,
            };
        });
    },

    update: (resource, params) => {
        const url = `${API_URL}/${resource}/${params.id}`;
        // The API uses PATCH for status updates in bookings, but standard PUT for others
        const method = resource === 'bookings' ? 'PATCH' : 'PUT';
        
        return httpClient(url, {
            method: method,
            body: JSON.stringify(params.data),
        }).then(({ json }) => ({ data: json }));
    },

    updateMany: (resource, params) => {
        const query = {
            id: params.ids,
        };
        return httpClient(`${API_URL}/${resource}?${stringify(query)}`, {
            method: 'PUT',
            body: JSON.stringify(params.data),
        }).then(({ json }) => ({ data: json }));
    },

    create: (resource, params) => {
        try {
            let url = `${API_URL}/${resource}`;
            if (resource === 'user') url = `${API_URL}/user/create`;
            
            return httpClient(url, {
                method: 'POST',
                body: JSON.stringify(params.data),
            }).then(({ json }) => {
                const id = json.id || json.data?.id || json.insertId || Math.random().toString(36).substr(2, 9);
                return {
                    data: { ...params.data, id: id } as any,
                };
            });
        } catch (error) {
            return Promise.reject(error);
        }
    },

    delete: (resource, params) =>
        httpClient(`${API_URL}/${resource}/${params.id}`, {
            method: 'DELETE',
        }).then(({ json }) => ({ data: json })),

    deleteMany: (resource, params) => {
        const query = {
            id: params.ids,
        };
        return httpClient(`${API_URL}/${resource}?${stringify(query)}`, {
            method: 'DELETE',
        }).then(({ json }) => ({ data: json }));
    },
};
