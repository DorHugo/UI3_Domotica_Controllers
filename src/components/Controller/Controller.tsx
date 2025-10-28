import {ControllerType} from "../../model/ControllerType.ts";
import {Box} from "@mui/material";
import {getIconFromType} from "./icons.ts";

interface ControllerIcon {
    x: number;
    y: number;
    type: ControllerType;
}

export function ControllerIcon({type, x, y}: ControllerIcon) {
    const iconPath = getIconFromType(type)
    return (

        <Box sx={{
            position: "absolute",
            left: `${x}px`,
            top: `${y}px`,
            width: 32,
            height: 32,
            borderRadius: "50%",
            bgcolor: "#e0e0e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
        }}
        >
            <img
                src={`/assets/${iconPath}`} alt={type.toString()}
                style={{
                    width: 20,
                    height: 20,
                    objectFit: "contain",
                }}
            />
        </Box>
    )
}
