import { apiClient } from '../../../shared/api/axiosClient';
import { EMPLOYEE_ENDPOINTS } from './employeeEndpoints';
import type { EmployeeCreatePayload } from '../types/employee.types';

export const employeeCreateService = {
    createEmployee: async (payload: EmployeeCreatePayload): Promise<void> => {
        await apiClient.post(
            EMPLOYEE_ENDPOINTS.CREATE,
            payload
        );
    },
};
