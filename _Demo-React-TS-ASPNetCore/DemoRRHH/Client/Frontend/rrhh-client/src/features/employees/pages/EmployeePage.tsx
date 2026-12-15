import { lazy, Suspense, useEffect, useState } from 'react';
import { DataGrid, type DataGridColumn } from 'swf-ui-datagrid-actions';
import { useModal } from 'services-swf-ui-messsage-modal';
import { useCreateEmployee } from '../hooks/useCreateEmployee';
import { useUpdateEmployee } from '../hooks/useUpdateEmployee';
import { useEmployees } from '../hooks/useEmployees';
import type {
    EmployeeCreatePayload,
    EmployeeFilterRequest,
    EmployeeReadResponse,
    EmployeeUpdateRequest,
} from '../types/employee.types';

const EmployeeCreateForm = lazy(() =>
    import('../components/EmployeeCreateForm').then((module) => ({
        default: module.EmployeeCreateForm,
    }))
);
const EmployeeUpdateForm = lazy(() =>
    import('../components/EmployeeUpdateForm').then((module) => ({
        default: module.EmployeeUpdateForm,
    }))
);

const formLoadingFallback = (
    <div className="grid-loading-overlay" role="status" aria-live="polite">
        <span className="spinner-border" role="progressbar" aria-label="Procesando solicitud" />
        <span>Procesando solicitud...</span>
    </div>
);

const defaultEmployeeFilter: EmployeeFilterRequest = {
    id: 0,
    identityCard: null,
    active: true,
};

const columns: DataGridColumn<EmployeeReadResponse>[] = [
    { field: 'employeeId', headerName: 'ID', visible: false, sortable: false, filterable: false },
    { field: 'identityCard', headerName: 'CUIT/CUIL', sortable: true, filterable: true },
    { field: 'firstname', headerName: 'Nombre', sortable: true, filterable: true },
    { field: 'lastname', headerName: 'Apellido', sortable: true, filterable: true },
    { field: 'birthdate', headerName: 'F.Nacimiento', sortable: true, filterable: true },
    { field: 'audit_Datetime', headerName: 'Auditoria', visible: false, sortable: false, filterable: true },
    {
        field: 'active',
        headerName: 'Estado',
        sortable: true,
        filterable: false,
        render: (value) => (
            <span className={`badge ${value ? 'text-bg-success' : 'text-bg-secondary'}`}>
                {value ? 'Activo' : 'Inactivo'}
            </span>
        ),
    },
];

export function EmployeePage() {
    const { showError } = useModal();
    const createEmployeeMutation = useCreateEmployee();
    const updateEmployeeMutation = useUpdateEmployee();
    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState<boolean | undefined>(true);
    const [selectedEmployee, setSelectedEmployee] = useState<EmployeeReadResponse | null>(null);
    const {
        data: employees = [],
        isLoading,
        isError,
        error,
    } = useEmployees({
        ...defaultEmployeeFilter,
        active: activeFilter,
    });

    useEffect(() => {
        if (isError) {
            showError(
                'Error al cargar empleados',
                error instanceof Error ? error.message : 'Error desconocido.'
            );
        }
    }, [error, isError, showError]);

    const handleCreateEmployee = (payload: EmployeeCreatePayload) => {
        return createEmployeeMutation.mutateAsync(payload);
    };

    const handleUpdateEmployee = (employee: EmployeeUpdateRequest) => {
        return updateEmployeeMutation.mutateAsync(employee);
    };

    const handleEditEmployee = (employee: EmployeeReadResponse) => {
        setSelectedEmployee(employee);
    };

    if (isLoading) {
        return (
            <div className="grid-loading" role="status" aria-live="polite">
                <span className="spinner-border text-primary" role="progressbar" aria-label="Procesando solicitud" />
                <span>Procesando solicitud...</span>
            </div>
        );
    }

    if (isError) {
        return null;
    }

    return (
        <>
            <DataGrid<EmployeeReadResponse>
                title="Empleados"
                rows={employees}
                columns={columns}
                getRowId={(employee) => employee.employeeId}
                onAdd={() => setIsCreateFormOpen(true)}
                onEdit={handleEditEmployee}
                selectFilter={{
                    label: 'Estado',
                    field: 'active',
                    placeholder: 'Todos los estados',
                    options: [
                        { label: 'Activos', value: 'true' },
                        { label: 'Inactivos', value: 'false' },
                    ],
                    value: activeFilter === undefined ? undefined : String(activeFilter),
                    onChange: (value) => {
                        setActiveFilter(value === undefined ? undefined : value === 'true');
                    },
                }}
            />
            {isCreateFormOpen && (
                <Suspense fallback={formLoadingFallback}>
                    <EmployeeCreateForm
                        open
                        onClose={() => setIsCreateFormOpen(false)}
                        onSubmit={handleCreateEmployee}
                    />
                </Suspense>
            )}
            {selectedEmployee && (
                <Suspense fallback={formLoadingFallback}>
                    <EmployeeUpdateForm
                        key={selectedEmployee.employeeId}
                        open
                        employee={selectedEmployee}
                        onClose={() => setSelectedEmployee(null)}
                        onSubmit={handleUpdateEmployee}
                    />
                </Suspense>
            )}
        </>
    );
}

export default EmployeePage;
