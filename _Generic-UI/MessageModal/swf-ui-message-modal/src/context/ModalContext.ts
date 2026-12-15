import { createContext } from 'react';
import type { IModalContextType } from './ModalContext.types';

export const ModalContext = createContext<IModalContextType | undefined>(undefined);
