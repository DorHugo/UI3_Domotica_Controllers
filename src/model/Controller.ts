import type {ControllerType} from "./ControllerType.ts";
import type {Room} from "./Room.ts";

export interface Controller {
    name: string;
    type:ControllerType;
    UPCCode:number;
    DefaultValue:number;
    Value:number;
    Room: Room;
    x:number;
    y:number;
    description:string | null;
}