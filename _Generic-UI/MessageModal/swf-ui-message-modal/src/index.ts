export { BaseModal } from './components/BaseModal/BaseModal';
export { BaseModalRenderer } from './components/BaseModal/BaseModalRenderer';
export { ErrorModal } from './components/Modal/ErrorModal';
export { WarningModal } from './components/Modal/WarningModal';
export { SuccessModal } from './components/Modal/SuccessModal';
export { InfoModal } from './components/Modal/InfoModal';

export type { IModalProps, IBaseModalProps, ModalColor } from './components/BaseModal/BaseModal.types';
export type { IModalOptions, ModalType } from './types/Modal.types';
export type { IModalContextType, IModalState } from './context/ModalContext.types';
export { ModalProvider } from './context/ModalProvider';
export type { IModalProviderProps, IModalRendererProps, ModalRenderer } from './context/ModalProvider';
export { useModal } from './context/useModal';
