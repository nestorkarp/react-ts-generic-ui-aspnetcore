import { lazy, Suspense, useState } from 'react'
import { Toast, ToastContainer } from 'react-bootstrap'
import { RegistrationPage } from './RegistrationPage'
import {
  defaultRegistrationValues,
  registrationSchema,
  type RegistrationFormValues,
} from './forms/registrationSchema'
import { registrationFields } from './forms/registrationFields'
import './Demo.css'

const FormModal = lazy(async () => {
  const module = await import('../library/FormModal')
  return {
    default: module.FormModal<RegistrationFormValues, RegistrationFormValues>,
  }
})

export default function RegistrationApp() {
  const [modalOpen, setModalOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [registeredCount, setRegisteredCount] = useState(0)

  const handleRegistered = async () => {
    setRegisteredCount((count) => count + 1)
    setNotificationOpen(true)
  }

  return (
    <div className="app-shell">
      <RegistrationPage
        registeredCount={registeredCount}
        onNewRegistration={() => setModalOpen(true)}
      />
      <Suspense
        fallback={
          modalOpen ? (
            <div className="modal-loading" role="status" aria-live="polite">
              Cargando formulario…
            </div>
          ) : null
        }
      >
        {modalOpen && (
          <FormModal
            open={modalOpen}
            title="Datos de la persona"
            description="Completa los campos para guardar la información."
            fields={registrationFields}
            schema={registrationSchema}
            defaultValues={defaultRegistrationValues}
            onClose={() => setModalOpen(false)}
            onSubmit={handleRegistered}
            submitLabel="Aceptar"
          />
        )}
      </Suspense>
      <ToastContainer position="bottom-end" className="notification-container">
        <Toast
          show={notificationOpen}
          onClose={() => setNotificationOpen(false)}
          delay={4500}
          autohide
          className="registration-toast"
        >
          <Toast.Body>
            <span className="toast-status-icon">
              <span className="visually-hidden">Demo:</span>
              ✓
            </span>
            Registro agregado a la demostración local.
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  )
}
