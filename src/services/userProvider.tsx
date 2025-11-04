import {type ReactNode, useState} from "react";
import type {AccountType} from "../model/User/AccountType.ts";
import { UserContext } from "./userContext";

export function UserProvider({ children }: { children: ReactNode }) {
    const [role, setRoleState] = useState<AccountType | null>(() => {
        const saved = localStorage.getItem('userRole');
        return saved ? (saved as AccountType) : null;
    });

    const setRole = (newRole: AccountType | null) => {
        setRoleState(newRole);
        if (newRole) {
            localStorage.setItem('userRole', newRole);
        } else {
            localStorage.removeItem('userRole');
        }
    };

    return (
        <UserContext.Provider value={{ role, setRole }}>
            {children}
        </UserContext.Provider>
    );
}