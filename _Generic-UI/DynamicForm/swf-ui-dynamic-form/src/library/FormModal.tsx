import { useRef, useState } from 'react'
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
  type UseFormRegister,
  useForm,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Form, InputGroup, Modal, Spinner } from 'react-bootstrap'
import {
  CalendarMonthRoundedIcon,
  CheckCircleOutlineRoundedIcon,
  CloseRoundedIcon,
} from './Icons'
import type { FormField, FormModalProps } from './types'
import './FormModal.css'

interface FieldInputProps<
  TFieldValues extends FieldValues,
  TTransformedValues extends FieldValues,
> {
  definition: FormField<TFieldValues>
  control: Control<TFieldValues, unknown, TTransformedValues>
  register: UseFormRegister<TFieldValues>
  error?: string
  success: boolean
}

function makeInputId(name: string) {
  return `form-modal-${name.replace(/[^a-zA-Z0-9_-]/g, '-')}`
}

function dateToFormValue(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  return match ? `${match[3]}/${match[2]}/${match[1]}` : ''
}

function dateToNativeValue(value?: string) {
  if (!value) return ''

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value)
  return match ? `${match[3]}-${match[2]}-${match[1]}` : ''
}

function dateBoundToNativeValue(value?: number | string) {
  return typeof value === 'string' ? dateToNativeValue(value) : undefined
}

function getPathValue(value: unknown, path: string): unknown {
  let current = value
  for (const segment of path.split('.')) {
    if (
      typeof current !== 'object' ||
      current === null ||
      !(segment in current)
    ) {
      return undefined
    }

    current = Reflect.get(current, segment)
  }
  return current
}

function getDefaultErrorMessage(error: unknown) {
  if (error instanceof Error && error.message.trim()) return error.message
  return 'No se pudo completar el envío. Inténtalo nuevamente.'
}

function FieldLabel<TValues extends FieldValues>({
  definition,
  htmlFor,
}: {
  definition: FormField<TValues>
  htmlFor: string
}) {
  return (
    <Form.Label className="rfm-field-label" htmlFor={htmlFor}>
      {definition.label}
      {definition.required && <span className="rfm-required"> *</span>}
    </Form.Label>
  )
}

function FieldFeedback({
  id,
  error,
  helperText,
}: {
  id: string
  error?: string
  helperText?: string
}) {
  if (error) {
    return (
      <Form.Control.Feedback id={id} type="invalid">
        {error}
      </Form.Control.Feedback>
    )
  }

  return helperText ? (
    <Form.Text id={id} className="rfm-helper-text">
      {helperText}
    </Form.Text>
  ) : null
}

function DateFieldInput<
  TFieldValues extends FieldValues,
  TTransformedValues extends FieldValues,
>({
  definition,
  control,
  error,
  success,
}: Omit<
  FieldInputProps<TFieldValues, TTransformedValues>,
  'register'
>) {
  const pickerRef = useRef<HTMLInputElement>(null)
  const inputId = makeInputId(definition.name)

  const openDatePicker = () => {
    const picker = pickerRef.current
    if (!picker) return

    if (typeof picker.showPicker === 'function') {
      picker.showPicker()
      return
    }

    picker.focus()
    picker.click()
  }

  return (
    <Controller<TFieldValues, FieldPath<TFieldValues>, TTransformedValues>
      control={control}
      name={definition.name}
      render={({ field }) => (
        <Form.Group className="rfm-field-group">
          <FieldLabel definition={definition} htmlFor={inputId} />
          <InputGroup>
            <Form.Control
              {...field}
              id={inputId}
              className={success && !error ? 'rfm-field-valid' : undefined}
              isInvalid={Boolean(error)}
              isValid={success && !error}
              type="text"
              placeholder="DD/MM/AAAA"
              autoComplete="off"
              value={typeof field.value === 'string' ? field.value : ''}
              aria-describedby={`${inputId}-help`}
            />
            <Button
              variant="outline-secondary"
              aria-label={`Seleccionar ${definition.label}`}
              onClick={openDatePicker}
              className="rfm-date-button"
              title="Seleccionar fecha"
            >
              <CalendarMonthRoundedIcon aria-hidden="true" />
            </Button>
            {success && !error && (
              <InputGroup.Text className="rfm-success-icon">
                <CheckCircleOutlineRoundedIcon titleAccess="Campo válido" />
              </InputGroup.Text>
            )}
            <input
              ref={pickerRef}
              className="rfm-native-date-picker"
              type="date"
              aria-hidden="true"
              tabIndex={-1}
              lang="es"
              min={dateBoundToNativeValue(definition.min)}
              max={dateBoundToNativeValue(definition.max)}
              value={dateToNativeValue(
                typeof field.value === 'string' ? field.value : '',
              )}
              onChange={(event) =>
                field.onChange(dateToFormValue(event.target.value))
              }
            />
          </InputGroup>
          <FieldFeedback
            id={`${inputId}-help`}
            error={error}
            helperText="Selecciona una fecha; se muestra como DD/MM/AAAA."
          />
        </Form.Group>
      )}
    />
  )
}

