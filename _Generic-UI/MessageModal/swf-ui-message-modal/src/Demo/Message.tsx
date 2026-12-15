import { Button } from 'react-bootstrap';
import { ModalProvider } from '../context/ModalProvider';
import { useModal } from '../context/useModal';

const ButtonTst = () => {
  // TypeScript ya conoce los tipos de estas 4 funciones gracias a IModalContextType
  const { showSuccess, showWarning, showError, showInfo } = useModal();

  return (
    <div className="p-4">
      <h1 className="h5 mb-3">Test de Modales</h1>
      <div className="d-flex flex-wrap gap-2 mt-2">
        <Button
          variant="success"
          onClick={() => showSuccess('Éxito', 'La operación finalizó correctamente.')}
        >
          Test Success
        </Button>

        <Button
          variant="warning"
          onClick={() => showWarning('Advertencia', 'Verifica los datos ingresados.')}
        >
          Test Warning
        </Button>

        <Button
          variant="danger"
          onClick={() => showError('Error', 'No se pudo completar la acción.')}
        >
          Test Error
        </Button>

        <Button
          variant="info"
          onClick={() => showInfo('Información', 'Hay una nueva actualización disponible.')}
        >
          Test Info
        </Button>
      </div>
    </div>
  );
};

export function Message() {
  return (
    <ModalProvider>
      <ButtonTst />
    </ModalProvider>
  );
}

export default Message;
