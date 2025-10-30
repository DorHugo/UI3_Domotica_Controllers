import {ControllerType} from "../../model/ControllerType.ts";


export function getDaultValueFromType(type:ControllerType){
    switch (type) {
        case ControllerType.Light  :
            return 100;
        case ControllerType.Audio  :
            return 0;
        case ControllerType.Heating:
            return 16;
        case ControllerType.Lock   :
            return 0;
    }
}