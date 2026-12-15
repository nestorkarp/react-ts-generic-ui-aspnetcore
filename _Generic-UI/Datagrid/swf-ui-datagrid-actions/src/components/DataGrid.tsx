import { useId, useMemo, useState, type ReactNode } from 'react'
import './DataGrid.css'

export type DataGridColumn<T> = {
  field: keyof T
  headerName: string
  visible?: boolean
  sortable?: boolean
  filterable?: boolean
  render?: (value: T[keyof T], row: T) => ReactNode
}

export type DataGridSelectFilterOption = {
  label: string
  value: string | number
}

export type DataGridSelectFilter = {
  label: string
  options: DataGridSelectFilterOption[]
  field?: string
  value?: string | number
  placeholder?: string
  onChange: (value: string | number | undefined) => void
}

export type DataGridProps<T> = {
  title: string
  rows: T[]
  columns: DataGridColumn<T>[]
  getRowId: (row: T) => string | number
  selectFilter?: DataGridSelectFilter
  onAdd?: () => void
  onEdit?: (row: T) => void
  itemLabel?: {
    singular: string
    plural: string
  }
}

type SortDirection = 'asc' | 'desc'
type PaginationItem = number | 'ellipsis'

const pageSizeOptions = [5, 10, 20]

function getDisplayValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—'
  return String(value)
}

function compareValues(left: unknown, right: unknown): number {
  if (typeof left === 'number' && typeof right === 'number') return left - right
  if (typeof left === 'boolean' && typeof right === 'boolean') return Number(left) - Number(right)
  return String(left ?? '').localeCompare(String(right ?? ''), 'es', {
    numeric: true,
    sensitivity: 'base',
  })
}

function getPaginationItems(pageCount: number, currentPage: number): PaginationItem[] {
  const pages = new Set<number>([0, pageCount - 1])

  for (let page = Math.max(0, currentPage - 1); page <= Math.min(pageCount - 1, currentPage + 1); page += 1) {
    pages.add(page)
  }

  const orderedPages = [...pages].sort((left, right) => left - right)
  const items: PaginationItem[] = []

  orderedPages.forEach((page, index) => {
    if (index > 0) {
      const gap = page - orderedPages[index - 1]
      if (gap === 2) items.push(orderedPages[index - 1] + 1)
      if (gap > 2) items.push('ellipsis')
    }
    items.push(page)
  })

  return items
}

