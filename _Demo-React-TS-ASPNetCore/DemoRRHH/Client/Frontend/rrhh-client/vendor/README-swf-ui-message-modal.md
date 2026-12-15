# swf-ui-message-modal

Librería de modales React basada en Bootstrap y React-Bootstrap para aplicaciones SWF.

## Requisitos

- Node.js 20.19 o posterior.
- React 17, 18 o 19.
- Bootstrap y React-Bootstrap instalados en la aplicacion consumidora.
- Bootstrap importado en la aplicación consumidora:

```tsx
import 'bootstrap/dist/css/bootstrap.min.css';
```

## Instalación
 
Para generar el paquete:

```powershell
npm run build
npm pack
```

Instala el archivo `.tgz` generado en la aplicación React:

```sh
npm install ../ruta/swf-ui-message-modal-1.0.0.tgz
```
 

## Uso con contexto

Envuelve la aplicación o la sección que necesite mostrar modales con
`ModalProvider`. Las llamadas deben realizarse desde componentes descendientes
mediante `useModal`.

```tsx
import { ModalProvider, useModal } from 'swf-ui-message-modal';

function View() {
  const { showSuccess, showError, showWarning, showInfo } = useModal();

  return (
    <>
      <button onClick={() =>
        showSuccess('Operación completada', 'Los datos se guardaron correctamente.')
      }>
        Guardar
      </button>

      <button onClick={() =>
        showError('Error', 'No se pudieron guardar los datos.')
      }>
        Mostrar error
      </button>
    </>
  );
}

export function App() {
  return (
    <ModalProvider>
      <View />
    </ModalProvider>
  );
}
```

## Modal configurable

`showModal` permite seleccionar el tipo visual y personalizar el texto del botón:

```tsx
const { showModal } = useModal();

showModal({
  type: 'primary',
  title: 'Confirmación',
  message: 'El proceso quedó pendiente.',
  closeLabel: 'Entendido',
});
```

Los tipos disponibles son:

- `error`
- `warning`
- `success`
- `info`
- `primary`

## Contexto disponible

`useModal` expone los siguientes métodos:

| Método | Descripción |
| --- | --- |
| `showModal(options)` | Abre un modal con las opciones indicadas. |
| `showError(title, message)` | Abre un modal de error. |
| `showWarning(title, message)` | Abre un modal de advertencia. |
| `showSuccess(title, message)` | Abre un modal de éxito. |
| `showInfo(title, message)` | Abre un modal informativo. |
| `closeModal()` | Cierra el modal actual. |

## Renderizador personalizado

El `ModalProvider` acepta un renderizador propio. Esto permite reemplazar la
presentación sin modificar el estado ni el contexto:

```tsx
import type { ModalRenderer } from 'swf-ui-message-modal';

const CustomModal: ModalRenderer = ({ open, type, title, message, onClose }) => {
  if (!open) return null;

  return (
    <section role="dialog" aria-label={title}>
      <h2>{title}</h2>
      <p>{message}</p>
      <button onClick={onClose}>Cerrar</button>
    </section>
  );
};

<ModalProvider renderer={CustomModal}>
  <View />
</ModalProvider>
```

## Componentes individuales

También se pueden usar los componentes sin `ModalProvider`:

```tsx
import {
  BaseModal,
  ErrorModal,
  WarningModal,
  SuccessModal,
  InfoModal,
} from 'swf-ui-message-modal';
```

Todos reciben las mismas propiedades básicas:

```tsx
interface IModalProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
  closeLabel?: string;
}
```

`BaseModal` agrega la propiedad `color`, que admite los mismos valores que
`ModalType`:

```tsx
<BaseModal
  open={open}
  title="Aviso"
  message="Contenido del modal"
  onClose={() => setOpen(false)}
  color="primary"
  closeLabel="Cerrar"
/>
```

Los componentes `ErrorModal`, `WarningModal`, `SuccessModal` e `InfoModal`
seleccionan automáticamente su variante visual.

## API exportada

- Componentes: `BaseModal`, `BaseModalRenderer`, `ErrorModal`,
  `WarningModal`, `SuccessModal`, `InfoModal`.
- Contexto: `ModalProvider`, `useModal`.
- Tipos: `IModalProps`, `IBaseModalProps`, `ModalColor`, `IModalOptions`,
  `ModalType`, `IModalContextType`, `IModalState`, `IModalProviderProps`,
  `IModalRendererProps`, `ModalRenderer`.

## Desarrollo en Visual Studio Code

```powershell
npm install
npm run dev
npm run build
npm run lint
```
