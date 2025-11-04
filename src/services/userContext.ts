// services/contexts/UserContext.tsx
import { createContext } from 'react';
import type {AccountType} from "../model/User/AccountType.ts";

export interface UserContextType {  // ← export de interface!
    role: AccountType | null;
    setRole: (role: AccountType | null) => void;
}

// Geef het type mee aan createContext
export const UserContext = createContext<UserContextType>({} as UserContextType);