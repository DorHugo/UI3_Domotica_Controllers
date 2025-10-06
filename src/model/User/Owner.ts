import type {Account} from "./Account.ts";
import type {User} from "./User.ts";

export interface Owner{
    account:Account;
    users:User[];
}