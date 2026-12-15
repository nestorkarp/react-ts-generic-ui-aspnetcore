import { apiClient } from '../../../shared/api/axiosClient';
import { EMPLOYEE_ENDPOINTS } from './employeeEndpoints';
import type { EmployeeUpdateRequest } from '../types/employee.types';

export const employeeUpdateService = {
    updateEmployee: async (employee: EmployeeUpdateRequest): Promise<void> => {
        const { id, firstname, lastname, birthdate, active } = employee;

        await apiClient.put(
            `${EMPLOYEE_ENDPOINTS.UPDATE}/${id}`,
            {
                employee: {
                    id,
                    firstname,
                    lastname,
                    birthdate,
                    active,
                },
            }
        );
    },
};
