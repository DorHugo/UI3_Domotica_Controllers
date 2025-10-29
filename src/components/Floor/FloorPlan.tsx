import "./Floor.scss"
import type {Floor} from "../../model/Floor.ts";
import {useRooms} from "../../hooks/useRooms.ts";
import {RoomPlan} from "../Room/RoomPlan.tsx";
import {CircularProgress} from "@mui/material";

interface FloorPlanView {
    floor: Floor;
}

export function FloorPlan({floor}: FloorPlanView) {
    const {rooms, isLoading, isError} = useRooms(floor.id!)

    if (isLoading) return <CircularProgress/>

    if (isError || !rooms) return <div>Error!</div>

    return (
        <><h2 className="floor-plan-title">{floor.name}</h2>
            <div className="floor-background">
                <div className="floor-container" style={{
                    left: floor.x,
                    top: floor.y,
                    width: floor.width,
                    height: floor.height,
                }}>
                    {rooms && rooms.length > 0 ? (
                        rooms.map((room) => (
                            <RoomPlan key={room.id} room={room}/>
                        ))
                    ) : (
                        <div className="no-rooms-message">No rooms found in this floor</div>
                    )}
                </div>
            </div>
        </>

    );
}