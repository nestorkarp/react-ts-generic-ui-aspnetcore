import type { FormField } from '../../library/types'
import type { RegistrationValues } from './registrationSchema'

export type RegistrationField = FormField<RegistrationValues>

export const registrationFields: RegistrationField[] = [
  {
    name: 'fullName',
    label: 'Nombre completo',
    type: 'string',
    rangeLabel: '3 a 80 caracteres',
    required: true,
    min: 3,
    max: 80,
    fullWidth: true,
  },
  {
    name: 'email',
    label: 'Correo electrónico',
    type: 'email',
    rangeLabel: 'Dirección con dominio y extensión válidos',
    required: true,
  },
  {
    name: 'documentNumber',
    label: 'Número de documento',
    type: 'integer',
    rangeLabel: '1.000.000 a 99.999.999',
    required: true,
    min: 1_000_000,
    max: 99_999_999,
  },
  {
    name: 'monthlyIncome',
    label: 'Ingreso mensual',
    type: 'decimal',
    rangeLabel: '0,00 a 9.999.999,99',
    required: true,
    min: 0,
    max: 9_999_999.99,
  },
  {
    name: 'startDate',
    label: 'Fecha de ingreso',
    type: 'datetime',
    rangeLabel: '01/01/2022 a 31/12/2030',
    required: true,
    min: '01/01/2022',
    max: '31/12/2030',
  },
  {
    name: 'active',
    label: '¿Registro activo?',
    type: 'combobox',
    options: [
      { label: 'Sí', value: true },
      { label: 'No', value: false },
    ],
    rangeLabel: 'Sí / No',
    required: true,
  },
  {
    name: 'notes',
    label: 'Observaciones',
    type: 'string',
    rangeLabel: 'Hasta 250 caracteres',
    required: false,
    max: 250,
    fullWidth: true,
  },
]
