import type {Room} from "../../model/Room.ts";
import "./Room.scss"

export interface RoomPlanView {
    room: Room;
}

export function RoomPlan({room}: RoomPlanView) {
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
        </div>
    );
}