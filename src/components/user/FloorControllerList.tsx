import type {Floor} from "../../model/Floor.ts";
import {CircularProgress} from "@mui/material";
import {useRooms} from "../../hooks/useRooms.ts";
import {RoomControllerList} from "./RoomControllerList.tsx";

interface FloorControllerListProps {
    floor:Floor;
    searchQuery: string;
}


export function FloorControllerList({floor,searchQuery}: FloorControllerListProps) {
    const {isLoading,isError,rooms} = useRooms(floor.id!)

    if(isLoading) return <CircularProgress/>
    if(isError || !rooms) return <div>Error: {isError}</div>

    return (
        <>
            {rooms.map((room) => (
                <RoomControllerList room={room} searchQuery={searchQuery}/>
            ))}
        </>
    )
}