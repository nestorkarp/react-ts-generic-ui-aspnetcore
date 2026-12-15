# swf-ui-dynamic-form

Biblioteca React para mostrar formularios dinámicos dentro de un modal. Construida
con React, TypeScript, React-Bootstrap, React Hook Form y Zod.

El componente renderiza los campos, administra el estado del formulario y muestra
los mensajes de validación definidos en el esquema Zod. El envío y el acceso a
una API quedan bajo responsabilidad de la aplicación consumidora.

## Requisitos

- Node.js y npm
- React 19
- React DOM 19
- React Hook Form 7
- React-Bootstrap 2
- Bootstrap 5
- Zod 4
- `@hookform/resolvers` 7

## Desarrollo local

Instala las dependencias y ejecuta la aplicación de demostración:

```sh
npm install
npm run dev
```

La aplicación demo está disponible mediante el servidor de Vite. La pantalla de
ejemplo conserva el registro en memoria y muestra una notificación; no realiza
llamadas a un backend.

## Construcción y empaquetado

Compila la aplicación y la biblioteca:

```sh
npm run build
```

Solo genera el paquete reutilizable:

```sh
npm run build:library
npm pack
```

El primer comando crea el contenido de `dist/library`. `npm pack` genera un
archivo `swf-ui-dynamic-form-1.0.0.tgz` que puede instalarse en otra aplicación.

Instala el archivo generado desde la aplicación consumidora:

```sh
npm install ../ruta/swf-ui-dynamic-form-1.0.0.tgz
```

También deben estar instaladas las dependencias peer utilizadas por el paquete:

```sh
npm install react react-dom react-hook-form react-bootstrap bootstrap zod @hookform/resolvers
```

## Integración

Importa el componente, sus tipos y sus estilos en la aplicación consumidora:

```tsx
import 'bootstrap/dist/css/bootstrap.min.css'
import 'swf-ui-dynamic-form/style.css'
import {
  FormModal,
  type FormField,
} from 'swf-ui-dynamic-form'
import { z } from 'zod'
```

## Uso básico

```tsx
interface ContactValues {
  email: string
  age: number
  notes: string
}

const schema = z.object({
  email: z.string().trim().email('Ingresa un correo válido'),
  age: z.number({ error: 'Ingresa una edad válida' }).int().min(18),
  notes: z.string().trim().max(250),
}) satisfies z.ZodType<ContactValues>

const fields: FormField<ContactValues>[] = [
  {
    name: 'email',
    label: 'Correo electrónico',
    type: 'email',
    required: true,
  },
  {
    name: 'age',
    label: 'Edad',
    type: 'integer',
    min: 18,
    required: true,
  },
  {
    name: 'notes',
    label: 'Observaciones',
    type: 'string',
    max: 250,
  },
]

function ContactModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <FormModal<ContactValues>
      open={open}
      title="Nuevo contacto"
      description="Completa la información del contacto."
      fields={fields}
      schema={schema}
      defaultValues={{ email: '', age: 18, notes: '' }}
      onClose={onClose}
      onSubmit={async (values) => {
        const response = await fetch('/api/contacts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })

        if (!response.ok) {
          throw new Error('No se pudo registrar el contacto.')
        }
      }}
    />
  )
}
```

`onSubmit` solo se ejecuta después de una validación exitosa. Al completar el
envío, el modal se cierra y el formulario vuelve a `defaultValues`. Si la
promesa es rechazada o la función lanza un error, se muestra el resultado de
`getErrorMessage` o el mensaje predeterminado.

## Propiedades

| Propiedad | Tipo | Requerida | Descripción |
| --- | --- | --- | --- |
| `open` | `boolean` | Sí | Controla si el modal está visible. |
| `title` | `string` | Sí | Título del modal. |
| `description` | `string` | No | Texto descriptivo debajo del título. |
| `fields` | `readonly FormField<T>[]` | Sí | Definición de los campos que se renderizan. |
| `schema` | `ZodType<TOutput, TInput>` | Sí | Esquema de validación y transformación. |
| `defaultValues` | `DefaultValues<TInput>` | Sí | Valores iniciales del formulario. |
| `onClose` | `() => void` | Sí | Se ejecuta al cancelar o cerrar después del envío. |
| `onSubmit` | `(values: TOutput) => void \| Promise<void>` | Sí | Procesa los datos validados. |
| `getErrorMessage` | `(error: unknown) => string` | No | Convierte un error de envío en texto visible. |
| `cancelLabel` | `string` | No | Texto del botón cancelar. Predeterminado: `Cancelar`. |
| `submitLabel` | `string` | No | Texto del botón enviar. Predeterminado: `Aceptar`. |
| `submittingLabel` | `string` | No | Texto mientras se envía. Predeterminado: `Procesando…`. |