function FieldInput<
  TFieldValues extends FieldValues,
  TTransformedValues extends FieldValues,
>({
  definition,
  control,
  register,
  error,
  success,
}: FieldInputProps<TFieldValues, TTransformedValues>) {
  const inputId = makeInputId(definition.name)

  if (definition.type === 'boolean') {
    return (
      <Controller<TFieldValues, FieldPath<TFieldValues>, TTransformedValues>
        control={control}
        name={definition.name}
        render={({ field }) => (
          <Form.Group
            className={`rfm-field-group ${success && !error ? 'rfm-valid-control' : ''}`}
          >
            <Form.Label
              className="rfm-boolean-label"
              htmlFor={`${inputId}-true`}
            >
              {definition.label}
              {definition.required && <span className="rfm-required"> *</span>}
            </Form.Label>
            <div>
              <Form.Check
                inline
                type="radio"
                id={`${inputId}-true`}
                name={inputId}
                value="true"
                label="Sí"
                checked={Boolean(field.value)}
                onChange={() => field.onChange(true)}
                onBlur={field.onBlur}
              />
              <Form.Check
                inline
                type="radio"
                id={`${inputId}-false`}
                name={inputId}
                value="false"
                label="No"
                checked={field.value === false}
                onChange={() => field.onChange(false)}
                onBlur={field.onBlur}
              />
            </div>
            {error ? (
              <div
                id={`${inputId}-help`}
                className="invalid-feedback d-block"
              >
                {error}
              </div>
            ) : (
              success && (
                <div id={`${inputId}-help`} className="rfm-success-helper">
                  <CheckCircleOutlineRoundedIcon aria-hidden="true" />
                  Campo válido
                </div>
              )
            )}
          </Form.Group>
        )}
      />
    )
  }

  if (definition.type === 'datetime') {
    return (
      <DateFieldInput
        definition={definition}
        control={control}
        error={error}
        success={success}
      />
    )
  }

  if (definition.type === 'combobox') {
    return (
      <Controller<TFieldValues, FieldPath<TFieldValues>, TTransformedValues>
        control={control}
        name={definition.name}
        render={({ field }) => {
          const selectedIndex = definition.options.findIndex((option) =>
            Object.is(option.value, field.value),
          )
          return (
            <Form.Group className="rfm-field-group">
              <FieldLabel definition={definition} htmlFor={inputId} />
              <Form.Select
                id={inputId}
                name={field.name}
                ref={field.ref}
                onBlur={field.onBlur}
                onChange={(event) => {
                  const index = Number(event.target.value)
                  field.onChange(
                    event.target.value === ''
                      ? null
                      : definition.options[index]?.value ?? null,
                  )
                }}
                value={selectedIndex < 0 ? '' : String(selectedIndex)}
                className={success && !error ? 'rfm-field-valid' : undefined}
                isInvalid={Boolean(error)}
                isValid={success && !error}
                aria-describedby={`${inputId}-help`}
              >
                <option value="">Selecciona una opción</option>
                {definition.options.map((option, index) => (
                  <option key={`${option.label}-${index}`} value={index}>
                    {option.label}
                  </option>
                ))}
              </Form.Select>
              <FieldFeedback
                id={`${inputId}-help`}
                error={error}
                helperText={definition.rangeLabel || 'Selecciona una opción.'}
              />
            </Form.Group>
          )
        }}
      />
    )
  }

  const isNumber =
    definition.type === 'integer' || definition.type === 'decimal'
  const registration = isNumber
    ? register(definition.name, {
        setValueAs: (value: string) =>
          value === '' ? Number.NaN : Number(value),
      })
    : register(definition.name)
  const inputType =
    definition.type === 'integer' || definition.type === 'decimal'
      ? 'number'
      : definition.type === 'email'
        ? 'email'
        : 'text'

  return (
    <Form.Group className="rfm-field-group">
      <FieldLabel definition={definition} htmlFor={inputId} />
      <InputGroup>
        <Form.Control
          {...registration}
          id={inputId}
          className={success && !error ? 'rfm-field-valid' : undefined}
          isInvalid={Boolean(error)}
          isValid={success && !error}
          type={inputType}
          step={
            definition.type === 'integer'
              ? 1
              : definition.type === 'decimal'
                ? 'any'
                : undefined
          }
          min={isNumber ? definition.min : undefined}
          max={isNumber ? definition.max : undefined}
          aria-describedby={`${inputId}-help`}
        />
        {success && !error && (
          <InputGroup.Text className="rfm-success-icon">
            <CheckCircleOutlineRoundedIcon titleAccess="Campo válido" />
          </InputGroup.Text>
        )}
      </InputGroup>
      <FieldFeedback
        id={`${inputId}-help`}
        error={error}
        helperText={
          definition.rangeLabel || (definition.name === 'notes' ? 'Opcional' : ' ')
        }
      />
    </Form.Group>
  )
}

