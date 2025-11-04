import type {Room} from "../../model/Room.ts";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import {CircularProgress} from "@mui/material";
import {ControllerIcon} from "../Controller/Controller.tsx";
import {ControllerType} from "../../model/ControllerType.ts";
import {getIconFromType} from "../Controller/icons.ts";
import {useState} from "react";

interface InteractiveRoomPlanView {
    room: Room;
    disabeld: boolean;
    currentType: ControllerType | null;
    scale: number;
    onClick: (coords: { x: number; y: number }) => void;
}

export function InteractiveRoomPlan({room, disabeld, currentType, scale, onClick}: InteractiveRoomPlanView) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(room.id!)
    const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

    if (isLoading) return <CircularProgress/>

    if (isError || !controllers) return <div>Error!</div>
    const icon = getIconFromType(currentType!)
    const isLockType = currentType === ControllerType.Lock;

    const getSnapPosition = (x: number, y: number) => {
        const originalX = x / scale;
        const originalY = y / scale;

        if (!isLockType) return { x: originalX, y: originalY };

        const distToLeft = originalX;
        const distToRight = room.width - originalX;
        const distToTop = originalY;
        const distToBottom = room.height - originalY;

        const minDist = Math.min(distToLeft, distToRight, distToTop, distToBottom);

        if (minDist === distToLeft && distToLeft < 30) {
            return { x: 0, y: originalY };
        } else if (minDist === distToRight && distToRight < 30) {
            return { x: room.width, y: originalY };
        } else if (minDist === distToTop && distToTop < 30) {
            return { x: originalX, y: 0 };
        } else if (minDist === distToBottom && distToBottom < 30) {
            return { x: originalX, y: room.height };
        }

        return null;
    };

    return (
        <div
            className="card position-absolute shadow-sm d-flex justify-content-center align-items-center"
            style={{
                width: `${room.width * scale}px`,
                height: `${room.height * scale}px`,
                cursor: "pointer",
            }}
            onClick={(event) => {
                if (!disabeld) {
                    const rect = event.currentTarget.getBoundingClientRect();
                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;

                    const position = getSnapPosition(x, y);
                    if (position) {
                        onClick(position);
                    }
                }
            }}
            onMouseMove={(event) => {
                if (!disabeld) {
                    const rect = event.currentTarget.getBoundingClientRect();
                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;
                    const position = getSnapPosition(x, y);
                    if (position) {
                        setMousePos({ x: position.x * scale, y: position.y * scale });
                    } else {
                        setMousePos(null);
                    }
                }
            }}
            onMouseEnter={() => {
                if (!disabeld) {
                    setMousePos({x: 0, y: 0});
                }
            }}
            onMouseLeave={() => {
                setMousePos(null);
            }}
        >
            {controllers.map((controller) => (
                <ControllerIcon
                    type={controller.type}
                    x={controller.x * scale}
                    y={controller.y * scale}
                    value={controller.value}
                    key={controller.id}
                />
            ))
            }
            {mousePos && currentType && !disabeld && (
                <img
                    src={`/assets/${icon}`}
                    alt={currentType.toString()}
                    style={{
                        width: 20 * scale,
                        height: 20 * scale,
                        objectFit: "contain",
                        position: "absolute",
                        left: mousePos.x - (10 * scale),
                        top: mousePos.y - (10 * scale),
                        pointerEvents: "none",
                        opacity: isLockType && mousePos === null ? 0.3 : 0.7,
                    }}
                />
            )}
        </div>
    );
}