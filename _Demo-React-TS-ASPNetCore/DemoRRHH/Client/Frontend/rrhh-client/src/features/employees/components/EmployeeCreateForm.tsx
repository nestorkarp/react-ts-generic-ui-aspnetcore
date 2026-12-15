import { FormModal, type FormField } from 'swf-ui-dynamic-form';
import { z } from 'zod';
import type {
    EmployeeCreatePayload,
    EmployeeCreateRequest,
} from '../types/employee.types';
import { isValidBirthdate, toApiBirthdate } from '../utils/employeeFormUtils';

const employeeCreateSchema = z.object({
    identityCard: z
        .string()
        .regex(/^\d{11}$/, 'El CUIT/CUIL debe tener exactamente 11 digitos.'),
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
}) satisfies z.ZodType<EmployeeCreateRequest>;

const fields: FormField<EmployeeCreateRequest>[] = [
    { name: 'identityCard', label: 'CUIT/CUIL', type: 'string', required: true },
    { name: 'firstname', label: 'Nombre', type: 'string', required: true },
    { name: 'lastname', label: 'Apellido', type: 'string', required: true },
    { name: 'birthdate', label: 'F.Nacimiento', type: 'datetime', required: true },
    { name: 'active', label: 'Activo', type: 'boolean', required: true },
];

interface EmployeeCreateFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (payload: EmployeeCreatePayload) => Promise<void>;
}

export function EmployeeCreateForm({ open, onClose, onSubmit }: EmployeeCreateFormProps) {
    return (
        <FormModal<EmployeeCreateRequest>
            open={open}
            title="Alta de Empleado"
            fields={fields}
            schema={employeeCreateSchema}
            defaultValues={{
                identityCard: '',
                firstname: '',
                lastname: '',
                birthdate: '',
                active: true,
            }}
            onClose={onClose}
            onSubmit={(values) =>
                onSubmit({
                    employee: {
                        ...values,
                        birthdate: toApiBirthdate(values.birthdate),
                    },
                })
            }
            submitLabel="Aceptar"
            cancelLabel="Cancelar"
            submittingLabel="Procesando solicitud..."
        />
    );
}