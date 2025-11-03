import {ControllerType} from "../../../model/ControllerType.ts";
import type {Controller} from "../../../model/Controller.ts";
import {DoorComponent3D} from "./DoorComponent.tsx";
import {LampComponent3D} from "./LampComponent.tsx";
import {AudioComponent3D} from "./AudioComponent.tsx";
import {HeatingComponent3D} from "./HeatingComponent.tsx";


export interface ControllerComponentProps {
    controller:Controller
    x:number;
    z:number;
}

export function ControllerComponent({controller,x,z}: ControllerComponentProps) {
    switch (controller.type){
        case ControllerType.Audio:
            return <AudioComponent3D x={x} z={z} controllerId={controller.id!}/>
        case ControllerType.Light:
            return <LampComponent3D x={x} z={z} controllerId={controller.id!}/>
        case ControllerType.Heating:
            return <HeatingComponent3D x={x} z={z} controllerId={controller.id!}/>
        case ControllerType.Lock:
            return <DoorComponent3D x={x} z={z} controllerId={controller.id!}/>
    }
}