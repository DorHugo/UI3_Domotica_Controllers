import type {Room} from "../../model/Room.ts";
import "./Room.scss"

export interface RoomPlanView {
    room: Room;
}

export function RoomPlan({room}: RoomPlanView) {
    return (

        <div
            className="room-shape"
            style={{
                left: room.x,
                top: room.y,
                width: room.width,
                height: room.height,
            }}
        >
            <div>
            <h2>{room.name}</h2>
            <h4>({room.width}x{room.height})</h4>
            </div>
        </div>
    );
}