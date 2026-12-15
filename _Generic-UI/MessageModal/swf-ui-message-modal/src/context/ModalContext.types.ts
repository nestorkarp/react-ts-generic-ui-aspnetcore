import type { IModalOptions, ModalType } from '../types/Modal.types';

export interface IModalState {
    open: boolean;
    title: string;
    message: string;
    type: ModalType;
    closeLabel: string;
}

export interface IModalContextType {
    showModal: (options: IModalOptions) => void;
    showError: (title: string, message: string) => void;
    showWarning: (title: string, message: string) => void;
    showSuccess: (title: string, message: string) => void;
    showInfo: (title: string, message: string) => void;
    closeModal: () => void;
}
