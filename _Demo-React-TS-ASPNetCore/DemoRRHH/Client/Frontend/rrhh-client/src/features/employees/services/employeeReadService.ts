import { apiClient } from '../../../shared/api/axiosClient';
import { EMPLOYEE_ENDPOINTS } from './employeeEndpoints';
import type {
    EmployeeFilterRequest,
    EmployeeReadResponse,
} from '../types/employee.types';

type EmployeeReadApiResponse = Omit<EmployeeReadResponse, 'identityCard'> & {
    identityCard?: string | null;
    identitycard?: string | null;
};

const NO_EMPLOYEES_FOUND_MESSAGE = 'inexistentes';

const isNoEmployeesFoundError = (error: unknown): boolean =>
    error instanceof Error &&
    error.message.toLocaleLowerCase().includes(NO_EMPLOYEES_FOUND_MESSAGE);

export const employeeReadService = {
    getEmployees: async (filters?: EmployeeFilterRequest): Promise<EmployeeReadResponse[]> => {
        const params = {
            ...(filters?.id !== undefined && { 'Employee.Id': filters.id }),
            ...(filters?.identityCard !== undefined && { 'Employee.IdentityCard': filters.identityCard }),
            ...(filters?.active !== undefined && { 'Employee.Active': filters.active }),
        };

        let data: EmployeeReadApiResponse[];
        try {
            const response = await apiClient.get<EmployeeReadApiResponse[]>(
                EMPLOYEE_ENDPOINTS.GET,
                { params }
            );
            data = response.data;
        } catch (error) {
            if (isNoEmployeesFoundError(error)) {
                return [];
            }

            throw error;
        }

        return data.map(({ identitycard, ...employee }) => ({
            ...employee,
            identityCard: employee.identityCard ?? identitycard ?? '',
        }));
    },
};
