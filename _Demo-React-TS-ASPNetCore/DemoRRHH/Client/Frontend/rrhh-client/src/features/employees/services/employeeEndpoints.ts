const EMPLOYEE_BASE_ENDPOINT = '/api/Employee';

export const EMPLOYEE_ENDPOINTS = {
    GET: `${EMPLOYEE_BASE_ENDPOINT}/get`,
    CREATE: `${EMPLOYEE_BASE_ENDPOINT}/create`,
    UPDATE: `${EMPLOYEE_BASE_ENDPOINT}/update`,
} as const;
