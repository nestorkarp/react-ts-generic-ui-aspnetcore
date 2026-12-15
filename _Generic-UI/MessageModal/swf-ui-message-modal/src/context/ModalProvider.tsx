import { useCallback, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { BaseModalRenderer } from '../components/BaseModal/BaseModalRenderer';
import type { IModalProps } from '../components/BaseModal/BaseModal.types';
import type { IModalOptions, ModalType } from '../types/Modal.types';
import { ModalContext } from './ModalContext';
import type { IModalState } from './ModalContext.types';

export interface IModalRendererProps extends IModalProps {
    type: ModalType;
}

export type ModalRenderer = ComponentType<IModalRendererProps>;

export interface IModalProviderProps {
    children: ReactNode;
    renderer?: ModalRenderer;
}

export const ModalProvider = ({ children, renderer: ModalRenderer = BaseModalRenderer }: IModalProviderProps) => {
    const [modal, setModal] = useState<IModalState>({
        open: false,
        title: '',
        message: '',
        type: 'info',
        closeLabel: 'Aceptar',
    });

    const showModal = useCallback(({ type, title, message, closeLabel = 'Aceptar' }: IModalOptions) => {
        setModal({ open: true, title, message, type, closeLabel });
    }, []);

    const showError = useCallback((title: string, message: string) => showModal({ type: 'error', title, message }), [showModal]);
    const showWarning = useCallback((title: string, message: string) => showModal({ type: 'warning', title, message }), [showModal]);
    const showSuccess = useCallback((title: string, message: string) => showModal({ type: 'success', title, message }), [showModal]);
    const showInfo = useCallback((title: string, message: string) => showModal({ type: 'info', title, message }), [showModal]);

    const closeModal = useCallback(() => {
        setModal((prev) => ({ ...prev, open: false }));
    }, []);

    const contextValue = useMemo(
        () => ({ showModal, showError, showWarning, showSuccess, showInfo, closeModal }),
        [showModal, showError, showWarning, showSuccess, showInfo, closeModal],
    );

    return (
        <ModalContext.Provider value={contextValue}>
            {children}
            <ModalRenderer
                open={modal.open}
                title={modal.title}
                message={modal.message}
                closeLabel={modal.closeLabel}
                type={modal.type}
                onClose={closeModal}
            />
        </ModalContext.Provider>
    );
};
