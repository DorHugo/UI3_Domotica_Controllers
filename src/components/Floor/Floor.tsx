import "./Floor.scss"
import type {Floor} from "../../model/Floor.ts";
import {useRooms} from "../../hooks/useRooms.ts";
import {RoomPlan} from "../Room/Room.tsx";

interface FloorPlanView {
    floor:Floor;
}

export function FloorPlan({floor}:FloorPlanView) {
    const {rooms,isLoading,isError} = useRooms(floor.id)

    if (isLoading) return <div>Loading...</div>
    if (isError || !rooms) return <div>Error!</div>


    return (
        <div className="floor-plan-wrapper">
            <h2 className="floor-plan-title">{floor.name}</h2>
            <div className="floor-background">
                <div style={{
                    margin:"auto",
                    left: floor.x,
                    top: floor.y,
                    width: floor.width,
                    height: floor.height,
                    border: "1px solid #333",
                    backgroundColor: "lightblue"
                }} />
                {rooms && rooms.length > 0 ? (
                    rooms.map((room) => (
                        <RoomPlan key={room.id} room={room} />
                    ))
                ) : (
                    <div className="no-rooms-message">No rooms found in this floor</div>
                )}
            </div>
        </div>
    );
}