import type {ControllerType} from "./ControllerType.ts";

export interface Controller {
    id?: number;
    name: string;
    type:ControllerType;
    upcCode:string;
    defaultValue:number;
    value:number;
    roomId?: number;
    x:number;
    y:number;
    description:string | null;
}