## Campos disponibles

| Tipo | Control | Comportamiento |
| --- | --- | --- |
| `string` | Texto | Entrada de texto. |
| `email` | Correo | Entrada de tipo `email`. |
| `integer` | Número entero | Convierte el valor vacío o válido a número. |
| `decimal` | Número decimal | Convierte el valor vacío o válido a número. |
| `datetime` | Fecha | Permite seleccionar una fecha y la representa como `DD/MM/AAAA`. |
| `boolean` | Opciones Sí/No | Guarda `true` o `false`. |
| `combobox` | Lista desplegable | Guarda el `value` seleccionado, no la etiqueta. |

Las propiedades comunes de `FormField` son:

- `name`: ruta del campo dentro del objeto de valores.
- `label`: texto mostrado junto al campo.
- `type`: uno de los tipos anteriores.
- `required`: agrega el indicador visual obligatorio.
- `min` y `max`: límites informativos y atributos de rango.
- `rangeLabel`: texto auxiliar personalizado.
- `fullWidth`: hace que el campo ocupe las dos columnas.

Los límites HTML y visuales no reemplazan las reglas Zod. Las validaciones que
deben aplicarse al enviar deben declararse en `schema`.

## ComboBox con opciones dinámicas

```tsx
interface Category {
  id: string
  name: string
}

interface ProductValues {
  categoryId: string
}

function createCategoryFields(
  categories: readonly Category[],
): FormField<ProductValues>[] {
  return [
    {
      name: 'categoryId',
      label: 'Categoría',
      type: 'combobox',
      required: true,
      options: categories.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
    },
  ]
}
```

Cada opción acepta `label: string` y `value: string | number | boolean`. Cuando
las opciones cambian después de abrir el modal, actualiza la propiedad `fields`;
el componente recalculará la opción seleccionada. Valida en Zod que el valor
pertenece a las opciones permitidas.

## Crear y editar registros

React Hook Form inicializa el formulario con `defaultValues`. Para reutilizar el
modal al crear y editar, cambia la clave del componente con el identificador del
registro y reemplaza los valores iniciales:

```tsx
interface Contact {
  id: string
  email: string
  age: number
  notes: string
}

function ContactModal({
  open,
  contact,
  onClose,
}: {
  open: boolean
  contact: Contact | null
  onClose: () => void
}) {
  const values: ContactValues = contact
    ? {
        email: contact.email,
        age: contact.age,
        notes: contact.notes,
      }
    : {
        email: '',
        age: 18,
        notes: '',
      }

  return (
    <FormModal<ContactValues>
      key={contact?.id ?? 'new-contact'}
      open={open}
      title={contact ? 'Editar contacto' : 'Nuevo contacto'}
      fields={fields}
      schema={schema}
      defaultValues={values}
      onClose={onClose}
      onSubmit={async (formValues) => {
        if (contact) {
          await updateContact(contact.id, formValues)
        } else {
          await createContact(formValues)
        }
      }}
    />
  )
}
```

Para tipos `datetime`, asigna el valor inicial en formato `DD/MM/AAAA`. La
biblioteca no transforma ni conoce formatos de fecha del backend.

## Exportaciones

El paquete exporta el componente predeterminado y nombrado:

```tsx
import FormModal, { FormModal } from 'swf-ui-dynamic-form'
```

También exporta `FormField`, `FormFieldOption`, `FormFieldOptionValue`,
`FormFieldType` y `FormModalProps`.

## Scripts disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia la aplicación demo con Vite. |
| `npm run build` | Compila la aplicación y la biblioteca. |
| `npm run build:app` | Compila y verifica la aplicación de demostración. |
| `npm run build:library` | Genera JavaScript, CSS y declaraciones de la biblioteca. |
| `npm run lint` | Ejecuta el analizador Oxlint. |
| `npm run preview` | Previsualiza el build de la aplicación. |
