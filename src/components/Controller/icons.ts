import {ControllerType} from "../../model/ControllerType.ts";

export function getIconFromType(type: ControllerType) {
    switch (type) {
        case ControllerType.Light  :
            return "LightIcon.png";
        case ControllerType.Audio  :
            return "AudioIcon.png";
        case ControllerType.Heating:
            return "HeatingIcon.png";
        case ControllerType.Lock   :
            return "LockIcon.png";
    }
}