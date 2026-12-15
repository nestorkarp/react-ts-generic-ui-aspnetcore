import { useMutation, useQueryClient } from '@tanstack/react-query';
import { employeeCreateService } from '../services/employeeCreateService';
import { EMPLOYEE_QUERY_KEYS } from './useEmployees';

export const useCreateEmployee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: employeeCreateService.createEmployee,
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: EMPLOYEE_QUERY_KEYS.all,
            }),
    });
};