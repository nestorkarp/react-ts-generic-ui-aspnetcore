import { useQuery } from '@tanstack/react-query';
import { employeeReadService } from '../services/employeeReadService';
import type { EmployeeFilterRequest } from '../types/employee.types';
import { employeeQueryConfig } from '../config/employeeQueryConfig';

export const EMPLOYEE_QUERY_KEYS = {
    all: ['employees'] as const,
    list: (filters?: EmployeeFilterRequest) => [
        ...EMPLOYEE_QUERY_KEYS.all,
        'list',
        filters,
    ] as const,
};

export const useEmployees = (filters?: EmployeeFilterRequest) => {
    return useQuery({
        queryKey: EMPLOYEE_QUERY_KEYS.list(filters),
        queryFn: () => employeeReadService.getEmployees(filters),
        retry: (failureCount, error) => {
            if (!(error instanceof Error)) {
                return false;
            }

            const isConnectionError = error.message.includes(
                employeeQueryConfig.connectionErrorMessage
            );

            return (
                isConnectionError &&
                failureCount < employeeQueryConfig.retryCount
            );
        },
        retryDelay: (attemptIndex) =>
            Math.min(
                employeeQueryConfig.retryDelayMs * 2 ** attemptIndex,
                employeeQueryConfig.retryMaxDelayMs
            ),
        staleTime: employeeQueryConfig.staleTimeMs,
    });
};