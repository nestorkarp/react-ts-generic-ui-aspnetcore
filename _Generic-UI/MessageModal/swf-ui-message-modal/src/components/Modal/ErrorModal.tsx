import type { IModalProps } from '../BaseModal/BaseModal.types';
import { BaseModal } from '../BaseModal/BaseModal.tsx';

export const ErrorModal = ({ open, title, message, onClose }: IModalProps) => (
    <BaseModal open={open} title={title} message={message} onClose={onClose} color="error" />
);
