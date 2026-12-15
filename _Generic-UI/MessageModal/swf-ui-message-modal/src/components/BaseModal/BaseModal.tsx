import { Button, Modal } from 'react-bootstrap';
import type { ReactNode } from 'react';
import type { ModalColor } from './BaseModal.types';
import type { IBaseModalProps } from './BaseModal.types';

const variantMap: Record<ModalColor, string> = {
    error: 'danger',
    warning: 'warning',
    success: 'success',
    info: 'info',
    primary: 'primary',
};

const StatusIcon = ({ children }: { children: ReactNode }) => (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor">
        {children}
    </svg>
);

const iconMap: Record<ModalColor, ReactNode> = {
    error: (
        <StatusIcon>
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-11.412-.588 5.786a.35.35 0 0 1-.696 0l-.588-5.786a.35.35 0 1 1 1.872 0M8 12.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5" />
        </StatusIcon>
    ),
    warning: (
        <StatusIcon>
            <path d="M7.938 2.016a.13.13 0 0 1 .124 0l6.857 11.856c.05.087-.012.196-.112.196H1.193c-.1 0-.162-.109-.112-.196zM8 5.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0V6a.5.5 0 0 0-.5-.5m0 6a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5" />
        </StatusIcon>
    ),
    success: (
        <StatusIcon>
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m3.354-10.354a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L7 9.293l3.646-3.647a.5.5 0 0 1 .708 0" />
        </StatusIcon>
    ),
    info: (
        <StatusIcon>
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-11.412-.588 5.786a.35.35 0 0 1-.696 0l-.588-5.786a.35.35 0 1 1 1.872 0M8 12.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5" />
        </StatusIcon>
    ),
    primary: (
        <StatusIcon>
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-11.412-.588 5.786a.35.35 0 0 1-.696 0l-.588-5.786a.35.35 0 1 1 1.872 0M8 12.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5" />
        </StatusIcon>
    ),
};

export const BaseModal = ({ open, title, message, onClose, color = 'info', closeLabel = 'Aceptar' }: IBaseModalProps) => {
    return (
        <Modal show={open} onHide={onClose} centered aria-labelledby="base-modal-title">
            <Modal.Header>
                <Modal.Title id="base-modal-title" className={`d-flex align-items-center gap-2 fw-bold text-${variantMap[color]}`}>
                    {iconMap[color]}
                    {title}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ whiteSpace: 'pre-line' }}>
                {message}
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={onClose} variant={variantMap[color]} autoFocus>
                    {closeLabel}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};