export function FormModal<
  TFieldValues extends FieldValues,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  open,
  title,
  description,
  fields,
  schema,
  defaultValues,
  onClose,
  onSubmit,
  getErrorMessage = getDefaultErrorMessage,
  cancelLabel = 'Cancelar',
  submitLabel = 'Aceptar',
  submittingLabel = 'Procesando…',
}: FormModalProps<TFieldValues, TTransformedValues>) {
  const [submitError, setSubmitError] = useState<string | null>(null)
  const form = useForm<TFieldValues, unknown, TTransformedValues>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, touchedFields, dirtyFields },
  } = form

  const closeForm = () => {
    reset(defaultValues)
    setSubmitError(null)
    onClose()
  }

  const submitForm = handleSubmit(async (values: TTransformedValues) => {
    setSubmitError(null)
    try {
      await onSubmit(values)
      reset(defaultValues)
      onClose()
    } catch (error: unknown) {
      setSubmitError(getErrorMessage(error))
    }
  })

  return (
    <Modal
      show={open}
      onHide={closeForm}
      centered
      fullscreen="sm-down"
      dialogClassName="rfm-dialog"
      aria-labelledby="form-modal-title"
    >
      <Form noValidate onSubmit={submitForm}>
        <Modal.Header className="rfm-heading">
          <div>
            <Modal.Title className="rfm-title" id="form-modal-title">
              {title}
            </Modal.Title>
            {description && <p className="rfm-description">{description}</p>}
          </div>
          <Button
            type="button"
            variant="link"
            aria-label={cancelLabel}
            onClick={closeForm}
            className="rfm-close"
          >
            <CloseRoundedIcon aria-hidden="true" />
          </Button>
        </Modal.Header>
        <Modal.Body className="rfm-content">
          {submitError && (
            <Alert variant="danger" className="rfm-submit-error">
              {submitError}
            </Alert>
          )}
          <div className="rfm-grid">
            {fields.map((definition) => {
              const fieldError = getPathValue(
                getPathValue(errors, definition.name),
                'message',
              )
              const fieldSuccess = Boolean(
                getPathValue(touchedFields, definition.name) ||
                  getPathValue(dirtyFields, definition.name),
              )
              return (
                <div
                  key={definition.name}
                  className={
                    definition.fullWidth
                      ? 'rfm-field rfm-field-wide'
                      : 'rfm-field'
                  }
                >
                  <FieldInput
                    definition={definition}
                    control={control}
                    register={register}
                    error={
                      typeof fieldError === 'string' ? fieldError : undefined
                    }
                    success={fieldSuccess}
                  />
                </div>
              )
            })}
          </div>
        </Modal.Body>
        <Modal.Footer className="rfm-actions">
          <Button
            type="button"
            variant="danger"
            onClick={closeForm}
            disabled={isSubmitting}
            className="rfm-cancel"
          >
            {cancelLabel}
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="rfm-submit"
          >
            {isSubmitting && (
              <Spinner animation="border" size="sm" role="status">
                <span className="visually-hidden">{submittingLabel}</span>
              </Spinner>
            )}
            {isSubmitting ? submittingLabel : submitLabel}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default FormModal
