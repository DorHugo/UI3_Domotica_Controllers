import type {Room} from "../../model/Room.ts";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import {CircularProgress} from "@mui/material";
import {ControllerIcon} from "../Controller/Controller.tsx";

export interface RoomPlanView {
    room: Room;
}

export function RoomPlan({room}: RoomPlanView) {
    const {isLoading, isError, controllers} = useAllControllersFromRoom(room.id!)

    if (isLoading) {
        return (
            <div
                className="card text-center position-absolute d-flex justify-content-center align-items-center"
                style={{
                    left: `${room.x}px`,
                    top: `${room.y}px`,
                    width: `${room.width}px`,
                    height: `${room.height}px`,
                }}
            >
                <CircularProgress/>
            </div>
        );
    }

    if (isError || !controllers) {
        return (
            <div
                className="card text-center position-absolute d-flex justify-content-center align-items-center"
                style={{
                    left: `${room.x}px`,
                    top: `${room.y}px`,
                    width: `${room.width}px`,
                    height: `${room.height}px`,
                }}
            >
                <div>Error!</div>
            </div>
        );
    }

    return (
        <div
            className="card text-center position-absolute"
            style={{
                left: `${room.x}px`,
                top: `${room.y}px`,
                width: `${room.width}px`,
                height: `${room.height}px`,
            }}
        >
            <div className="card-body d-flex flex-column justify-content-center align-items-center h-100 p-2">
                <h5 className="card-title">{room.name}</h5>
                <p className="card-text">
                    {room.width} x {room.height}
                </p>
            </div>
            {controllers.map((controller) => (
                <ControllerIcon
                    type={controller.type}
                    x={controller.x}
                    y={controller.y}
                    value={controller.value}
                    key={controller.id}
                />
            ))}
        </div>
    );
}