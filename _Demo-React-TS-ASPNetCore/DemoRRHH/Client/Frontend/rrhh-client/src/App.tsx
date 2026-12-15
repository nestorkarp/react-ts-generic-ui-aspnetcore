import { ErrorModal, ModalProvider } from 'services-swf-ui-messsage-modal';
import EmployeePage from './features/employees/pages/EmployeePage';

function App() {
    return (
        <ModalProvider renderer={ErrorModal}>
            <EmployeePage />
        </ModalProvider>
    );
}

export default App;