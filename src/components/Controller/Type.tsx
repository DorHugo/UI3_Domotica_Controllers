import {ControllerType} from "../../model/ControllerType.ts";
import {Button} from "@mui/material";

interface TypeButtonView {
    type: ControllerType
    selected?: boolean;
    disabeld:boolean;
    onClick?: (type: ControllerType) => void;
}


export function TypeButton({type,onClick,disabeld, selected = false}: TypeButtonView) {
    return (
        <Button
            variant={selected ? "contained" : "outlined"}
            color={selected ? "primary" : "inherit"}
            size="small"
            value={type}
            disabled={disabeld}
            onClick={() => onClick?.(type)}
            sx={{
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 1,
                minWidth: 80,
            }}
        >
            {ControllerType[type]}
        </Button>
    );
}
