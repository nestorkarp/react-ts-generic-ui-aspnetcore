import { FormModal, type FormField } from 'swf-ui-dynamic-form';
import { z } from 'zod';
import type {
    EmployeeReadResponse,
    EmployeeUpdateRequest,
} from '../types/employee.types';
import { isValidBirthdate, toApiBirthdate, toFormBirthdate } from '../utils/employeeFormUtils';

const employeeUpdateSchema = z.object({
    id: z.number().int().positive(),
    firstname: z
        .string()
        .trim()
        .min(1, 'El nombre es obligatorio.')
        .max(30, 'El nombre no puede superar los 30 caracteres.'),
    lastname: z
        .string()
        .trim()
        .min(1, 'El apellido es obligatorio.')
        .max(30, 'El apellido no puede superar los 30 caracteres.'),
    birthdate: z
        .string()
        .refine(isValidBirthdate, 'Ingresa una fecha valida en formato DD/MM/YYYY.'),
    active: z.boolean(),
}) satisfies z.ZodType<EmployeeUpdateRequest>;

const fields: FormField<EmployeeUpdateRequest>[] = [
    { name: 'firstname', label: 'Nombre', type: 'string', required: true },
    { name: 'lastname', label: 'Apellido', type: 'string', required: true },
    { name: 'birthdate', label: 'F.Nacimiento', type: 'datetime', required: true },
    { name: 'active', label: 'Activo', type: 'boolean', required: true },
];

interface EmployeeUpdateFormProps {
    open: boolean;
    employee: EmployeeReadResponse;
    onClose: () => void;
    onSubmit: (employee: EmployeeUpdateRequest) => Promise<void>;
}

export function EmployeeUpdateForm({
    open,
    employee,
    onClose,
    onSubmit,
}: EmployeeUpdateFormProps) {
    const defaultValues: EmployeeUpdateRequest = {
        id: employee.employeeId,
        firstname: employee.firstname,
        lastname: employee.lastname,
        birthdate: toFormBirthdate(employee.birthdate),
        active: employee.active,
    };

    return (
        <FormModal<EmployeeUpdateRequest>
            open={open}
            title="Edición de Empleado"
            fields={fields}
            schema={employeeUpdateSchema}
            defaultValues={defaultValues}
            onClose={onClose}
            onSubmit={(values) =>
                onSubmit({
                    ...values,
                    birthdate: toApiBirthdate(values.birthdate),
                })
            }
            submitLabel="Aceptar"
            cancelLabel="Cancelar"
            submittingLabel="Procesando solicitud..."
        />
    );
}