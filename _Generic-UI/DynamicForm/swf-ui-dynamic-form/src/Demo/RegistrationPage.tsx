import { Button, Container, Table } from 'react-bootstrap'
import {
  AddRoundedIcon,
  ArrowOutwardRoundedIcon,
  CheckCircleOutlineRoundedIcon,
  EventNoteRoundedIcon,
} from '../library/Icons'
import {
  registrationFields,
} from './forms/registrationFields'
import type { FormFieldType } from '../library/types'

interface RegistrationPageProps {
  registeredCount: number
  onNewRegistration: () => void
}

const typeLabels: Record<FormFieldType, string> = {
  string: 'Texto',
  integer: 'Número entero',
  decimal: 'Número decimal',
  datetime: 'Fecha',
  boolean: 'Booleano',
  email: 'Correo electrónico',
  combobox: 'Lista',
}

export function RegistrationPage({
  registeredCount,
  onNewRegistration,
}: RegistrationPageProps) {
  return (
    <>
      <header className="topbar">
        <Container fluid="lg" className="topbar-content">
          <a className="brand" href="/" aria-label="Nexo, inicio">
            <span className="brand-mark">n</span>
            <span>nexo</span>
          </a>
          <div className="d-flex align-items-center gap-3">
            <span className="topbar-caption">Panel de operaciones</span>
            <span className="avatar">MC</span>
          </div>
        </Container>
      </header>

      <Container fluid="lg" className="page-content">
        <nav className="breadcrumb" aria-label="Migas de pan">
          <span>Formularios</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Captura de datos</span>
        </nav>

        <div className="page-heading">
          <div>
            <p className="eyebrow">GESTIÓN DE DATOS</p>
            <h1 className="page-title">
              Captura de datos
            </h1>
            <p className="page-description">
              Registra información con campos validados y listos para procesar.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={onNewRegistration}
            className="primary-action"
          >
            <AddRoundedIcon aria-hidden="true" />
            Nuevo registro
          </Button>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <span className="summary-icon summary-icon-purple">
              <EventNoteRoundedIcon aria-hidden="true" />
            </span>
            <div>
              <p className="summary-label">Campos definidos</p>
              <p className="summary-value">
                {registrationFields.length}
              </p>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon summary-icon-green">
              <CheckCircleOutlineRoundedIcon aria-hidden="true" />
            </span>
            <div>
              <p className="summary-label">Registros creados</p>
              <p className="summary-value">{registeredCount}</p>
            </div>
          </div>
        </div>

        <section className="fields-panel">
          <div className="panel-heading">
            <div>
              <h2 className="panel-title">
                Estructura del formulario
              </h2>
              <p className="panel-description">
                Campos y reglas que se aplican al registrar.
              </p>
            </div>
            <span className="badge field-count">
              {registrationFields.length} campos
            </span>
          </div>
          <div className="table-scroll">
            <Table responsive={false} className="mb-0" aria-label="Campos definidos para el formulario">
              <thead>
                <tr>
                  <th scope="col">Etiqueta</th>
                  <th scope="col">Atributo</th>
                  <th scope="col">Tipo de dato</th>
                  <th scope="col">Rango de validación</th>
                  <th scope="col">Obligatorio</th>
                </tr>
              </thead>
              <tbody>
                {registrationFields.map((field) => (
                  <tr key={field.name}>
                    <td className="label-cell">{field.label}</td>
                    <td>
                      <code className="field-name">{field.name}</code>
                    </td>
                    <td>
                      <span className="type-label">{typeLabels[field.type]}</span>
                    </td>
                    <td className="range-cell">{field.rangeLabel}</td>
                    <td>
                      <span className={`badge ${field.required ? 'required-chip' : 'optional-chip'}`}>
                        {field.required ? 'Sí' : 'No'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <div className="panel-footer">
            <span>Las reglas se validan antes de enviar los datos.</span>
            <Button
              variant="link"
              onClick={onNewRegistration}
              className="text-action"
            >
              Probar formulario
              <ArrowOutwardRoundedIcon aria-hidden="true" />
            </Button>
          </div>
        </section>
        <p className="footer-note">
          <span className="status-dot" /> Formulario activo
        </p>
      </Container>
    </>
  )
}