function DataGrid<T>({
  title,
  rows,
  columns,
  getRowId,
  selectFilter,
  onAdd,
  onEdit,
}: DataGridProps<T>) {
  const [sortField, setSortField] = useState<keyof T | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [selectedFilterValue, setSelectedFilterValue] = useState('')
  const selectFilterId = useId()
  const visibleColumns = useMemo(() => columns.filter((column) => column.visible !== false), [columns])

  const visibleRows = useMemo(() => {
    const filteredRows = rows.filter((row) =>
      visibleColumns.every((column) => {
        const query = filters[String(column.field)]?.trim().toLocaleLowerCase('es')
        if (!query || column.filterable === false) return true
        return getDisplayValue(row[column.field]).toLocaleLowerCase('es').includes(query)
      }),
    )

    if (sortField === null) return filteredRows

    const sortColumn = visibleColumns.find((column) => column.field === sortField)
    if (!sortColumn || sortColumn.sortable === false) return filteredRows

    return [...filteredRows].sort((left, right) => {
      const comparison = compareValues(left[sortField], right[sortField])
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filters, rows, sortDirection, sortField, visibleColumns])

  const pageCount = Math.ceil(visibleRows.length / rowsPerPage)
  const currentPage = Math.min(page, Math.max(pageCount - 1, 0))
  const pagedRows = visibleRows.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage)
  const filterableColumns = visibleColumns.filter((column) => column.filterable !== false)
  const sortableColumns = visibleColumns.filter((column) => column.sortable !== false)
  const selectFilterColumn = selectFilter?.field
    ? visibleColumns.find((column) => String(column.field) === selectFilter.field)
    : undefined
  const pageItems = getPaginationItems(Math.max(pageCount, 1), currentPage)

  const setFilter = (field: keyof T, value: string) => {
    setFilters((current) => ({ ...current, [String(field)]: value }))
    setPage(0)
  }

  const toggleSort = (field: keyof T) => {
    if (sortField === field) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
    setPage(0)
  }

  const renderCellValue = (column: DataGridColumn<T>, row: T) => {
    const value = row[column.field]
    return column.render ? column.render(value, row) : getDisplayValue(value)
  }

  const getRowLabel = (row: T) => {
    const primaryColumn = visibleColumns[0]
    return primaryColumn
      ? getDisplayValue(row[primaryColumn.field])
      : getDisplayValue(getRowId(row))
  }

  const renderFilter = (column: DataGridColumn<T>) => (
    <input
      type="search"
      className="form-control form-control-sm grid-filter-input"
      placeholder={`Filtrar ${column.headerName.toLocaleLowerCase('es')}`}
      aria-label={`Filtrar por ${column.headerName}`}
      value={filters[String(column.field)] ?? ''}
      onChange={(event) => setFilter(column.field, event.target.value)}
    />
  )

  const renderSelectFilter = (inColumnFilter = false) => selectFilter && (
    <div className={`grid-select-filter${inColumnFilter ? ' grid-select-filter--column' : ''}`}>
      <label className={inColumnFilter ? 'visually-hidden' : undefined} htmlFor={selectFilterId}>
        {selectFilter.label}
      </label>
      <select
        id={selectFilterId}
        className="form-select form-select-sm"
        value={selectFilter.value === undefined ? selectedFilterValue : String(selectFilter.value)}
        onChange={(event) => {
          const selectedValue = event.target.value
          if (selectFilter.value === undefined) setSelectedFilterValue(selectedValue)

          const option = selectFilter.options.find(({ value }) => String(value) === selectedValue)
          selectFilter.onChange(option?.value)
        }}
      >
        <option value="">{selectFilter.placeholder ?? 'Seleccionar...'}</option>
        {selectFilter.options.map((option) => (
          <option key={String(option.value)} value={String(option.value)}>{option.label}</option>
        ))}
      </select>
    </div>
  )

  return (
    <section className="card grid-card">
      <header className="grid-toolbar">
        <div>
          <h3 className="grid-title">{title}</h3>
        </div>
        {selectFilter && !selectFilterColumn && renderSelectFilter()}
        {onAdd && (
          <button
            type="button"
            className="btn btn-primary"
            aria-label="Agregar registro"
            title="Agregar registro"
            onClick={onAdd}
          >
            Agregar
          </button>
        )}
      </header>

      <div className="mobile-grid-controls d-md-none">
        <select
          className="form-select form-select-sm"
          aria-label="Ordenar por"
          value={sortField === null ? '' : String(sortField)}
          onChange={(event) => {
            const column = sortableColumns.find((candidate) => String(candidate.field) === event.target.value)
            if (column) {
              setSortField(column.field)
              setSortDirection('asc')
              setPage(0)
            }
          }}
        >
          <option value="">Ordenar por</option>
          {sortableColumns.map((column) => (
            <option key={String(column.field)} value={String(column.field)}>{column.headerName}</option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-outline-secondary sort-direction-button"
          aria-label={`Cambiar a orden ${sortDirection === 'asc' ? 'descendente' : 'ascendente'}`}
          title={`Orden ${sortDirection === 'asc' ? 'ascendente' : 'descendente'}`}
          onClick={() => {
            if (sortField === null && sortableColumns[0]) setSortField(sortableColumns[0].field)
            setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
            setPage(0)
          }}
        >
          <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
        </button>
      </div>

      {(filterableColumns.length > 0 || Boolean(selectFilterColumn)) && (
        <div className="mobile-filter-grid d-md-none">
          {selectFilterColumn && <div key="select-filter">{renderSelectFilter(true)}</div>}
          {filterableColumns
            .filter((column) => column.field !== selectFilterColumn?.field)
            .map((column) => <div key={String(column.field)}>{renderFilter(column)}</div>)}
        </div>
      )}

      <div className="table-responsive desktop-table-container d-none d-md-block">
        <table aria-label={title} className="table table-hover align-middle data-grid-table mb-0">
          <thead>
            <tr className="column-heading-row">
              {visibleColumns.map((column) => (
                <th
                  key={String(column.field)}
                  scope="col"
                  aria-sort={sortField === column.field
                    ? sortDirection === 'asc' ? 'ascending' : 'descending'
                    : undefined}
                >
                  {column.sortable === false ? (
                    column.headerName
                  ) : (
                    <button
                      type="button"
                      className="grid-sort-button"
                      onClick={() => toggleSort(column.field)}
                    >
                      {column.headerName}
                      <span aria-hidden="true">
                        {sortField === column.field ? sortDirection === 'asc' ? ' ↑' : ' ↓' : ' ↕'}
                      </span>
                    </button>
                  )}
                </th>
              ))}
              {onEdit && <th scope="col" className="actions-heading">Acciones</th>}
            </tr>
            <tr className="filter-row">
              {visibleColumns.map((column) => (
                <th key={String(column.field)} scope="col">
                  {column.field === selectFilterColumn?.field
                    ? renderSelectFilter(true)
                    : column.filterable === false ? null : renderFilter(column)}
                </th>
              ))}
              {onEdit && <th scope="col" />}
            </tr>
          </thead>
          <tbody>
            {pagedRows.map((row) => (
              <tr key={getRowId(row)}>
                {visibleColumns.map((column) => (
                  <td key={String(column.field)}>{renderCellValue(column, row)}</td>
                ))}
                {onEdit && (
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-warning"
                      aria-label={`Editar registro ${getRowLabel(row)}`}
                      title="Editar registro"
                      onClick={() => onEdit(row)}
                    >
                      Editar
                    </button>
                  </td>
                )}
              </tr>
            ))}
            {pagedRows.length === 0 && (
              <tr>
                <td colSpan={visibleColumns.length + (onEdit ? 1 : 0)} className="empty-state">
                  <p>No encontramos registros.</p>
                  <p>Prueba con otros filtros.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mobile-record-list d-md-none">
        {pagedRows.map((row) => (
          <article className="card mobile-record" key={getRowId(row)}>
            <div className="card-body mobile-record-content">
              {visibleColumns.map((column, index) => (
                <div
                  className={`mobile-record-field ${index === 0 ? 'mobile-record-field--primary' : ''}`}
                  key={String(column.field)}
                >
                  <span className="mobile-record-label">{column.headerName}</span>
                  <div className="mobile-record-value">{renderCellValue(column, row)}</div>
                </div>
              ))}
              {onEdit && (
                <div className="mobile-record-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-warning"
                    aria-label={`Editar registro ${getRowLabel(row)}`}
                    onClick={() => onEdit(row)}
                  >
                    Editar
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
        {pagedRows.length === 0 && (
          <div className="empty-state">
            <p>No encontramos registros.</p>
            <p>Prueba con otros filtros.</p>
          </div>
        )}
      </div>

      <footer className="grid-pagination">
        <div className="page-size-control">
          <label htmlFor="grid-page-size">Filas por página</label>
          <select
            id="grid-page-size"
            className="form-select form-select-sm"
            value={rowsPerPage}
            aria-label="Filas por página"
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value))
              setPage(0)
            }}
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        <span className="page-range" aria-live="polite">
          {visibleRows.length === 0
            ? '0–0 de 0'
            : `${currentPage * rowsPerPage + 1}–${Math.min((currentPage + 1) * rowsPerPage, visibleRows.length)} de ${visibleRows.length}`}
        </span>
        <nav aria-label="Paginación de registros">
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
              <button
                type="button"
                className="page-link"
                aria-label="Ir a la página anterior"
                disabled={currentPage === 0}
                onClick={() => setPage(currentPage - 1)}
              >
                Anterior
              </button>
            </li>
            {pageItems.map((item, index) => (
              <li className={`page-item ${item === currentPage ? 'active' : ''} ${item === 'ellipsis' ? 'disabled' : ''}`} key={`${item}-${index}`}>
                {item === 'ellipsis' ? (
                  <span className="page-link">…</span>
                ) : (
                  <button
                    type="button"
                    className="page-link"
                    aria-label={item === currentPage ? `Página actual ${item + 1}` : `Ir a la página ${item + 1}`}
                    aria-current={item === currentPage ? 'page' : undefined}
                    onClick={() => setPage(item)}
                  >
                    {item + 1}
                  </button>
                )}
              </li>
            ))}
            <li className={`page-item ${currentPage >= pageCount - 1 ? 'disabled' : ''}`}>
              <button
                type="button"
                className="page-link"
                aria-label="Ir a la página siguiente"
                disabled={currentPage >= pageCount - 1}
                onClick={() => setPage(currentPage + 1)}
              >
                Siguiente
              </button>
            </li>
          </ul>
        </nav>
      </footer>
    </section>
  )
}

export default DataGrid
