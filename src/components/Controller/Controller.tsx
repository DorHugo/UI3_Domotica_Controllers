import {ControllerType} from "../../model/ControllerType.ts";
import {Box} from "@mui/material";
import {getIconFromType} from "./icons.ts";

interface ControllerIcon {
    x: number;
    y: number;
    type: ControllerType;
    value: number;
}

export function ControllerIcon({type, x, y, value}: ControllerIcon) {
    const iconPath = getIconFromType(type);
    const isActive = value > 0;

    return (
        <Box sx={{
            position: "absolute",
            left: `${x}px`,
            top: `${y}px`,
            width: 32,
            height: 32,
            borderRadius: "50%",
            bgcolor: isActive ? "#4caf50" : "#e0e0e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transition: "background-color 0.3s ease",
            boxShadow: isActive ? "0 0 8px rgba(76, 175, 80, 0.6)" : "none",
        }}
        >
            <img
                src={`/assets/${iconPath}`}
                alt={type.toString()}
                style={{
                    width: 20,
                    height: 20,
                    objectFit: "contain",
                    filter: isActive ? "brightness(1.2)" : "none",
                }}
            />
        </Box>
    )
}