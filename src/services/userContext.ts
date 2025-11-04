import { createContext } from 'react';
import type {AccountType} from "../model/User/AccountType.ts";

export interface UserContextType {  // ← export de interface!
    role: AccountType | null;
    setRole: (role: AccountType | null) => void;
}

export const UserContext = createContext<UserContextType>({} as UserContextType);