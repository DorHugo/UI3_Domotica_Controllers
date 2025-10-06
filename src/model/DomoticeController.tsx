import type {ControllerType} from "./ControllerType.tsx";
import type {Room} from "./Room.tsx";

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