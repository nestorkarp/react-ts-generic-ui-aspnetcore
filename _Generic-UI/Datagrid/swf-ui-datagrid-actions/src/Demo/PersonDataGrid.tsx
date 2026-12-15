import { useMemo, useState, type FormEvent } from 'react'
import DataGrid, { type DataGridColumn } from '../components/DataGrid'
import './Demo.css'

type StaffMember = {
  id: number
  name: string
  email: string
  department: string
  status: 'Activo' | 'Inactivo'
}

const initialStaff: StaffMember[] = [
  { id: 1001, name: 'Sofía Martínez', email: 'sofia.martinez@acme.com', department: 'Diseño', status: 'Activo' },
  { id: 1002, name: 'Mateo García', email: 'mateo.garcia@acme.com', department: 'Ingeniería', status: 'Activo' },
  { id: 1003, name: 'Valentina López', email: 'valentina.lopez@acme.com', department: 'Marketing', status: 'Inactivo' },
  { id: 1004, name: 'Santiago Rodríguez', email: 'santiago.rodriguez@acme.com', department: 'Ingeniería', status: 'Activo' },
  { id: 1005, name: 'Isabella Fernández', email: 'isabella.fernandez@acme.com', department: 'Personas', status: 'Activo' },
  { id: 1006, name: 'Benjamín Pérez', email: 'benjamin.perez@acme.com', department: 'Ventas', status: 'Inactivo' },
  { id: 1007, name: 'Emma Torres', email: 'emma.torres@acme.com', department: 'Diseño', status: 'Activo' },
  { id: 1008, name: 'Joaquín Díaz', email: 'joaquin.diaz@acme.com', department: 'Finanzas', status: 'Activo' },
  { id: 1009, name: 'Martina Silva', email: 'martina.silva@acme.com', department: 'Marketing', status: 'Activo' },
  { id: 1010, name: 'Liam Ramírez', email: 'liam.ramirez@acme.com', department: 'Ventas', status: 'Activo' },
  { id: 1011, name: 'Catalina Rojas', email: 'catalina.rojas@acme.com', department: 'Personas', status: 'Inactivo' },
  { id: 1012, name: 'Tomás Herrera', email: 'tomas.herrera@acme.com', department: 'Ingeniería', status: 'Activo' },
]

function getStaffByStatus(staff: StaffMember[], status: StaffMember['status'] | undefined) {
  return status ? staff.filter((record) => record.status === status) : staff
}

const columns: DataGridColumn<StaffMember>[] = [
  { field: 'id', headerName: 'ID', sortable: true, filterable: true },
  { field: 'name', headerName: 'Nombre', sortable: true, filterable: true },
  { field: 'email', headerName: 'Correo electrónico', sortable: true, filterable: true },
  { field: 'department', headerName: 'Área', sortable: true, filterable: true },
  {
    field: 'status',
    headerName: 'Estado',
    sortable: true,
    filterable: false,
    render: (value) => (
      <span className={`badge rounded-pill status-chip ${value === 'Activo' ? 'status-chip--active' : 'status-chip--inactive'}`}>
        {value}
      </span>
    ),
  },
]

type FormValues = Pick<StaffMember, 'name' | 'email' | 'department' | 'status'>

const emptyForm: FormValues = { name: '', email: '', department: '', status: 'Activo' }

function PersonDataGrid() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff)
  const [statusFilter, setStatusFilter] = useState<StaffMember['status']>()
  const [dialog, setDialog] = useState<{ mode: 'create' } | { mode: 'edit'; record: StaffMember } | null>(null)
  const [form, setForm] = useState<FormValues>(emptyForm)
  const filteredStaff = useMemo(() => getStaffByStatus(staff, statusFilter), [staff, statusFilter])

  const openCreateDialog = () => {
    setForm(emptyForm)
    setDialog({ mode: 'create' })
  }

  const openEditDialog = (record: StaffMember) => {
    const { name, email, department, status } = record
    setForm({ name, email, department, status })
    setDialog({ mode: 'edit', record })
  }

  const closeDialog = () => setDialog(null)

  const saveRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!dialog) return

    if (dialog.mode === 'create') {
      const nextId = Math.max(1000, ...staff.map(({ id }) => id)) + 1
      setStaff((current) => [...current, { id: nextId, ...form }])
    } else {
      setStaff((current) =>
        current.map((record) => (record.id === dialog.record.id ? { ...record, ...form } : record)),
      )
    }

    closeDialog()
  }

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <p className="eyebrow">ESPACIO DE TRABAJO / EQUIPO</p>
          <h1 className="page-title">Directorio del equipo</h1>
        </div>
        <div className="profile-avatar" aria-label="Perfil de usuario">AM</div>
      </header>

      <main className="page-content">
        <section className="intro">
          <p className="intro-kicker">PERSONAS</p>
          <h2 className="intro-title">Tu equipo, de un vistazo.</h2>
          <p className="intro-copy">
            Administra la información de las personas de tu organización.
          </p>
        </section>

        <DataGrid
          title="Miembros del equipo"
          rows={filteredStaff}
          columns={columns}
          getRowId={(record) => record.id}
          selectFilter={{
            label: 'Estado',
            field: 'status',
            options: [
              { label: 'Activo', value: 'Activo' },
              { label: 'Inactivo', value: 'Inactivo' },
            ],
            value: statusFilter ?? '',
            placeholder: 'Todos los estados',
            onChange: (value) => {
              if (value === 'Activo' || value === 'Inactivo') {
                setStatusFilter(value)
              } else {
                setStatusFilter(undefined)
              }
            },
          }}
          onAdd={openCreateDialog}
          onEdit={openEditDialog}
          itemLabel={{ singular: 'miembro', plural: 'miembros' }}
        />
      </main>

      {dialog !== null && (
        <>
          <div className="modal-backdrop show" />
          <div
            className="modal show d-block"
            role="dialog"
            aria-modal="true"
            aria-labelledby="staff-dialog-title"
            tabIndex={-1}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeDialog()
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') closeDialog()
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <form className="modal-content" onSubmit={saveRecord}>
                <div className="modal-header">
                  <h2 className="modal-title fs-5" id="staff-dialog-title">
                    {dialog.mode === 'edit' ? 'Editar miembro' : 'Agregar miembro'}
                  </h2>
                  <button type="button" className="btn-close" aria-label="Cerrar" onClick={closeDialog} />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="staff-name">Nombre completo</label>
                    <input
                      autoFocus
                      required
                      id="staff-name"
                      className="form-control"
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="staff-email">Correo electrónico</label>
                    <input
                      required
                      type="email"
                      id="staff-email"
                      className="form-control"
                      value={form.email}
                      onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="staff-department">Área</label>
                    <input
                      required
                      id="staff-department"
                      className="form-control"
                      value={form.department}
                      onChange={(event) => setForm((current) => ({ ...current, department: event.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="staff-status">Estado</label>
                    <select
                      id="staff-status"
                      className="form-select"
                      value={form.status}
                      onChange={(event) => {
                        const status = event.target.value
                        if (status === 'Activo' || status === 'Inactivo') {
                          setForm((current) => ({ ...current, status }))
                        }
                      }}
                    >
                      <option value="Activo">Activo</option>
                      <option value="Inactivo">Inactivo</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-secondary" onClick={closeDialog}>Cancelar</button>
                  <button type="submit" className="btn btn-primary">Guardar cambios</button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
      <footer className="page-footer">
        Directorio del equipo <span>·</span> Datos actualizados hoy
      </footer>
    </div>
  )
}

export default PersonDataGrid
