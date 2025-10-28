import type {Room} from "../../model/Room.ts";
import {useAllControllersFromRoom} from "../../hooks/useController.ts";
import {CircularProgress} from "@mui/material";
import {ControllerIcon} from "../Controller/Controller.tsx";

interface InteractiveRoomPlanView {
    room: Room;
    onClick: (coords: { x: number; y: number }) => void;
}

export function InteractiveRoomPlan({ room, onClick }: InteractiveRoomPlanView) {
    const {isLoading,isError,controllers} = useAllControllersFromRoom(room.id)

    if (isLoading) return <CircularProgress/>

    if (isError || !controllers) return <div>Error!</div>

    return (
        <div
            className="card position-absolute shadow-sm d-flex justify-content-center align-items-center"
            style={{
                left: `${room.x}px`,
                top: `${room.y}px`,
                width: `${room.width}px`,
                height: `${room.height}px`,
                cursor: "pointer",
            }}
            onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                onClick({ x, y });
            }}
        >
            {controllers.map((controller) => (
                <ControllerIcon type={controller.type} x={controller.x} y={controller.y} key={controller.id} />
            ))
        }
        </div>

    );
}