import { z } from 'zod'
import type { DefaultValues } from 'react-hook-form'

export interface RegistrationValues {
  fullName: string
  email: string
  documentNumber: number
  monthlyIncome: number
  startDate: string
  active: boolean
  notes: string
}

function dateToComparable(value: string) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value)
  if (!match) return null

  const [, dayText, monthText, yearText] = match
  const day = Number(dayText)
  const month = Number(monthText)
  const year = Number(yearText)
  const date = new Date(Date.UTC(year, month - 1, day))

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null
  }

  return year * 10_000 + month * 100 + day
}

const startDateSchema = z.string().superRefine((value, context) => {
  if (!value) {
    context.addIssue({ code: 'custom', message: 'La fecha es obligatoria.' })
    return
  }

  const comparable = dateToComparable(value)
  if (comparable === null) {
    context.addIssue({
      code: 'custom',
      message: 'Selecciona una fecha válida.',
    })
    return
  }

  const minimum = dateToComparable('01/01/2022')
  const maximum = dateToComparable('31/12/2030')
  if (minimum === null || maximum === null) {
    context.addIssue({
      code: 'custom',
      message: 'No se pudo validar el rango de fechas.',
    })
    return
  }

  if (comparable < minimum || comparable > maximum) {
    context.addIssue({
      code: 'custom',
      message: 'La fecha debe estar entre 01/01/2022 y 31/12/2030.',
    })
  }
})

export const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Ingresa al menos 3 caracteres.')
    .max(80, 'El nombre no puede superar 80 caracteres.'),
  email: z
    .string()
    .trim()
    .min(1, 'El correo electrónico es obligatorio.')
    .email('Ingresa un correo electrónico válido.')
    .regex(
      /^[^\s@]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/,
      'Ingresa un correo con dominio y extensión válidos.',
    ),
  documentNumber: z
    .number({ error: 'Ingresa un número de documento válido.' })
    .int('El documento debe ser un número entero.')
    .min(1_000_000, 'El documento debe tener al menos 1.000.000.')
    .max(99_999_999, 'El documento no puede superar 99.999.999.'),
  monthlyIncome: z
    .number({ error: 'Ingresa un ingreso mensual válido.' })
    .finite('Ingresa un número válido.')
    .min(0, 'El ingreso no puede ser menor que 0.')
    .max(9_999_999.99, 'El ingreso no puede superar 9.999.999,99.'),
  startDate: startDateSchema,
  active: z.boolean(),
  notes: z
    .string()
    .trim()
    .max(250, 'Las observaciones no pueden superar 250 caracteres.'),
}) satisfies z.ZodType<RegistrationValues>

export type RegistrationFormValues = z.infer<typeof registrationSchema>

export const defaultRegistrationValues: DefaultValues<RegistrationFormValues> = {
  fullName: '',
  email: '',
  documentNumber: undefined,
  monthlyIncome: undefined,
  startDate: '',
  active: true,
  notes: '',
}
