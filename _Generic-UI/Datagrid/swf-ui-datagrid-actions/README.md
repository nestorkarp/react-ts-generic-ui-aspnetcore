# SWF UI DataGrid Actions

Componente React y TypeScript para mostrar, buscar, ordenar y paginar registros
en vistas de escritorio y dispositivos móviles. Utiliza HTML semántico y Bootstrap 5,
sin acoplamiento a un modelo de datos específico.

## Características

- Orden ascendente y descendente por columna
- Filtros individuales por columna
- Paginación con 5, 10 o 20 filas por página
- Diseño responsivo: tabla en escritorio y tarjetas en móvil
- Acciones opcionales para agregar y editar registros
- Configuración de columnas visibles, ordenables y filtrables
- Renderizado personalizado de celdas
- Filtro externo mediante un `select`
- Exportación ESM, CommonJS y declaraciones TypeScript

## Requisitos

- Node.js 20.19 o posterior
- npm 10 o posterior
- React 18 o React 19
- React DOM 18 o React 19
- Bootstrap 5.3

El proyecto incluye `.nvmrc` para configurar Node.js 20.19.0.

## Desarrollo local

```sh
npm install
npm run dev
```

La aplicación de demostración estará disponible en `http://localhost:5173`.

También puede iniciarse desde **Run and Debug** (`F5`) en Visual Studio Code. La
configuración abre Edge y ejecuta la tarea de Vite configurada en el repositorio.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite |
| `npm run build` | Compila la biblioteca y genera las declaraciones |
| `npm run build:types` | Genera únicamente las declaraciones TypeScript |
| `npm run lint` | Ejecuta las comprobaciones de oxlint |
| `npm run preview` | Sirve localmente el resultado compilado |

## Instalación del paquete

Desde la raíz de esta biblioteca:

```sh
npm pack
```

`npm pack` ejecuta `npm run build` automáticamente mediante el script `prepack`.
Instala el archivo `.tgz` generado en el proyecto consumidor:

```sh
npm install ../ruta/swf-ui-datagrid-actions-1.0.0.tgz
npm install react react-dom bootstrap
```

Después, importa el componente y sus estilos:

```tsx
import {
  DataGrid,
  type DataGridColumn,
} from 'swf-ui-datagrid-actions'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'swf-ui-datagrid-actions/style.css'
```

## Uso básico

```tsx
type Cliente = {
  id: number
  nombre: string
  correo: string
  area: string
}

const clientes: Cliente[] = [
  {
    id: 1,
    nombre: 'Sofía Martínez',
    correo: 'sofia@ejemplo.com',
    area: 'Diseño',
  },
]

const columns: DataGridColumn<Cliente>[] = [
  { field: 'id', headerName: 'ID' },
  { field: 'nombre', headerName: 'Nombre' },
  { field: 'correo', headerName: 'Correo electrónico' },
  { field: 'area', headerName: 'Área' },
]

function Clientes() {
  return (
    <DataGrid
      title="Clientes"
      rows={clientes}
      columns={columns}
      getRowId={(cliente) => cliente.id}
      onAdd={() => console.log('Agregar cliente')}
      onEdit={(cliente) => console.log('Editar', cliente)}
    />
  )
}
```

Al omitir `onAdd` y `onEdit`, la grilla funciona en modo de solo lectura y no muestra
los botones correspondientes.

## API

### `DataGridProps<T>`

| Propiedad | Tipo | Requerida | Descripción |
| --- | --- | --- | --- |
| `title` | `string` | Sí | Título mostrado en la barra superior y usado como etiqueta accesible de la tabla |
| `rows` | `T[]` | Sí | Registros que se muestran en la grilla |
| `columns` | `DataGridColumn<T>[]` | Sí | Definición de las columnas |
| `getRowId` | `(row: T) => string \| number` | Sí | Obtiene una clave única para cada registro |
| `onAdd` | `() => void` | No | Abre o inicia la creación de un registro |
| `onEdit` | `(row: T) => void` | No | Abre o inicia la edición de un registro |
| `selectFilter` | `DataGridSelectFilter` | No | Agrega un filtro externo mediante un `select` |

### `DataGridColumn<T>`

| Propiedad | Tipo | Requerida | Descripción |
| --- | --- | --- | --- |
| `field` | `keyof T` | Sí | Campo del registro que representa la columna |
| `headerName` | `string` | Sí | Nombre visible en el encabezado |
| `visible` | `boolean` | No | `false` oculta la columna en escritorio y móvil |
| `sortable` | `boolean` | No | `false` deshabilita el ordenamiento de la columna |
| `filterable` | `boolean` | No | `false` deshabilita el filtro de texto de la columna |
| `render` | `(value, row) => ReactNode` | No | Personaliza el contenido de cada celda |

Todas las columnas son visibles y admiten ordenamiento y filtrado de texto por
defecto. Para deshabilitar cualquiera de esas opciones, usa `false`.

### Renderizado personalizado

```tsx
const columns: DataGridColumn<Cliente>[] = [
  {
    field: 'activo',
    headerName: 'Estado',
    render: (value) => (
      <span className={value ? 'text-success' : 'text-danger'}>
        {value ? 'Activo' : 'Inactivo'}
      </span>
    ),
  },
]
```

## Filtro externo

`selectFilter` agrega un combobox independiente de los filtros internos de columnas.
El componente no modifica automáticamente `rows`: el consumidor decide qué registros
debe consultar o entregar en el callback `onChange`.

```tsx
<DataGrid
  title="Clientes"
  rows={clientes}
  columns={columns}
  getRowId={(cliente) => cliente.id}
  selectFilter={{
    label: 'Área',
    field: 'area',
    value: areaSeleccionada,
    options: [
      { label: 'Diseño', value: 1 },
      { label: 'Ingeniería', value: 2 },
    ],
    placeholder: 'Todas las áreas',
    onChange: (areaId) => {
      setAreaSeleccionada(areaId)
    },
  }}
/>
```

### `DataGridSelectFilter`

| Propiedad | Tipo | Requerida | Descripción |
| --- | --- | --- | --- |
| `label` | `string` | Sí | Etiqueta accesible del combobox |
| `options` | `DataGridSelectFilterOption[]` | Sí | Opciones disponibles |
| `onChange` | `(value: string \| number \| undefined) => void` | Sí | Recibe el valor seleccionado o `undefined` al volver al placeholder |
| `field` | `string` | No | Muestra el filtro dentro de la fila de filtros, bajo la columna indicada |
| `value` | `string \| number` | No | Valor controlado seleccionado desde el consumidor |
| `placeholder` | `string` | No | Texto de la opción inicial; usa `Seleccionar...` por defecto |

`field` debe coincidir con el `field` de una columna visible. Si no se indica, el
combobox se presenta en la barra superior.

## Aplicación de demostración

La aplicación de ejemplo se encuentra en `src/Demo/PersonDataGrid.tsx`. Demuestra:

- Datos locales tipados
- Creación y edición mediante diálogo modal
- Renderizado personalizado de estados
- Filtro externo por estado
- Diseño responsivo
- Uso de los filtros y acciones de la grilla

La grilla no realiza llamadas HTTP ni conoce servicios o endpoints. Las operaciones
de filtrado remoto y persistencia deben implementarse en el proyecto consumidor.

## Exportaciones del paquete

```ts
export { DataGrid }
export type {
  DataGridColumn,
  DataGridProps,
  DataGridSelectFilter,
  DataGridSelectFilterOption,
}
```
