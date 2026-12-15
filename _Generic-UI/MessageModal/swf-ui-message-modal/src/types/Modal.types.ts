export type ModalType = 'error' | 'warning' | 'success' | 'info' | 'primary';

export interface IModalOptions {
    type: ModalType;
    title: string;
    message: string;
    closeLabel?: string;
}
