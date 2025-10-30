import {ControllerType} from "../../model/ControllerType.ts";
import {Slider, Switch} from "@mui/material";

interface ControllerTypeInputProp{
    type:ControllerType;
}

export function ControllerTypeInput({type}:ControllerTypeInputProp) {
    switch (type) {
        case ControllerType.Light:
            return (<Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" min={0} max={100} />);
        case ControllerType.Audio:
            return (<Slider defaultValue={0} aria-label="Default" valueLabelDisplay="auto" min={0} max={20} />);
        case ControllerType.Heating:
            return (<Slider defaultValue={16} aria-label="Default" valueLabelDisplay="auto" min={10} max={30} />);
        case ControllerType.Lock:
            return ( <Switch defaultChecked />);
    }
}