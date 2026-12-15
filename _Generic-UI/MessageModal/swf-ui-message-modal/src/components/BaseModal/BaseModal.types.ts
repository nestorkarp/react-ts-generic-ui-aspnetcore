import type { ModalType } from '../../types/Modal.types';

export type ModalColor = ModalType;

export interface IModalProps {
    open: boolean;
    title: string;
    message: string;
    onClose: () => void;
    closeLabel?: string;
}

export interface IBaseModalProps extends IModalProps {
    color?: ModalColor;
}                                                     