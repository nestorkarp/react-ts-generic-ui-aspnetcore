import axios, { AxiosError } from 'axios';
import { ENV } from '../../config/env';
import type { ApiErrorResponse } from './api.types';

export class ApiClientError extends Error {
    constructor(
        message: string,
        public readonly statusCode?: number
    ) {
        super(message);
        this.name = 'ApiClientError';
    }
}

const getApiErrorMessage = (data?: ApiErrorResponse): string => {
    if (!data) {
        return 'Error desconocido del servidor.';
    }

    if (Array.isArray(data.errors) && data.errors.length > 0) {
        return data.errors.join(' | ');
    }

    if (typeof data.message === 'string' && data.message.trim() !== '') {
        return data.message;
    }

    if (typeof data.error === 'string' && data.error.trim() !== '') {
        return data.error;
    }

    return 'Error desconocido del servidor.';
};

export const apiClient = axios.create({
    baseURL: ENV.API_BASE_URL,
    timeout: ENV.API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
        if (error.response) {
            const { data } = error.response;
            const apiMessage = getApiErrorMessage(data);

            return Promise.reject(new ApiClientError(apiMessage, error.response.status));
        }

        if (error.request) {
            return Promise.reject(
                new ApiClientError(
                    'No se pudo conectar con el servidor. Verifica que la API esté activa.'
                )
            );
        }

        return Promise.reject(new ApiClientError(error.message));
    }
);
