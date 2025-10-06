import type {Account} from "./Account.tsx";
import type {User} from "./User.tsx";

export interface Owner{
    account:Account;
    users:User[];
}