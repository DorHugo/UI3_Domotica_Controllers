import type {Room} from "../../model/Room.ts";


interface RoomPlanView {
    room:Room;
}

export function RoomPlan({room}:RoomPlanView) {

    return (

                <div
                    className="room-shape"
                    style={{
                        left: room.x,
                        top: room.y,
                        width: room.width,
                        height: room.height,
                    }}
                />
    );
}