import type {
  DefaultValues,
  FieldPath,
  FieldValues,
} from 'react-hook-form'
import type { ZodType } from 'zod'

export type FormFieldType =
  | 'string'
  | 'integer'
  | 'decimal'
  | 'datetime'
  | 'boolean'
  | 'email'
  | 'combobox'

export type FormFieldOptionValue = string | number | boolean

export interface FormFieldOption {
  label: string
  value: FormFieldOptionValue
}

interface FormFieldBase<TValues extends FieldValues> {
  name: FieldPath<TValues>
  label: string
  required?: boolean
  min?: number | string
  max?: number | string
  rangeLabel?: string
  fullWidth?: boolean
}

export type FormField<TValues extends FieldValues> =
  | (FormFieldBase<TValues> & {
      type: Exclude<FormFieldType, 'combobox'>
      options?: never
    })
  | (FormFieldBase<TValues> & {
      type: 'combobox'
      options: readonly FormFieldOption[]
    })

export interface FormModalProps<
  TFieldValues extends FieldValues,
  TTransformedValues extends FieldValues = TFieldValues,
> {
  open: boolean
  title: string
  description?: string
  fields: readonly FormField<TFieldValues>[]
  schema: ZodType<TTransformedValues, TFieldValues>
  defaultValues: DefaultValues<TFieldValues>
  onClose: () => void
  onSubmit: (values: TTransformedValues) => Promise<void> | void
  getErrorMessage?: (error: unknown) => string
  cancelLabel?: string
  submitLabel?: string
  submittingLabel?: string
}
