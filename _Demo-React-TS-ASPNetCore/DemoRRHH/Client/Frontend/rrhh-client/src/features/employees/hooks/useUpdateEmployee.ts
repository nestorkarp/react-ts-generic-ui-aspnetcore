import { useMutation, useQueryClient } from '@tanstack/react-query';
import { employeeUpdateService } from '../services/employeeUpdateService';
import { EMPLOYEE_QUERY_KEYS } from './useEmployees';

export const useUpdateEmployee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: employeeUpdateService.updateEmployee,
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: EMPLOYEE_QUERY_KEYS.all,
            }),
    });
};