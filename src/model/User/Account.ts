export interface Account{
    id: string;
    name: string;
    role: AccountType;
}

export enum AccountType {
    Admin ="Admin",
    User="User",
}