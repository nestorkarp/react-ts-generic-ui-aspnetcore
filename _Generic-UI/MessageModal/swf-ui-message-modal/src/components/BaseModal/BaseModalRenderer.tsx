import { BaseModal } from './BaseModal';
import type { IModalRendererProps } from '../../context/ModalProvider';

export const BaseModalRenderer = ({ type, ...props }: IModalRendererProps) => (
    <BaseModal {...props} color={type} />
);
