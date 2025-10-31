import {ControllerType} from "../../model/ControllerType.ts";
import {Slider} from "@mui/material";

interface ControllerTypeInputProp{
    type:ControllerType;
    value:number;
    onChange:(value:number) => void;
}

export function ControllerTypeInput({type,value,onChange}:ControllerTypeInputProp) {
    const handleChange = (_event: Event, value: number | number[]) => {
        if (typeof value === "number") {
            onChange(value);
        }
    };
    switch (type) {
        case ControllerType.Light:
            return (<Slider defaultValue={value} aria-label="Default" valueLabelDisplay="auto" min={0} max={100} onChange={handleChange} />);
        case ControllerType.Audio:
            return (<Slider defaultValue={value} aria-label="Default" valueLabelDisplay="auto" min={0} max={20}  onChange={handleChange} />);
        case ControllerType.Heating:
            return (<Slider defaultValue={value} aria-label="Default" valueLabelDisplay="auto" min={10} max={30}  onChange={handleChange} />);
        case ControllerType.Lock:
            return (<Slider defaultValue={value} aria-label="Default" valueLabelDisplay="auto" min={0} max={1}  onChange={handleChange} />);
    }
}